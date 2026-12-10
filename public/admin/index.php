<?php
// Mini-CRM webshft: https://webshft.online/admin/
// Panou cu statistici, lista cererilor, pipeline (Kanban), detaliu cu istoric, adăugare manuală, export CSV.
declare(strict_types=1);
require __DIR__ . '/lib.php';

$cfg = config();
$action = $_POST['action'] ?? '';

// ---------- autentificare ----------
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
            $next = (string) ($_POST['next'] ?? '');
            go(preg_match('#^\./\?[\w=&%-]*$#', $next) ? $next : './');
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

if (!logged()) {
    $next = './' . (!empty($_SERVER['QUERY_STRING']) ? '?' . $_SERVER['QUERY_STRING'] : '');
    ?><!doctype html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="#0a0a0a"><title>Autentificare · webshft CRM</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="manifest.webmanifest">
<link rel="stylesheet" href="<?= asset('fonts.css') ?>"><link rel="stylesheet" href="<?= asset('admin.css') ?>"></head>
<body class="login-page"><div class="glow" aria-hidden="true"></div>
<form class="login card" method="post">
    <img src="/favicon.svg" width="56" height="56" alt="" class="login-logo">
    <h1>web<i>shft</i> <span>CRM</span></h1>
    <p class="muted">Intră ca să vezi cererile de pe site.</p>
    <?php if ($error): ?><div class="flash err"><?= h($error) ?></div><?php endif; ?>
    <input type="hidden" name="action" value="login"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="next" value="<?= h($next) ?>">
    <label class="fl"><span>Utilizator</span><input name="user" autocomplete="username" required autofocus></label>
    <label class="fl"><span>Parolă</span><input name="pass" type="password" autocomplete="current-password" required></label>
    <button class="btn btn-lg">Intră <?= icon('chev-r', 18) ?></button>
</form></body></html><?php
    exit;
}

// ---------- acțiuni (formulare) ----------
if ($action === 'save') {
    check_csrf();
    $id = (int) ($_POST['id'] ?? 0);
    $q = db()->prepare('SELECT * FROM leads WHERE id = ?');
    $q->execute([$id]);
    $old = $q->fetch();
    if (!$old) go();
    $status = array_key_exists($_POST['status'] ?? '', STATUSES) ? $_POST['status'] : $old['status'];
    $value = trim((string) ($_POST['deal_value'] ?? ''));
    $value = $value === '' ? null : max(0, (int) preg_replace('/\D/', '', $value));
    $follow = preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($_POST['follow_up'] ?? '')) ? $_POST['follow_up'] : null;
    $notes = clip($_POST['notes'] ?? '', 10000);
    db()->prepare('UPDATE leads SET status = ?, deal_value = ?, follow_up = ?, notes = ?, updated_at = ? WHERE id = ?')
        ->execute([$status, $value, $follow, $notes, now(), $id]);
    if ($status !== $old['status']) log_activity($id, 'status', STATUSES[$old['status']] . ' → ' . STATUSES[$status]);
    if ((string) $value !== (string) ($old['deal_value'] ?? '')) log_activity($id, 'value', $value === null ? 'Valoare ștearsă' : 'Valoare: ' . eur($value));
    if ($follow !== $old['follow_up']) log_activity($id, 'follow', $follow ? 'Revino pe ' . date('d.m.Y', strtotime($follow)) : 'Reamintire ștearsă');
    if ($notes !== (string) $old['notes']) log_activity($id, 'notes', 'Notițe actualizate');
    go("./?id=$id&saved=1");
}
if ($action === 'note') {
    check_csrf();
    $id = (int) ($_POST['id'] ?? 0);
    $text = clip($_POST['text'] ?? '', 2000);
    if ($text !== '') log_activity($id, 'note', $text);
    go("./?id=$id#istoric");
}
if ($action === 'delete') {
    check_csrf();
    $id = (int) ($_POST['id'] ?? 0);
    db()->prepare('DELETE FROM leads WHERE id = ?')->execute([$id]);
    db()->prepare('DELETE FROM activity WHERE lead_id = ?')->execute([$id]);
    go('./?p=leads&deleted=1');
}
if ($action === 'create') {
    check_csrf();
    $name = clip($_POST['name'] ?? '', 120);
    if ($name === '') go('./?p=new&err=1');
    $t = now();
    $value = trim((string) ($_POST['deal_value'] ?? ''));
    db()->prepare('INSERT INTO leads (created_at, updated_at, source, lang, name, email, phone, services, budget, project, estimate, details, message, status, notes, ip_hash, user_agent, deal_value, follow_up, seen_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([$t, $t, 'manual', ($_POST['lang'] ?? 'ro') === 'en' ? 'en' : 'ro', $name, clip($_POST['email'] ?? '', 190), clip($_POST['phone'] ?? '', 40),
            '', '', clip($_POST['project'] ?? '', 160), '', '', clip($_POST['message'] ?? '', 5000),
            array_key_exists($_POST['status'] ?? '', STATUSES) ? $_POST['status'] : 'contactat', '', '', '',
            $value === '' ? null : (int) preg_replace('/\D/', '', $value),
            preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($_POST['follow_up'] ?? '')) ? $_POST['follow_up'] : null, $t]);
    $id = (int) db()->lastInsertId();
    log_activity($id, 'created', 'Adăugată manual');
    go("./?id=$id");
}
if (isset($_GET['export'])) {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="webshft-cereri-' . date('Y-m-d') . '.csv"');
    $out = fopen('php://output', 'w');
    fwrite($out, "\xEF\xBB\xBF");
    $cols = ['id', 'created_at', 'source', 'lang', 'name', 'email', 'phone', 'company', 'country', 'site_url', 'objective', 'services', 'budget', 'project', 'deadline', 'estimate', 'deal_value', 'status', 'follow_up', 'consent_at', 'details', 'message', 'notes'];
    fputcsv($out, $cols);
    foreach (db()->query('SELECT ' . implode(',', $cols) . ' FROM leads ORDER BY id DESC') as $r) {
        $r['created_at'] = local($r['created_at']);
        $r['status'] = STATUSES[$r['status']] ?? $r['status'];
        fputcsv($out, $r);
    }
    exit;
}

