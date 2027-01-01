-- KhmerStay seed data (generated from the original script.js catalogue)
-- Safe to run more than once (ON CONFLICT DO NOTHING)

BEGIN;

ALTER TABLE hotels ADD COLUMN IF NOT EXISTS image_url TEXT NOT NULL DEFAULT '';

-- Provinces
INSERT INTO provinces (id, name_kh, name_en, region, description, emoji) VALUES
  ('pp', 'ភ្នំពេញ', 'Phnom Penh', 'Central', 'The capital blends culture, history and riverside life', '🏙️'),
  ('si', 'សៀមរាប', 'Siem Reap', 'Northwest', 'The gateway to Angkor and northern heritage', '🛕'),
  ('ba', 'បាត់ដំបង', 'Battambang', 'Northwest', 'A relaxed province known for rice fields and art', '🌾'),
  ('po', 'ប៉ៃលិន', 'Pailin', 'Northwest', 'A small hillside province rich in gems and forests', '💎'),
  ('bd', 'បន្ទាយមានជ័យ', 'Banteay Meanchey', 'Northwest', 'A northern province beside Thai border markets', '🛤️'),
  ('od', 'ឧត្តរមានជ័យ', 'Oddar Meanchey', 'North', 'A remote northern region of temples and forest', '⛰️'),
  ('pr', 'ព្រះវិហារ', 'Preah Vihear', 'North', 'Mountain temples overlook Cambodia and beyond', '🏯'),
  ('sr', 'ស្ទឹងត្រែង', 'Stung Treng', 'Northeast', 'A Mekong province of islands and waterfalls', '🏞️'),
  ('rk', 'រតនគិរី', 'Ratanakiri', 'Northeast', 'Volcanic landscapes and Indigenous culture await', '🌋'),
  ('mk', 'មណ្ឌលគិរី', 'Mondulkiri', 'Northeast', 'Cool hills, forests and elephants define the province', '🐘'),
  ('kr', 'ក្រចេះ', 'Kratie', 'Northeast', 'The Mekong is home to rare freshwater dolphins', '🐬'),
  ('kp', 'កំពង់ធំ', 'Kampong Thom', 'Central', 'Ancient Sambor Prei Kuk lies among green plains', '🏛️'),
  ('kc', 'កំពង់ចាម', 'Kampong Cham', 'Central', 'A quiet Mekong province of orchards and farms', '🌿'),
  ('ks', 'កំពង់ស្ពឺ', 'Kampong Speu', 'Central', 'Mountains and pepper farms surround the province', '⛰️'),
  ('kk', 'កណ្ដាល', 'Kandal', 'Central', 'Riverside communities circle Phnom Penh', '🌊'),
  ('tb', 'ត្បូងឃ្មុំ', 'Tbong Khmum', 'Southeast', 'Eastern plantations and farms shape the landscape', '🌱'),
  ('sv', 'ស្វាយរៀង', 'Svay Rieng', 'Southeast', 'Cambodia is an eastern gateway that is green and peaceful', '🚜'),
  ('pv', 'ព្រៃវែង', 'Prey Veng', 'Southeast', 'A rural Mekong province of rivers and villages', '🌾'),
  ('ka', 'កំពត', 'Kampot', 'South', 'Pepper hills meet the river and sea', '🌊'),
  ('ke', 'កែប', 'Kep', 'South', 'Tiny Kep is famous for crab and quiet beaches', '🦀'),
  ('tk', 'តាកែវ', 'Takeo', 'South', 'A historic province of temples and rice fields', '🏺'),
  ('kh', 'កោះកុង', 'Koh Kong', 'Southwest', 'Rainforests, islands and waterfalls meet the coast', '🏝️'),
  ('ps', 'ព្រះសីហនុ', 'Preah Sihanouk', 'Southwest', 'Cambodia beaches and islands face the Gulf', '🏖️'),
  ('kt', 'កំពង់ឆ្នាំង', 'Kampong Chhnang', 'West', 'Lakeside pottery and floating villages fill the province', '🏺'),
  ('pu', 'ពោធិ៍សាត់', 'Pursat', 'West', 'Cardamom foothills shelter forests and waterfalls', '🌲')
ON CONFLICT (id) DO NOTHING;

-- Demo RBAC users (passwords: admin123 / partner123)
INSERT INTO users (name, email, password_hash, role) VALUES
  ('Sotheary Vann', 'admin@homestay.com', '$2b$12$IS8v6ftZkTeySePZ70hoDOMI3tVhpHYZyjhvSzkIcPFi4RUhkkTeG', 'admin'),
  ('Sokha Chenda', 'partner@homestay.com', '$2b$12$WXCG3ryjjPjFGD/iUJFgcemz7qMm1QCO6mN36dNHpCehwQEpqC70m', 'partner')
ON CONFLICT (email) DO NOTHING;

