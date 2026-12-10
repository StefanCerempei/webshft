<?php
// Cursuri valutare pentru CRM: EUR, RON, MDL, USD. Sursa: cursul oficial BNR (lei pentru o unitate de valută),
// salvat în tabela fx_rates. Pentru o zi din trecut se folosește cursul BNR din acea zi (sau ultima zi lucrătoare
// dinaintea ei), luat din arhiva anuală BNR. Dacă BNR nu răspunde, se folosește ultimul curs cunoscut, apoi
// cursurile de rezervă din webshft-config.php ('fx_fallback') sau cele de mai jos. Inclus doar din index.php / api.php.
declare(strict_types=1);

const CURRENCIES = ['EUR' => '€', 'RON' => 'lei', 'MDL' => 'MDL', 'USD' => '$'];
const BASE = 'EUR'; // moneda în care se adună rapoartele

// lei pentru 1 unitate, folosite doar dacă nu există niciun curs BNR salvat
const FX_FALLBACK = ['EUR' => 4.97, 'USD' => 4.75, 'MDL' => 0.26];

function fx_http(string $url): ?string
{
    if (function_exists('curl_init')) {
        $c = curl_init($url);
        curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8, CURLOPT_CONNECTTIMEOUT => 4,
            CURLOPT_FOLLOWLOCATION => true, CURLOPT_USERAGENT => 'webshft-crm']);
        $body = curl_exec($c);
        $code = (int) curl_getinfo($c, CURLINFO_HTTP_CODE);
        curl_close($c);
        return is_string($body) && $code === 200 ? $body : null;
    }
    $body = @file_get_contents($url, false, stream_context_create(['http' => ['timeout' => 8, 'user_agent' => 'webshft-crm']]));
    return $body === false ? null : $body;
}

// XML-ul BNR (zilnic sau anual) → [['2026-12-10', 'EUR', 4.97], ...] doar pentru valutele noastre
function fx_parse(string $xml): array
{
    $prev = libxml_use_internal_errors(true);
    $doc = simplexml_load_string($xml);
    libxml_use_internal_errors($prev);
    if (!$doc) return [];
    $doc->registerXPathNamespace('b', 'http://www.bnr.ro/xsd');
    $cubes = $doc->xpath('//b:Cube') ?: $doc->xpath('//Cube') ?: [];
    $out = [];
    foreach ($cubes as $cube) {
        $day = (string) $cube['date'];
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $day)) continue;
        foreach ($cube->children() as $r) {
            $cur = (string) $r['currency'];
            if (!isset(FX_FALLBACK[$cur])) continue;
            $mult = (int) ($r['multiplier'] ?? 1) ?: 1;
            $v = (float) $r / $mult;
            if ($v > 0) $out[] = [$day, $cur, $v];
        }
    }
    return $out;
}

function fx_store(array $rows): int
{
    if (!$rows) return 0;
    $pdo = db();
    $ins = $pdo->prepare('INSERT INTO fx_rates (day, currency, ron) VALUES (?, ?, ?)');
    $del = $pdo->prepare('DELETE FROM fx_rates WHERE day = ? AND currency = ?');
    $pdo->beginTransaction();
    foreach ($rows as [$d, $c, $v]) { $del->execute([$d, $c]); $ins->execute([$d, $c, $v]); }
    $pdo->commit();
    return count($rows);
}

