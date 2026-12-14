<?php
// MODEL. Copiază-l ca webshft-config.php ÎN AFARA public_html
// (de exemplu /home/u895273058/domains/webshft.online/webshft-config.php) și completează-l.
return [
    'db' => [
        'dsn' => 'mysql:host=localhost;dbname=u895273058_webshft;charset=utf8mb4',
        'user' => 'u895273058_cerempei',
        'pass' => 'PAROLA_BAZEI_DE_DATE',
    ],
    // contul cu care intri în CRM la https://webshft.online/admin/
    'admin' => [
        'user' => 'stefan',
        'pass' => 'O_PAROLA_LUNGA_DOAR_PENTRU_CRM',
    ],
    // unde primești notificarea pe email la fiecare cerere nouă (gol = fără email)
    'notify' => 'cerempei.pfa@gmail.com',
    // expeditorul notificării; e bine să fie o adresă de pe domeniu
    'mail_from' => 'no-reply@webshft.online',
    // Recenziile Google de pe site (opțional). Cheia: Google Cloud Console → APIs & Services → activezi
    // „Places API (New)” → Credentials → Create API key (restricționeaz-o la Places API (New)).
    // Place ID-ul profilului: https://developers.google.com/maps/documentation/places/web-service/place-id
    'google' => [
        'places_key' => '',
        'place_id' => '',
    ],
    // un șir lung, aleator (folosit la amprenta IP-urilor)
    'secret' => 'SCHIMBA-MA-CU-UN-SIR-LUNG-ALEATOR',
];