-- Hotels
INSERT INTO hotels (id, province_id, name, description, star_rating, price_from, emoji, address, phone, status) VALUES
  ('h1', 'pp', 'Aurea Central Hotel', 'An elegant riverside address with considered service and sweeping Tonle Sap views.', 5, 58, '🌆', '132 Preah Monivong Boulevard (93), Phnom Penh, Cambodia', '+855 23 000 001', 'approved'),
  ('h2', 'pp', 'Norodom Grand Hotel', 'Contemporary rooms, thoughtful Khmer dining and a central Phnom Penh address.', 4, 72, '🏨', 'Norodom Boulevard, Phnom Penh', '+855 23 000 002', 'approved'),
  ('h3', 'si', 'Angkor Serey Garden Retreat', 'A tranquil garden retreat with convenient access to Angkor and Siem Reap old market.', 5, 85, '🛕', 'Wat Bo Road, Siem Reap', '+855 63 000 003', 'approved'),
  ('h4', 'si', 'Sokha Angkor Boutique Hotel', 'Warm boutique hospitality in a convenient location near Siem Reap night market.', 3, 48, '🌺', 'Pokambor Avenue, Siem Reap', '+855 63 000 004', 'approved'),
  ('h5', 'ka', 'Kampot Pepper & River House', 'A characterful riverside stay inspired by Kampot pepper and colonial charm.', 4, 55, '🌿', 'Riverside Road, Kampot', '+855 33 000 005', 'approved'),
  ('h6', 'ke', 'Kep Shoreline Retreat', 'A relaxed coastal lodge near Kep seafood market and quiet Gulf shoreline.', 3, 62, '🦀', 'Ocean Road, Kep', '+855 36 000 006', 'approved'),
  ('h7', 'ps', 'Ream Bay Resort & Spa', 'A coastal resort with spacious suites and an easy connection to the islands and Gulf.', 5, 110, '🏖️', 'Serendipity Road, Sihanoukville', '+855 34 000 007', 'approved'),
  ('h8', 'ba', 'Battambang Heritage House', 'A gracious heritage stay in the heart of Battambang art and architecture district.', 4, 46, '🎭', 'Street 1, Battambang', '+855 53 000 008', 'approved')
ON CONFLICT (id) DO NOTHING;

-- A sample hotel in every province not covered by the original catalogue
INSERT INTO hotels (id, province_id, name, description, star_rating, price_from, emoji, address, phone, status) VALUES
  ('h9', 'po', 'Pailin Gem Valley Lodge', 'A welcoming hillside lodge close to Pailin gem markets and forest trails.', 3, 42, '💎', 'Phnom Yat Road, Pailin', '+855 55 000 009', 'approved'),
  ('h10', 'bd', 'Grand Serei Saophoan Hotel', 'A comfortable city hotel near Serei Saophoan markets and regional transport links.', 3, 38, '🛤️', 'National Road 5, Serei Saophoan', '+855 54 000 010', 'approved'),
  ('h11', 'od', 'Dangrek Canopy Retreat', 'A quiet forest retreat for exploring the Dangrek foothills and northern temples.', 3, 40, '⛰️', 'National Road 68, Samraong', '+855 65 000 011', 'approved'),
  ('h12', 'pr', 'Preah Vihear Heritage Lodge', 'A refined highland base for visiting the province historic temples and countryside.', 4, 45, '🏯', 'National Road 62, Tbaeng Meanchey', '+855 64 000 012', 'approved'),
  ('h13', 'sr', 'Mekong Veranda Riverside Lodge', 'A riverside base for exploring Stung Treng river islands and waterfalls.', 3, 43, '🏞️', 'Riverside Road, Stung Treng', '+855 74 000 013', 'approved'),
  ('h14', 'rk', 'Yeak Laom Highlands Resort', 'A nature-led highland escape within reach of Yeak Laom Lake and Banlung.', 4, 58, '🌋', 'Yeak Laom Road, Banlung', '+855 75 000 014', 'approved'),
  ('h15', 'mk', 'Mondulkiri Highland Lodge', 'A cool-climate retreat with forested hill views near Sen Monorom.', 4, 62, '🐘', 'Sen Monorom Hill Road', '+855 76 000 015', 'approved'),
  ('h16', 'kr', 'Mekong Dolphin Hotel', 'A relaxed riverside lodge for exploring the Mekong and its dolphin habitat.', 3, 49, '🐬', 'Preah Soramarith Street, Kratie City, Cambodia', '+855 72 000 016', 'approved'),
  ('h17', 'kp', 'Glorious Hotel & Spa', 'A gracious countryside stay near Sambor Prei Kuk historic temple complex.', 3, 39, '🏛️', 'National Road #6, Phum Balang Khang Lech, Sangkat Damrei Choan Khla, Krong Steung Saen, Kampong Thom, Cambodia', '+855 62 000 017', 'approved'),
  ('h18', 'kc', 'Koh Pen Riverside Retreat', 'A leafy riverside retreat near Kampong Cham orchards and Koh Pen island.', 3, 41, '🌿', 'Mekong Road, Kampong Cham', '+855 42 000 018', 'approved'),
  ('h19', 'ks', 'Kampong Speu Mountain Resort', 'A relaxed mountain escape with convenient access to local trails and countryside.', 4, 48, '⛰️', 'National Road 4, Chbar Mon', '+855 25 000 019', 'approved'),
  ('h20', 'kk', 'Bassac Garden Riverside Hotel', 'A polished riverside base in Takhmao, close to Phnom Penh and the Bassac River.', 3, 44, '🌊', 'National Road 21, Takhmao', '+855 23 000 020', 'approved'),
  ('h21', 'tb', 'Suong Palm Grove Resort', 'A welcoming resort in Suong, set among the quiet landscapes of eastern Cambodia.', 3, 36, '🌱', 'National Road 7, Suong', '+855 42 000 021', 'approved'),
  ('h22', 'sv', 'Emerald Gate Hotel, Svay Rieng', 'A comfortable stay near Svay Rieng town centre and eastern border routes.', 3, 37, '🚜', 'National Road 1, Svay Rieng', '+855 44 000 022', 'approved'),
  ('h23', 'pv', 'Bassac Meadow Lodge', 'A restful countryside lodge near Prey Veng riverside communities and open farmland.', 3, 35, '🌾', 'National Road 11, Prey Veng', '+855 43 000 023', 'approved'),
  ('h24', 'tk', 'Angkor Borei Heritage House', 'A welcoming heritage stay for discovering Takeo ancient sites and rural landscapes.', 3, 40, '🏺', 'National Road 2, Doun Kaev', '+855 32 000 024', 'approved'),
  ('h25', 'kh', 'Koh Kong Rainforest Bay Resort', 'A coastal retreat between the Cardamom rainforest and the Gulf of Thailand.', 4, 66, '🏝️', 'National Road 48, Koh Kong', '+855 35 000 025', 'approved'),
  ('h26', 'kt', 'Tonle Sap Artisan Riverside Hotel', 'A relaxed riverside hotel near Kampong Chhnang pottery workshops and floating villages.', 3, 39, '🏺', 'National Road 5, Kampong Chhnang', '+855 26 000 026', 'approved'),
  ('h27', 'pu', 'Cardamom Foothills Retreat', 'A nature-focused retreat near the Cardamom foothills, forests and waterfalls of Pursat.', 3, 47, '🌲', 'National Road 5, Pursat', '+855 52 000 027', 'approved')
