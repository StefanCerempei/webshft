<?php
// Cod comun pentru /api (formulare) și /admin (CRM). Folderul lib/ nu e accesibil din browser (vezi .htaccess).
declare(strict_types=1);

// Setările (parola bazei de date, contul de admin) NU stau în cod și nici în zip.
// Pune fișierul webshft-config.php în afara public_html, de exemplu:
//   /home/u895273058/domains/webshft.online/webshft-config.php
// sau, ca variantă de rezervă, în public_html/api/lib/config.php.
function config(): array
{
    static $cfg = null;
    if ($cfg !== null) return $cfg;
    $root = rtrim($_SERVER['DOCUMENT_ROOT'] ?? '', '/');
    $paths = array_filter([
        getenv('WEBSHFT_CONFIG') ?: null,
        $root !== '' ? dirname($root) . '/webshft-config.php' : null,
        __DIR__ . '/config.php',
    ]);
    foreach ($paths as $p) {
        if (is_file($p)) return $cfg = require $p;
    }
    http_response_code(500);
    exit('Lipsește fișierul webshft-config.php (vezi public/api/lib/config.example.php).');
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = config()['db'];
    $pdo = new PDO($c['dsn'], $c['user'] ?? null, $c['pass'] ?? null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    migrate($pdo);
    return $pdo;
}

// Creează tabelele la prima folosire. MySQL pe server; SQLite doar pentru teste locale.
function migrate(PDO $pdo): void
{
    $mysql = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
    $id = $mysql ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $tail = $mysql ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    $pdo->exec("CREATE TABLE IF NOT EXISTS leads (
        id $id,
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL,
        source VARCHAR(20) NOT NULL,
        lang VARCHAR(5) NOT NULL DEFAULT 'ro',
        name VARCHAR(120) NOT NULL,
        email VARCHAR(190) NOT NULL,
        phone VARCHAR(40) NOT NULL DEFAULT '',
        services VARCHAR(255) NOT NULL DEFAULT '',
        budget VARCHAR(60) NOT NULL DEFAULT '',
        project VARCHAR(160) NOT NULL DEFAULT '',
        estimate VARCHAR(60) NOT NULL DEFAULT '',
        details TEXT,
        message TEXT,
        status VARCHAR(20) NOT NULL DEFAULT 'nou',
        notes TEXT,
        ip_hash CHAR(64) NOT NULL DEFAULT '',
        user_agent VARCHAR(255) NOT NULL DEFAULT ''
    )$tail");
    $pdo->exec("CREATE TABLE IF NOT EXISTS attempts (
        id $id,
        kind VARCHAR(10) NOT NULL,
        ip_hash CHAR(64) NOT NULL,
        at DATETIME NOT NULL
    )$tail");
}

function now(): string
{
    return gmdate('Y-m-d H:i:s');
}

// IP-ul nu se salvează ca atare, doar o amprentă (pentru limitarea cererilor)
function ip_hash(): string
{
    $salt = config()['secret'] ?? 'webshft';
    return hash('sha256', $salt . '|' . ($_SERVER['REMOTE_ADDR'] ?? ''));
}

// Limitare: câte încercări de un anumit tip are voie un IP într-un interval
function too_many(string $kind, int $max, int $seconds): bool
{
    $pdo = db();
    $since = gmdate('Y-m-d H:i:s', time() - $seconds);
    $pdo->prepare('DELETE FROM attempts WHERE at < ?')->execute([gmdate('Y-m-d H:i:s', time() - 86400)]);
    $q = $pdo->prepare('SELECT COUNT(*) FROM attempts WHERE kind = ? AND ip_hash = ? AND at >= ?');
    $q->execute([$kind, ip_hash(), $since]);
    return (int) $q->fetchColumn() >= $max;
}

function note_attempt(string $kind): void
{
    db()->prepare('INSERT INTO attempts (kind, ip_hash, at) VALUES (?, ?, ?)')->execute([$kind, ip_hash(), now()]);
}

function clip(?string $s, int $max): string
{
    $s = trim(str_replace("\0", '', (string) $s));
    return mb_substr($s, 0, $max);
}

function h(?string $s): string
{
    return htmlspecialchars((string) $s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

const STATUSES = [
    'nou' => 'Nou',
    'contactat' => 'Contactat',
    'oferta' => 'Ofertă trimisă',
    'castigat' => 'Câștigat',
    'pierdut' => 'Pierdut',
];