// Descarcă cursurile de care e nevoie pentru ziua cerută (cel mult o încercare pe oră pentru aceeași sursă)
function fx_sync(string $day): void
{
    $today = today();
    $year = substr($day, 0, 4);
    $daily = $day >= date('Y-m-d', strtotime($today . ' -5 days'));
    $key = $daily ? 'fxd' : "fx$year"; // încercările se țin minte în tabela attempts (kind are maxim 10 caractere)
    $q = db()->prepare('SELECT COUNT(*) FROM attempts WHERE kind = ? AND at >= ?');
    $q->execute([$key, gmdate('Y-m-d H:i:s', time() - 3600)]);
    if ((int) $q->fetchColumn() > 0) return;
    db()->prepare('INSERT INTO attempts (kind, ip_hash, at) VALUES (?, ?, ?)')->execute([$key, 'fx', now()]);
    $url = $daily ? 'https://www.bnr.ro/nbrfxrates.xml' : "https://www.bnr.ro/files/xml/years/nbrfxrates$year.xml";
    $xml = fx_http($url);
    if ($xml) fx_store(fx_parse($xml));
}

// lei pentru 1 unitate din $cur în ziua $day: [curs, ziua cursului, sursa]
function fx_ron(string $cur, string $day): array
{
    if ($cur === 'RON') return [1.0, $day, 'BNR'];
    $find = function () use ($cur, $day) {
        $q = db()->prepare('SELECT day, ron FROM fx_rates WHERE currency = ? AND day <= ? ORDER BY day DESC LIMIT 1');
        $q->execute([$cur, $day]);
        return $q->fetch() ?: null;
    };
    $r = $find();
    // fără curs pentru ziua respectivă (sau prea vechi): încercăm BNR
    if (!$r || (strtotime($day) - strtotime($r['day'])) > 4 * 86400) {
        fx_sync($day);
        $r = $find() ?? $r;
    }
    if ($r) return [(float) $r['ron'], $r['day'], 'BNR'];
    // nimic mai vechi: cel mai apropiat curs de după, apoi rezerva din config
    $q = db()->prepare('SELECT day, ron FROM fx_rates WHERE currency = ? ORDER BY day ASC LIMIT 1');
    $q->execute([$cur]);
    if ($r = $q->fetch()) return [(float) $r['ron'], $r['day'], 'BNR'];
    $fb = (config()['fx_fallback'] ?? []) + FX_FALLBACK;
    return [(float) $fb[$cur], $day, 'aprox.'];
}

// câți EUR face 1 unitate din $cur în ziua $day (cursul salvat pe comenzi și plăți)
function fx_rate(string $cur, string $day): array
{
    [$c, $d1, $s1] = fx_ron($cur, $day);
    [$e, $d2, $s2] = fx_ron(BASE, $day);
    return [round($c / $e, 6), max($d1, $d2), $s1 === 'BNR' && $s2 === 'BNR' ? 'BNR' : 'aprox.'];
}

// toate cursurile pentru o zi: ['EUR' => 1, 'RON' => 0.2012, ...] (EUR pentru 1 unitate) + ziua și sursa
function fx_table(string $day): array
{
    $rates = [];
    $d = $day;
    $src = 'BNR';
    foreach (array_keys(CURRENCIES) as $c) {
        [$r, $rd, $s] = fx_rate($c, $day);
        $rates[$c] = $r;
        if ($c !== BASE) { $d = $rd; if ($s !== 'BNR') $src = 'aprox.'; }
    }
    return ['rates' => $rates, 'day' => $d, 'source' => $src];
}

function cur(?string $c): string
{
    $c = strtoupper((string) $c);
    return isset(CURRENCIES[$c]) ? $c : BASE;
}

// 1234.5, 'RON' → „1.234,50 lei”; EUR/USD cu simbolul în față
function money(float|int|string|null $n, string $cur = BASE, int $dec = -1): string
{
    $n = (float) $n;
    if ($dec < 0) $dec = abs($n - round($n)) < 0.005 ? 0 : 2;
    $s = number_format($n, $dec, ',', '.');
    return match ($cur) { 'EUR' => "€$s", 'USD' => "\$$s", 'RON' => "$s lei", default => "$s $cur" };
}

// suma în EUR afișată în moneda aleasă, la cursul de azi
function in_cur(float $eur, string $cur, array $table): float
{
    return $cur === BASE ? $eur : $eur / ($table['rates'][$cur] ?: 1);
}