ON CONFLICT (id) DO NOTHING;

-- Keep the seed catalogue polished on both fresh and existing databases.
UPDATE hotels SET name = CASE id
  WHEN 'h1' THEN 'Aurea Central Hotel'
  WHEN 'h2' THEN 'Norodom Grand Hotel'
  WHEN 'h3' THEN 'Angkor Serey Garden Retreat'
  WHEN 'h4' THEN 'Sokha Angkor Boutique Hotel'
  WHEN 'h5' THEN 'Kampot Pepper & River House'
  WHEN 'h6' THEN 'Kep Shoreline Retreat'
  WHEN 'h7' THEN 'Ream Bay Resort & Spa'
  WHEN 'h8' THEN 'Battambang Heritage House'
  WHEN 'h9' THEN 'Pailin Gem Valley Lodge'
  WHEN 'h10' THEN 'Grand Serei Saophoan Hotel'
  WHEN 'h11' THEN 'Dangrek Canopy Retreat'
  WHEN 'h12' THEN 'Preah Vihear Heritage Lodge'
  WHEN 'h13' THEN 'Mekong Veranda Riverside Lodge'
  WHEN 'h14' THEN 'Yeak Laom Highlands Resort'
  WHEN 'h15' THEN 'Mondulkiri Highland Lodge'
  WHEN 'h16' THEN 'Mekong Dolphin Hotel'
  WHEN 'h17' THEN 'Glorious Hotel & Spa'
  WHEN 'h18' THEN 'Koh Pen Riverside Retreat'
  WHEN 'h19' THEN 'Kampong Speu Mountain Resort'
  WHEN 'h20' THEN 'Bassac Garden Riverside Hotel'
  WHEN 'h21' THEN 'Suong Palm Grove Resort'
  WHEN 'h22' THEN 'Emerald Gate Hotel, Svay Rieng'
  WHEN 'h23' THEN 'Bassac Meadow Lodge'
  WHEN 'h24' THEN 'Angkor Borei Heritage House'
  WHEN 'h25' THEN 'Koh Kong Rainforest Bay Resort'
  WHEN 'h26' THEN 'Tonle Sap Artisan Riverside Hotel'
  WHEN 'h27' THEN 'Cardamom Foothills Retreat'
  ELSE name END,
  description = CASE id
  WHEN 'h1' THEN 'An elegant riverside address with considered service and sweeping Tonle Sap views.'
  WHEN 'h2' THEN 'Contemporary rooms, thoughtful Khmer dining and a central Phnom Penh address.'
  WHEN 'h3' THEN 'A tranquil garden retreat with convenient access to Angkor and Siem Reap old market.'
  WHEN 'h4' THEN 'Warm boutique hospitality in a convenient location near Siem Reap night market.'
  WHEN 'h5' THEN 'A characterful riverside stay inspired by Kampot pepper and colonial charm.'
  WHEN 'h6' THEN 'A relaxed coastal lodge near Kep seafood market and quiet Gulf shoreline.'
  WHEN 'h7' THEN 'A coastal resort with spacious suites and an easy connection to the islands and Gulf.'
  WHEN 'h8' THEN 'A gracious heritage stay in the heart of Battambang art and architecture district.'
  WHEN 'h9' THEN 'A welcoming hillside lodge close to Pailin gem markets and forest trails.'
  WHEN 'h10' THEN 'A comfortable city hotel near Serei Saophoan markets and regional transport links.'
  WHEN 'h11' THEN 'A quiet forest retreat for exploring the Dangrek foothills and northern temples.'
  WHEN 'h12' THEN 'A refined highland base for visiting historic temples and countryside in Preah Vihear.'
  WHEN 'h13' THEN 'A riverside base for exploring Stung Treng river islands and waterfalls.'
  WHEN 'h14' THEN 'A nature-led highland escape within reach of Yeak Laom Lake and Banlung.'
  WHEN 'h15' THEN 'A cool-climate retreat with forested hill views near Sen Monorom.'
  WHEN 'h16' THEN 'A relaxed riverside lodge for exploring the Mekong and its dolphin habitat.'
  WHEN 'h17' THEN 'A gracious countryside stay near the historic Sambor Prei Kuk temple complex.'
  WHEN 'h18' THEN 'A leafy riverside retreat near Kampong Cham orchards and Koh Pen island.'
  WHEN 'h19' THEN 'A relaxed mountain escape with convenient access to local trails and countryside.'
  WHEN 'h20' THEN 'A polished riverside base in Takhmao, close to Phnom Penh and the Bassac River.'
  WHEN 'h21' THEN 'A welcoming resort in Suong, set among the quiet landscapes of eastern Cambodia.'
  WHEN 'h22' THEN 'A comfortable stay near Svay Rieng town centre and eastern border routes.'
  WHEN 'h23' THEN 'A restful countryside lodge near Prey Veng riverside communities and open farmland.'
  WHEN 'h24' THEN 'A welcoming heritage stay for discovering the ancient sites and rural landscapes of Takeo.'
  WHEN 'h25' THEN 'A coastal retreat between the Cardamom rainforest and the Gulf of Thailand.'
  WHEN 'h26' THEN 'A relaxed riverside hotel near Kampong Chhnang pottery workshops and floating villages.'
  WHEN 'h27' THEN 'A nature-focused retreat near the Cardamom foothills, forests and waterfalls of Pursat.'
  ELSE description END
