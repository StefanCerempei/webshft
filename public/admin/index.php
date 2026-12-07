<?php
// Mini-CRM webshft: https://webshft.online/admin/
// Vezi cererile venite de pe site, schimbi statusul, scrii notițe, exporți în CSV.
declare(strict_types=1);
require __DIR__ . '/../api/lib/app.php';

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data:; form-action 'self'; frame-ancestors 'none'");

$https = ($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off';
session_name('wsadmin');
session_set_cookie_params(['lifetime' => 0, 'path' => '/admin/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
session_start();

$cfg = config();
$TZ = new DateTimeZone('Europe/Bucharest');
function local(string $utc): string
{
    global $TZ;
    return (new DateTimeImmutable($utc, new DateTimeZone('UTC')))->setTimezone($TZ)->format('d.m.Y H:i');
}
function csrf(): string
{
    return $_SESSION['csrf'] ??= bin2hex(random_bytes(16));
}
function check_csrf(): void
{
    if (!hash_equals($_SESSION['csrf'] ?? '', (string) ($_POST['csrf'] ?? ''))) {
        http_response_code(400);
        exit('Sesiune expirată. Reîncarcă pagina.');
    }
}
function go(string $to = './'): never
{
    header("Location: $to");
    exit;
}

// ---------- autentificare ----------
$action = $_POST['action'] ?? '';
$error = '';
if ($action === 'login') {
    check_csrf();
    if (too_many('login', 8, 900)) {
        $error = 'Prea multe încercări. Mai încearcă peste 15 minute.';
    } else {
        $okUser = hash_equals((string) $cfg['admin']['user'], (string) ($_POST['user'] ?? ''));
        $okPass = hash_equals((string) $cfg['admin']['pass'], (string) ($_POST['pass'] ?? ''));
        if ($okUser && $okPass) {
            session_regenerate_id(true);
            $_SESSION['admin'] = true;
            go('./' . (isset($_GET['id']) ? '?id=' . (int) $_GET['id'] : ''));
        }
        note_attempt('login');
        $error = 'Utilizator sau parolă greșită.';
    }
}
if (isset($_GET['logout'])) {
    $_SESSION = [];
    session_destroy();
    go();
}

$logged = !empty($_SESSION['admin']);

// ---------- acțiuni ----------
if ($logged && $action === 'save') {
    check_csrf();
    $id = (int) ($_POST['id'] ?? 0);
    $status = array_key_exists($_POST['status'] ?? '', STATUSES) ? $_POST['status'] : 'nou';
    db()->prepare('UPDATE leads SET status = ?, notes = ?, updated_at = ? WHERE id = ?')
        ->execute([$status, clip($_POST['notes'] ?? '', 10000), now(), $id]);
    go("./?id=$id&saved=1");
}
if ($logged && $action === 'delete') {
    check_csrf();
    db()->prepare('DELETE FROM leads WHERE id = ?')->execute([(int) ($_POST['id'] ?? 0)]);
    go('./?deleted=1');
}
if ($logged && isset($_GET['export'])) {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="webshft-cereri-' . date('Y-m-d') . '.csv"');
    $out = fopen('php://output', 'w');
    fwrite($out, "\xEF\xBB\xBF");
    $cols = ['id', 'created_at', 'source', 'lang', 'name', 'email', 'phone', 'services', 'budget', 'project', 'estimate', 'details', 'message', 'status', 'notes'];
    fputcsv($out, $cols);
    foreach (db()->query('SELECT ' . implode(',', $cols) . ' FROM leads ORDER BY id DESC') as $r) fputcsv($out, $r);
    exit;
}

// ---------- pagini ----------
function layout(string $title, string $body): never
{
    ?><!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title><?= h($title) ?> · webshft CRM</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<style>
:root{--bg:#0a0a0a;--bg2:#141414;--bg3:#1c1c1c;--line:#2a2a2a;--ink:#f2f2ee;--muted:#9a9a94;--acc:#c6ff3d;--red:#ff5c5c}
*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
header{border-bottom:1px solid var(--line);position:sticky;top:0;background:rgba(10,10,10,.9);backdrop-filter:blur(8px);z-index:5}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;gap:16px}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.15rem;text-decoration:none}
.brand i{color:var(--acc);font-style:italic}.brand small{color:var(--muted);font-weight:500;font-size:.8rem;margin-left:4px}
.top-links{display:flex;gap:16px;font-size:.9rem;color:var(--muted)}
.top-links a{text-decoration:none}.top-links a:hover{color:var(--acc)}
main{padding:32px 0 60px}
h1{font-size:1.6rem;letter-spacing:-.02em;margin-bottom:18px}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
.tabs a{text-decoration:none;padding:7px 14px;border:1px solid var(--line);border-radius:999px;font-size:.88rem;color:var(--muted)}
.tabs a b{color:var(--ink);margin-left:6px}
.tabs a.on{border-color:var(--acc);color:var(--acc)}
.bar{display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap}
input,select,textarea{background:var(--bg2);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font:inherit;width:100%}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--acc)}
.bar input{flex:1;min-width:200px;width:auto}
.btn{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:10px 18px;font:inherit;font-weight:600;cursor:pointer;text-decoration:none;background:var(--acc);color:#0a0a0a;white-space:nowrap}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn.ghost:hover{border-color:var(--acc)}
.btn.danger{background:transparent;color:var(--red);border:1px solid rgba(255,92,92,.4)}
table{width:100%;border-collapse:collapse;background:var(--bg2);border:1px solid var(--line);border-radius:14px;overflow:hidden}
th,td{text-align:left;padding:12px 14px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:600}
tr:last-child td{border-bottom:0}
tbody tr{cursor:pointer}tbody tr:hover{background:var(--bg3)}
td a.name{font-weight:600;text-decoration:none}
.sub{color:var(--muted);font-size:.85rem}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:.78rem;font-weight:600;border:1px solid var(--line);white-space:nowrap}
.s-nou{color:#0a0a0a;background:var(--acc);border-color:var(--acc)}
.s-contactat{color:#7ab8ff;border-color:rgba(122,184,255,.4)}
.s-oferta{color:#ffd23d;border-color:rgba(255,210,61,.4)}
.s-castigat{color:#4ade80;border-color:rgba(74,222,128,.4)}
.s-pierdut{color:var(--muted)}
.empty{padding:48px;text-align:center;color:var(--muted);background:var(--bg2);border:1px dashed var(--line);border-radius:14px}
.grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:20px}
.card{background:var(--bg2);border:1px solid var(--line);border-radius:16px;padding:22px}
.card h2{font-size:.75rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:14px}
dl{display:grid;grid-template-columns:140px 1fr;gap:10px 16px}
dt{color:var(--muted);font-size:.88rem}dd{word-break:break-word}
pre{white-space:pre-wrap;font:inherit;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:14px;margin-top:6px}
.quick{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}
.stack{display:grid;gap:12px}
label span{display:block;font-size:.8rem;color:var(--muted);margin-bottom:6px}
.flash{padding:10px 14px;border-radius:10px;background:rgba(198,255,61,.1);border:1px solid rgba(198,255,61,.3);color:var(--acc);margin-bottom:16px}
.err{background:rgba(255,92,92,.1);border-color:rgba(255,92,92,.35);color:var(--red)}
.login{max-width:380px;margin:12vh auto 0}
.back{display:inline-block;color:var(--muted);text-decoration:none;margin-bottom:14px}.back:hover{color:var(--acc)}
@media (max-width:820px){.grid{grid-template-columns:1fr}.hide-m{display:none}dl{grid-template-columns:1fr}dt{margin-top:6px}}
</style>
</head>
<body>
<?= $body ?>
</body>
</html><?php
    exit;
}

function head_bar(): string
{
    return '<header><div class="wrap"><a class="brand" href="./"><img src="/favicon.svg" width="26" height="26" alt=""><span>web<i>shft</i></span><small>CRM</small></a>'
        . '<nav class="top-links"><a href="/" target="_blank">Site ↗</a><a href="?export=csv">Export CSV</a><a href="?logout=1">Ieșire</a></nav></div></header>';
}

if (!$logged) {
    ob_start(); ?>
    <main class="wrap"><form class="card login stack" method="post">
        <a class="brand" href="/"><img src="/favicon.svg" width="30" height="30" alt=""><span>web<i>shft</i></span><small>CRM</small></a>
        <?php if ($error): ?><div class="flash err"><?= h($error) ?></div><?php endif; ?>
        <input type="hidden" name="action" value="login"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>">
        <label><span>Utilizator</span><input name="user" autocomplete="username" required autofocus></label>
        <label><span>Parolă</span><input name="pass" type="password" autocomplete="current-password" required></label>
        <button class="btn">Intră</button>
    </form></main>
    <?php layout('Autentificare', ob_get_clean());
}

// ---------- detaliu cerere ----------
if (isset($_GET['id'])) {
    $q = db()->prepare('SELECT * FROM leads WHERE id = ?');
    $q->execute([(int) $_GET['id']]);
    $l = $q->fetch();
    if (!$l) go();
    $phoneDigits = preg_replace('/\D+/', '', $l['phone']);
    $rows = [
        'Primită' => local($l['created_at']),
        'Sursă' => ($l['source'] === 'oferta' ? 'Calculator de preț' : 'Formular de contact') . ' · ' . strtoupper($l['lang']),
        'Email' => '<a href="mailto:' . h($l['email']) . '">' . h($l['email']) . '</a>',
        'Telefon' => $l['phone'] ? '<a href="tel:' . h($l['phone']) . '">' . h($l['phone']) . '</a>' : '—',
        'Servicii' => h($l['services']) ?: '—',
        'Buget' => h($l['budget']) ?: '—',
        'Proiect' => h($l['project']) ?: '—',
        'Estimare' => h($l['estimate']) ?: '—',
    ];
    ob_start(); ?>
    <?= head_bar() ?>
    <main class="wrap">
        <a class="back" href="./">← Toate cererile</a>
        <?php if (isset($_GET['saved'])): ?><div class="flash">Salvat.</div><?php endif; ?>
        <h1>#<?= (int) $l['id'] ?> · <?= h($l['name']) ?> <span class="badge s-<?= h($l['status']) ?>"><?= h(STATUSES[$l['status']] ?? $l['status']) ?></span></h1>
        <div class="grid">
            <section class="card">
                <h2>Cerere</h2>
                <dl><?php foreach ($rows as $k => $v): ?><dt><?= h($k) ?></dt><dd><?= $v ?></dd><?php endforeach; ?></dl>
                <?php if ($l['details']): ?><h2 style="margin-top:20px">Configurație</h2><pre><?= h($l['details']) ?></pre><?php endif; ?>
                <?php if ($l['message']): ?><h2 style="margin-top:20px">Mesaj</h2><pre><?= h($l['message']) ?></pre><?php endif; ?>
                <div class="quick">
                    <a class="btn" href="mailto:<?= h($l['email']) ?>?subject=<?= rawurlencode('webshft: cererea ta') ?>">Răspunde pe email</a>
                    <?php if ($phoneDigits): ?>
                        <a class="btn ghost" href="tel:<?= h($l['phone']) ?>">Sună</a>
                        <a class="btn ghost" href="https://wa.me/<?= h($phoneDigits) ?>" target="_blank" rel="noopener">WhatsApp</a>
                    <?php endif; ?>
                </div>
            </section>
            <section class="stack">
                <form class="card stack" method="post">
                    <h2>Status și notițe</h2>
                    <input type="hidden" name="action" value="save"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="id" value="<?= (int) $l['id'] ?>">
                    <label><span>Status</span><select name="status">
                        <?php foreach (STATUSES as $k => $v): ?><option value="<?= h($k) ?>" <?= $k === $l['status'] ? 'selected' : '' ?>><?= h($v) ?></option><?php endforeach; ?>
                    </select></label>
                    <label><span>Notițe (doar pentru tine)</span><textarea name="notes" rows="8"><?= h($l['notes']) ?></textarea></label>
                    <button class="btn">Salvează</button>
                    <p class="sub">Ultima modificare: <?= h(local($l['updated_at'])) ?></p>
                </form>
                <form method="post" onsubmit="return confirm('Ștergi definitiv cererea #<?= (int) $l['id'] ?>?')">
                    <input type="hidden" name="action" value="delete"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="id" value="<?= (int) $l['id'] ?>">
                    <button class="btn danger">Șterge cererea</button>
                </form>
            </section>
        </div>
    </main>
    <?php layout('#' . $l['id'] . ' ' . $l['name'], ob_get_clean());
}

// ---------- lista ----------
$st = array_key_exists($_GET['s'] ?? '', STATUSES) ? $_GET['s'] : '';
$search = clip($_GET['q'] ?? '', 100);
$counts = array_fill_keys(array_keys(STATUSES), 0);
foreach (db()->query('SELECT status, COUNT(*) n FROM leads GROUP BY status') as $r) $counts[$r['status']] = (int) $r['n'];
$total = array_sum($counts);

$where = [];
$args = [];
if ($st) { $where[] = 'status = ?'; $args[] = $st; }
if ($search !== '') {
    $where[] = '(name LIKE ? OR email LIKE ? OR phone LIKE ? OR message LIKE ? OR project LIKE ?)';
    array_push($args, ...array_fill(0, 5, '%' . $search . '%'));
}
$q = db()->prepare('SELECT id, created_at, source, name, email, phone, services, project, estimate, budget, status FROM leads'
    . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY id DESC LIMIT 500');
$q->execute($args);
$leads = $q->fetchAll();
$link = fn (string $s) => './?' . http_build_query(array_filter(['s' => $s, 'q' => $search]));

ob_start(); ?>
<?= head_bar() ?>
<main class="wrap">
    <?php if (isset($_GET['deleted'])): ?><div class="flash">Cererea a fost ștearsă.</div><?php endif; ?>
    <h1>Cereri</h1>
    <nav class="tabs">
        <a href="<?= h($link('')) ?>" class="<?= $st === '' ? 'on' : '' ?>">Toate<b><?= $total ?></b></a>
        <?php foreach (STATUSES as $k => $v): ?><a href="<?= h($link($k)) ?>" class="<?= $st === $k ? 'on' : '' ?>"><?= h($v) ?><b><?= $counts[$k] ?></b></a><?php endforeach; ?>
    </nav>
    <form class="bar" method="get">
        <?php if ($st): ?><input type="hidden" name="s" value="<?= h($st) ?>"><?php endif; ?>
        <input name="q" value="<?= h($search) ?>" placeholder="Caută după nume, email, telefon, mesaj…">
        <button class="btn ghost">Caută</button>
    </form>
    <?php if (!$leads): ?>
        <div class="empty"><?= $total ? 'Nicio cerere pentru filtrul ales.' : 'Încă nu ai cereri. Când cineva completează un formular pe site, apare aici.' ?></div>
    <?php else: ?>
    <table>
        <thead><tr><th>Data</th><th>Client</th><th class="hide-m">Ce vrea</th><th class="hide-m">Estimare / buget</th><th>Status</th></tr></thead>
        <tbody>
        <?php foreach ($leads as $l): ?>
            <tr onclick="location.href='?id=<?= (int) $l['id'] ?>'">
                <td class="sub"><?= h(local($l['created_at'])) ?><br>#<?= (int) $l['id'] ?></td>
                <td><a class="name" href="?id=<?= (int) $l['id'] ?>"><?= h($l['name']) ?></a><div class="sub"><?= h($l['email']) ?><?= $l['phone'] ? ' · ' . h($l['phone']) : '' ?></div></td>
                <td class="hide-m"><?= h($l['project'] ?: $l['services']) ?: '—' ?><div class="sub"><?= $l['source'] === 'oferta' ? 'Calculator' : 'Contact' ?></div></td>
                <td class="hide-m"><?= h($l['estimate'] ?: $l['budget']) ?: '—' ?></td>
                <td><span class="badge s-<?= h($l['status']) ?>"><?= h(STATUSES[$l['status']] ?? $l['status']) ?></span></td>
            </tr>
        <?php endforeach; ?>
        </tbody>
    </table>
    <?php endif; ?>
</main>
<?php layout('Cereri', ob_get_clean());