$page = $_GET['p'] ?? 'home';
if (isset($_GET['id'])) $page = 'lead';

// taskuri, clienți, comenzi, venituri (acțiuni + pagini)
require __DIR__ . '/pages.php';

// ---------- detaliu cerere ----------
if ($page === 'lead') {
    $id = (int) $_GET['id'];
    $q = db()->prepare('SELECT * FROM leads WHERE id = ?');
    $q->execute([$id]);
    $l = $q->fetch();
    if (!$l) go('./?p=leads');
    if (!$l['seen_at']) db()->prepare('UPDATE leads SET seen_at = ? WHERE id = ?')->execute([now(), $id]);
    $prev = db()->prepare('SELECT MIN(id) FROM leads WHERE id > ?'); $prev->execute([$id]); $prev = $prev->fetchColumn();
    $next = db()->prepare('SELECT MAX(id) FROM leads WHERE id < ?'); $next->execute([$id]); $next = $next->fetchColumn();
    $acts = db()->prepare('SELECT * FROM activity WHERE lead_id = ? ORDER BY id DESC'); $acts->execute([$id]); $acts = $acts->fetchAll();
    $digits = preg_replace('/\D+/', '', $l['phone']);
    $value = lead_value($l);
    $overdue = $l['follow_up'] && $l['follow_up'] <= today() && in_array($l['status'], OPEN_STATUSES, true);
    $info = array_filter([
        'Email' => $l['email'] ? '<a href="mailto:' . h($l['email']) . '">' . h($l['email']) . '</a> <button class="copy js-copy" type="button" data-copy="' . h($l['email']) . '" aria-label="Copiază emailul">' . icon('copy', 15) . '</button>' : null,
        'Telefon' => $l['phone'] ? '<a href="tel:' . h($l['phone']) . '">' . h($l['phone']) . '</a> <button class="copy js-copy" type="button" data-copy="' . h($l['phone']) . '" aria-label="Copiază telefonul">' . icon('copy', 15) . '</button>' : null,
        'Firmă' => ($l['company'] ?? '') !== '' ? h($l['company']) : null,
        'Țară' => ($l['country'] ?? '') !== '' ? h($l['country']) : null,
        'Site' => ($l['site_url'] ?? '') !== '' ? '<a href="' . h($l['site_url']) . '" target="_blank" rel="noopener noreferrer nofollow">' . h($l['site_url']) . '</a>' : null,
        'Obiectiv' => ($l['objective'] ?? '') !== '' ? h($l['objective']) : null,
        'Servicii' => $l['services'] ? h($l['services']) : null,
        'Buget' => $l['budget'] ? h($l['budget']) : null,
        'Proiect' => $l['project'] ? h($l['project']) : null,
        'Termen' => ($l['deadline'] ?? '') !== '' ? h($l['deadline']) : null,
        'Estimare' => $l['estimate'] ? h($l['estimate']) : null,
        'Acord GDPR' => !empty($l['consent_at']) ? h(local($l['consent_at'])) : null,
        'Sursă' => h(SOURCES[$l['source']] ?? $l['source']) . ' · ' . strtoupper(h($l['lang'])),
        'Primită' => h(local($l['created_at'])) . ' <span class="muted">(' . h(ago($l['created_at'])) . ')</span>',
    ]);
    $linked = !empty($l['client_id']) ? client((int) $l['client_id']) : null;
    $actIcon = ['created' => 'bolt', 'status' => 'board', 'value' => 'euro', 'follow' => 'calendar', 'notes' => 'list', 'note' => 'list'];
    ob_start(); ?>
    <div class="lead-head">
        <a class="back" href="./?p=leads"><?= icon('chev-l', 18) ?>Cereri</a>
        <div class="pn">
            <?php if ($prev): ?><a class="icon-btn" href="?id=<?= (int) $prev ?>" aria-label="Cererea mai nouă"><?= icon('chev-l') ?></a><?php endif; ?>
            <?php if ($next): ?><a class="icon-btn" href="?id=<?= (int) $next ?>" aria-label="Cererea mai veche"><?= icon('chev-r') ?></a><?php endif; ?>
        </div>
    </div>
    <?php if (isset($_GET['saved'])): ?><div class="flash">Modificările au fost salvate.</div><?php endif; ?>
    <section class="hero card">
        <?= avatar($l['name']) ?>
        <div class="hero-main">
            <span class="kicker">Cererea #<?= (int) $l['id'] ?> · <?= h(SOURCES[$l['source']] ?? '') ?></span>
            <h2><?= h($l['name']) ?></h2>
            <div class="hero-tags"><?= badge($l['status']) ?><?php if ($value): ?><span class="chip"><?= icon('euro', 14) ?><?= eur($value) ?></span><?php endif; ?><?php if ($l['follow_up']): ?><span class="chip<?= $overdue ? ' warn' : '' ?>"><?= icon('calendar', 14) ?>Revino <?= h(date('d.m', strtotime($l['follow_up']))) ?></span><?php endif; ?></div>
        </div>
        <div class="quick">
            <a class="btn" href="./?p=order_new&lead=<?= (int) $l['id'] ?>"><?= icon('receipt', 18) ?>Creează comandă</a>
            <?php if ($linked): ?><a class="btn ghost" href="./?p=client&c=<?= (int) $linked['id'] ?>"><?= icon('users', 18) ?><?= h($linked['name']) ?></a><?php endif; ?>
            <?php if ($l['email']): ?><a class="btn ghost" href="mailto:<?= h($l['email']) ?>?subject=<?= rawurlencode('webshft: cererea ta') ?>"><?= icon('mail', 18) ?>Email</a><?php endif; ?>
            <?php if ($digits): ?>
                <a class="btn ghost" href="tel:<?= h($l['phone']) ?>"><?= icon('phone', 18) ?>Sună</a>
                <a class="btn ghost" href="https://wa.me/<?= h($digits) ?>" target="_blank" rel="noopener"><?= icon('wa', 18) ?>WhatsApp</a>
            <?php endif; ?>
        </div>
    </section>
    <div class="grid2">
        <div class="stack">
            <section class="card">
                <h3 class="card-h">Detalii</h3>
                <dl class="dl"><?php foreach ($info as $k => $v): ?><dt><?= h($k) ?></dt><dd><?= $v ?></dd><?php endforeach; ?></dl>
                <?php if ($l['details']): ?><h3 class="card-h mt">Configurația din calculator</h3><pre><?= h($l['details']) ?></pre><?php endif; ?>
                <?php if ($l['message']): ?><h3 class="card-h mt">Mesaj</h3><pre><?= h($l['message']) ?></pre><?php endif; ?>
            </section>
            <section class="card" id="istoric">
                <h3 class="card-h">Istoric</h3>
                <form class="note-form" method="post">
                    <input type="hidden" name="action" value="note"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="id" value="<?= (int) $l['id'] ?>">
                    <input name="text" placeholder="Adaugă o notă: am sunat, am trimis oferta…" required maxlength="2000">
                    <button class="btn btn-sm">Adaugă</button>
                </form>
                <ol class="timeline">
                    <?php foreach ($acts as $a): ?>
                        <li class="t-<?= h($a['kind']) ?>"><span class="t-ic"><?= icon($actIcon[$a['kind']] ?? 'list', 15) ?></span><div><p><?= nl2br(h($a['text'])) ?></p><time><?= h(local($a['at'])) ?> · <?= h(ago($a['at'])) ?></time></div></li>
                    <?php endforeach; ?>
                    <?php if (!$acts): ?><li><span class="t-ic"><?= icon('bolt', 15) ?></span><div><p>Cerere primită</p><time><?= h(local($l['created_at'])) ?></time></div></li><?php endif; ?>
                </ol>
            </section>
        </div>
        <div class="stack">
            <form class="card stack sticky" method="post">
                <h3 class="card-h">Gestionează</h3>
                <input type="hidden" name="action" value="save"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="id" value="<?= (int) $l['id'] ?>">
                <div class="seg" role="radiogroup" aria-label="Status">
                    <?php foreach (STATUSES as $k => $v): ?><label class="seg-o s-<?= h($k) ?>"><input type="radio" name="status" value="<?= h($k) ?>" <?= $k === $l['status'] ? 'checked' : '' ?>><span><i></i><?= h($v) ?></span></label><?php endforeach; ?>
                </div>
                <div class="row2">
                    <label class="fl"><span>Valoare (€)</span><input name="deal_value" inputmode="numeric" value="<?= h((string) ($l['deal_value'] ?? '')) ?>" placeholder="<?= $l['estimate'] ? h((string) euros($l['estimate'])) : 'ex. 1500' ?>"></label>
                    <label class="fl"><span>Revino pe</span><input type="date" name="follow_up" value="<?= h((string) ($l['follow_up'] ?? '')) ?>"></label>
                </div>
                <div class="quick-dates">
                    <?php foreach (['Mâine' => '+1 day', 'Peste 3 zile' => '+3 days', 'Săpt. viitoare' => '+7 days'] as $lbl => $mod): ?>
                        <button type="button" class="chip-btn js-date" data-date="<?= h((new DateTimeImmutable('now', new DateTimeZone(TZ)))->modify($mod)->format('Y-m-d')) ?>"><?= h($lbl) ?></button>
                    <?php endforeach; ?>
                </div>
                <label class="fl"><span>Notițe (doar pentru tine)</span><textarea name="notes" rows="6"><?= h($l['notes']) ?></textarea></label>
                <button class="btn btn-lg">Salvează</button>
                <p class="muted small">Ultima modificare: <?= h(local($l['updated_at'])) ?></p>
            </form>
            <section class="card">
                <h3 class="card-h">Taskuri</h3>
                <?= task_quick_form(['lead_id' => $l['id']] + ($linked ? ['client_id' => $linked['id']] : []), './?id=' . (int) $l['id'], false) ?>
                <?php $lt = db()->prepare('SELECT * FROM tasks WHERE lead_id = ? ORDER BY CASE WHEN done_at IS NULL THEN 0 ELSE 1 END, due_date, id DESC'); $lt->execute([$l['id']]); $lt = $lt->fetchAll(); ?>
                <?php if ($lt): ?><ul class="tasks"><?php foreach ($lt as $t) echo task_item($t, $linked ? [(int) $linked['id'] => $linked['name']] : [], './?id=' . (int) $l['id']); ?></ul><?php endif; ?>
            </section>
            <form method="post" class="js-confirm" data-confirm="Ștergi definitiv cererea #<?= (int) $l['id'] ?>?">
                <input type="hidden" name="action" value="delete"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="id" value="<?= (int) $l['id'] ?>">
                <button class="btn danger btn-sm"><?= icon('trash', 16) ?>Șterge cererea</button>
            </form>
        </div>
    </div>
    <?php layout('#' . $l['id'] . ' ' . $l['name'], 'leads', ob_get_clean(), 'Cerere #' . (int) $l['id']);
}

