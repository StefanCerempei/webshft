<?php
// POST /api/lead.php: primește cererile din formularul de contact, calculatorul de preț,
// formularul de proiect în pași (inquiry) și auditul gratuit (audit),
// le salvează în baza de date și trimite o notificare pe email.
declare(strict_types=1);
require __DIR__ . '/lib/app.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function out(int $code, array $data): never
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'method']);

$in = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($in)) out(400, ['ok' => false, 'error' => 'json']);

// capcană pentru roboți: câmpul ascuns „website” trebuie să rămână gol
if (!empty($in['website'])) out(200, ['ok' => true]);

// formularele noi trimit și cât timp a stat pagina deschisă: sub 3 secunde e aproape sigur un robot
$source = in_array($in['source'] ?? '', ['contact', 'oferta', 'playground', 'inquiry', 'audit'], true) ? $in['source'] : 'contact';
if (in_array($source, ['inquiry', 'audit'], true) && (int) ($in['elapsed'] ?? 0) < 3000) out(200, ['ok' => true]);

$lead = [
    'source' => $source,
    'lang' => ($in['lang'] ?? '') === 'en' ? 'en' : 'ro',
    'name' => clip($in['name'] ?? '', 120),
    'email' => clip($in['email'] ?? '', 190),
    'phone' => clip($in['phone'] ?? '', 40),
    'services' => clip(is_array($in['services'] ?? null) ? implode(', ', $in['services']) : ($in['services'] ?? ''), 255),
    'budget' => clip($in['budget'] ?? '', 60),
    'project' => clip($in['project'] ?? '', 160),
    'estimate' => clip($in['estimate'] ?? '', 60),
    'details' => clip($in['details'] ?? '', 4000),
    'message' => clip($in['message'] ?? '', 5000),
    'company' => clip($in['company'] ?? '', 160),
    'country' => clip($in['country'] ?? '', 80),
    'deadline' => clip($in['deadline'] ?? '', 60),
    'site_url' => clip($in['site_url'] ?? '', 255),
    'objective' => clip($in['objective'] ?? '', 160),
    'consent' => ($in['consent'] ?? false) === true,
];

if ($lead['name'] === '' || !filter_var($lead['email'], FILTER_VALIDATE_EMAIL)) {
    out(422, ['ok' => false, 'error' => 'invalid']);
}
// la calculatorul de preț și la playground telefonul e obligatoriu (7–15 cifre)
$phoneDigits = strlen(preg_replace('/\D/', '', $lead['phone']));
if (in_array($lead['source'], ['oferta', 'playground'], true) && ($phoneDigits < 7 || $phoneDigits > 15)) {
    out(422, ['ok' => false, 'error' => 'invalid']);
}

// formularul de proiect: tipul, descrierea și acordul GDPR sunt obligatorii; telefonul e opțional, dar valid dacă e dat
if ($lead['source'] === 'inquiry') {
    if ($lead['project'] === '' || mb_strlen($lead['message']) < 20 || !$lead['consent']) out(422, ['ok' => false, 'error' => 'invalid']);
    if ($lead['phone'] !== '' && ($phoneDigits < 7 || $phoneDigits > 15)) out(422, ['ok' => false, 'error' => 'invalid']);
}
// auditul: adresă http(s) validă și acordul GDPR
if ($lead['source'] === 'audit') {
    $scheme = strtolower((string) parse_url($lead['site_url'], PHP_URL_SCHEME));
    if (!filter_var($lead['site_url'], FILTER_VALIDATE_URL) || !in_array($scheme, ['http', 'https'], true) || !$lead['consent']) {
        out(422, ['ok' => false, 'error' => 'invalid']);
    }
}

try {
    if (too_many('lead', 5, 3600)) out(429, ['ok' => false, 'error' => 'rate']);
    note_attempt('lead');

    $t = now();
    db()->prepare('INSERT INTO leads (created_at, updated_at, source, lang, name, email, phone, services, budget, project, estimate, details, message, status, notes, ip_hash, user_agent, company, country, deadline, site_url, objective, consent_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([$t, $t, $lead['source'], $lead['lang'], $lead['name'], $lead['email'], $lead['phone'], $lead['services'],
            $lead['budget'], $lead['project'], $lead['estimate'], $lead['details'], $lead['message'], 'nou', '',
            ip_hash(), clip($_SERVER['HTTP_USER_AGENT'] ?? '', 255),
            $lead['company'], $lead['country'], $lead['deadline'], $lead['site_url'], $lead['objective'], $lead['consent'] ? $t : null]);
    $id = (int) db()->lastInsertId();
    log_activity($id, 'created', 'Cerere nouă: ' . (SOURCES[$lead['source']] ?? $lead['source']));
} catch (Throwable $e) {
    error_log('webshft lead: ' . $e->getMessage());
    out(500, ['ok' => false, 'error' => 'server']);
}

// notificare pe email (dacă nu merge, cererea rămâne oricum salvată în CRM)
$cfg = config();
if (!empty($cfg['notify'])) {
    $host = $_SERVER['HTTP_HOST'] ?? 'webshft.online';
    $kind = SOURCES[$lead['source']] ?? 'Formular';
    $lines = array_filter([
        "Cerere nouă #$id ($kind)",
        '',
        "Nume: {$lead['name']}",
        "Email: {$lead['email']}",
        $lead['phone'] ? "Telefon: {$lead['phone']}" : null,
        $lead['company'] ? "Firmă: {$lead['company']}" : null,
        $lead['country'] ? "Țară: {$lead['country']}" : null,
        $lead['site_url'] ? "Site: {$lead['site_url']}" : null,
        $lead['objective'] ? "Obiectiv: {$lead['objective']}" : null,
        $lead['deadline'] ? "Termen: {$lead['deadline']}" : null,
        $lead['services'] ? "Servicii: {$lead['services']}" : null,
        $lead['budget'] ? "Buget: {$lead['budget']}" : null,
        $lead['project'] ? "Proiect: {$lead['project']}" : null,
        $lead['estimate'] ? "Estimare: {$lead['estimate']}" : null,
        $lead['details'] ? "\n{$lead['details']}" : null,
        $lead['message'] ? "\nMesaj:\n{$lead['message']}" : null,
        '',
        "Deschide în CRM: https://$host/admin/?id=$id",
    ], fn ($l) => $l !== null);
    $from = $cfg['mail_from'] ?? ('no-reply@' . $host);
    $subject = '=?UTF-8?B?' . base64_encode("webshft: cerere nouă de la {$lead['name']}") . '?=';
    $headers = implode("\r\n", [
        "From: webshft <$from>",
        'Reply-To: ' . str_replace(["\r", "\n"], '', $lead['email']),
        'Content-Type: text/plain; charset=UTF-8',
    ]);
    @mail($cfg['notify'], $subject, implode("\n", $lines), $headers);
}

out(200, ['ok' => true, 'id' => $id]);