WHERE id IN ('h1','h2','h3','h4','h5','h6','h7','h8','h9','h10','h11','h12','h13','h14','h15','h16','h17','h18','h19','h20','h21','h22','h23','h24','h25','h26','h27');
UPDATE users SET name = CASE email
  WHEN 'admin@homestay.com' THEN 'Sotheary Vann'
  WHEN 'partner@homestay.com' THEN 'Sokha Chenda'
  ELSE name END
WHERE email IN ('admin@homestay.com','partner@homestay.com');

UPDATE rooms SET name = CASE id
  WHEN 'r1' THEN 'Riverside Classic Single'
  WHEN 'r2' THEN 'Riverside Deluxe Double'
  WHEN 'r3' THEN 'Crown River Deluxe'
  WHEN 'r4' THEN 'Norodom Classic Single'
  WHEN 'r5' THEN 'Norodom Executive Suite'
  WHEN 'r6' THEN 'Norodom Family Residence'
  WHEN 'r7' THEN 'Angkor Garden Single'
  WHEN 'r8' THEN 'Angkor Signature Deluxe'
  WHEN 'r9' THEN 'Angkor Family Suite'
  WHEN 'r10' THEN 'Old Market Double'
  WHEN 'r11' THEN 'Sokha Signature Deluxe'
  WHEN 'r12' THEN 'Angkor Family Room'
  WHEN 'r13' THEN 'Pepper Garden Double'
  WHEN 'r14' THEN 'Kampot River Deluxe'
  WHEN 'r15' THEN 'Kampot River Suite'
  WHEN 'r16' THEN 'Kep Seaside Double'
  WHEN 'r17' THEN 'Kep Garden Deluxe'
  WHEN 'r18' THEN 'Ream Bay Double'
  WHEN 'r19' THEN 'Ream Bay Ocean Suite'
  WHEN 'r20' THEN 'Island Family Residence'
  WHEN 'r21' THEN 'Heritage Courtyard Double'
  WHEN 'r22' THEN 'Artist Courtyard Deluxe'
  WHEN 'r23' THEN 'Battambang Heritage Suite'
  WHEN 'r24' THEN 'Wat Bo Garden Single'
  WHEN 'r-h1-104' THEN 'Crown Riverside Suite'
  WHEN 'r-h1-105' THEN 'Garden View Deluxe'
  WHEN 'r-h1-106' THEN 'Royal Family Suite'
  ELSE name END
WHERE id IN ('r1','r2','r3','r4','r5','r6','r7','r8','r9','r10','r11','r12','r13','r14','r15','r16','r17','r18','r19','r20','r21','r22','r23','r24','r-h1-104','r-h1-105','r-h1-106');

UPDATE rooms SET name = CASE type
  WHEN 'Single' THEN 'Classic Single'
  WHEN 'Double' THEN 'Classic Double'
  WHEN 'Deluxe' THEN 'Signature Deluxe'
  WHEN 'Suite' THEN 'Executive Suite'
  WHEN 'Family' THEN 'Family Residence'
  ELSE name END
WHERE id ~ '^r-h[0-9]+-(10[1-2]|5[0-9]{2})$';

UPDATE reviews SET name = CASE id
  WHEN 'seed-h1-0' THEN 'Dara Sok'
  WHEN 'seed-h1-1' THEN 'Lina Pich'
  WHEN 'seed-h2-2' THEN 'Sokha Vannak'
  WHEN 'seed-h2-3' THEN 'Maly Kimsan'
  WHEN 'seed-h3-4' THEN 'Chantha Rasmey'
  WHEN 'seed-h3-5' THEN 'Vanna Chenda'
  WHEN 'seed-h4-6' THEN 'Sophea Nary'
  WHEN 'seed-h4-7' THEN 'Bora Thavy'
  WHEN 'seed-h5-8' THEN 'Nita Sreymom'
  WHEN 'seed-h5-9' THEN 'Kim Heng'
  WHEN 'seed-h6-10' THEN 'Srey Pich'
  WHEN 'seed-h6-11' THEN 'David Lim'
  WHEN 'seed-h7-12' THEN 'Mony Vichea'
  WHEN 'seed-h7-13' THEN 'Sina Kunthea'
  WHEN 'seed-h8-14' THEN 'Rithy Bun'
  WHEN 'seed-h8-15' THEN 'Mira Davy'
  ELSE name END
