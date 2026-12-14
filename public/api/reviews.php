<?php
// GET /api/reviews.php?lang=ro|en: recenziile de pe profilul Google Business, prin Google Places API (New).
// Cheia și Place ID-ul stau în webshft-config.php, la 'google' (vezi lib/config.example.php).
// Răspunsul Google se păstrează 12 ore în lib/ (nu e accesibil din browser), ca să nu consumăm cereri la fiecare vizită.
// Fără cheie răspunde {ok:false}, iar site-ul arată recenziile scrise manual în src/site.js.
declare(strict_types=1);
require __DIR__ . '/lib/app.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

function reply(array $data, int $maxAge = 3600): never
{
    header('Cache-Control: public, max-age=' . $maxAge);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$g = config()['google'] ?? [];
$key = trim((string) ($g['places_key'] ?? ''));
$place = trim((string) ($g['place_id'] ?? ''));
if ($key === '' || $place === '') reply(['ok' => false, 'error' => 'not_configured'], 300);

$lang = ($_GET['lang'] ?? '') === 'en' ? 'en' : 'ro';
$cache = __DIR__ . "/lib/reviews-cache-$lang.json";
$ttl = 12 * 3600;

if (is_file($cache) && time() - filemtime($cache) < $ttl) {
    $data = json_decode((string) file_get_contents($cache), true);
    if (is_array($data)) reply($data);
}

$ctx = stream_context_create(['http' => [
    'method' => 'GET',
    'timeout' => 6,
    'ignore_errors' => true,
    'header' => "X-Goog-Api-Key: $key\r\nX-Goog-FieldMask: rating,userRatingCount,reviews,googleMapsUri\r\n",
]]);
$raw = @file_get_contents('https://places.googleapis.com/v1/places/' . rawurlencode($place) . "?languageCode=$lang", false, $ctx);
$res = $raw ? json_decode($raw, true) : null;

if (!is_array($res) || isset($res['error'])) {
    // Google nu a răspuns: folosim ultima copie, chiar dacă e veche
    $old = is_file($cache) ? json_decode((string) file_get_contents($cache), true) : null;
    if (is_array($old)) reply($old, 600);
    reply(['ok' => false, 'error' => 'google'], 300);
}

$reviews = [];
foreach ($res['reviews'] ?? [] as $r) {
    $text = $r['text']['text'] ?? $r['originalText']['text'] ?? '';
    $reviews[] = [
        'author' => (string) ($r['authorAttribution']['displayName'] ?? ''),
        'photo' => (string) ($r['authorAttribution']['photoUri'] ?? ''),
        'rating' => (int) ($r['rating'] ?? 5),
        'text' => (string) $text,
        'time' => (string) ($r['relativePublishTimeDescription'] ?? ''),
    ];
}
$data = [
    'ok' => true,
    'rating' => (float) ($res['rating'] ?? 0),
    'count' => (int) ($res['userRatingCount'] ?? count($reviews)),
    'url' => (string) ($res['googleMapsUri'] ?? ''),
    'reviews' => $reviews,
];
@file_put_contents($cache, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), LOCK_EX);
reply($data);
