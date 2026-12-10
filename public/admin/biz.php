<?php
// Date și calcule pentru CRM-ul extins: clienți, comenzi, încasări, taskuri. Inclus din index.php și api.php.
declare(strict_types=1);
require_once __DIR__ . '/fx.php';

const ORDER_STATUSES = ['nou' => 'Nouă', 'in_lucru' => 'În lucru', 'finalizat' => 'Finalizată', 'anulat' => 'Anulată'];
const PAY_METHODS = ['transfer' => 'Transfer bancar', 'card' => 'Card', 'cash' => 'Numerar', 'altul' => 'Altă metodă'];
const PAY_STATES = ['neplatit' => 'Neîncasat', 'partial' => 'Parțial', 'platit' => 'Încasat'];

function valid_date(?string $s): ?string
{
    $s = (string) $s;
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $s)) return null;
    [$y, $m, $d] = array_map('intval', explode('-', $s));
    return checkdate($m, $d, $y) && $y >= 2000 && $y <= 2100 ? $s : null;
}

// „1.234,50”, „1234.5”, „1 234” → 1234.5
function amount_in(mixed $s): float
{
    $s = preg_replace('/[^\d.,-]/', '', (string) $s);
    if ($s === '' || $s === null) return 0.0;
    if (str_contains($s, ',') && str_contains($s, '.')) {
        $s = strrpos($s, ',') > strrpos($s, '.') ? str_replace(['.', ','], ['', '.'], $s) : str_replace(',', '', $s);
    } elseif (str_contains($s, ',')) {
        $s = str_replace(',', '.', $s);
    }
    return max(0.0, round((float) $s, 2));
}

function client(int $id): ?array
{
    $q = db()->prepare('SELECT * FROM clients WHERE id = ?');
    $q->execute([$id]);
    return $q->fetch() ?: null;
}

function order(int $id): ?array
{
    $q = db()->prepare('SELECT * FROM orders WHERE id = ?');
    $q->execute([$id]);
    return $q->fetch() ?: null;
}

// încasat (EUR) pe fiecare comandă: [order_id => sumă]
function paid_by_order(): array
{
    $out = [];
    foreach (db()->query('SELECT order_id, SUM(amount_eur) s FROM payments GROUP BY order_id') as $r) $out[(int) $r['order_id']] = (float) $r['s'];
    return $out;
}

// adaugă la comenzi: paid_eur, due_eur (rest de încasat), pay (neplatit / partial / platit), client_name
function enrich_orders(array $orders): array
{
    if (!$orders) return [];
    $paid = paid_by_order();
    $names = [];
    foreach (db()->query('SELECT id, name, company FROM clients') as $c) $names[(int) $c['id']] = $c;
    foreach ($orders as &$o) {
        $o['paid_eur'] = $paid[(int) $o['id']] ?? 0.0;
        $total = (float) $o['amount_eur'];
        $o['due_eur'] = $o['status'] === 'anulat' ? 0.0 : max(0.0, round($total - $o['paid_eur'], 2));
        $o['pay'] = $o['paid_eur'] <= 0.009 ? 'neplatit' : ($o['due_eur'] <= 0.5 ? 'platit' : 'partial');
        $o['client_name'] = $names[(int) $o['client_id']]['name'] ?? '—';
        $o['client_company'] = $names[(int) $o['client_id']]['company'] ?? '';
    }
    return $orders;
}

// statistici pe client: comenzi, total, încasat, de încasat, prima și ultima comandă
function client_stats(): array
{
    $s = [];
    foreach (enrich_orders(db()->query('SELECT * FROM orders')->fetchAll()) as $o) {
        $c = (int) $o['client_id'];
        $s[$c] ??= ['orders' => 0, 'total' => 0.0, 'paid' => 0.0, 'due' => 0.0, 'first' => null, 'last' => null];
        if ($o['status'] !== 'anulat') { $s[$c]['orders']++; $s[$c]['total'] += (float) $o['amount_eur']; }
        $s[$c]['paid'] += $o['paid_eur'];
        $s[$c]['due'] += $o['due_eur'];
        $s[$c]['first'] = $s[$c]['first'] === null || $o['order_date'] < $s[$c]['first'] ? $o['order_date'] : $s[$c]['first'];
        $s[$c]['last'] = $s[$c]['last'] === null || $o['order_date'] > $s[$c]['last'] ? $o['order_date'] : $s[$c]['last'];
    }
    return $s;
}

function add_payment(array $order, string $day, float $amount, string $currency, string $method, string $note = '', ?float $rate = null): void
{
    if ($amount <= 0) return;
    $rate = $rate && $rate > 0 ? $rate : fx_rate($currency, $day)[0];
    db()->prepare('INSERT INTO payments (created_at, order_id, client_id, paid_on, amount, currency, rate_eur, amount_eur, method, note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([now(), $order['id'], $order['client_id'], $day, $amount, $currency, $rate, round($amount * $rate, 2),
            array_key_exists($method, PAY_METHODS) ? $method : 'transfer', clip($note, 255)]);
}

function delete_order(int $id): void
{
    db()->prepare('DELETE FROM payments WHERE order_id = ?')->execute([$id]);
    db()->prepare('UPDATE tasks SET order_id = NULL WHERE order_id = ?')->execute([$id]);
    db()->prepare('DELETE FROM orders WHERE id = ?')->execute([$id]);
}

function d(?string $ymd, string $fmt = 'd.m.Y'): string
{
    return $ymd ? date($fmt, strtotime($ymd)) : '';
}

function pay_badge(string $pay): string
{
    return '<span class="badge p-' . h($pay) . '"><i></i>' . h(PAY_STATES[$pay] ?? $pay) . '</span>';
}

function order_badge(string $st): string
{
    return '<span class="badge o-' . h($st) . '"><i></i>' . h(ORDER_STATUSES[$st] ?? $st) . '</span>';
}

function open_tasks_due(): int
{
    $q = db()->prepare('SELECT COUNT(*) FROM tasks WHERE done_at IS NULL AND due_date IS NOT NULL AND due_date <= ?');
    $q->execute([today()]);
    return (int) $q->fetchColumn();
}

// câmpurile ascunse de pe orice formular POST
function hidden(string $action, array $extra = []): string
{
    $h = '<input type="hidden" name="action" value="' . h($action) . '"><input type="hidden" name="csrf" value="' . h(csrf()) . '">';
    foreach ($extra as $k => $v) $h .= '<input type="hidden" name="' . h($k) . '" value="' . h((string) $v) . '">';
    return $h;
}

function cur_select(string $name, string $sel, string $class = ''): string
{
    $h = '<div class="seg cur-seg ' . h($class) . '" role="radiogroup" aria-label="Monedă">';
    foreach (array_keys(CURRENCIES) as $c) {
        $h .= '<label class="seg-o"><input type="radio" name="' . h($name) . '" value="' . $c . '"' . ($c === $sel ? ' checked' : '') . '><span>' . $c . '</span></label>';
    }
    return $h . '</div>';
}