WHERE id IN ('seed-h1-0','seed-h1-1','seed-h2-2','seed-h2-3','seed-h3-4','seed-h3-5','seed-h4-6','seed-h4-7','seed-h5-8','seed-h5-9','seed-h6-10','seed-h6-11','seed-h7-12','seed-h7-13','seed-h8-14','seed-h8-15');
UPDATE hotels
SET image_url = CASE id
  WHEN 'h1' THEN 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h2' THEN 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h3' THEN 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h4' THEN 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h5' THEN 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h6' THEN 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h7' THEN 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h8' THEN 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h9' THEN 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h10' THEN 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h11' THEN 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h12' THEN 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h13' THEN 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h14' THEN 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h15' THEN 'https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h16' THEN 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h17' THEN 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h18' THEN 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h19' THEN 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h20' THEN 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h21' THEN 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h22' THEN 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h23' THEN 'https://images.unsplash.com/photo-1501117716987-c8c394bb29df?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h24' THEN 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h25' THEN './images/koh-kong-rainforest-bay-resort.png'
  WHEN 'h26' THEN 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80'
  WHEN 'h27' THEN './images/pursat-riverside-deluxe-room.jpg'
END
WHERE id IN ('h1','h2','h3','h4','h5','h6','h7','h8','h9','h10','h11','h12','h13','h14','h15','h16','h17','h18','h19','h20','h21','h22','h23','h24','h25','h26','h27');

-- Rooms
INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units) VALUES
  ('r1', 'h1', 'pp', 'Riverside Classic Single', 'Single', 58, 1, '🛏️', ARRAY['Complimentary Wi-Fi', 'Breakfast included', 'City view']::text[], 1),
  ('r2', 'h1', 'pp', 'Riverside Deluxe Double', 'Double', 82, 2, '🛌', ARRAY['Complimentary Wi-Fi', 'Breakfast included', 'Queen-size bed']::text[], 2),
  ('r3', 'h1', 'pp', 'Crown River Deluxe', 'Deluxe', 125, 3, '✨', ARRAY['River view', 'King-size bed', 'Bathtub']::text[], 1),
  ('r4', 'h2', 'pp', 'Norodom Classic Single', 'Single', 72, 1, '🛏️', ARRAY['Complimentary Wi-Fi', 'Desk', 'Breakfast included']::text[], 2),
  ('r5', 'h2', 'pp', 'Norodom Executive Suite', 'Suite', 188, 4, '👑', ARRAY['Living room', 'King-size bed', 'Lounge']::text[], 1),
  ('r6', 'h2', 'pp', 'Norodom Family Residence', 'Family', 145, 5, '👨‍👩‍👧', ARRAY['2 bedrooms', 'Kitchenette', 'Family play area']::text[], 1),
  ('r7', 'h3', 'si', 'Angkor Garden Single', 'Single', 85, 1, '🌿', ARRAY['Complimentary Wi-Fi', 'Breakfast included', 'Garden view']::text[], 2),
  ('r8', 'h3', 'si', 'Angkor Signature Deluxe', 'Deluxe', 142, 3, '🏺', ARRAY['Pool', 'King-size bed', 'Airport transfer']::text[], 2),
  ('r9', 'h3', 'si', 'Angkor Family Suite', 'Family', 210, 5, '👨‍👩‍👧‍👦', ARRAY['Living room', '2 bedrooms', 'Pool']::text[], 1),
  ('r10', 'h4', 'si', 'Old Market Double', 'Double', 48, 2, '🛌', ARRAY['Complimentary Wi-Fi', 'Breakfast included', 'Old market view']::text[], 3),
  ('r11', 'h4', 'si', 'Sokha Signature Deluxe', 'Deluxe', 78, 3, '✨', ARRAY['Pool', 'King-size bed', 'Bicycle hire']::text[], 1),
  ('r12', 'h4', 'si', 'Angkor Family Room', 'Family', 96, 4, '👨‍👩‍👧', ARRAY['Sofa bed', 'Breakfast included', 'Family play area']::text[], 1),
  ('r13', 'h5', 'ka', 'Pepper Garden Double', 'Double', 55, 2, '🛌', ARRAY['River view', 'Breakfast included', 'Complimentary Wi-Fi']::text[], 2),
  ('r14', 'h5', 'ka', 'Kampot River Deluxe', 'Deluxe', 92, 3, '🌅', ARRAY['Balcony', 'King-size bed', 'In-room coffee and tea']::text[], 1),
  ('r15', 'h5', 'ka', 'Kampot River Suite', 'Suite', 155, 4, '👑', ARRAY['Living room', 'River terrace', 'Jacuzzi']::text[], 1),
  ('r16', 'h6', 'ke', 'Kep Seaside Double', 'Double', 62, 2, '🦀', ARRAY['Sea view', 'Breakfast included', 'Complimentary Wi-Fi']::text[], 2),
  ('r17', 'h6', 'ke', 'Kep Garden Deluxe', 'Deluxe', 105, 3, '🌊', ARRAY['Balcony', 'Bathtub', 'Bicycle hire']::text[], 1),
  ('r18', 'h7', 'ps', 'Ream Bay Double', 'Double', 110, 2, '🛌', ARRAY['Sea view', 'Breakfast included', 'Complimentary Wi-Fi']::text[], 3),
  ('r19', 'h7', 'ps', 'Ream Bay Ocean Suite', 'Suite', 240, 4, '👑', ARRAY['Ocean view', 'Living room', 'Jacuzzi']::text[], 2),
  ('r20', 'h7', 'ps', 'Island Family Residence', 'Family', 180, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Pool', 'Family recreation club']::text[], 1),
  ('r21', 'h8', 'ba', 'Heritage Courtyard Double', 'Double', 46, 2, '🎭', ARRAY['Complimentary Wi-Fi', 'Breakfast included', 'Old town view']::text[], 2),
  ('r22', 'h8', 'ba', 'Artist Courtyard Deluxe', 'Deluxe', 88, 3, '🖼️', ARRAY['Garden', 'King-size bed', 'In-room coffee and tea']::text[], 1),
  ('r23', 'h8', 'ba', 'Battambang Heritage Suite', 'Suite', 135, 4, '🏛️', ARRAY['Living room', 'Balcony', 'Airport transfer']::text[], 1),
  ('r24', 'h3', 'si', 'Wat Bo Garden Single', 'Single', 68, 1, '🛏️', ARRAY['Complimentary Wi-Fi', 'Breakfast included', 'Garden']::text[], 2)
ON CONFLICT (id) DO NOTHING;

INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url) VALUES
  ('r-h1-104', 'h1', 'pp', 'Crown Riverside Suite', 'Suite', 155, 4, '👑', ARRAY['Living room', 'River view', 'Complimentary Wi-Fi']::text[], 1, '104', ''),
  ('r-h1-105', 'h1', 'pp', 'Garden View Deluxe', 'Deluxe', 140, 3, '🌿', ARRAY['Garden view', 'King-size bed', 'Complimentary Wi-Fi']::text[], 1, '105', ''),
  ('r-h1-106', 'h1', 'pp', 'Royal Family Suite', 'Family', 220, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Living room', 'Breakfast included']::text[], 1, '106', '')
ON CONFLICT (id) DO NOTHING;

-- Each added province has individually numbered rooms with a unique photo URL.
INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url)
SELECT 'r-' || h.id || '-' || unit.room_number,
       h.id, h.province_id, unit.room_name, unit.room_type,
       h.price_from + unit.price_delta, unit.capacity, unit.icon, unit.amenities, 1, unit.room_number,
       ''
