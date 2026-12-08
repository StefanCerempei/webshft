<?php
// POST /api/lead.php: primește cererile din formularul de contact și din calculatorul de preț,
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

$lead = [
    'source' => in_array($in['source'] ?? '', ['contact', 'oferta'], true) ? $in['source'] : 'contact',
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
];

if ($lead['name'] === '' || !filter_var($lead['email'], FILTER_VALIDATE_EMAIL)) {
    out(422, ['ok' => false, 'error' => 'invalid']);
}
// la calculatorul de preț telefonul e obligatoriu (7–15 cifre)
$phoneDigits = strlen(preg_replace('/\D/', '', $lead['phone']));
if ($lead['source'] === 'oferta' && ($phoneDigits < 7 || $phoneDigits > 15)) {
    out(422, ['ok' => false, 'error' => 'invalid']);
}

try {
    if (too_many('lead', 5, 3600)) out(429, ['ok' => false, 'error' => 'rate']);
    note_attempt('lead');

    $t = now();
    db()->prepare('INSERT INTO leads (created_at, updated_at, source, lang, name, email, phone, services, budget, project, estimate, details, message, status, notes, ip_hash, user_agent)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([$t, $t, $lead['source'], $lead['lang'], $lead['name'], $lead['email'], $lead['phone'], $lead['services'],
            $lead['budget'], $lead['project'], $lead['estimate'], $lead['details'], $lead['message'], 'nou', '',
            ip_hash(), clip($_SERVER['HTTP_USER_AGENT'] ?? '', 255)]);
    $id = (int) db()->lastInsertId();
    log_activity($id, 'created', $lead['source'] === 'oferta' ? 'Cerere din calculatorul de preț' : 'Cerere din formularul de contact');
} catch (Throwable $e) {
    error_log('webshft lead: ' . $e->getMessage());
    out(500, ['ok' => false, 'error' => 'server']);
}

// notificare pe email (dacă nu merge, cererea rămâne oricum salvată în CRM)
$cfg = config();
if (!empty($cfg['notify'])) {
    $host = $_SERVER['HTTP_HOST'] ?? 'webshft.online';
    $kind = $lead['source'] === 'oferta' ? 'Calculator de preț' : 'Formular de contact';
    $lines = array_filter([
        "Cerere nouă #$id ($kind)",
        '',
        "Nume: {$lead['name']}",
        "Email: {$lead['email']}",
        $lead['phone'] ? "Telefon: {$lead['phone']}" : null,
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
