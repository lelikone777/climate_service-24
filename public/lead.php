<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['success' => false, 'error' => 'Метод не поддерживается']);
}

$contentLength = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 50000) {
    respond(413, ['success' => false, 'error' => 'Слишком большой запрос']);
}

$raw = file_get_contents('php://input');
$lead = json_decode($raw ?: '', true);
if (!is_array($lead)) {
    respond(400, ['success' => false, 'error' => 'Некорректный запрос']);
}

if (!empty($lead['website'])) {
    respond(200, ['success' => true]);
}

$phone = trim((string)($lead['phone'] ?? ''));
$digits = preg_replace('/\D+/', '', $phone);
if (strlen($digits) === 10) {
    $digits = '7' . $digits;
} elseif (strlen($digits) === 11 && $digits[0] === '8') {
    $digits = '7' . substr($digits, 1);
}
if (!preg_match('/^7[3489]\d{9}$/', $digits)) {
    respond(400, ['success' => false, 'error' => 'Введите полный российский номер']);
}
$phone = sprintf('+7 (%s) %s-%s-%s', substr($digits, 1, 3), substr($digits, 4, 3), substr($digits, 7, 2), substr($digits, 9, 2));

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/climate24-rate-' . hash('sha256', $ip) . '.json';
$now = time();
$attempts = [];
if (is_file($rateFile)) {
    $stored = json_decode((string)file_get_contents($rateFile), true);
    if (is_array($stored)) {
        $attempts = array_values(array_filter($stored, static fn($time) => is_int($time) && $now - $time < 600));
    }
}
if (count($attempts) >= 5) {
    respond(429, ['success' => false, 'error' => 'Слишком много попыток. Позвоните нам или повторите позже.']);
}
$attempts[] = $now;
file_put_contents($rateFile, json_encode($attempts), LOCK_EX);

$accountHome = dirname(__DIR__, 3);
$configPath = $accountHome . '/.climate24-lead.php';
$config = is_file($configPath) ? require $configPath : [];
if (!is_array($config)) {
    $config = [];
}

$leadId = bin2hex(random_bytes(8));
$clean = [
    'id' => $leadId,
    'createdAt' => gmdate('c'),
    'name' => mb_substr(trim((string)($lead['name'] ?? '')), 0, 80),
    'phone' => mb_substr($phone, 0, 30),
    'comment' => mb_substr(trim((string)($lead['comment'] ?? '')), 0, 1000),
    'service' => mb_substr(trim((string)($lead['service'] ?? '')), 0, 300),
    'pageUrl' => mb_substr(trim((string)($lead['pageUrl'] ?? '')), 0, 2000),
    'city' => mb_substr(trim((string)($lead['city'] ?? '')), 0, 100),
    'priceEstimate' => isset($lead['priceEstimate']) ? (float)$lead['priceEstimate'] : null,
    'utm' => is_array($lead['utm'] ?? null) ? $lead['utm'] : [],
    'yclid' => mb_substr(trim((string)($lead['yclid'] ?? '')), 0, 200),
    'clientId' => mb_substr(trim((string)($lead['clientId'] ?? '')), 0, 200),
    'details' => is_array($lead['details'] ?? null) ? $lead['details'] : [],
];

$delivered = false;

if (!empty($config['webhook_url'])) {
    $headers = ["Content-Type: application/json"];
    if (!empty($config['webhook_secret'])) {
        $headers[] = 'Authorization: Bearer ' . $config['webhook_secret'];
    }
    $context = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => implode("\r\n", $headers),
        'content' => json_encode($clean, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        'timeout' => 8,
        'ignore_errors' => true,
    ]]);
    @file_get_contents((string)$config['webhook_url'], false, $context);
    $statusLine = $http_response_header[0] ?? '';
    $delivered = preg_match('/\s2\d\d\s/', $statusLine) === 1;
}

if (!empty($config['telegram_bot_token']) && !empty($config['telegram_chat_id'])) {
    $message = "🆕 Новая заявка с сайта\n\n";
    $message .= "ID: {$leadId}\n";
    $message .= "Телефон: {$clean['phone']}\n";
    $message .= "Имя: " . ($clean['name'] ?: 'не указано') . "\n";
    $message .= "Услуга: " . ($clean['service'] ?: 'не указана') . "\n";
    $message .= "Страница: " . ($clean['pageUrl'] ?: 'не указана') . "\n";
    if ($clean['comment']) $message .= "Комментарий: {$clean['comment']}\n";
    if ($clean['priceEstimate']) $message .= "Расчёт: {$clean['priceEstimate']} ₽\n";
    if ($clean['utm']) $message .= "UTM: " . json_encode($clean['utm'], JSON_UNESCAPED_UNICODE) . "\n";

    $telegramUrl = 'https://api.telegram.org/bot' . (string)$config['telegram_bot_token'] . '/sendMessage';
    $telegramContext = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json",
        'content' => json_encode(['chat_id' => $config['telegram_chat_id'], 'text' => $message], JSON_UNESCAPED_UNICODE),
        'timeout' => 8,
        'ignore_errors' => true,
    ]]);
    @file_get_contents($telegramUrl, false, $telegramContext);
    $statusLine = $http_response_header[0] ?? '';
    $delivered = $delivered || preg_match('/\s2\d\d\s/', $statusLine) === 1;
}

if (!$delivered) {
    error_log('Lead delivery failed or is not configured: ' . $leadId);
    respond(503, ['success' => false, 'error' => 'Онлайн-заявки временно недоступны. Позвоните нам.']);
}

respond(200, ['success' => true, 'leadId' => $leadId]);