// ---------- adăugare manuală ----------
if ($page === 'new') {
    ob_start(); ?>
    <p class="lead-txt">Pentru clienții care te sună sau îți scriu pe WhatsApp, ca toate cererile să fie într-un singur loc.</p>
    <?php if (isset($_GET['err'])): ?><div class="flash err">Scrie măcar numele clientului.</div><?php endif; ?>
    <form class="card stack form-new" method="post">
        <input type="hidden" name="action" value="create"><input type="hidden" name="csrf" value="<?= h(csrf()) ?>">
        <div class="row2">
            <label class="fl"><span>Nume *</span><input name="name" required maxlength="120" autofocus></label>
            <label class="fl"><span>Telefon</span><input name="phone" type="tel" maxlength="40"></label>
        </div>
        <div class="row2">
            <label class="fl"><span>Email</span><input name="email" type="email" maxlength="190"></label>
            <label class="fl"><span>Ce vrea</span><input name="project" maxlength="160" placeholder="ex. Magazin online"></label>
        </div>
        <div class="row2">
            <label class="fl"><span>Valoare (€)</span><input name="deal_value" inputmode="numeric" placeholder="ex. 1500"></label>
            <label class="fl"><span>Revino pe</span><input type="date" name="follow_up"></label>
        </div>
        <div class="seg" role="radiogroup" aria-label="Status">
            <?php foreach (STATUSES as $k => $v): ?><label class="seg-o s-<?= h($k) ?>"><input type="radio" name="status" value="<?= h($k) ?>" <?= $k === 'contactat' ? 'checked' : '' ?>><span><i></i><?= h($v) ?></span></label><?php endforeach; ?>
        </div>
        <label class="fl"><span>Detalii</span><textarea name="message" rows="5"></textarea></label>
        <button class="btn btn-lg"><?= icon('plus', 18) ?>Adaugă cererea</button>
    </form>
    <?php layout('Adaugă cerere', 'new', ob_get_clean());
}

