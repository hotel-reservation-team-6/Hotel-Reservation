-- KhmerStay seed data (generated from the original script.js catalogue)
-- Safe to run more than once (ON CONFLICT DO NOTHING)

BEGIN;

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

-- Hotels
INSERT INTO hotels (id, province_id, name, description, star_rating, price_from, emoji, address, phone, status) VALUES
  ('h1', 'pp', 'Aurora Phnom Penh', 'Elegant comfort beside the Tonle Sap riverfront.', 5, 58, '🌆', '12 Riverside Avenue, Phnom Penh', '+855 23 000 001', 'approved'),
  ('h2', 'pp', 'Royal Khmer Hotel', 'Modern rooms and Khmer dining in the capital.', 4, 72, '🏨', 'Norodom Boulevard, Phnom Penh', '+855 23 000 002', 'approved'),
  ('h3', 'si', 'Angkor Garden Palace', 'A peaceful base for temples and old-market adventures.', 5, 85, '🛕', 'Wat Bo Road, Siem Reap', '+855 63 000 003', 'approved'),
  ('h4', 'si', 'Sokha Angkor Inn', 'Friendly boutique hospitality near the night market.', 3, 48, '🌺', 'Pokambor Avenue, Siem Reap', '+855 63 000 004', 'approved'),
  ('h5', 'ka', 'Kampot Riverside Lodge', 'Relaxed river views and classic Cambodian charm.', 4, 55, '🌿', 'Riverside Road, Kampot', '+855 33 000 005', 'approved'),
  ('h6', 'ke', 'Kep Crab Breeze', 'Coastal rooms steps from the seafood pier.', 3, 62, '🦀', 'Ocean Road, Kep', '+855 36 000 006', 'approved'),
  ('h7', 'ps', 'Sihanouk Bay Resort', 'Island-style suites beside the warm Gulf coast.', 5, 110, '🏖️', 'Serendipity Road, Sihanoukville', '+855 34 000 007', 'approved'),
  ('h8', 'ba', 'Battambang Heritage House', 'A heritage-inspired stay in the Battambang arts district.', 4, 46, '🎭', 'Street 1, Battambang', '+855 53 000 008', 'approved')
ON CONFLICT (id) DO NOTHING;

