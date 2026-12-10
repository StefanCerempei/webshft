<?php
// Cod comun pentru paginile CRM-ului (index.php) și API-ul lui (api.php). Nu se accesează direct (vezi .htaccess).
declare(strict_types=1);
require __DIR__ . '/../api/lib/app.php';

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; img-src 'self' data:; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");

$https = ($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off';
session_name('wsadmin');
session_set_cookie_params(['lifetime' => 60 * 60 * 24 * 30, 'path' => '/admin/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Lax']);
session_start();

const TZ = 'Europe/Bucharest';
const OPEN_STATUSES = ['nou', 'contactat', 'oferta'];

function local(?string $utc, string $fmt = 'd.m.Y H:i'): string
{
    if (!$utc) return '';
    return (new DateTimeImmutable($utc, new DateTimeZone('UTC')))->setTimezone(new DateTimeZone(TZ))->format($fmt);
}

// „acum 5 min”, „ieri”, „acum 3 zile”
function ago(?string $utc): string
{
    if (!$utc) return '';
    $s = time() - (new DateTimeImmutable($utc, new DateTimeZone('UTC')))->getTimestamp();
    if ($s < 60) return 'acum';
    if ($s < 3600) return 'acum ' . intdiv($s, 60) . ' min';
    if ($s < 86400) return 'acum ' . intdiv($s, 3600) . ' h';
    $d = intdiv($s, 86400);
    return $d === 1 ? 'ieri' : ($d < 30 ? "acum $d zile" : local($utc, 'd.m.Y'));
}

function today(): string
{
    return (new DateTimeImmutable('now', new DateTimeZone(TZ)))->format('Y-m-d');
}

function eur(int|float|null $n): string
{
    return '€' . number_format((float) $n, 0, ',', '.');
}

// valoarea unei cereri: cea setată de tine sau, dacă lipsește, estimarea din calculator
function lead_value(array $l): int
{
    return $l['deal_value'] !== null && $l['deal_value'] !== '' ? (int) $l['deal_value'] : euros($l['estimate'] ?? '');
}

function csrf(): string
{
    return $_SESSION['csrf'] ??= bin2hex(random_bytes(16));
}

function check_csrf(): void
{
    $t = (string) ($_POST['csrf'] ?? $_SERVER['HTTP_X_CSRF'] ?? '');
    if (!hash_equals($_SESSION['csrf'] ?? '', $t)) {
        http_response_code(400);
        exit('Sesiune expirată. Reîncarcă pagina.');
    }
}

function go(string $to = './'): never
{
    header("Location: $to");
    exit;
}

function logged(): bool
{
    return !empty($_SESSION['admin']);
}

function asset(string $file): string
{
    return $file . '?v=' . @filemtime(__DIR__ . '/' . $file);
}

function icon(string $n, int $s = 20): string
{
    $p = [
        'home' => '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
        'list' => '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
        'board' => '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
        'plus' => '<path d="M12 5v14M5 12h14"/>',
        'download' => '<path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16"/>',
        'external' => '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
        'logout' => '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h10"/>',
        'refresh' => '<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
        'menu' => '<path d="M4 8h16M4 16h16"/>',
        'close' => '<path d="M6 6l12 12M18 6L6 18"/>',
        'phone' => '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1"/>',
        'mail' => '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
        'wa' => '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z"/>',
        'copy' => '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
        'calendar' => '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
        'search' => '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
        'chev-l' => '<path d="M15 6l-6 6 6 6"/>',
        'chev-r' => '<path d="M9 6l6 6-6 6"/>',
        'trash' => '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
        'bolt' => '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
        'euro' => '<path d="M18 7a7 7 0 1 0 0 10M4 10h10M4 14h10"/>',
        'trophy' => '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
        'clock' => '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        'check' => '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
        'users' => '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3a6.5 6.5 0 0 1 3.5 5.7"/>',
        'receipt' => '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3"/>',
        'chart' => '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    ][$n] ?? '';
    return '<svg class="i" width="' . $s . '" height="' . $s . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $p . '</svg>';
}

function badge(string $status): string
{
    return '<span class="badge s-' . h($status) . '"><i></i>' . h(STATUSES[$status] ?? $status) . '</span>';
}

function initials(string $name): string
{
    $parts = preg_split('/\s+/', trim($name)) ?: [];
    $i = mb_strtoupper(mb_substr($parts[0] ?? '?', 0, 1) . mb_substr($parts[1] ?? '', 0, 1));
    return h($i ?: '?');
}

function avatar(string $name): string
{
    $hue = crc32($name) % 360;
    return '<span class="av" style="--h:' . $hue . '">' . initials($name) . '</span>';
}

function new_count(): int
{
    return (int) db()->query("SELECT COUNT(*) FROM leads WHERE status = 'nou'")->fetchColumn();
}

// Pagina completă: meniu lateral (desktop), bară de sus, meniu pe tot ecranul (telefon)
function layout(string $title, string $active, string $body, string $heading = ''): never
{
    $new = new_count();
    $maxId = (int) db()->query('SELECT COALESCE(MAX(id), 0) FROM leads')->fetchColumn();
    $tasks = function_exists('open_tasks_due') ? open_tasks_due() : 0;
    $nav = [
        'home' => ['./', 'Panou', 'home'],
        'tasks' => ['./?p=tasks', 'Taskuri', 'check'],
        'leads' => ['./?p=leads', 'Leads', 'list'],
        'board' => ['./?p=board', 'Pipeline', 'board'],
        'clients' => ['./?p=clients', 'Clienți', 'users'],
        'orders' => ['./?p=orders', 'Comenzi', 'receipt'],
        'revenue' => ['./?p=revenue', 'Venituri', 'chart'],
        'new' => ['./?p=new', 'Adaugă lead', 'plus'],
    ];
    $links = '';
    $big = '';
    $n = 0;
    foreach ($nav as $k => [$href, $label, $ic]) {
        $on = $k === $active ? ' on' : '';
        $count = $k === 'leads' && $new ? '<b class="count js-new">' . $new . '</b>' : ($k === 'tasks' && $tasks ? '<b class="count warn-bg">' . $tasks . '</b>' : '');
        $links .= '<a class="nav-a' . $on . '" href="' . $href . '">' . icon($ic) . '<span>' . $label . '</span>' . $count . '</a>';
        $big .= '<a class="mm-a' . $on . '" href="' . $href . '"><small>' . str_pad((string) (++$n), 2, '0', STR_PAD_LEFT) . '</small>' . $label . $count . '</a>';
    }
    $title = ($new ? "($new) " : '') . $title;
    ?><!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0a0a0a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="webshft CRM">
<title><?= h($title) ?> · webshft CRM</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
<link rel="preload" href="fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="<?= asset('fonts.css') ?>">
<link rel="stylesheet" href="<?= asset('admin.css') ?>">
<script src="<?= asset('admin.js') ?>" defer></script>
</head>
<body data-csrf="<?= h(csrf()) ?>" data-max-id="<?= $maxId ?>">
<div class="glow" aria-hidden="true"></div>
<aside class="side">
    <a class="brand" href="./"><img src="/favicon.svg" width="30" height="30" alt=""><span>web<i>shft</i></span><small>CRM</small></a>
    <nav class="side-nav"><?= $links ?></nav>
    <div class="side-foot">
        <a class="nav-a" href="?export=csv"><?= icon('download') ?><span>Export CSV</span></a>
        <a class="nav-a" href="/" target="_blank" rel="noopener"><?= icon('external') ?><span>Deschide site-ul</span></a>
        <a class="nav-a" href="?logout=1"><?= icon('logout') ?><span>Ieșire</span></a>
    </div>
</aside>
<div class="ptr" aria-hidden="true"><span><?= icon('refresh', 18) ?></span></div>
<div class="app">
    <header class="top">
        <a class="brand brand-m" href="./"><img src="/favicon.svg" width="28" height="28" alt=""><span>web<i>shft</i></span></a>
        <h1 class="top-title"><?= $heading ?: h(preg_replace('/^\(\d+\) /', '', $title)) ?></h1>
        <div class="top-actions">
            <form class="top-search" action="./" method="get"><input type="hidden" name="p" value="leads"><?= icon('search', 18) ?><input name="q" placeholder="Caută în leads…" aria-label="Caută"></form>
            <button class="icon-btn js-refresh" type="button" aria-label="Reîmprospătează"><?= icon('refresh') ?></button>
            <a class="btn ghost btn-sm hide-m" href="./?p=new"><?= icon('plus', 18) ?>Lead</a>
            <a class="btn btn-sm hide-m" href="./?p=order_new"><?= icon('receipt', 18) ?>Comandă nouă</a>
            <button class="icon-btn burger js-menu" type="button" aria-label="Meniu" aria-expanded="false"><?= icon('menu', 22) ?></button>
        </div>
    </header>
    <main class="content"><?= $body ?></main>
</div>
<div class="mm" id="mm" role="dialog" aria-modal="true" aria-label="Meniu" hidden>
    <div class="mm-top">
        <a class="brand" href="./"><img src="/favicon.svg" width="30" height="30" alt=""><span>web<i>shft</i></span><small>CRM</small></a>
        <button class="icon-btn js-menu-close" type="button" aria-label="Închide meniul"><?= icon('close', 24) ?></button>
    </div>
    <nav class="mm-nav"><?= $big ?></nav>
    <div class="mm-foot">
        <a href="?export=csv"><?= icon('download', 18) ?>Export CSV</a>
        <a href="/" target="_blank" rel="noopener"><?= icon('external', 18) ?>Site</a>
        <a href="?logout=1"><?= icon('logout', 18) ?>Ieșire</a>
    </div>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html><?php
    exit;
}