// ---------- pipeline (Kanban) ----------
if ($page === 'board') {
    $cols = array_fill_keys(array_keys(STATUSES), []);
    foreach (db()->query('SELECT * FROM leads ORDER BY id DESC LIMIT 400') as $l) $cols[$l['status']][] = $l;
    ob_start(); ?>
    <p class="lead-txt hide-m">Trage cardurile dintr-o coloană în alta ca să schimbi statusul.</p>
    <div class="board">
        <?php foreach ($cols as $st => $items): $sum = array_sum(array_map('lead_value', $items)); ?>
            <section class="col s-<?= h($st) ?>" data-status="<?= h($st) ?>">
                <header><span class="dot"></span><b><?= h(STATUSES[$st]) ?></b><span class="col-n"><?= count($items) ?></span><span class="col-sum"><?= $sum ? eur($sum) : '' ?></span></header>
                <div class="col-body">
                    <?php foreach ($items as $l): $v = lead_value($l); ?>
                        <article class="kcard<?= !$l['seen_at'] ? ' unseen' : '' ?>" draggable="true" data-id="<?= (int) $l['id'] ?>">
                            <a class="k-link" href="?id=<?= (int) $l['id'] ?>"><?= avatar($l['name']) ?><span class="mi-t"><b><?= h($l['name']) ?></b><small><?= h($l['project'] ?: $l['services'] ?: SOURCES[$l['source']] ?? '') ?></small></span></a>
                            <div class="k-foot"><span><?= $v ? eur($v) : '' ?></span><span class="muted"><?= h(ago($l['created_at'])) ?></span></div>
                            <select class="k-move js-status" data-id="<?= (int) $l['id'] ?>" aria-label="Mută în">
                                <?php foreach (STATUSES as $k => $lbl): ?><option value="<?= h($k) ?>" <?= $k === $st ? 'selected' : '' ?>><?= h($lbl) ?></option><?php endforeach; ?>
                            </select>
                        </article>
                    <?php endforeach; ?>
                    <?php if (!$items): ?><p class="col-empty">Gol</p><?php endif; ?>
                </div>
            </section>
        <?php endforeach; ?>
    </div>
    <?php layout('Pipeline', 'board', ob_get_clean());
}

