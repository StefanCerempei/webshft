<?php
// API intern al CRM-ului (doar pentru admin autentificat):
//   GET  api.php?a=poll&since=ID  → câte cereri noi au venit după ID (pentru notificarea din pagină)
//   POST api.php?a=status          → schimbă statusul unei cereri (lista și pipeline-ul), cu header X-CSRF
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('Content-Type: application/json; charset=utf-8');

function reply(int $code, array $data): never
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if (!logged()) reply(401, ['ok' => false]);

$a = $_GET['a'] ?? '';

if ($a === 'poll') {
    $since = (int) ($_GET['since'] ?? 0);
    $q = db()->prepare('SELECT id, name FROM leads WHERE id > ? ORDER BY id DESC');
    $q->execute([$since]);
    $rows = $q->fetchAll();
    reply(200, ['ok' => true, 'count' => count($rows), 'max' => $rows ? (int) $rows[0]['id'] : $since, 'names' => array_column(array_slice($rows, 0, 3), 'name'), 'new' => new_count()]);
}

if ($a === 'status' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf();
    $in = json_decode(file_get_contents('php://input') ?: '', true) ?: [];
    $id = (int) ($in['id'] ?? 0);
    $status = (string) ($in['status'] ?? '');
    if (!array_key_exists($status, STATUSES)) reply(422, ['ok' => false]);
    $q = db()->prepare('SELECT status FROM leads WHERE id = ?');
    $q->execute([$id]);
    $old = $q->fetchColumn();
    if ($old === false) reply(404, ['ok' => false]);
    if ($old !== $status) {
        db()->prepare('UPDATE leads SET status = ?, updated_at = ? WHERE id = ?')->execute([$status, now(), $id]);
        log_activity($id, 'status', STATUSES[$old] . ' → ' . STATUSES[$status]);
    }
    reply(200, ['ok' => true, 'label' => STATUSES[$status], 'new' => new_count()]);
}

reply(400, ['ok' => false]);