-- Rooms
INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units) VALUES
  ('r1', 'h1', 'pp', 'Riverside Single', 'Single', 58, 1, '🛏️', ARRAY['Free Wi-Fi', 'Breakfast', 'City view']::text[], 1),
  ('r2', 'h1', 'pp', 'Riverside Double', 'Double', 82, 2, '🛌', ARRAY['Free Wi-Fi', 'Breakfast', 'Queen bed']::text[], 2),
  ('r3', 'h1', 'pp', 'Royal Deluxe', 'Deluxe', 125, 3, '✨', ARRAY['River view', 'King bed', 'Bathtub']::text[], 1),
  ('r4', 'h2', 'pp', 'Capital Single', 'Single', 72, 1, '🛏️', ARRAY['Free Wi-Fi', 'Desk', 'Breakfast']::text[], 2),
  ('r5', 'h2', 'pp', 'Capital Suite', 'Suite', 188, 4, '👑', ARRAY['Living room', 'King bed', 'Lounge']::text[], 1),
  ('r6', 'h2', 'pp', 'Family Capital', 'Family', 145, 5, '👨‍👩‍👧', ARRAY['2 bedrooms', 'Kitchenette', 'Kids corner']::text[], 1),
  ('r7', 'h3', 'si', 'Garden Single', 'Single', 85, 1, '🌿', ARRAY['Wi-Fi', 'Breakfast', 'Garden view']::text[], 2),
  ('r8', 'h3', 'si', 'Angkor Deluxe', 'Deluxe', 142, 3, '🏺', ARRAY['Pool', 'King bed', 'Airport pickup']::text[], 2),
  ('r9', 'h3', 'si', 'Angkor Family Suite', 'Family', 210, 5, '👨‍👩‍👧‍👦', ARRAY['Living room', '2 bedrooms', 'Pool']::text[], 1),
  ('r10', 'h4', 'si', 'Market Double', 'Double', 48, 2, '🛌', ARRAY['Wi-Fi', 'Breakfast', 'Old market view']::text[], 3),
  ('r11', 'h4', 'si', 'Sokha Deluxe', 'Deluxe', 78, 3, '✨', ARRAY['Pool', 'King bed', 'Bicycle rental']::text[], 1),
  ('r12', 'h4', 'si', 'Family Angkor', 'Family', 96, 4, '👨‍👩‍👧', ARRAY['Sofa bed', 'Breakfast', 'Kids area']::text[], 1),
  ('r13', 'h5', 'ka', 'Pepper Double', 'Double', 55, 2, '🛌', ARRAY['River view', 'Breakfast', 'Wi-Fi']::text[], 2),
  ('r14', 'h5', 'ka', 'Riverside Deluxe', 'Deluxe', 92, 3, '🌅', ARRAY['Balcony', 'King bed', 'Coffee kit']::text[], 1),
  ('r15', 'h5', 'ka', 'Riverside Suite', 'Suite', 155, 4, '👑', ARRAY['Living room', 'River terrace', 'Jacuzzi']::text[], 1),
  ('r16', 'h6', 'ke', 'Crab Breeze Double', 'Double', 62, 2, '🦀', ARRAY['Sea view', 'Breakfast', 'Wi-Fi']::text[], 2),
  ('r17', 'h6', 'ke', 'Kep Deluxe', 'Deluxe', 105, 3, '🌊', ARRAY['Balcony', 'Bathtub', 'Bike rental']::text[], 1),
  ('r18', 'h7', 'ps', 'Bay Double', 'Double', 110, 2, '🛌', ARRAY['Sea view', 'Breakfast', 'Wi-Fi']::text[], 3),
  ('r19', 'h7', 'ps', 'Ocean Suite', 'Suite', 240, 4, '👑', ARRAY['Ocean view', 'Living room', 'Jacuzzi']::text[], 2),
  ('r20', 'h7', 'ps', 'Island Family', 'Family', 180, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Pool', 'Kids club']::text[], 1),
  ('r21', 'h8', 'ba', 'Heritage Double', 'Double', 46, 2, '🎭', ARRAY['Wi-Fi', 'Breakfast', 'Old town view']::text[], 2),
  ('r22', 'h8', 'ba', 'Art House Deluxe', 'Deluxe', 88, 3, '🖼️', ARRAY['Garden', 'King bed', 'Coffee kit']::text[], 1),
  ('r23', 'h8', 'ba', 'Battambang Suite', 'Suite', 135, 4, '🏛️', ARRAY['Living room', 'Balcony', 'Airport pickup']::text[], 1),
  ('r24', 'h3', 'si', 'Garden Single', 'Single', 68, 1, '🛏️', ARRAY['Wi-Fi', 'Breakfast', 'Garden']::text[], 2)
ON CONFLICT (id) DO NOTHING;

-- Reviews
INSERT INTO reviews (id, hotel_id, name, text, rating, breakdown, created_at) VALUES
  ('seed-h1-0', 'h1', 'Dara S.', 'Wonderful river views and a very helpful team.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h1-1', 'h1', 'Lina P.', 'Comfortable room and an excellent breakfast.', 4, ARRAY[5, 4, 4, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h2-2', 'h2', 'Sokha V.', 'Great central location and clean rooms.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h2-3', 'h2', 'Maly K.', 'Friendly staff and good value for the city.', 4, ARRAY[4, 5, 4, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h3-4', 'h3', 'Chantha R.', 'Beautiful garden and easy access to Angkor.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h3-5', 'h3', 'Vanna C.', 'A peaceful stay after a day at the temples.', 5, ARRAY[5, 4, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h4-6', 'h4', 'Sophea N.', 'A welcoming small hotel near the market.', 4, ARRAY[4, 5, 5, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h4-7', 'h4', 'Bora T.', 'Convenient location and a nice pool.', 4, ARRAY[4, 5, 4, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h5-8', 'h5', 'Nita S.', 'Lovely riverside atmosphere and great service.', 5, ARRAY[5, 5, 5, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h5-9', 'h5', 'Kim H.', 'Relaxed stay with easy access to town.', 4, ARRAY[4, 5, 4, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h6-10', 'h6', 'Srey P.', 'A short walk to the crab market and sea.', 4, ARRAY[4, 5, 4, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h6-11', 'h6', 'David L.', 'Comfortable rooms for a quiet weekend.', 4, ARRAY[4, 4, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h7-12', 'h7', 'Mony V.', 'Beautiful coastline and spacious rooms.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h7-13', 'h7', 'Sina K.', 'Excellent views and attentive service.', 5, ARRAY[5, 5, 5, 4]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h8-14', 'h8', 'Rithy B.', 'Charming heritage details and a great location.', 5, ARRAY[5, 5, 5, 5]::smallint[], '2026-01-01T00:00:00.000Z'),
  ('seed-h8-15', 'h8', 'Mira D.', 'Clean, comfortable, and good value.', 4, ARRAY[5, 4, 4, 5]::smallint[], '2026-01-01T00:00:00.000Z')
ON CONFLICT (id) DO NOTHING;

COMMIT;