// ---------- lista ----------
if ($page === 'leads') {
    $st = array_key_exists($_GET['s'] ?? '', STATUSES) ? $_GET['s'] : '';
    $search = clip($_GET['q'] ?? '', 100);
    $src = array_key_exists($_GET['src'] ?? '', SOURCES) ? $_GET['src'] : '';
    $counts = array_fill_keys(array_keys(STATUSES), 0);
    foreach (db()->query('SELECT status, COUNT(*) n FROM leads GROUP BY status') as $r) $counts[$r['status']] = (int) $r['n'];
    $total = array_sum($counts);
    $where = [];
    $args = [];
    if ($st) { $where[] = 'status = ?'; $args[] = $st; }
    if ($src) { $where[] = 'source = ?'; $args[] = $src; }
    if ($search !== '') {
        $where[] = '(name LIKE ? OR email LIKE ? OR phone LIKE ? OR message LIKE ? OR project LIKE ? OR services LIKE ? OR notes LIKE ? OR company LIKE ? OR site_url LIKE ?)';
        array_push($args, ...array_fill(0, 9, '%' . $search . '%'));
    }
    $q = db()->prepare('SELECT * FROM leads' . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY id DESC LIMIT 500');
    $q->execute($args);
    $leads = $q->fetchAll();
    $link = fn (array $over) => './?' . http_build_query(array_filter(array_merge(['p' => 'leads', 's' => $st, 'q' => $search, 'src' => $src], $over)));
    ob_start(); ?>
    <?php if (isset($_GET['deleted'])): ?><div class="flash">Cererea a fost ștearsă.</div><?php endif; ?>
    <nav class="tabs">
        <a href="<?= h($link(['s' => ''])) ?>" class="<?= $st === '' ? 'on' : '' ?>">Toate<b><?= $total ?></b></a>
        <?php foreach (STATUSES as $k => $v): ?><a href="<?= h($link(['s' => $k])) ?>" class="s-<?= h($k) ?><?= $st === $k ? ' on' : '' ?>"><i></i><?= h($v) ?><b><?= $counts[$k] ?></b></a><?php endforeach; ?>
    </nav>
    <form class="filters" method="get">
        <input type="hidden" name="p" value="leads"><?php if ($st): ?><input type="hidden" name="s" value="<?= h($st) ?>"><?php endif; ?>
        <label class="search"><?= icon('search', 18) ?><input name="q" value="<?= h($search) ?>" placeholder="Nume, email, telefon, mesaj, notițe…"></label>
        <select name="src" class="js-autosubmit" aria-label="Sursă"><option value="">Toate sursele</option><?php foreach (SOURCES as $k => $v): ?><option value="<?= h($k) ?>" <?= $src === $k ? 'selected' : '' ?>><?= h($v) ?></option><?php endforeach; ?></select>
    </form>
    <?php if (!$leads): ?>
        <div class="empty card"><div class="empty-ic"><?= icon('bolt', 28) ?></div><h3><?= $total ? 'Nimic pentru filtrul ales' : 'Încă nu ai cereri' ?></h3><p class="muted"><?= $total ? 'Încearcă alt status sau altă căutare.' : 'Când cineva completează un formular pe site, apare aici și primești email.' ?></p><a class="btn ghost btn-sm" href="./?p=new"><?= icon('plus', 16) ?>Adaugă manual</a></div>
    <?php else: ?>
        <div class="rows">
            <?php foreach ($leads as $l): $v = lead_value($l); $od = $l['follow_up'] && $l['follow_up'] <= today() && in_array($l['status'], OPEN_STATUSES, true); ?>
                <article class="row<?= !$l['seen_at'] ? ' unseen' : '' ?>">
                    <a class="row-link" href="?id=<?= (int) $l['id'] ?>" aria-label="Deschide cererea de la <?= h($l['name']) ?>"></a>
                    <?= avatar($l['name']) ?>
                    <div class="r-who"><b><?= h($l['name']) ?></b><small><?= h($l['email'] ?: $l['phone']) ?></small></div>
                    <div class="r-what"><span><?= h($l['project'] ?: $l['services']) ?: '—' ?></span><small><?= h(SOURCES[$l['source']] ?? '') ?></small></div>
                    <div class="r-val"><?= $v ? eur($v) : '<span class="muted">—</span>' ?><?php if ($l['follow_up']): ?><small class="<?= $od ? 'warn' : '' ?>"><?= icon('calendar', 13) ?><?= h(date('d.m', strtotime($l['follow_up']))) ?></small><?php endif; ?></div>
                    <div class="r-st"><select class="pill-select s-<?= h($l['status']) ?> js-status" data-id="<?= (int) $l['id'] ?>" aria-label="Status"><?php foreach (STATUSES as $k => $lbl): ?><option value="<?= h($k) ?>" <?= $k === $l['status'] ? 'selected' : '' ?>><?= h($lbl) ?></option><?php endforeach; ?></select></div>
                    <time class="r-time"><?= h(ago($l['created_at'])) ?></time>
                </article>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
    <?php layout('Leads', 'leads', ob_get_clean());
}

// ---------- panou (pagina principală) ----------
$all = db()->query('SELECT * FROM leads ORDER BY id DESC')->fetchAll();
$tz = new DateTimeZone(TZ);
$nowL = new DateTimeImmutable('now', $tz);
$monthStart = $nowL->modify('first day of this month')->setTime(0, 0);
$prevStart = $monthStart->modify('-1 month');
$yearStart = $nowL->setDate((int) $nowL->format('Y'), 1, 1)->setTime(0, 0);
$thisMonth = $prevMonth = $won = $lost = $wonValue = $pipeline = 0;
$days = [];
for ($i = 29; $i >= 0; $i--) $days[$nowL->modify("-$i days")->format('Y-m-d')] = 0;
$bySource = array_fill_keys(array_keys(SOURCES), 0);
$byLang = ['ro' => 0, 'en' => 0];
$due = [];
foreach ($all as $l) {
    $c = (new DateTimeImmutable($l['created_at'], new DateTimeZone('UTC')))->setTimezone($tz);
    if ($c >= $monthStart) $thisMonth++;
    elseif ($c >= $prevStart) $prevMonth++;
    $d = $c->format('Y-m-d');
    if (isset($days[$d])) $days[$d]++;
    $bySource[$l['source']] = ($bySource[$l['source']] ?? 0) + 1;
    $byLang[$l['lang']] = ($byLang[$l['lang']] ?? 0) + 1;
    if ($l['status'] === 'castigat') { $won++; if ($c >= $yearStart) $wonValue += lead_value($l); }
    if ($l['status'] === 'pierdut') $lost++;
    if (in_array($l['status'], OPEN_STATUSES, true)) {
        $pipeline += lead_value($l);
        if ($l['follow_up'] && $l['follow_up'] <= today()) $due[] = $l;
    }
}
$new = count(array_filter($all, fn ($l) => $l['status'] === 'nou'));
$rate = $won + $lost ? round($won * 100 / ($won + $lost)) : null;
$delta = $thisMonth - $prevMonth;
$maxDay = max(1, ...array_values($days));
$total = count($all);
$hour = (int) $nowL->format('G');
$hello = $hour < 12 ? 'Bună dimineața' : ($hour < 18 ? 'Bună ziua' : 'Bună seara');
$luni = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
$zile = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
// bani și taskuri pentru panou
$ordersAll = enrich_orders(db()->query('SELECT * FROM orders')->fetchAll());
$mStart = $monthStart->format('Y-m-d');
$pStart = $prevStart->format('Y-m-d');
$cashMonth = $cashPrevMonth = 0.0;
foreach (db()->query('SELECT paid_on, amount_eur FROM payments') as $p) {
    if ($p['paid_on'] >= $mStart) $cashMonth += (float) $p['amount_eur'];
    elseif ($p['paid_on'] >= $pStart) $cashPrevMonth += (float) $p['amount_eur'];
}
$dueMoney = array_sum(array_column($ordersAll, 'due_eur'));
$active = count(array_filter($ordersAll, fn ($o) => in_array($o['status'], ['nou', 'in_lucru'], true)));
$tq = db()->prepare('SELECT * FROM tasks WHERE done_at IS NULL AND (due_date IS NULL OR due_date <= ?) ORDER BY CASE WHEN due_date IS NULL THEN 1 ELSE 0 END, due_date, priority DESC, id DESC');
$tq->execute([today()]);
$tasksNow = array_values(array_filter($tq->fetchAll(), fn ($t) => $t['due_date'] !== null || $t['priority']));
$clientNames = [];
foreach (db()->query('SELECT id, name FROM clients') as $c) $clientNames[(int) $c['id']] = $c['name'];
$dateTxt = $zile[(int) $nowL->format('w')] . ', ' . $nowL->format('j') . ' ' . $luni[(int) $nowL->format('n') - 1];
ob_start(); ?>
<section class="welcome">
    <div>
        <span class="kicker"><?= h(ucfirst($dateTxt)) ?></span>
        <h2><?= h($hello) ?>, <?= h(ucfirst((string) $cfg['admin']['user'])) ?>.</h2>
        <p class="muted"><?= $new ? "Ai <b class=\"acc\">$new " . ($new === 1 ? 'cerere nouă' : 'cereri noi') . '</b> de văzut.' : 'Nicio cerere nouă. Totul e la zi.' ?><?= $due ? ' ' . count($due) . ' ' . (count($due) === 1 ? 'client așteaptă' : 'clienți așteaptă') . ' să revii.' : '' ?></p>
    </div>
    <a class="btn" href="./?p=leads<?= $new ? '&s=nou' : '' ?>"><?= $new ? 'Vezi cererile noi' : 'Toate cererile' ?><?= icon('chev-r', 18) ?></a>
</section>

<section class="kpis">
    <a class="kpi k-acc" href="./?p=leads&s=nou"><span class="k-ic"><?= icon('bolt') ?></span><small>Cereri noi</small><b><?= $new ?></b><em>așteaptă răspuns</em></a>
    <div class="kpi"><span class="k-ic"><?= icon('calendar') ?></span><small>Luna aceasta</small><b><?= $thisMonth ?></b><em class="<?= $delta > 0 ? 'up' : ($delta < 0 ? 'down' : '') ?>"><?= $delta > 0 ? "+$delta" : $delta ?> față de luna trecută</em></div>
    <a class="kpi" href="./?p=board"><span class="k-ic"><?= icon('euro') ?></span><small>Valoare în lucru</small><b><?= eur($pipeline) ?></b><em>cereri deschise</em></a>
    <div class="kpi"><span class="k-ic"><?= icon('trophy') ?></span><small>Câștigat <?= h($nowL->format('Y')) ?></small><b><?= eur($wonValue) ?></b><em><?= $rate === null ? 'rata de conversie apare după primele închideri' : "rata de conversie $rate%" ?></em></div>
</section>

<section class="kpis money-kpis">
    <a class="kpi" href="./?p=revenue&per=month"><span class="k-ic"><?= icon('chart') ?></span><small>Încasat luna aceasta</small><b><?= money($cashMonth, BASE, 0) ?></b><em class="<?= $cashMonth >= $cashPrevMonth ? ($cashMonth > 0 ? 'up' : '') : 'down' ?>">luna trecută <?= money($cashPrevMonth, BASE, 0) ?></em></a>
    <a class="kpi" href="./?p=orders&pay=neplatit"><span class="k-ic"><?= icon('clock') ?></span><small>De încasat</small><b><?= money($dueMoney, BASE, 0) ?></b><em>din comenzi</em></a>
    <a class="kpi" href="./?p=orders&s=in_lucru"><span class="k-ic"><?= icon('receipt') ?></span><small>Comenzi active</small><b><?= $active ?></b><em>noi și în lucru</em></a>
    <a class="kpi<?= $tasksNow ? ' k-acc' : '' ?>" href="./?p=tasks"><span class="k-ic"><?= icon('check') ?></span><small>Taskuri azi</small><b><?= count($tasksNow) ?></b><em><?= ($od = count(array_filter($tasksNow, fn ($t) => $t['due_date'] && $t['due_date'] < today()))) ? "$od restante" : 'cu termen azi sau importante' ?></em></a>
</section>

<div class="grid2 dash">
    <section class="card chart-card">
        <div class="card-top"><h3 class="card-h">Cereri în ultimele 30 de zile</h3><span class="muted small"><?= array_sum($days) ?> în total</span></div>
        <div class="chart" role="img" aria-label="Grafic cu cererile pe zile">
            <?php foreach ($days as $d => $n): ?>
                <div class="bar<?= $n ? '' : ' zero' ?>" style="--v:<?= round($n / $maxDay, 3) ?>" title="<?= h(date('d.m', strtotime($d))) ?>: <?= $n ?>"><span><?= $n ?: '' ?></span></div>
            <?php endforeach; ?>
        </div>
        <div class="chart-x"><span><?= h(date('d.m', strtotime(array_key_first($days)))) ?></span><span>azi</span></div>
        <div class="splits">
            <?php foreach ($bySource as $k => $n): if (!$n && $k === 'manual') continue; ?>
                <div><small><?= h(SOURCES[$k]) ?></small><div class="meter"><i style="width:<?= $total ? round($n * 100 / $total) : 0 ?>%"></i></div><b><?= $n ?></b></div>
            <?php endforeach; ?>
            <div><small>Din site-ul în engleză</small><div class="meter"><i style="width:<?= $total ? round($byLang['en'] * 100 / $total) : 0 ?>%"></i></div><b><?= $byLang['en'] ?></b></div>
        </div>
    </section>
    <div class="stack">
        <section class="card">
            <div class="card-top"><h3 class="card-h">Taskuri</h3><a class="small link" href="./?p=tasks">Toate</a></div>
            <?php if (!$tasksNow): ?><p class="muted small">Nimic pentru azi. Adaugă taskuri cu termen din pagina Taskuri.</p><?php else: ?>
                <ul class="tasks"><?php foreach (array_slice($tasksNow, 0, 6) as $t) echo task_item($t, $clientNames, './'); ?></ul>
            <?php endif; ?>
        </section>
        <section class="card">
            <div class="card-top"><h3 class="card-h">De urmărit azi</h3><?php if ($due): ?><span class="count warn-bg"><?= count($due) ?></span><?php endif; ?></div>
            <?php if (!$due): ?><p class="muted small">Nimic programat. Setează „Revino pe” la o cerere și apare aici în ziua respectivă.</p><?php endif; ?>
            <ul class="mini">
                <?php foreach (array_slice($due, 0, 6) as $l): ?>
                    <li><a href="?id=<?= (int) $l['id'] ?>"><?= avatar($l['name']) ?><span class="mi-t"><b><?= h($l['name']) ?></b><small class="warn"><?= icon('calendar', 13) ?><?= h(date('d.m', strtotime($l['follow_up']))) ?></small></span><?= badge($l['status']) ?></a></li>
                <?php endforeach; ?>
            </ul>
        </section>
        <section class="card">
            <div class="card-top"><h3 class="card-h">Ultimele cereri</h3><a class="small link" href="./?p=leads">Toate</a></div>
            <?php if (!$all): ?><p class="muted small">Încă nimic. Trimite un test din formularul de pe site.</p><?php endif; ?>
            <ul class="mini">
                <?php foreach (array_slice($all, 0, 5) as $l): ?>
                    <li class="<?= !$l['seen_at'] ? 'unseen' : '' ?>"><a href="?id=<?= (int) $l['id'] ?>"><?= avatar($l['name']) ?><span class="mi-t"><b><?= h($l['name']) ?></b><small><?= h(ago($l['created_at'])) ?> · <?= h($l['project'] ?: $l['services'] ?: SOURCES[$l['source']] ?? '') ?></small></span><?= badge($l['status']) ?></a></li>
                <?php endforeach; ?>
            </ul>
        </section>
    </div>
</div>
<?php layout('Panou', 'home', ob_get_clean());
