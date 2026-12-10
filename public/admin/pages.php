<?php
// Paginile noi ale CRM-ului: Taskuri, Clienți, Comenzi (+ comandă nouă), Venituri.
// Inclus din index.php după autentificare: întâi acțiunile (formulare POST), apoi pagina cerută prin ?p=.
declare(strict_types=1);
require_once __DIR__ . '/biz.php';

// ====================================================================================================
// acțiuni
// ====================================================================================================
$back = fn (string $fallback) => preg_match('#^\./\?[\w=&%.-]*$#', (string) ($_POST['back'] ?? '')) ? $_POST['back'] : $fallback;

// ---------- taskuri ----------
if ($action === 'task_add') {
    check_csrf();
    $title = clip($_POST['title'] ?? '', 200);
    if ($title !== '') {
        $t = now();
        db()->prepare('INSERT INTO tasks (created_at, updated_at, title, notes, due_date, priority, client_id, order_id, lead_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
            ->execute([$t, $t, $title, clip($_POST['notes'] ?? '', 4000), valid_date($_POST['due_date'] ?? null), !empty($_POST['priority']) ? 1 : 0,
                ((int) ($_POST['client_id'] ?? 0)) ?: null, ((int) ($_POST['order_id'] ?? 0)) ?: null, ((int) ($_POST['lead_id'] ?? 0)) ?: null]);
    }
    go($back('./?p=tasks&added=1'));
}
if ($action === 'task_save') {
    check_csrf();
    $id = (int) ($_POST['id'] ?? 0);
    $title = clip($_POST['title'] ?? '', 200);
    if ($title !== '') {
        db()->prepare('UPDATE tasks SET title = ?, notes = ?, due_date = ?, priority = ?, client_id = ?, updated_at = ? WHERE id = ?')
            ->execute([$title, clip($_POST['notes'] ?? '', 4000), valid_date($_POST['due_date'] ?? null), !empty($_POST['priority']) ? 1 : 0,
                ((int) ($_POST['client_id'] ?? 0)) ?: null, now(), $id]);
    }
    go($back('./?p=tasks'));
}
if ($action === 'task_toggle') {
    check_csrf();
    $id = (int) ($_POST['id'] ?? 0);
    db()->prepare('UPDATE tasks SET done_at = CASE WHEN done_at IS NULL THEN ? ELSE NULL END, updated_at = ? WHERE id = ?')->execute([now(), now(), $id]);
    go($back('./?p=tasks'));
}
if ($action === 'task_delete') {
    check_csrf();
    db()->prepare('DELETE FROM tasks WHERE id = ?')->execute([(int) ($_POST['id'] ?? 0)]);
    go($back('./?p=tasks'));
}

// ---------- clienți ----------
function client_fields(string $prefix = ''): array
{
    return [
        'name' => clip($_POST[$prefix . 'name'] ?? '', 120),
        'company' => clip($_POST[$prefix . 'company'] ?? '', 160),
        'email' => clip($_POST[$prefix . 'email'] ?? '', 190),
        'phone' => clip($_POST[$prefix . 'phone'] ?? '', 40),
        'country' => clip($_POST[$prefix . 'country'] ?? '', 80),
    ];
}
function create_client(array $f, ?int $leadId = null, string $notes = ''): int
{
    $t = now();
    db()->prepare('INSERT INTO clients (created_at, updated_at, name, company, email, phone, country, notes, lead_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([$t, $t, $f['name'], $f['company'], $f['email'], $f['phone'], $f['country'], $notes, $leadId]);
    return (int) db()->lastInsertId();
}
if ($action === 'client_create') {
    check_csrf();
    $f = client_fields();
    if ($f['name'] === '') go('./?p=clients&err=1');
    $id = create_client($f, null, clip($_POST['notes'] ?? '', 10000));
    go("./?p=client&c=$id&saved=1");
}
if ($action === 'client_save') {
    check_csrf();
    $id = (int) ($_POST['id'] ?? 0);
    $f = client_fields();
    if ($f['name'] !== '' && client($id)) {
        db()->prepare('UPDATE clients SET name = ?, company = ?, email = ?, phone = ?, country = ?, notes = ?, updated_at = ? WHERE id = ?')
            ->execute([$f['name'], $f['company'], $f['email'], $f['phone'], $f['country'], clip($_POST['notes'] ?? '', 10000), now(), $id]);
    }
    go("./?p=client&c=$id&saved=1");
}
if ($action === 'client_delete') {
    check_csrf();
    $id = (int) ($_POST['id'] ?? 0);
    $q = db()->prepare('SELECT id FROM orders WHERE client_id = ?');
    $q->execute([$id]);
    foreach ($q->fetchAll() as $o) delete_order((int) $o['id']);
    db()->prepare('UPDATE tasks SET client_id = NULL WHERE client_id = ?')->execute([$id]);
    db()->prepare('UPDATE leads SET client_id = NULL WHERE client_id = ?')->execute([$id]);
    db()->prepare('DELETE FROM clients WHERE id = ?')->execute([$id]);
    go('./?p=clients&deleted=1');
}

// ---------- comenzi ----------
// cursul folosit (EUR pentru 1 unitate): cel scris de mână, ca „1 EUR = X monedă” (dacă e bifat „curs manual”), sau cursul BNR din ziua respectivă
function posted_rate(string $currency, string $day): float
{
    if ($currency === BASE) return 1.0;
    $per = !empty($_POST['rate_manual']) ? (float) str_replace(',', '.', preg_replace('/[^\d.,]/', '', (string) ($_POST['rate_inv'] ?? ''))) : 0.0;
    return $per > 0 ? round(1 / $per, 6) : fx_rate($currency, $day)[0];
}
if ($action === 'order_create') {
    check_csrf();
    $err = fn (string $e) => go('./?p=order_new&err=' . $e . (!empty($_POST['lead_id']) ? '&lead=' . (int) $_POST['lead_id'] : ''));
    // clientul: unul existent (client recurent) sau unul nou
    $leadId = ((int) ($_POST['lead_id'] ?? 0)) ?: null;
    if (($_POST['client_mode'] ?? '') === 'existing') {
        $c = client((int) ($_POST['client_id'] ?? 0));
        if (!$c) $err('client');
        $clientId = (int) $c['id'];
    } else {
        $f = client_fields('c_');
        if ($f['name'] === '') $err('client');
        $clientId = create_client($f, $leadId);
    }
    $title = clip($_POST['title'] ?? '', 160);
    $amount = amount_in($_POST['amount'] ?? '');
    if ($title === '' || $amount <= 0) $err('order');
    $currency = cur($_POST['currency'] ?? BASE);
    $day = valid_date($_POST['order_date'] ?? null) ?? today();
    $rate = posted_rate($currency, $day);
    $status = array_key_exists($_POST['status'] ?? '', ORDER_STATUSES) ? $_POST['status'] : 'in_lucru';
    $t = now();
    db()->prepare('INSERT INTO orders (created_at, updated_at, client_id, lead_id, title, details, order_date, due_date, amount, currency, rate_eur, amount_eur, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([$t, $t, $clientId, $leadId, $title, clip($_POST['details'] ?? '', 10000), $day, valid_date($_POST['due_date'] ?? null),
            $amount, $currency, $rate, round($amount * $rate, 2), $status]);
    $order = order((int) db()->lastInsertId());
    // încasare: integral sau avans, la data aleasă (poate fi în trecut)
    $pay = $_POST['pay'] ?? 'none';
    if ($pay === 'full' || $pay === 'partial') {
        $pDay = valid_date($_POST['pay_date'] ?? null) ?? $day;
        $pAmount = $pay === 'full' ? $amount : min($amount, amount_in($_POST['pay_amount'] ?? ''));
        add_payment($order, $pDay, $pAmount, $currency, (string) ($_POST['pay_method'] ?? 'transfer'), '', !empty($_POST['rate_manual']) || $pDay === $day ? $rate : null);
    }
    // comanda venită dintr-o cerere: cererea se leagă de client și (opțional) trece la Câștigat
    if ($leadId) {
        $q = db()->prepare('SELECT status FROM leads WHERE id = ?');
        $q->execute([$leadId]);
        $old = $q->fetchColumn();
        if ($old !== false) {
            $won = !empty($_POST['mark_won']) && $old !== 'castigat';
            db()->prepare('UPDATE leads SET client_id = ?, updated_at = ?' . ($won ? ", status = 'castigat', deal_value = ?" : '') . ' WHERE id = ?')
                ->execute($won ? [$clientId, now(), (int) round($amount * $rate), $leadId] : [$clientId, now(), $leadId]);
            log_activity($leadId, 'created', 'Comandă creată: ' . $title . ' (' . money($amount, $currency) . ')');
            if ($won) log_activity($leadId, 'status', STATUSES[$old] . ' → ' . STATUSES['castigat']);
        }
    }
    go("./?p=order&o={$order['id']}&saved=1");
}
if ($action === 'order_save') {
    check_csrf();
    $o = order((int) ($_POST['id'] ?? 0));
    if (!$o) go('./?p=orders');
    $title = clip($_POST['title'] ?? '', 160) ?: $o['title'];
    $amount = amount_in($_POST['amount'] ?? '') ?: (float) $o['amount'];
    $currency = cur($_POST['currency'] ?? $o['currency']);
    $day = valid_date($_POST['order_date'] ?? null) ?? $o['order_date'];
    // cursul se recalculează doar dacă s-a schimbat moneda sau data, sau dacă l-ai scris de mână
    $rate = !empty($_POST['rate_manual']) || $currency !== $o['currency'] || $day !== $o['order_date'] ? posted_rate($currency, $day) : (float) $o['rate_eur'];
    $status = array_key_exists($_POST['status'] ?? '', ORDER_STATUSES) ? $_POST['status'] : $o['status'];
    db()->prepare('UPDATE orders SET title = ?, details = ?, order_date = ?, due_date = ?, amount = ?, currency = ?, rate_eur = ?, amount_eur = ?, status = ?, updated_at = ? WHERE id = ?')
        ->execute([$title, clip($_POST['details'] ?? '', 10000), $day, valid_date($_POST['due_date'] ?? null), $amount, $currency, $rate, round($amount * $rate, 2), $status, now(), $o['id']]);
    go("./?p=order&o={$o['id']}&saved=1");
}
if ($action === 'order_delete') {
    check_csrf();
    $o = order((int) ($_POST['id'] ?? 0));
    if ($o) delete_order((int) $o['id']);
    go($o ? "./?p=client&c={$o['client_id']}&deleted=1" : './?p=orders');
}
if ($action === 'payment_add') {
    check_csrf();
    $o = order((int) ($_POST['order_id'] ?? 0));
    if (!$o) go('./?p=orders');
    $currency = cur($_POST['currency'] ?? $o['currency']);
    $day = valid_date($_POST['paid_on'] ?? null) ?? today();
    $amount = amount_in($_POST['amount'] ?? '');
    $rate = !empty($_POST['rate_manual']) ? posted_rate($currency, $day) : null;
    add_payment($o, $day, $amount, $currency, (string) ($_POST['method'] ?? 'transfer'), (string) ($_POST['note'] ?? ''), $rate);
    go("./?p=order&o={$o['id']}&paid=1#incasari");
}
if ($action === 'payment_delete') {
    check_csrf();
    $q = db()->prepare('SELECT order_id FROM payments WHERE id = ?');
    $q->execute([(int) ($_POST['id'] ?? 0)]);
    $oid = (int) $q->fetchColumn();
    db()->prepare('DELETE FROM payments WHERE id = ?')->execute([(int) ($_POST['id'] ?? 0)]);
    go("./?p=order&o=$oid#incasari");
}

// ====================================================================================================
// pagini
// ====================================================================================================

// lista de clienți pentru selecturi (taskuri)
function client_options(?int $sel = null, string $empty = 'Fără client'): string
{
    $h = '<option value="">' . h($empty) . '</option>';
    foreach (db()->query('SELECT id, name, company FROM clients ORDER BY name') as $c) {
        $h .= '<option value="' . (int) $c['id'] . '"' . ((int) $c['id'] === $sel ? ' selected' : '') . '>' . h($c['name'] . ($c['company'] ? ' · ' . $c['company'] : '')) . '</option>';
    }
    return $h;
}

// un task în listă: bifă, titlu, legături, termen; se editează în <details>
function task_item(array $t, array $names, string $back): string
{
    $done = $t['done_at'] !== null;
    $od = !$done && $t['due_date'] && $t['due_date'] < today();
    $today = !$done && $t['due_date'] === today();
    ob_start(); ?>
    <li class="task<?= $done ? ' done' : '' ?><?= $t['priority'] ? ' prio' : '' ?>" data-id="<?= (int) $t['id'] ?>">
        <form method="post" class="task-check-f"><?= hidden('task_toggle', ['id' => $t['id'], 'back' => $back]) ?>
            <button class="task-check js-task" type="submit" data-id="<?= (int) $t['id'] ?>" aria-label="<?= $done ? 'Marchează ca nefăcut' : 'Marchează ca făcut' ?>" aria-pressed="<?= $done ? 'true' : 'false' ?>"><?= icon('check', 16) ?></button>
        </form>
        <details class="task-body">
            <summary>
                <span class="task-t"><?= $t['priority'] ? '<i class="flag" title="Important"></i>' : '' ?><?= h($t['title']) ?></span>
                <span class="task-meta">
                    <?php if ($t['client_id'] && isset($names[(int) $t['client_id']])): ?><a class="chip" href="./?p=client&c=<?= (int) $t['client_id'] ?>"><?= icon('users', 13) ?><?= h($names[(int) $t['client_id']]) ?></a><?php endif; ?>
                    <?php if ($t['order_id']): ?><a class="chip" href="./?p=order&o=<?= (int) $t['order_id'] ?>"><?= icon('receipt', 13) ?>#<?= (int) $t['order_id'] ?></a><?php endif; ?>
                    <?php if ($t['lead_id']): ?><a class="chip" href="./?id=<?= (int) $t['lead_id'] ?>"><?= icon('list', 13) ?>Cerere #<?= (int) $t['lead_id'] ?></a><?php endif; ?>
                    <?php if ($t['due_date']): ?><span class="chip<?= $od ? ' warn' : ($today ? ' acc-chip' : '') ?>"><?= icon('calendar', 13) ?><?= $today ? 'Azi' : h(d($t['due_date'], 'd.m')) ?></span><?php endif; ?>
                </span>
            </summary>
            <form method="post" class="task-edit stack">
                <?= hidden('task_save', ['id' => $t['id'], 'back' => $back]) ?>
                <label class="fl"><span>Titlu</span><input name="title" value="<?= h($t['title']) ?>" required maxlength="200"></label>
                <label class="fl"><span>Notițe</span><textarea name="notes" rows="3"><?= h((string) $t['notes']) ?></textarea></label>
                <div class="row2">
                    <label class="fl"><span>Termen</span><input type="date" name="due_date" value="<?= h((string) $t['due_date']) ?>"></label>
                    <label class="fl"><span>Client</span><select name="client_id"><?= client_options($t['client_id'] ? (int) $t['client_id'] : null) ?></select></label>
                </div>
                <div class="task-edit-foot">
                    <label class="check"><input type="checkbox" name="priority" value="1" <?= $t['priority'] ? 'checked' : '' ?>><span>Important</span></label>
                    <button class="btn btn-sm">Salvează</button>
                </div>
            </form>
            <form method="post" class="js-confirm task-del" data-confirm="Ștergi taskul?"><?= hidden('task_delete', ['id' => $t['id'], 'back' => $back]) ?><button class="link-btn danger-txt"><?= icon('trash', 14) ?>Șterge</button></form>
        </details>
    </li>
    <?php return ob_get_clean();
}

// formularul rapid de task (pagina Taskuri, client, comandă, cerere)
function task_quick_form(array $link, string $back, bool $withClient = true): string
{
    $tz = new DateTimeZone(TZ);
    $n = new DateTimeImmutable('now', $tz);
    ob_start(); ?>
    <form method="post" class="task-add card">
        <?= hidden('task_add', $link + ['back' => $back]) ?>
        <div class="task-add-main">
            <span class="task-add-ic"><?= icon('plus', 18) ?></span>
            <input name="title" placeholder="Task nou: trimite oferta, sună clientul, livrează…" required maxlength="200" aria-label="Task nou">
            <button class="btn btn-sm">Adaugă</button>
        </div>
        <div class="task-add-opts">
            <input type="date" name="due_date" aria-label="Termen">
            <?php foreach (['Azi' => 'today', 'Mâine' => '+1 day', 'Săpt. viitoare' => 'next monday'] as $lbl => $mod): ?>
                <button type="button" class="chip-btn js-date" data-target="due_date" data-date="<?= h($n->modify($mod)->format('Y-m-d')) ?>"><?= h($lbl) ?></button>
            <?php endforeach; ?>
            <label class="check"><input type="checkbox" name="priority" value="1"><span>Important</span></label>
            <?php if ($withClient): ?><select name="client_id" aria-label="Client"><?= client_options(null, 'Fără client') ?></select><?php endif; ?>
        </div>
    </form>
    <?php return ob_get_clean();
}

// ---------- Taskuri ----------
if ($page === 'tasks') {
    $showDone = isset($_GET['done']);
    $all = db()->query('SELECT * FROM tasks ORDER BY CASE WHEN due_date IS NULL THEN 1 ELSE 0 END, due_date, priority DESC, id DESC')->fetchAll();
    $names = [];
    foreach (db()->query('SELECT id, name FROM clients') as $c) $names[(int) $c['id']] = $c['name'];
    $t0 = today();
    $groups = ['overdue' => [], 'today' => [], 'next' => [], 'none' => [], 'done' => []];
    foreach ($all as $t) {
        if ($t['done_at'] !== null) { $groups['done'][] = $t; continue; }
        if (!$t['due_date']) $groups['none'][] = $t;
        elseif ($t['due_date'] < $t0) $groups['overdue'][] = $t;
        elseif ($t['due_date'] === $t0) $groups['today'][] = $t;
        else $groups['next'][] = $t;
    }
    usort($groups['done'], fn ($a, $b) => strcmp($b['done_at'], $a['done_at']));
    // reveniri programate la cereri (din „Revino pe”), în următoarele 7 zile
    $q = db()->prepare("SELECT * FROM leads WHERE follow_up IS NOT NULL AND follow_up <= ? AND status IN ('nou','contactat','oferta') ORDER BY follow_up");
    $q->execute([date('Y-m-d', strtotime($t0 . ' +7 days'))]);
    $follow = $q->fetchAll();
    $labels = ['overdue' => 'Restante', 'today' => 'Azi', 'next' => 'Următoarele', 'none' => 'Fără termen'];
    $open = count($all) - count($groups['done']);
    $back = './?p=tasks' . ($showDone ? '&done=1' : '');
    ob_start(); ?>
    <div class="page-head">
        <p class="lead-txt"><?= $open ? "$open " . ($open === 1 ? 'task deschis' : 'taskuri deschise') : 'Niciun task deschis.' ?><?= $groups['overdue'] ? ' · <b class="warn">' . count($groups['overdue']) . ' restante</b>' : '' ?></p>
        <a class="btn ghost btn-sm" href="<?= $showDone ? './?p=tasks' : './?p=tasks&done=1' ?>"><?= $showDone ? 'Ascunde finalizate' : 'Arată finalizate (' . count($groups['done']) . ')' ?></a>
    </div>
    <?= task_quick_form([], $back) ?>
    <div class="task-cols">
        <div class="stack">
            <?php foreach ($labels as $g => $lbl): if (!$groups[$g]) continue; ?>
                <section class="card task-group g-<?= $g ?>">
                    <div class="card-top"><h3 class="card-h"><?= h($lbl) ?></h3><span class="count<?= $g === 'overdue' ? ' warn-bg' : '' ?>"><?= count($groups[$g]) ?></span></div>
                    <ul class="tasks"><?php foreach ($groups[$g] as $t) echo task_item($t, $names, $back); ?></ul>
                </section>
            <?php endforeach; ?>
            <?php if (!$open): ?><div class="empty card"><div class="empty-ic"><?= icon('check', 28) ?></div><h3>Totul e bifat</h3><p class="muted">Adaugă un task mai sus. Cele cu termen azi apar și pe panou.</p></div><?php endif; ?>
            <?php if ($showDone && $groups['done']): ?>
                <section class="card task-group g-done">
                    <div class="card-top"><h3 class="card-h">Finalizate</h3><span class="count"><?= count($groups['done']) ?></span></div>
                    <ul class="tasks"><?php foreach (array_slice($groups['done'], 0, 50) as $t) echo task_item($t, $names, $back); ?></ul>
                </section>
            <?php endif; ?>
        </div>
        <section class="card">
            <div class="card-top"><h3 class="card-h">Reveniri la cereri</h3><span class="count"><?= count($follow) ?></span></div>
            <p class="muted small">Din câmpul „Revino pe” al cererilor deschise, pentru următoarele 7 zile.</p>
            <ul class="mini">
                <?php foreach ($follow as $l): $od = $l['follow_up'] < $t0; ?>
                    <li><a href="?id=<?= (int) $l['id'] ?>"><?= avatar($l['name']) ?><span class="mi-t"><b><?= h($l['name']) ?></b><small class="<?= $od ? 'warn' : '' ?>"><?= icon('calendar', 13) ?><?= $l['follow_up'] === $t0 ? 'Azi' : h(d($l['follow_up'], 'd.m')) ?> · <?= h($l['project'] ?: SOURCES[$l['source']] ?? '') ?></small></span><?= badge($l['status']) ?></a></li>
                <?php endforeach; ?>
                <?php if (!$follow): ?><li class="muted small">Nimic programat.</li><?php endif; ?>
            </ul>
        </section>
    </div>
    <?php layout('Taskuri', 'tasks', ob_get_clean());
}

// câmpurile unui client (formular nou / editare / comandă nouă)
function client_inputs(array $c = [], string $prefix = '', bool $req = true): string
{
    $v = fn ($k) => h((string) ($c[$k] ?? ''));
    return '<div class="row2"><label class="fl"><span>Nume' . ($req ? ' *' : '') . '</span><input name="' . $prefix . 'name" value="' . $v('name') . '" maxlength="120"' . ($req ? ' required' : '') . '></label>'
        . '<label class="fl"><span>Firmă</span><input name="' . $prefix . 'company" value="' . $v('company') . '" maxlength="160"></label></div>'
        . '<div class="row2"><label class="fl"><span>Email</span><input type="email" name="' . $prefix . 'email" value="' . $v('email') . '" maxlength="190"></label>'
        . '<label class="fl"><span>Telefon</span><input type="tel" name="' . $prefix . 'phone" value="' . $v('phone') . '" maxlength="40"></label></div>'
        . '<label class="fl"><span>Țară</span><input name="' . $prefix . 'country" value="' . $v('country') . '" maxlength="80" placeholder="România, Moldova…" list="countries"></label>'
        . '<datalist id="countries"><option value="România"><option value="Moldova"><option value="Germania"><option value="Italia"><option value="Marea Britanie"><option value="SUA"></datalist>';
}

// un rând de comandă (liste)
function order_row(array $o, bool $showClient = true): string
{
    ob_start(); ?>
    <article class="row orow">
        <a class="row-link" href="./?p=order&o=<?= (int) $o['id'] ?>" aria-label="Deschide comanda <?= h($o['title']) ?>"></a>
        <span class="o-num">#<?= (int) $o['id'] ?></span>
        <div class="r-who"><b><?= h($o['title']) ?></b><small><?= $showClient ? h($o['client_name'] . ($o['client_company'] ? ' · ' . $o['client_company'] : '')) . ' · ' : '' ?><?= h(d($o['order_date'])) ?></small></div>
        <div class="r-val"><b><?= money($o['amount'], $o['currency']) ?></b><?php if ($o['currency'] !== BASE): ?><small>≈ <?= money($o['amount_eur'], BASE, 0) ?></small><?php endif; ?></div>
        <div class="r-pay"><?= pay_badge($o['pay']) ?><?php if ($o['pay'] === 'partial'): ?><small>rest <?= money($o['due_eur'], BASE, 0) ?></small><?php endif; ?></div>
        <div class="r-st"><?= order_badge($o['status']) ?></div>
    </article>
    <?php return ob_get_clean();
}

// ---------- Clienți ----------
if ($page === 'clients') {
    $search = clip($_GET['q'] ?? '', 100);
    $sort = in_array($_GET['sort'] ?? '', ['name', 'total', 'last', 'due'], true) ? $_GET['sort'] : 'last';
    $filter = in_array($_GET['f'] ?? '', ['rec', 'due'], true) ? $_GET['f'] : '';
    $stats = client_stats();
    $clients = db()->query('SELECT * FROM clients')->fetchAll();
    $empty = ['orders' => 0, 'total' => 0.0, 'paid' => 0.0, 'due' => 0.0, 'first' => null, 'last' => null];
    foreach ($clients as &$c) $c += $stats[(int) $c['id']] ?? $empty;
    unset($c);
    $totalClients = count($clients);
    $recurring = count(array_filter($clients, fn ($c) => $c['orders'] >= 2));
    $sumTotal = array_sum(array_column($clients, 'total'));
    $sumDue = array_sum(array_column($clients, 'due'));
    if ($search !== '') {
        $needle = mb_strtolower($search);
        $clients = array_filter($clients, fn ($c) => str_contains(mb_strtolower($c['name'] . ' ' . $c['company'] . ' ' . $c['email'] . ' ' . $c['phone'] . ' ' . $c['country']), $needle));
    }
    if ($filter === 'rec') $clients = array_filter($clients, fn ($c) => $c['orders'] >= 2);
    if ($filter === 'due') $clients = array_filter($clients, fn ($c) => $c['due'] > 0.5);
    usort($clients, match ($sort) {
        'name' => fn ($a, $b) => strcasecmp($a['name'], $b['name']),
        'total' => fn ($a, $b) => $b['total'] <=> $a['total'],
        'due' => fn ($a, $b) => $b['due'] <=> $a['due'],
        default => fn ($a, $b) => strcmp((string) ($b['last'] ?? $b['created_at']), (string) ($a['last'] ?? $a['created_at'])),
    });
    $link = fn (array $over) => './?' . http_build_query(array_filter(array_merge(['p' => 'clients', 'q' => $search, 'sort' => $sort === 'last' ? '' : $sort, 'f' => $filter], $over)));
    ob_start(); ?>
    <?php if (isset($_GET['deleted'])): ?><div class="flash">Clientul a fost șters.</div><?php endif; ?>
    <?php if (isset($_GET['err'])): ?><div class="flash err">Scrie măcar numele clientului.</div><?php endif; ?>
    <section class="kpis">
        <div class="kpi"><span class="k-ic"><?= icon('users') ?></span><small>Clienți</small><b><?= $totalClients ?></b><em><?= $recurring ?> recurenți (2+ comenzi)</em></div>
        <div class="kpi"><span class="k-ic"><?= icon('euro') ?></span><small>Total comenzi</small><b><?= money($sumTotal, BASE, 0) ?></b><em>toate timpurile, în euro</em></div>
        <a class="kpi<?= $sumDue > 0.5 ? ' k-acc' : '' ?>" href="<?= h($link(['f' => 'due'])) ?>"><span class="k-ic"><?= icon('clock') ?></span><small>De încasat</small><b><?= money($sumDue, BASE, 0) ?></b><em>de la clienți</em></a>
        <div class="kpi"><span class="k-ic"><?= icon('trophy') ?></span><small>Valoare medie / client</small><b><?= money($totalClients ? $sumTotal / max(1, count(array_filter($stats, fn ($s) => $s['orders'] > 0))) : 0, BASE, 0) ?></b><em>din clienții cu comenzi</em></div>
    </section>
    <div class="page-head">
        <nav class="tabs">
            <a href="<?= h($link(['f' => ''])) ?>" class="<?= $filter === '' ? 'on' : '' ?>">Toți<b><?= $totalClients ?></b></a>
            <a href="<?= h($link(['f' => 'rec'])) ?>" class="<?= $filter === 'rec' ? 'on' : '' ?>">Recurenți<b><?= $recurring ?></b></a>
            <a href="<?= h($link(['f' => 'due'])) ?>" class="<?= $filter === 'due' ? 'on' : '' ?>">Cu sume de încasat</a>
        </nav>
        <a class="btn btn-sm" href="./?p=order_new"><?= icon('plus', 16) ?>Comandă nouă</a>
    </div>
    <form class="filters" method="get">
        <input type="hidden" name="p" value="clients"><?php if ($filter): ?><input type="hidden" name="f" value="<?= h($filter) ?>"><?php endif; ?>
        <label class="search"><?= icon('search', 18) ?><input name="q" value="<?= h($search) ?>" placeholder="Nume, firmă, email, telefon, țară…"></label>
        <select name="sort" class="js-autosubmit" aria-label="Ordonează">
            <?php foreach (['last' => 'Ultima comandă', 'total' => 'Valoare totală', 'due' => 'De încasat', 'name' => 'Nume (A–Z)'] as $k => $v): ?><option value="<?= $k ?>" <?= $sort === $k ? 'selected' : '' ?>><?= h($v) ?></option><?php endforeach; ?>
        </select>
    </form>
    <div class="grid2 wide-l">
        <div>
            <?php if (!$clients): ?>
                <div class="empty card"><div class="empty-ic"><?= icon('users', 28) ?></div><h3><?= $totalClients ? 'Niciun client pentru filtrul ales' : 'Încă nu ai clienți' ?></h3><p class="muted"><?= $totalClients ? 'Încearcă altă căutare.' : 'Clienții se creează din „Comandă nouă” sau din formularul de alături. O cerere câștigată se transformă în client cu un clic.' ?></p></div>
            <?php else: ?>
                <div class="rows">
                    <?php foreach ($clients as $c): ?>
                        <article class="row crow">
                            <a class="row-link" href="./?p=client&c=<?= (int) $c['id'] ?>" aria-label="Deschide clientul <?= h($c['name']) ?>"></a>
                            <?= avatar($c['name']) ?>
                            <div class="r-who"><b><?= h($c['name']) ?><?php if ($c['orders'] >= 2): ?> <span class="tag-rec">recurent</span><?php endif; ?></b><small><?= h(implode(' · ', array_filter([$c['company'], $c['country']])) ?: ($c['email'] ?: $c['phone'])) ?></small></div>
                            <div class="r-what"><span><?= $c['orders'] ?> <?= $c['orders'] === 1 ? 'comandă' : 'comenzi' ?></span><small><?= $c['last'] ? 'ultima ' . h(d($c['last'])) : 'fără comenzi' ?></small></div>
                            <div class="r-val"><b><?= money($c['total'], BASE, 0) ?></b><?php if ($c['due'] > 0.5): ?><small class="warn">de încasat <?= money($c['due'], BASE, 0) ?></small><?php endif; ?></div>
                        </article>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>
        <details class="card add-client" <?= $totalClients ? '' : 'open' ?>>
            <summary class="card-h"><?= icon('plus', 16) ?>Client nou</summary>
            <form method="post" class="stack mt">
                <?= hidden('client_create') ?>
                <?= client_inputs() ?>
                <label class="fl"><span>Notițe</span><textarea name="notes" rows="3"></textarea></label>
                <button class="btn">Adaugă clientul</button>
            </form>
        </details>
    </div>
    <?php layout('Clienți', 'clients', ob_get_clean());
}

// ---------- detaliu client ----------
if ($page === 'client') {
    $c = client((int) ($_GET['c'] ?? 0));
    if (!$c) go('./?p=clients');
    $id = (int) $c['id'];
    $q = db()->prepare('SELECT * FROM orders WHERE client_id = ? ORDER BY order_date DESC, id DESC');
    $q->execute([$id]);
    $orders = enrich_orders($q->fetchAll());
    $q = db()->prepare('SELECT p.*, o.title FROM payments p LEFT JOIN orders o ON o.id = p.order_id WHERE p.client_id = ? ORDER BY p.paid_on DESC, p.id DESC');
    $q->execute([$id]);
    $pays = $q->fetchAll();
    $q = db()->prepare('SELECT * FROM tasks WHERE client_id = ? ORDER BY CASE WHEN done_at IS NULL THEN 0 ELSE 1 END, due_date, id DESC');
    $q->execute([$id]);
    $tasks = $q->fetchAll();
    $q = db()->prepare('SELECT id, name, status, created_at, project FROM leads WHERE client_id = ? OR id = ? ORDER BY id DESC');
    $q->execute([$id, (int) $c['lead_id']]);
    $leads = $q->fetchAll();
    $live = array_filter($orders, fn ($o) => $o['status'] !== 'anulat');
    $total = array_sum(array_column($live, 'amount_eur'));
    $paid = array_sum(array_column($orders, 'paid_eur'));
    $due = array_sum(array_column($orders, 'due_eur'));
    $digits = preg_replace('/\D+/', '', (string) $c['phone']);
    $back = "./?p=client&c=$id";
    ob_start(); ?>
    <div class="lead-head"><a class="back" href="./?p=clients"><?= icon('chev-l', 18) ?>Clienți</a></div>
    <?php if (isset($_GET['saved'])): ?><div class="flash">Salvat.</div><?php endif; ?>
    <?php if (isset($_GET['deleted'])): ?><div class="flash">Comanda a fost ștearsă.</div><?php endif; ?>
    <section class="hero card">
        <?= avatar($c['name']) ?>
        <div class="hero-main">
            <span class="kicker">Client din <?= h(local($c['created_at'], 'm.Y')) ?><?= count($live) >= 2 ? ' · recurent' : '' ?></span>
            <h2><?= h($c['name']) ?></h2>
            <div class="hero-tags">
                <?php if ($c['company']): ?><span class="chip"><?= h($c['company']) ?></span><?php endif; ?>
                <?php if ($c['country']): ?><span class="chip"><?= h($c['country']) ?></span><?php endif; ?>
                <span class="chip"><?= icon('receipt', 14) ?><?= count($live) ?> <?= count($live) === 1 ? 'comandă' : 'comenzi' ?></span>
            </div>
        </div>
        <div class="quick">
            <a class="btn" href="./?p=order_new&client=<?= $id ?>"><?= icon('plus', 18) ?>Comandă nouă</a>
            <?php if ($c['email']): ?><a class="btn ghost" href="mailto:<?= h($c['email']) ?>"><?= icon('mail', 18) ?>Email</a><?php endif; ?>
            <?php if ($digits): ?><a class="btn ghost" href="https://wa.me/<?= h($digits) ?>" target="_blank" rel="noopener"><?= icon('wa', 18) ?>WhatsApp</a><?php endif; ?>
        </div>
    </section>
    <section class="kpis k3">
        <div class="kpi"><span class="k-ic"><?= icon('euro') ?></span><small>Total comenzi</small><b><?= money($total, BASE, 0) ?></b><em><?= $orders ? 'din ' . h(d(min(array_column($orders, 'order_date')), 'Y')) : 'încă nicio comandă' ?></em></div>
        <div class="kpi"><span class="k-ic"><?= icon('check') ?></span><small>Încasat</small><b><?= money($paid, BASE, 0) ?></b><em><?= count($pays) ?> <?= count($pays) === 1 ? 'plată' : 'plăți' ?></em></div>
        <div class="kpi<?= $due > 0.5 ? ' k-acc' : '' ?>"><span class="k-ic"><?= icon('clock') ?></span><small>De încasat</small><b><?= money($due, BASE, 0) ?></b><em><?= $due > 0.5 ? 'rest din comenzi' : 'nimic restant' ?></em></div>
    </section>
    <div class="grid2">
        <div class="stack">
            <section class="card">
                <div class="card-top"><h3 class="card-h">Comenzi</h3><a class="small link" href="./?p=order_new&client=<?= $id ?>">+ Adaugă</a></div>
                <?php if (!$orders): ?><p class="muted small">Nicio comandă încă. Poți adăuga și comenzi din trecut, cu data și moneda lor.</p><?php else: ?>
                    <div class="rows in-card"><?php foreach ($orders as $o) echo order_row($o, false); ?></div>
                <?php endif; ?>
            </section>
            <section class="card">
                <h3 class="card-h">Plăți primite</h3>
                <?php if (!$pays): ?><p class="muted small">Nicio plată înregistrată.</p><?php else: ?>
                    <table class="tbl">
                        <thead><tr><th>Data</th><th>Comandă</th><th class="num">Sumă</th><th class="num">În euro</th></tr></thead>
                        <tbody><?php foreach ($pays as $p): ?><tr><td><?= h(d($p['paid_on'])) ?></td><td><a href="./?p=order&o=<?= (int) $p['order_id'] ?>"><?= h($p['title'] ?? '#' . $p['order_id']) ?></a></td><td class="num"><?= money($p['amount'], $p['currency']) ?></td><td class="num muted"><?= money($p['amount_eur'], BASE) ?></td></tr><?php endforeach; ?></tbody>
                    </table>
                <?php endif; ?>
            </section>
            <section class="card">
                <h3 class="card-h">Taskuri</h3>
                <?= task_quick_form(['client_id' => $id], $back, false) ?>
                <?php if ($tasks): $names = [$id => $c['name']]; ?><ul class="tasks"><?php foreach ($tasks as $t) echo task_item($t, $names, $back); ?></ul><?php endif; ?>
            </section>
        </div>
        <div class="stack">
            <form class="card stack" method="post">
                <h3 class="card-h">Date client</h3>
                <?= hidden('client_save', ['id' => $id]) ?>
                <?= client_inputs($c) ?>
                <label class="fl"><span>Notițe</span><textarea name="notes" rows="5"><?= h((string) $c['notes']) ?></textarea></label>
                <button class="btn">Salvează</button>
            </form>
            <?php if ($leads): ?>
                <section class="card">
                    <h3 class="card-h">Cereri de pe site</h3>
                    <ul class="mini"><?php foreach ($leads as $l): ?><li><a href="./?id=<?= (int) $l['id'] ?>"><?= avatar($l['name']) ?><span class="mi-t"><b>#<?= (int) $l['id'] ?> <?= h($l['project'] ?: $l['name']) ?></b><small><?= h(local($l['created_at'], 'd.m.Y')) ?></small></span><?= badge($l['status']) ?></a></li><?php endforeach; ?></ul>
                </section>
            <?php endif; ?>
            <form method="post" class="js-confirm" data-confirm="Ștergi clientul <?= h($c['name']) ?> împreună cu toate comenzile și plățile lui?">
                <?= hidden('client_delete', ['id' => $id]) ?>
                <button class="btn danger btn-sm"><?= icon('trash', 16) ?>Șterge clientul</button>
            </form>
        </div>
    </div>
    <?php layout($c['name'], 'clients', ob_get_clean(), 'Client');
}

// panoul de conversie: sumă + monedă + dată → echivalentul în celelalte monede (admin.js îl actualizează pe loc)
function fx_panel(string $amountName, string $curName, string $dateName, string $day, string $cur, ?float $rate = null): string
{
    $t = fx_table($day);
    $inv = $rate && $rate > 0 ? round(1 / $rate, 4) : null;
    ob_start(); ?>
    <div class="fx js-fx" data-amount="<?= h($amountName) ?>" data-cur="<?= h($curName) ?>" data-date="<?= h($dateName) ?>" data-rates="<?= h(json_encode($t['rates'])) ?>" data-day="<?= h($t['day']) ?>" data-src="<?= h($t['source']) ?>">
        <div class="fx-out js-fx-out">
            <?php foreach (array_keys(CURRENCIES) as $c): ?><div class="fx-c" data-c="<?= $c ?>"><small><?= $c ?></small><b>—</b></div><?php endforeach; ?>
        </div>
        <p class="fx-note small muted js-fx-note">Curs <?= $t['source'] === 'BNR' ? 'BNR' : 'aproximativ' ?> din <?= h(d($t['day'])) ?>: 1 EUR = <?= h(number_format(1 / ($t['rates']['RON'] ?: 1), 4, ',', '.')) ?> lei</p>
        <label class="check fx-man"><input type="checkbox" name="rate_manual" value="1" class="js-fx-manual" <?= $inv ? 'checked' : '' ?>><span>Curs propriu (cel din factură sau de la bancă)</span></label>
        <label class="fl fx-rate js-fx-rate" <?= $inv ? '' : 'hidden' ?>><span>1 EUR = <em class="js-fx-cur"><?= h($cur) ?></em></span><input name="rate_inv" inputmode="decimal" value="<?= $inv ? h((string) $inv) : '' ?>" placeholder="ex. 19,45"></label>
    </div>
    <?php return ob_get_clean();
}

// ---------- Comenzi ----------
if ($page === 'orders') {
    $st = array_key_exists($_GET['s'] ?? '', ORDER_STATUSES) ? $_GET['s'] : '';
    $pay = array_key_exists($_GET['pay'] ?? '', PAY_STATES) ? $_GET['pay'] : '';
    $year = preg_match('/^\d{4}$/', (string) ($_GET['y'] ?? '')) ? $_GET['y'] : '';
    $search = clip($_GET['q'] ?? '', 100);
    $all = enrich_orders(db()->query('SELECT * FROM orders ORDER BY order_date DESC, id DESC')->fetchAll());
    $counts = array_fill_keys(array_keys(ORDER_STATUSES), 0);
    $years = [];
    foreach ($all as $o) { $counts[$o['status']]++; $years[substr($o['order_date'], 0, 4)] = true; }
    krsort($years);
    $list = array_filter($all, function ($o) use ($st, $pay, $year, $search) {
        if ($st && $o['status'] !== $st) return false;
        if ($pay && ($o['pay'] !== $pay || $o['status'] === 'anulat')) return false;
        if ($year && !str_starts_with($o['order_date'], $year)) return false;
        if ($search !== '' && !str_contains(mb_strtolower($o['title'] . ' ' . $o['client_name'] . ' ' . $o['client_company'] . ' ' . $o['details'] . ' #' . $o['id']), mb_strtolower($search))) return false;
        return true;
    });
    $live = array_filter($list, fn ($o) => $o['status'] !== 'anulat');
    $link = fn (array $over) => './?' . http_build_query(array_filter(array_merge(['p' => 'orders', 's' => $st, 'pay' => $pay, 'y' => $year, 'q' => $search], $over)));
    ob_start(); ?>
    <div class="page-head">
        <nav class="tabs">
            <a href="<?= h($link(['s' => ''])) ?>" class="<?= $st === '' ? 'on' : '' ?>">Toate<b><?= count($all) ?></b></a>
            <?php foreach (ORDER_STATUSES as $k => $v): ?><a href="<?= h($link(['s' => $k])) ?>" class="o-<?= h($k) ?><?= $st === $k ? ' on' : '' ?>"><i></i><?= h($v) ?><b><?= $counts[$k] ?></b></a><?php endforeach; ?>
        </nav>
        <a class="btn btn-sm" href="./?p=order_new"><?= icon('plus', 16) ?>Comandă nouă</a>
    </div>
    <form class="filters" method="get">
        <input type="hidden" name="p" value="orders"><?php if ($st): ?><input type="hidden" name="s" value="<?= h($st) ?>"><?php endif; ?>
        <label class="search"><?= icon('search', 18) ?><input name="q" value="<?= h($search) ?>" placeholder="Titlu, client, #număr…"></label>
        <select name="pay" class="js-autosubmit" aria-label="Încasare"><option value="">Orice încasare</option><?php foreach (PAY_STATES as $k => $v): ?><option value="<?= $k ?>" <?= $pay === $k ? 'selected' : '' ?>><?= h($v) ?></option><?php endforeach; ?></select>
        <select name="y" class="js-autosubmit" aria-label="An"><option value="">Toți anii</option><?php foreach (array_keys($years) as $y): ?><option value="<?= h((string) $y) ?>" <?= (string) $year === (string) $y ? 'selected' : '' ?>><?= h((string) $y) ?></option><?php endforeach; ?></select>
    </form>
    <?php if (!$list): ?>
        <div class="empty card"><div class="empty-ic"><?= icon('receipt', 28) ?></div><h3><?= $all ? 'Nimic pentru filtrul ales' : 'Încă nu ai comenzi' ?></h3><p class="muted"><?= $all ? 'Încearcă alt filtru.' : 'Adaugă prima comandă. Poți introduce și proiecte din trecut, în EUR, RON, MDL sau USD.' ?></p><a class="btn btn-sm" href="./?p=order_new"><?= icon('plus', 16) ?>Comandă nouă</a></div>
    <?php else: ?>
        <div class="sumbar">
            <span><?= count($live) ?> <?= count($live) === 1 ? 'comandă' : 'comenzi' ?></span>
            <span>Valoare <b><?= money(array_sum(array_column($live, 'amount_eur')), BASE, 0) ?></b></span>
            <span>Încasat <b><?= money(array_sum(array_column($list, 'paid_eur')), BASE, 0) ?></b></span>
            <span>Rest <b class="<?= array_sum(array_column($live, 'due_eur')) > 0.5 ? 'warn' : '' ?>"><?= money(array_sum(array_column($live, 'due_eur')), BASE, 0) ?></b></span>
        </div>
        <div class="rows"><?php foreach ($list as $o) echo order_row($o); ?></div>
    <?php endif; ?>
    <?php layout('Comenzi', 'orders', ob_get_clean());
}

// ---------- detaliu comandă ----------
if ($page === 'order') {
    $o = order((int) ($_GET['o'] ?? 0));
    if (!$o) go('./?p=orders');
    $o = enrich_orders([$o])[0];
    $id = (int) $o['id'];
    $c = client((int) $o['client_id']);
    $q = db()->prepare('SELECT * FROM payments WHERE order_id = ? ORDER BY paid_on, id');
    $q->execute([$id]);
    $pays = $q->fetchAll();
    $q = db()->prepare('SELECT * FROM tasks WHERE order_id = ? ORDER BY CASE WHEN done_at IS NULL THEN 0 ELSE 1 END, due_date, id DESC');
    $q->execute([$id]);
    $tasks = $q->fetchAll();
    $rest = $o['rate_eur'] > 0 ? round($o['due_eur'] / (float) $o['rate_eur'], 2) : 0;
    $pct = $o['amount_eur'] > 0 ? min(100, round($o['paid_eur'] * 100 / (float) $o['amount_eur'])) : 0;
    $back = "./?p=order&o=$id";
    ob_start(); ?>
    <div class="lead-head">
        <a class="back" href="<?= $c ? './?p=client&c=' . (int) $c['id'] : './?p=orders' ?>"><?= icon('chev-l', 18) ?><?= $c ? h($c['name']) : 'Comenzi' ?></a>
        <a class="small link" href="./?p=orders">Toate comenzile</a>
    </div>
    <?php if (isset($_GET['saved'])): ?><div class="flash">Comanda a fost salvată.</div><?php endif; ?>
    <?php if (isset($_GET['paid'])): ?><div class="flash">Plata a fost înregistrată.</div><?php endif; ?>
    <section class="hero card">
        <span class="av o-av"><?= icon('receipt', 22) ?></span>
        <div class="hero-main">
            <span class="kicker">Comanda #<?= $id ?> · <?= h(d($o['order_date'])) ?></span>
            <h2><?= h($o['title']) ?></h2>
            <div class="hero-tags"><?= order_badge($o['status']) ?><?= pay_badge($o['pay']) ?><?php if ($c): ?><a class="chip" href="./?p=client&c=<?= (int) $c['id'] ?>"><?= icon('users', 14) ?><?= h($c['name']) ?></a><?php endif; ?><?php if ($o['due_date']): ?><span class="chip<?= $o['due_date'] < today() && $o['status'] !== 'finalizat' && $o['status'] !== 'anulat' ? ' warn' : '' ?>"><?= icon('calendar', 14) ?>Termen <?= h(d($o['due_date'], 'd.m')) ?></span><?php endif; ?><?php if ($o['lead_id']): ?><a class="chip" href="./?id=<?= (int) $o['lead_id'] ?>"><?= icon('list', 14) ?>Cerere #<?= (int) $o['lead_id'] ?></a><?php endif; ?></div>
        </div>
    </section>
    <section class="kpis k3">
        <div class="kpi"><span class="k-ic"><?= icon('euro') ?></span><small>Valoare</small><b><?= money($o['amount'], $o['currency']) ?></b><em><?= $o['currency'] !== BASE ? '≈ ' . money($o['amount_eur'], BASE) . ' · 1 EUR = ' . number_format(1 / ((float) $o['rate_eur'] ?: 1), 4, ',', '.') . ' ' . h($o['currency']) : 'în euro' ?></em></div>
        <div class="kpi"><span class="k-ic"><?= icon('check') ?></span><small>Încasat</small><b><?= money($o['paid_eur'], BASE) ?></b><em class="pct"><span class="meter"><i style="width:<?= $pct ?>%"></i></span><?= $pct ?>%</em></div>
        <div class="kpi<?= $o['due_eur'] > 0.5 ? ' k-acc' : '' ?>"><span class="k-ic"><?= icon('clock') ?></span><small>Rest de încasat</small><b><?= money($o['due_eur'], BASE) ?></b><em><?= $o['currency'] !== BASE && $rest > 0 ? '= ' . money($rest, $o['currency']) : ($o['status'] === 'anulat' ? 'comandă anulată' : ($o['due_eur'] > 0.5 ? 'de primit' : 'achitată integral')) ?></em></div>
    </section>
    <div class="grid2">
        <div class="stack">
            <section class="card" id="incasari">
                <h3 class="card-h">Încasări</h3>
                <?php if (!$pays): ?><p class="muted small">Nicio plată încă.</p><?php else: ?>
                    <table class="tbl">
                        <thead><tr><th>Data</th><th>Metodă</th><th class="num">Sumă</th><th class="num">În euro</th><th></th></tr></thead>
                        <tbody>
                            <?php foreach ($pays as $p): ?>
                                <tr>
                                    <td><?= h(d($p['paid_on'])) ?><?php if ($p['note']): ?><small class="muted block"><?= h($p['note']) ?></small><?php endif; ?></td>
                                    <td><?= h(PAY_METHODS[$p['method']] ?? $p['method']) ?></td>
                                    <td class="num"><?= money($p['amount'], $p['currency']) ?></td>
                                    <td class="num muted"><?= money($p['amount_eur'], BASE) ?></td>
                                    <td class="num"><form method="post" class="js-confirm" data-confirm="Ștergi plata din <?= h(d($p['paid_on'])) ?>?"><?= hidden('payment_delete', ['id' => $p['id']]) ?><button class="icon-btn sm" aria-label="Șterge plata"><?= icon('trash', 15) ?></button></form></td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                <?php endif; ?>
                <?php if ($o['status'] !== 'anulat'): ?>
                    <details class="pay-add" <?= !$pays && $o['due_eur'] > 0.5 ? 'open' : '' ?>>
                        <summary class="btn ghost btn-sm"><?= icon('plus', 16) ?>Înregistrează o plată</summary>
                        <form method="post" class="stack mt">
                            <?= hidden('payment_add', ['order_id' => $id]) ?>
                            <div class="row2">
                                <label class="fl"><span>Sumă</span><input name="amount" inputmode="decimal" required value="<?= $rest > 0 ? h(rtrim(rtrim(number_format($rest, 2, '.', ''), '0'), '.')) : '' ?>"></label>
                                <label class="fl"><span>Data plății</span><input type="date" name="paid_on" value="<?= h(today()) ?>" max="<?= h(today()) ?>" required></label>
                            </div>
                            <?= cur_select('currency', $o['currency']) ?>
                            <?= fx_panel('amount', 'currency', 'paid_on', today(), $o['currency']) ?>
                            <div class="row2">
                                <label class="fl"><span>Metodă</span><select name="method"><?php foreach (PAY_METHODS as $k => $v): ?><option value="<?= $k ?>"><?= h($v) ?></option><?php endforeach; ?></select></label>
                                <label class="fl"><span>Notă</span><input name="note" maxlength="255" placeholder="ex. avans 50%"></label>
                            </div>
                            <button class="btn">Adaugă plata</button>
                        </form>
                    </details>
                <?php endif; ?>
            </section>
            <?php if ($o['details']): ?><section class="card"><h3 class="card-h">Detalii</h3><pre><?= h($o['details']) ?></pre></section><?php endif; ?>
            <section class="card">
                <h3 class="card-h">Taskuri</h3>
                <?= task_quick_form(['order_id' => $id, 'client_id' => (int) $o['client_id']], $back, false) ?>
                <?php if ($tasks): $names = $c ? [(int) $c['id'] => $c['name']] : []; ?><ul class="tasks"><?php foreach ($tasks as $t) echo task_item($t, $names, $back); ?></ul><?php endif; ?>
            </section>
        </div>
        <div class="stack">
            <form class="card stack" method="post">
                <h3 class="card-h">Editează comanda</h3>
                <?= hidden('order_save', ['id' => $id]) ?>
                <label class="fl"><span>Titlu</span><input name="title" value="<?= h($o['title']) ?>" required maxlength="160"></label>
                <div class="row2">
                    <label class="fl"><span>Sumă</span><input name="amount" inputmode="decimal" value="<?= h(rtrim(rtrim((string) $o['amount'], '0'), '.')) ?>" required></label>
                    <label class="fl"><span>Data comenzii</span><input type="date" name="order_date" value="<?= h($o['order_date']) ?>" required></label>
                </div>
                <?= cur_select('currency', $o['currency']) ?>
                <?= fx_panel('amount', 'currency', 'order_date', $o['order_date'], $o['currency']) ?>
                <div class="seg" role="radiogroup" aria-label="Status">
                    <?php foreach (ORDER_STATUSES as $k => $v): ?><label class="seg-o o-<?= $k ?>"><input type="radio" name="status" value="<?= $k ?>" <?= $k === $o['status'] ? 'checked' : '' ?>><span><i></i><?= h($v) ?></span></label><?php endforeach; ?>
                </div>
                <label class="fl"><span>Termen de livrare</span><input type="date" name="due_date" value="<?= h((string) $o['due_date']) ?>"></label>
                <label class="fl"><span>Detalii</span><textarea name="details" rows="4"><?= h((string) $o['details']) ?></textarea></label>
                <button class="btn">Salvează</button>
                <p class="muted small">Cursul se recalculează doar dacă schimbi moneda, data sau bifezi „Curs propriu”.</p>
            </form>
            <form method="post" class="js-confirm" data-confirm="Ștergi comanda #<?= $id ?> și plățile ei?">
                <?= hidden('order_delete', ['id' => $id]) ?>
                <button class="btn danger btn-sm"><?= icon('trash', 16) ?>Șterge comanda</button>
            </form>
        </div>
    </div>
    <?php layout('#' . $id . ' ' . $o['title'], 'orders', ob_get_clean(), 'Comanda #' . $id);
}

// ---------- comandă nouă ----------
if ($page === 'order_new') {
    $lead = null;
    if (!empty($_GET['lead'])) {
        $q = db()->prepare('SELECT * FROM leads WHERE id = ?');
        $q->execute([(int) $_GET['lead']]);
        $lead = $q->fetch() ?: null;
    }
    $pre = (int) ($_GET['client'] ?? 0) ?: (int) ($lead['client_id'] ?? 0);
    $stats = client_stats();
    $clients = db()->query('SELECT * FROM clients')->fetchAll();
    // întâi clienții recurenți și cei cu comenzi recente
    usort($clients, fn ($a, $b) => [($stats[(int) $b['id']]['orders'] ?? 0) >= 2, $stats[(int) $b['id']]['last'] ?? $b['created_at']] <=> [($stats[(int) $a['id']]['orders'] ?? 0) >= 2, $stats[(int) $a['id']]['last'] ?? $a['created_at']]);
    $mode = $pre && client($pre) ? 'existing' : ($clients && !$lead ? 'existing' : 'new');
    $prefill = $lead ? ['name' => $lead['name'], 'company' => $lead['company'] ?? '', 'email' => $lead['email'], 'phone' => $lead['phone'], 'country' => $lead['country'] ?? ''] : [];
    $err = $_GET['err'] ?? '';
    ob_start(); ?>
    <p class="lead-txt">Comenzile pot fi și din trecut: alegi data, moneda (EUR, RON, MDL, USD) și suma, iar conversia în euro se face automat la cursul BNR din ziua aceea.</p>
    <?php if ($err === 'client'): ?><div class="flash err">Alege un client existent sau scrie numele clientului nou.</div><?php endif; ?>
    <?php if ($err === 'order'): ?><div class="flash err">Completează titlul și suma comenzii.</div><?php endif; ?>
    <form method="post" class="order-form js-when-scope">
        <?= hidden('order_create', $lead ? ['lead_id' => $lead['id']] : []) ?>
        <section class="card stack">
            <div class="card-top"><h3 class="card-h"><span class="step">1</span>Client</h3></div>
            <div class="seg seg-2" role="radiogroup" aria-label="Tip client">
                <label class="seg-o"><input type="radio" name="client_mode" value="existing" <?= $mode === 'existing' ? 'checked' : '' ?> <?= $clients ? '' : 'disabled' ?>><span><?= icon('users', 16) ?>Client existent<?= $clients ? ' (' . count($clients) . ')' : '' ?></span></label>
                <label class="seg-o"><input type="radio" name="client_mode" value="new" <?= $mode === 'new' ? 'checked' : '' ?>><span><?= icon('plus', 16) ?>Client nou</span></label>
            </div>
            <?php if ($clients): ?>
                <div class="picker" data-when="client_mode=existing">
                    <label class="search"><?= icon('search', 18) ?><input class="js-picker-q" placeholder="Caută după nume, firmă, email…" aria-label="Caută client"></label>
                    <div class="pick-list js-picker">
                        <?php foreach ($clients as $c): $s = $stats[(int) $c['id']] ?? null; ?>
                            <label class="pick" data-q="<?= h(mb_strtolower($c['name'] . ' ' . $c['company'] . ' ' . $c['email'] . ' ' . $c['phone'])) ?>">
                                <input type="radio" name="client_id" value="<?= (int) $c['id'] ?>" <?= (int) $c['id'] === $pre ? 'checked' : '' ?>>
                                <?= avatar($c['name']) ?>
                                <span class="mi-t"><b><?= h($c['name']) ?><?php if (($s['orders'] ?? 0) >= 2): ?> <span class="tag-rec">recurent</span><?php endif; ?></b><small><?= h(implode(' · ', array_filter([$c['company'], $s ? $s['orders'] . ' ' . ($s['orders'] === 1 ? 'comandă' : 'comenzi') . ', ' . money($s['total'], BASE, 0) : 'fără comenzi']))) ?></small></span>
                            </label>
                        <?php endforeach; ?>
                        <p class="muted small pick-none" hidden>Niciun client găsit. Alege „Client nou”.</p>
                    </div>
                </div>
            <?php endif; ?>
            <div class="stack" data-when="client_mode=new">
                <?= client_inputs($prefill, 'c_', false) ?>
            </div>
        </section>

        <section class="card stack">
            <div class="card-top"><h3 class="card-h"><span class="step">2</span>Comanda</h3></div>
            <label class="fl"><span>Ce ai livrat / ce livrezi *</span><input name="title" required maxlength="160" value="<?= h((string) ($lead['project'] ?? '')) ?>" placeholder="ex. Site de prezentare, mentenanță 3 luni…"></label>
            <div class="row2">
                <label class="fl"><span>Sumă *</span><input name="amount" inputmode="decimal" required value="<?= $lead && lead_value($lead) ? lead_value($lead) : '' ?>" placeholder="ex. 1500"></label>
                <label class="fl"><span>Data comenzii</span><input type="date" name="order_date" value="<?= h(today()) ?>" required></label>
            </div>
            <?= cur_select('currency', 'EUR') ?>
            <?= fx_panel('amount', 'currency', 'order_date', today(), 'EUR') ?>
            <div class="seg" role="radiogroup" aria-label="Status">
                <?php foreach (ORDER_STATUSES as $k => $v): ?><label class="seg-o o-<?= $k ?>"><input type="radio" name="status" value="<?= $k ?>" <?= $k === 'in_lucru' ? 'checked' : '' ?>><span><i></i><?= h($v) ?></span></label><?php endforeach; ?>
            </div>
            <div class="row2">
                <label class="fl"><span>Termen de livrare</span><input type="date" name="due_date"></label>
                <span></span>
            </div>
            <label class="fl"><span>Detalii</span><textarea name="details" rows="3" placeholder="Ce include, link-uri, observații…"></textarea></label>
        </section>

        <section class="card stack">
            <div class="card-top"><h3 class="card-h"><span class="step">3</span>Încasare</h3></div>
            <div class="seg" role="radiogroup" aria-label="Încasare">
                <label class="seg-o"><input type="radio" name="pay" value="none" checked><span>Încă neîncasat</span></label>
                <label class="seg-o"><input type="radio" name="pay" value="full"><span>Încasat integral</span></label>
                <label class="seg-o"><input type="radio" name="pay" value="partial"><span>Avans / parțial</span></label>
            </div>
            <div class="stack" data-when="pay=full,partial">
                <div class="row2">
                    <label class="fl" data-when="pay=partial"><span>Suma încasată (în moneda comenzii)</span><input name="pay_amount" inputmode="decimal" placeholder="ex. 750"></label>
                    <label class="fl"><span>Data încasării</span><input type="date" name="pay_date" value="<?= h(today()) ?>" class="js-follow-date" data-follow="order_date"></label>
                </div>
                <label class="fl"><span>Metodă</span><select name="pay_method"><?php foreach (PAY_METHODS as $k => $v): ?><option value="<?= $k ?>"><?= h($v) ?></option><?php endforeach; ?></select></label>
            </div>
            <?php if ($lead): ?>
                <label class="check"><input type="checkbox" name="mark_won" value="1" <?= $lead['status'] !== 'castigat' ? 'checked' : '' ?>><span>Marchează cererea #<?= (int) $lead['id'] ?> (<?= h($lead['name']) ?>) ca <b>Câștigat</b></span></label>
            <?php endif; ?>
            <button class="btn btn-lg"><?= icon('check', 18) ?>Salvează comanda</button>
        </section>
    </form>
    <?php layout('Comandă nouă', 'orders', ob_get_clean());
}

// ---------- Venituri ----------
if ($page === 'revenue') {
    $tz = new DateTimeZone(TZ);
    $now = new DateTimeImmutable('today', $tz);
    $per = $_GET['per'] ?? 'year';
    $view = cur($_GET['cur'] ?? BASE);
    $first = db()->query('SELECT MIN(d) FROM (SELECT MIN(order_date) d FROM orders UNION ALL SELECT MIN(paid_on) d FROM payments) x')->fetchColumn() ?: $now->format('Y-m-d');
    [$from, $to, $label] = match ($per) {
        'month' => [$now->modify('first day of this month'), $now->modify('last day of this month'), 'Luna aceasta'],
        'prev' => [$now->modify('first day of last month'), $now->modify('last day of last month'), 'Luna trecută'],
        'lastyear' => [$now->modify('first day of january last year'), $now->modify('last day of december last year'), 'Anul trecut'],
        '12m' => [$now->modify('first day of this month')->modify('-11 months'), $now->modify('last day of this month'), 'Ultimele 12 luni'],
        'all' => [new DateTimeImmutable(substr($first, 0, 7) . '-01', $tz), $now->modify('last day of this month'), 'De la început'],
        'custom' => [new DateTimeImmutable(valid_date($_GET['from'] ?? null) ?? $now->modify('first day of this month')->format('Y-m-d'), $tz), new DateTimeImmutable(valid_date($_GET['to'] ?? null) ?? $now->format('Y-m-d'), $tz), 'Perioadă aleasă'],
        default => [$now->modify('first day of january this year'), $now->modify('last day of december this year'), 'Anul ' . $now->format('Y')],
    };
    if ($per === 'year') $label = 'Anul ' . $now->format('Y');
    if ($to < $from) [$from, $to] = [$to, $from];
    $f = $from->format('Y-m-d');
    $t = $to->format('Y-m-d');
    // perioada anterioară, de aceeași lungime, pentru comparație
    $len = (int) $from->diff($to)->days + 1;
    $pf = $from->modify("-$len days")->format('Y-m-d');
    $pt = $from->modify('-1 day')->format('Y-m-d');
    if (in_array($per, ['year', 'lastyear', 'month', 'prev', '12m'], true)) {
        $months = $per === '12m' ? 12 : (in_array($per, ['year', 'lastyear'], true) ? 12 : 1);
        $pf = $from->modify("-$months months")->format('Y-m-d');
        $pt = $from->modify('-1 day')->format('Y-m-d');
    }
    $today = fx_table(today());
    $show = fn (float $eur, int $dec = 0) => money(in_cur($eur, $view, $today), $view, $dec);

    $pays = db()->query('SELECT * FROM payments ORDER BY paid_on')->fetchAll();
    $orders = enrich_orders(db()->query('SELECT * FROM orders ORDER BY order_date')->fetchAll());
    $in = fn (string $d, string $a, string $b) => $d >= $a && $d <= $b;

    $cash = $cashPrev = $sold = $soldPrev = 0.0;
    $nOrders = 0;
    $byCur = $byMethod = $byClient = [];
    foreach ($pays as $p) {
        if ($in($p['paid_on'], $f, $t)) {
            $cash += (float) $p['amount_eur'];
            $byCur[$p['currency']] ??= ['orig' => 0.0, 'eur' => 0.0, 'n' => 0];
            $byCur[$p['currency']]['orig'] += (float) $p['amount'];
            $byCur[$p['currency']]['eur'] += (float) $p['amount_eur'];
            $byCur[$p['currency']]['n']++;
            $byMethod[$p['method']] = ($byMethod[$p['method']] ?? 0) + (float) $p['amount_eur'];
            $byClient[(int) $p['client_id']] = ($byClient[(int) $p['client_id']] ?? 0) + (float) $p['amount_eur'];
        } elseif ($in($p['paid_on'], $pf, $pt)) {
            $cashPrev += (float) $p['amount_eur'];
        }
    }
    // clienți noi = prima lor comandă e în perioada aleasă
    $firstOrder = [];
    foreach ($orders as $o) if ($o['status'] !== 'anulat') $firstOrder[(int) $o['client_id']] ??= $o['order_date'];
    $soldNew = 0.0;
    $newClients = [];
    foreach ($orders as $o) {
        if ($o['status'] === 'anulat') continue;
        if ($in($o['order_date'], $f, $t)) {
            $sold += (float) $o['amount_eur'];
            $nOrders++;
            if ($firstOrder[(int) $o['client_id']] >= $f) { $soldNew += (float) $o['amount_eur']; $newClients[(int) $o['client_id']] = true; }
        } elseif ($in($o['order_date'], $pf, $pt)) {
            $soldPrev += (float) $o['amount_eur'];
        }
    }
    $outstanding = array_filter($orders, fn ($o) => $o['due_eur'] > 0.5);
    usort($outstanding, fn ($a, $b) => strcmp($a['order_date'], $b['order_date']));
    $dueTotal = array_sum(array_column($outstanding, 'due_eur'));
    arsort($byClient);
    $names = [];
    foreach (db()->query('SELECT id, name, company FROM clients') as $c) $names[(int) $c['id']] = $c['name'];

    // grafic: pe zile (perioadă ≤ 62 zile) sau pe luni
    $daily = $len <= 62;
    $buckets = [];
    $cursor = $daily ? $from : $from->modify('first day of this month');
    $lunaS = ['ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    while ($cursor <= $to) {
        $k = $cursor->format($daily ? 'Y-m-d' : 'Y-m');
        $buckets[$k] = ['cash' => 0.0, 'sold' => 0.0, 'label' => $daily ? $cursor->format('j') : $lunaS[(int) $cursor->format('n') - 1] . ($len > 400 ? ' ' . $cursor->format('y') : '')];
        $cursor = $cursor->modify($daily ? '+1 day' : '+1 month');
    }
    $key = fn (string $d) => $daily ? $d : substr($d, 0, 7);
    foreach ($pays as $p) if ($in($p['paid_on'], $f, $t) && isset($buckets[$key($p['paid_on'])])) $buckets[$key($p['paid_on'])]['cash'] += (float) $p['amount_eur'];
    foreach ($orders as $o) if ($o['status'] !== 'anulat' && $in($o['order_date'], $f, $t) && isset($buckets[$key($o['order_date'])])) $buckets[$key($o['order_date'])]['sold'] += (float) $o['amount_eur'];
    $max = max(1, ...array_map(fn ($b) => max($b['cash'], $b['sold']), array_values($buckets) ?: [['cash' => 0, 'sold' => 0]]));
    $delta = fn (float $a, float $b) => $b > 0 ? (int) round(($a - $b) * 100 / $b) : null;
    $dc = $delta($cash, $cashPrev);
    $ds = $delta($sold, $soldPrev);
    $link = fn (array $over) => './?' . http_build_query(array_filter(array_merge(['p' => 'revenue', 'per' => $per, 'cur' => $view === BASE ? '' : $view], $over)));
    ob_start(); ?>
    <div class="rev-head">
        <nav class="tabs">
            <?php foreach (['month' => 'Luna aceasta', 'prev' => 'Luna trecută', 'year' => $now->format('Y'), 'lastyear' => (string) ((int) $now->format('Y') - 1), '12m' => '12 luni', 'all' => 'Tot'] as $k => $v): ?>
                <a href="<?= h($link(['per' => $k, 'from' => '', 'to' => ''])) ?>" class="<?= $per === $k ? 'on' : '' ?>"><?= h($v) ?></a>
            <?php endforeach; ?>
        </nav>
        <form class="rev-custom" method="get">
            <input type="hidden" name="p" value="revenue"><input type="hidden" name="per" value="custom"><?php if ($view !== BASE): ?><input type="hidden" name="cur" value="<?= h($view) ?>"><?php endif; ?>
            <input type="date" name="from" value="<?= h($f) ?>" aria-label="De la"><span>–</span><input type="date" name="to" value="<?= h($t) ?>" aria-label="Până la"><button class="btn ghost btn-sm">Aplică</button>
        </form>
        <div class="seg cur-seg cur-view" aria-label="Afișează în">
            <?php foreach (array_keys(CURRENCIES) as $c): ?><a class="seg-o<?= $c === $view ? ' on' : '' ?>" href="<?= h($link(['cur' => $c === BASE ? '' : $c, 'from' => $per === 'custom' ? $f : '', 'to' => $per === 'custom' ? $t : ''])) ?>"><span><?= $c ?></span></a><?php endforeach; ?>
        </div>
    </div>
    <p class="muted small rev-sub"><?= h($label) ?>: <?= h(d($f)) ?> – <?= h(d($t)) ?><?= $view !== BASE ? ' · sumele sunt convertite din euro la cursul de azi (1 EUR = ' . number_format(1 / ($today['rates'][$view] ?: 1), 4, ',', '.') . ' ' . h($view) . ')' : '' ?></p>
    <section class="kpis">
        <div class="kpi k-acc"><span class="k-ic"><?= icon('euro') ?></span><small>Încasat</small><b><?= $show($cash) ?></b><em class="<?= $dc === null ? '' : ($dc >= 0 ? 'up' : 'down') ?>"><?= $dc === null ? 'bani intrați în perioadă' : ($dc >= 0 ? '+' : '') . $dc . '% față de perioada anterioară' ?></em></div>
        <div class="kpi"><span class="k-ic"><?= icon('receipt') ?></span><small>Vândut (comenzi)</small><b><?= $show($sold) ?></b><em class="<?= $ds === null ? '' : ($ds >= 0 ? 'up' : 'down') ?>"><?= $nOrders ?> <?= $nOrders === 1 ? 'comandă' : 'comenzi' ?><?= $ds === null ? '' : ' · ' . ($ds >= 0 ? '+' : '') . $ds . '%' ?></em></div>
        <div class="kpi"><span class="k-ic"><?= icon('trophy') ?></span><small>Valoare medie comandă</small><b><?= $show($nOrders ? $sold / $nOrders : 0) ?></b><em><?= count($newClients) ?> <?= count($newClients) === 1 ? 'client nou' : 'clienți noi' ?> · <?= $sold > 0 ? round(($sold - $soldNew) * 100 / $sold) : 0 ?>% din recurenți</em></div>
        <a class="kpi<?= $dueTotal > 0.5 ? ' warn-k' : '' ?>" href="./?p=orders&pay=partial"><span class="k-ic"><?= icon('clock') ?></span><small>De încasat (total)</small><b><?= $show($dueTotal) ?></b><em><?= count($outstanding) ?> <?= count($outstanding) === 1 ? 'comandă' : 'comenzi' ?> cu rest de plată</em></a>
    </section>
    <section class="card chart-card">
        <div class="card-top"><h3 class="card-h">Încasat vs. vândut, <?= $daily ? 'pe zile' : 'pe luni' ?></h3><span class="legend"><i class="lg-cash"></i>Încasat <i class="lg-sold"></i>Vândut</span></div>
        <div class="rchart<?= count($buckets) > 16 ? ' dense' : '' ?>" role="img" aria-label="Grafic cu încasările și vânzările">
            <?php foreach ($buckets as $k => $b): ?>
                <div class="rc-g" title="<?= h($daily ? d($k) : $b['label'] . ' ' . substr($k, 0, 4)) ?>: încasat <?= h($show($b['cash'])) ?>, vândut <?= h($show($b['sold'])) ?>">
                    <div class="rc-bars"><i class="rc-cash" style="--v:<?= round($b['cash'] / $max, 3) ?>"></i><i class="rc-sold" style="--v:<?= round($b['sold'] / $max, 3) ?>"></i></div>
                    <span><?= h($b['label']) ?></span>
                </div>
            <?php endforeach; ?>
        </div>
        <?php if (!$cash && !$sold): ?><p class="muted small">Nicio încasare sau comandă în perioada aleasă. Adaugă comenzi (și din trecut) din „Comandă nouă”.</p><?php endif; ?>
    </section>
    <div class="grid3">
        <section class="card">
            <h3 class="card-h">Top clienți (încasat)</h3>
            <?php if (!$byClient): ?><p class="muted small">Nimic în perioada aleasă.</p><?php endif; ?>
            <ol class="toplist">
                <?php foreach (array_slice($byClient, 0, 8, true) as $cid => $v): ?>
                    <li><a href="./?p=client&c=<?= $cid ?>"><span><?= h($names[$cid] ?? '—') ?></span><b><?= $show($v) ?></b></a><span class="meter"><i style="width:<?= round($v * 100 / max($byClient)) ?>%"></i></span></li>
                <?php endforeach; ?>
            </ol>
        </section>
        <section class="card">
            <h3 class="card-h">Pe monede</h3>
            <?php if (!$byCur): ?><p class="muted small">Nimic în perioada aleasă.</p><?php endif; ?>
            <ul class="curlist">
                <?php foreach ($byCur as $c => $v): ?>
                    <li><span class="cur-tag"><?= h($c) ?></span><span><b><?= money($v['orig'], $c) ?></b><small><?= $v['n'] ?> <?= $v['n'] === 1 ? 'plată' : 'plăți' ?><?= $c !== BASE ? ' · ' . money($v['eur'], BASE, 0) . ' la cursul zilei' : '' ?></small></span><em><?= $cash > 0 ? round($v['eur'] * 100 / $cash) : 0 ?>%</em></li>
                <?php endforeach; ?>
            </ul>
            <?php if ($byMethod): arsort($byMethod); ?>
                <h3 class="card-h mt">Pe metode</h3>
                <div class="splits"><?php foreach ($byMethod as $m => $v): ?><div><small><?= h(PAY_METHODS[$m] ?? $m) ?></small><span class="meter"><i style="width:<?= round($v * 100 / $cash) ?>%"></i></span><b><?= $show($v) ?></b></div><?php endforeach; ?></div>
            <?php endif; ?>
        </section>
        <section class="card">
            <div class="card-top"><h3 class="card-h">De încasat</h3><span class="muted small">toate perioadele</span></div>
            <?php if (!$outstanding): ?><p class="muted small">Nicio sumă restantă.</p><?php endif; ?>
            <ul class="mini">
                <?php foreach (array_slice($outstanding, 0, 8) as $o): ?>
                    <li><a href="./?p=order&o=<?= (int) $o['id'] ?>"><span class="mi-t"><b><?= h($o['client_name']) ?></b><small><?= h($o['title']) ?> · <?= h(d($o['order_date'])) ?></small></span><b class="warn nowrap"><?= $show($o['due_eur']) ?></b></a></li>
                <?php endforeach; ?>
            </ul>
        </section>
    </div>
    <?php layout('Venituri', 'revenue', ob_get_clean());
}
