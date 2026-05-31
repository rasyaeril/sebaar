INSERT INTO users (email, username, password, full_name, bio, phone, city, country, avatar_initials, language_preference)
VALUES
('travelgirl@example.com', 'travelgirl', '$2b$12$KIXIuNrBvbOZgKGFxhAtCe1b0N/tdEt7LVt4Y2qHIlKjF4Ef4YF9S', 'Travel Girl', 'Nomadic storyteller yang suka trip penuh warna.', '+628123456789', 'Jakarta', 'Indonesia', 'TG', 'id');

INSERT INTO trips (user_id, title, destination, start_date, end_date, status, notes, budget, spent, cover_emoji, category, is_public, latitude, longitude)
VALUES
(1, 'Seaside Sunrise', 'Bali', '2026-08-21', '2026-08-28', 'upcoming', 'Rencana mengunjungi pantai-pantai cantik, warung lokal, dan yoga sunrise.', 8000000, 0, '🌊', 'beach', true, -8.409518, 115.188919),
(1, 'Jakarta Cafe Crawl', 'Jakarta', '2026-05-04', '2026-05-06', 'completed', 'Berburu kopi spesialti dan street art di Sudirman.', 1200000, 1100000, '☕', 'food', false, -6.21462, 106.84513);

INSERT INTO notifications (user_id, type, title, body)
VALUES
(1, 'welcome', 'Selamat Datang di Sebar', 'Halo travelgirl! Siap menjelajah dan mengobrol dengan traveller lain?'),
(1, 'trip', 'Trip Baru Tersimpan', 'Seaside Sunrise sudah ditambahkan ke daftar trip Anda.');
