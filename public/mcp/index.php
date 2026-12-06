<?php
// Server MCP (Model Context Protocol) pentru webshft, transport „streamable HTTP”, fără stare și doar citire.
// Agenții AI îl găsesc prin /.well-known/mcp/server-card.json. Datele vin din data.json, generat la build din
// src/content/*.js și src/site.js (vezi seo.js), deci prețurile și textele sunt mereu aceleași ca pe site.
// Uneltele (nume, descrieri, parametri) sunt definite în seo.js (MCP_TOOLS) și publicate în server-card.json.

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Authorization');
header('Access-Control-Expose-Headers: Mcp-Session-Id');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
  // fără flux SSE: serverul răspunde doar la POST
  http_response_code(405);
  header('Allow: POST, OPTIONS');
  header('Content-Type: application/json');
  echo json_encode(['error' => 'Use POST with a JSON-RPC message. Server card: /.well-known/mcp/server-card.json']);
  exit;
}

$data = json_decode(@file_get_contents(__DIR__ . '/data.json'), true);
$card = json_decode(@file_get_contents(__DIR__ . '/../.well-known/mcp/server-card.json'), true);
$SUPPORTED = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

function reply($id, $result = null, $error = null) {
  $msg = ['jsonrpc' => '2.0', 'id' => $id];
  if ($error) $msg['error'] = $error; else $msg['result'] = $result;
  return $msg;
}

function tool_result($payload) {
  return [
    'content' => [['type' => 'text', 'text' => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)]],
    'structuredContent' => $payload,
    'isError' => false,
  ];
}

function handle($msg, $data, $card, $SUPPORTED) {
  if (!is_array($msg) || ($msg['jsonrpc'] ?? null) !== '2.0' || !isset($msg['method'])) {
    return reply($msg['id'] ?? null, null, ['code' => -32600, 'message' => 'Invalid Request']);
  }
  $id = $msg['id'] ?? null;
  $isNotification = !array_key_exists('id', $msg);
  $params = $msg['params'] ?? [];
  if ($isNotification) return null; // notifications/initialized etc.

  switch ($msg['method']) {
    case 'initialize':
      $asked = $params['protocolVersion'] ?? '';
      return reply($id, [
        'protocolVersion' => in_array($asked, $SUPPORTED, true) ? $asked : $card['protocolVersion'],
        'capabilities' => ['tools' => ['listChanged' => false]],
        'serverInfo' => $card['serverInfo'],
        'instructions' => $card['instructions'],
      ]);
    case 'ping':
      return reply($id, new stdClass());
    case 'tools/list':
      return reply($id, ['tools' => $card['tools']]);
    case 'tools/call':
      $name = $params['name'] ?? '';
      $args = $params['arguments'] ?? [];
      $lang = ($args['lang'] ?? 'en') === 'ro' ? 'ro' : 'en';
      $L = $data['lang'][$lang];
      switch ($name) {
        case 'get_price':
          $type = $args['type'] ?? '';
          foreach ($L['types'] as $t) {
            if ($t['id'] === $type) {
              return reply($id, tool_result($t + ['currency' => 'EUR', 'vat' => $data['vat'], 'maintenance_from_eur_month' => $L['maintenance_from_eur_month'], 'note' => 'Starting price. The final quote is sent in writing within 24h after a short call.']));
            }
          }
          return reply($id, ['content' => [['type' => 'text', 'text' => 'Unknown type. Use one of: landing, prezentare, magazin, crm, aplicatie.']], 'isError' => true]);
        case 'list_services':
          return reply($id, tool_result(['services' => $L['services'], 'packages' => $L['packages'], 'currency' => 'EUR', 'vat' => $data['vat'], 'pricing_page' => $L['pages']['pricing']]));
        case 'list_projects':
          return reply($id, tool_result(['projects' => $L['projects']]));
        case 'get_contact':
          return reply($id, tool_result($data['contact'] + ['contact_form' => $L['pages']['contact'], 'price_calculator' => $L['pages']['calculator'], 'faq' => $L['faq']]));
      }
      return reply($id, null, ['code' => -32602, 'message' => "Unknown tool: $name"]);
  }
  return reply($id, null, ['code' => -32601, 'message' => 'Method not found']);
}

$body = json_decode(file_get_contents('php://input'), true);
if ($body === null) {
  header('Content-Type: application/json');
  echo json_encode(reply(null, null, ['code' => -32700, 'message' => 'Parse error']));
  exit;
}

$isBatch = is_array($body) && array_is_list($body);
$out = [];
foreach ($isBatch ? $body : [$body] as $msg) {
  $r = handle($msg, $data, $card, $SUPPORTED);
  if ($r !== null) $out[] = $r;
}
if (!$out) { http_response_code(202); exit; } // doar notificări
header('Content-Type: application/json');
echo json_encode($isBatch ? $out : $out[0], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