FROM hotels h
JOIN provinces p ON p.id = h.province_id
CROSS JOIN LATERAL (VALUES
  ('101', 'Classic Double', 'Double', 0, 2, '🛌', ARRAY['Complimentary Wi-Fi', 'Breakfast included']::text[]),
  ('102', 'Signature Deluxe', 'Deluxe', 35, 3, '✨', ARRAY['Complimentary Wi-Fi', 'Breakfast included', 'Private balcony']::text[])
) AS unit(room_number, room_name, room_type, price_delta, capacity, icon, amenities)
WHERE h.id IN ('h9','h10','h11','h12','h13','h14','h15','h16','h17','h18','h19','h20','h21','h22','h23','h24','h25','h26','h27')
ON CONFLICT (id) DO NOTHING;

-- Exact additional room requests for every listed hotel.
INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url)
SELECT 'r-' || room_request.hotel_id || '-' || (500 + slot.slot),
       room_request.hotel_id, h.province_id,
       template.template_name,
       template.template_type,
       h.price_from + 35 + (slot.slot - 1) * 8,
       template.template_capacity,
       template.template_icon,
       template.template_amenities,
       template.template_units,
       (500 + slot.slot)::text,
       ''
FROM (
  VALUES
    ('h1',12),('h2',9),('h3',15),('h4',9),('h8',13),
    ('h9',9),('h10',11),('h11',10),('h12',9),('h13',10),('h14',15),('h15',9),
    ('h16',15),('h17',12),('h18',12),('h19',9),('h20',9),('h21',9),('h22',12),
    ('h23',13),('h5',11),('h6',16),('h24',9),('h25',9),('h7',9),('h26',9),('h27',11)
) AS room_request(hotel_id, room_count)
JOIN hotels h ON h.id = room_request.hotel_id
CROSS JOIN LATERAL generate_series(1, room_request.room_count) AS slot(slot)
JOIN LATERAL (VALUES
  (1, 'Signature Deluxe', 'Deluxe', 3, '✨', ARRAY['King-size bed', 'Breakfast included', 'Complimentary Wi-Fi']::text[], 1),
  (2, 'Classic Double', 'Double', 2, '🛌', ARRAY['Queen-size bed', 'Breakfast included', 'Complimentary Wi-Fi']::text[], 2),
  (3, 'Family Residence', 'Family', 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Living room', 'Breakfast included']::text[], 1),
  (4, 'Executive Suite', 'Suite', 4, '👑', ARRAY['Living room', 'King-size bed', 'Private balcony']::text[], 1),
  (5, 'Classic Single', 'Single', 1, '🛏️', ARRAY['Desk', 'Complimentary Wi-Fi', 'Breakfast included']::text[], 1)
) AS template(template_slot, template_name, template_type, template_capacity, template_icon, template_amenities, template_units)
ON template.template_slot = ((slot.slot - 1) % 5) + 1
ON CONFLICT (id) DO NOTHING;

UPDATE rooms SET room_number = '';

WITH numbered_rooms AS (
  SELECT id,
         row_number() OVER (PARTITION BY hotel_id ORDER BY seq) AS room_index
  FROM rooms
)
UPDATE rooms r
SET room_number = CASE
  WHEN numbered_rooms.room_index <= 9 THEN (100 + numbered_rooms.room_index)::text
  ELSE (190 + numbered_rooms.room_index)::text
END
FROM numbered_rooms
WHERE r.id = numbered_rooms.id;

UPDATE rooms
SET image_url = CASE
  WHEN price < 65 THEN (ARRAY[
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=85'
  ])[((substring(id from '([0-9]+)$')::integer - 1) % 6) + 1]
  WHEN price < 100 THEN (ARRAY[
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85'
  ])[((substring(id from '([0-9]+)$')::integer - 1) % 6) + 1]
  WHEN price < 140 THEN (ARRAY[
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'
  ])[((substring(id from '([0-9]+)$')::integer - 1) % 6) + 1]
  ELSE (ARRAY[
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85'
  ])[((substring(id from '([0-9]+)$')::integer - 1) % 6) + 1]
END;

UPDATE rooms
SET image_url = CASE id
  WHEN 'r-h27-101' THEN './images/pursat-riverside-double-room.jpeg'
  WHEN 'r-h27-102' THEN './images/pursat-riverside-deluxe-room.jpg'
END
WHERE id IN ('r-h27-101', 'r-h27-102');

UPDATE bookings b
SET room_number = r.room_number
FROM rooms r
WHERE b.room_id = r.id AND b.room_number = '';

-- Demo hotel locations use documented town/area coordinates, not verified hotel entrances.
UPDATE hotels AS h
SET address = v.address,
    landmark_distance = v.landmark_distance,
    latitude = v.latitude,
    longitude = v.longitude,
    map_query = CASE h.id
      WHEN 'h1' THEN 'Aurea Central Hotel, Phnom Penh, Cambodia'
      WHEN 'h2' THEN 'Somerset Norodom Phnom Penh, Cambodia'
      WHEN 'h3' THEN 'Serey Garden Retreat, Siem Reap, Cambodia'
      WHEN 'h4' THEN 'Sokha Angkor Resort, Siem Reap, Cambodia'
      WHEN 'h5' THEN 'Kampot Riverfront Boutique, Kampot, Cambodia'
      WHEN 'h6' THEN 'Kep Bay Hotel & Resort, Kep, Cambodia'
      WHEN 'h7' THEN 'Ream YoHo Resort, Sihanoukville, Cambodia'
      WHEN 'h8' THEN 'The Sanctuary Villa Battambang, Cambodia'
      WHEN 'h9' THEN 'Memoria Palace & Resort, Pailin, Cambodia'
      WHEN 'h10' THEN 'Pyramid Hotel & Spa, Serei Saophoan, Cambodia'
      WHEN 'h11' THEN 'Choranay Inn, Samraong, Oddar Meanchey, Cambodia'
      WHEN 'h12' THEN 'Sokha Home Guesthouse, Krong Preah Vihear, Cambodia'
      WHEN 'h13' THEN 'Stung Treng Resort, Stung Treng, Cambodia'
      WHEN 'h14' THEN 'Yeak Loam Hotel, Banlung, Ratanakiri, Cambodia'
      WHEN 'h15' THEN 'Pidoma Resort by EHM, Senmonorom, Mondulkiri, Cambodia'
      WHEN 'h16' THEN 'Mekong Dolphin Hotel, Kratie, Cambodia'
      WHEN 'h17' THEN 'Glorious Hotel & Spa, Kampong Thom, Cambodia'
      WHEN 'h18' THEN 'LBN Asian Hotel, Kampong Cham, Cambodia'
      WHEN 'h19' THEN 'Palm River Hotel, Chbar Mon, Kampong Speu, Cambodia'
      WHEN 'h20' THEN 'Villa Minou Ta Khmau, Kandal, Cambodia'
      WHEN 'h21' THEN 'Suong Town, Tboung Khmum, Cambodia'
      WHEN 'h22' THEN 'Waikor Hotel, Svay Rieng, Cambodia'
      WHEN 'h23' THEN 'Daily Prey Veng Guest House, Prey Veng, Cambodia'
      WHEN 'h24' THEN 'Alice Villa Hotel, Doun Kaev, Takeo, Cambodia'
      WHEN 'h25' THEN 'Koh Kong Resort, Koh Kong, Cambodia'
      WHEN 'h26' THEN 'Sovannaphum Hotel, Kampong Chhnang, Cambodia'
      WHEN 'h27' THEN 'Pursat Riverside Hotel & Spa, Pursat, Cambodia'
      ELSE v.address
    END
FROM (VALUES
  ('h1', '132 Preah Monivong Boulevard (93), Phnom Penh, Cambodia', 'Approx. 270 m from Central Market', 11.56979, 104.91865),
  ('h2', 'Norodom Boulevard, Phnom Penh, Cambodia', 'Approx. 0.8 km from Independence Monument', 11.5565, 104.9275),
  ('h3', 'Wat Bo Road, Siem Reap, Cambodia', 'Approx. 1.2 km from Old Market', 13.356, 103.862),
  ('h4', 'Sivatha Boulevard, Siem Reap, Cambodia', 'Approx. 0.5 km from Pub Street', 13.357, 103.856),
  ('h5', 'Riverside Road, Kampot, Cambodia', 'Approx. 0.3 km from Kampot Riverside', 10.61028, 104.18139),
  ('h6', 'Crab Market Road, Kep, Cambodia', 'Approx. 0.2 km from Kep Crab Market', 10.48278, 104.31667),
  ('h7', 'Ochheuteal Street, Sihanoukville, Cambodia', 'Approx. 1 km from Ochheuteal Beach', 10.63583, 103.50167),
  ('h8', 'Street 1, Battambang, Cambodia', 'Approx. 0.6 km from Battambang Central Market', 13.10278, 103.19833),
  ('h9', 'Phnom Yat Road, Pailin, Cambodia', 'Approx. 0.7 km from Pailin town center', 12.84889, 102.60917),
  ('h10', 'National Road 5, Serei Saophoan, Cambodia', 'Approx. 0.4 km from Serei Saophoan Market', 13.58583, 102.97361),
  ('h11', 'National Road 68, Samraong, Cambodia', 'Approx. 0.8 km from Samraong town center', 14.18167, 103.5175),
  ('h12', 'National Road 62, Tbaeng Meanchey, Cambodia', 'Approx. 0.8 km from Tbaeng Meanchey Market', 13.80722, 104.98056),
  ('h13', 'Riverside Road, Stung Treng, Cambodia', 'Approx. 0.5 km from Stung Treng Riverside', 13.52583, 105.96833),
  ('h14', 'Yeak Laom Road, Banlung, Cambodia', 'Approx. 5 km from Yeak Laom Lake', 13.73944, 106.98722),
  ('h15', 'Sen Monorom town center, Cambodia', 'Approx. 1 km from Sen Monorom Market', 12.45583, 107.18806),
  ('h16', 'Preah Soramarith Street, Kratie City, Cambodia', 'Near the Mekong Riverside', 12.4914, 106.0159),
  ('h17', 'National Road #6, Phum Balang Khang Lech, Sangkat Damrei Choan Khla, Krong Steung Saen, Kampong Thom, Cambodia', 'Approx. 33 km from Sambor Prei Kuk', 12.687939, 104.899191),
  ('h18', 'Mekong Road, Kampong Cham, Cambodia', 'Approx. 1 km from Koh Pen ferry', 11.99333, 105.464),
  ('h19', 'National Road 4, Chbar Mon, Cambodia', 'Approx. 0.5 km from Chbar Mon Market', 11.45333, 104.52083),
  ('h20', 'National Road 21, Ta Khmau, Cambodia', 'Approx. 1 km from Ta Khmau Riverside', 11.48333, 104.95),
  ('h21', 'National Road 7, Suong, Cambodia', 'Approx. 0.5 km from Suong Market', 11.91167, 105.65833),
  ('h22', 'National Road 1, Svay Rieng, Cambodia', 'Approx. 0.6 km from Svay Rieng Market', 11.08778, 105.79944),
  ('h23', 'National Road 11, Prey Veng, Cambodia', 'Approx. 0.5 km from Prey Veng Market', 11.48694, 105.32528),
  ('h24', 'National Road 2, Doun Kaev, Takeo, Cambodia', 'Approx. 0.8 km from Doun Kaev Market', 10.99083, 104.785),
  ('h25', 'National Road 48, Koh Kong, Cambodia', 'Approx. 1 km from Koh Kong Riverside', 11.61528, 102.98389),
  ('h26', 'National Road 5, Kampong Chhnang, Cambodia', 'Approx. 1 km from Kampong Chhnang Market', 12.25, 104.66667),
  ('h27', 'National Road 5, Pursat, Cambodia', 'Approx. 0.5 km from Pursat Riverside', 12.53889, 103.91917)
) AS v(id, address, landmark_distance, latitude, longitude)
WHERE h.id = v.id;

-- Reviews
INSERT INTO reviews (id, hotel_id, name, text, rating, breakdown, created_at) VALUES
  ('seed-h1-0', 'h1', 'Dara Sok', 'Wonderful river views and a very helpful team.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h1-1', 'h1', 'Lina Pich', 'Comfortable room and an excellent breakfast.', 4, ARRAY[5, 4, 4, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h2-2', 'h2', 'Sokha Vannak', 'Great central location and clean rooms.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h2-3', 'h2', 'Maly Kimsan', 'Friendly staff and good value for the city.', 4, ARRAY[4, 5, 4, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h3-4', 'h3', 'Chantha Rasmey', 'Beautiful garden and easy access to Angkor.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h3-5', 'h3', 'Vanna Chenda', 'A peaceful stay after a day at the temples.', 5, ARRAY[5, 4, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h4-6', 'h4', 'Sophea Nary', 'A welcoming small hotel near the market.', 4, ARRAY[4, 5, 5, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h4-7', 'h4', 'Bora Thavy', 'Convenient location and a nice pool.', 4, ARRAY[4, 5, 4, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h5-8', 'h5', 'Nita Sreymom', 'Lovely riverside atmosphere and great service.', 5, ARRAY[5, 5, 5, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h5-9', 'h5', 'Kim Heng', 'Relaxed stay with easy access to town.', 4, ARRAY[4, 5, 4, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h6-10', 'h6', 'Srey Pich', 'A short walk to the crab market and sea.', 4, ARRAY[4, 5, 4, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h6-11', 'h6', 'David Lim', 'Comfortable rooms for a quiet weekend.', 4, ARRAY[4, 4, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h7-12', 'h7', 'Mony Vichea', 'Beautiful coastline and spacious rooms.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h7-13', 'h7', 'Sina Kunthea', 'Excellent views and attentive service.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h8-14', 'h8', 'Rithy Bun', 'Charming heritage details and a great location.', 5, ARRAY[5, 5, 5, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h8-15', 'h8', 'Mira Davy', 'Clean, comfortable, and good value.', 4, ARRAY[5, 4, 4, 5]::smallint[], '2026-01-01T00:00:00.000Z')
ON CONFLICT (id) DO NOTHING;

COMMIT;
