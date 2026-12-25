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

-- A sample hotel in every province not covered by the original catalogue
INSERT INTO hotels (id, province_id, name, description, star_rating, price_from, emoji, address, phone, status) VALUES
  ('h9', 'po', 'Pailin Gem Valley Lodge', 'A quiet hillside stay close to Pailin town.', 3, 42, '💎', 'Phnom Yat Road, Pailin', '+855 55 000 009', 'approved'),
  ('h10', 'bd', 'Banteay Meanchey Garden Inn', 'Comfortable rooms near the province’s lively border markets.', 3, 38, '🛤️', 'National Road 5, Serei Saophoan', '+855 54 000 010', 'approved'),
  ('h11', 'od', 'Oddar Meanchey Forest Lodge', 'A peaceful base for exploring northern temples and forests.', 3, 40, '⛰️', 'National Road 68, Samraong', '+855 65 000 011', 'approved'),
  ('h12', 'pr', 'Preah Vihear Temple View', 'A restful mountain stay near the province’s historic temples.', 4, 45, '🏯', 'National Road 62, Tbaeng Meanchey', '+855 64 000 012', 'approved'),
  ('h13', 'sr', 'Stung Treng Mekong Inn', 'Relax by the Mekong and discover nearby river islands.', 3, 43, '🏞️', 'Riverside Road, Stung Treng', '+855 74 000 013', 'approved'),
  ('h14', 'rk', 'Ratanakiri Volcanic Lake Resort', 'A nature-inspired stay close to the highland landscapes.', 4, 58, '🌋', 'Yeak Laom Road, Banlung', '+855 75 000 014', 'approved'),
  ('h15', 'mk', 'Mondulkiri Highland Lodge', 'A cool-climate retreat surrounded by forested hills.', 4, 62, '🐘', 'Sen Monorom Hill Road', '+855 76 000 015', 'approved'),
  ('h16', 'kr', 'Kratie Dolphin Riverside Hotel', 'A welcoming riverside stay near the Mekong dolphin route.', 3, 49, '🐬', 'Mekong Road, Kratie', '+855 72 000 016', 'approved'),
  ('h17', 'kp', 'Kampong Thom Heritage Stay', 'Discover local history from this comfortable central base.', 3, 39, '🏛️', 'National Road 6, Kampong Thom', '+855 62 000 017', 'approved'),
  ('h18', 'kc', 'Kampong Cham Mekong Garden', 'A leafy stay close to the river and local orchards.', 3, 41, '🌿', 'Mekong Road, Kampong Cham', '+855 42 000 018', 'approved'),
  ('h19', 'ks', 'Kampong Speu Mountain Resort', 'A relaxed getaway with easy access to nearby mountain trails.', 4, 48, '⛰️', 'National Road 4, Chbar Mon', '+855 25 000 019', 'approved'),
  ('h20', 'kk', 'Kandal Riverside Inn', 'A convenient riverside base just outside the capital.', 3, 44, '🌊', 'National Road 21, Takhmao', '+855 23 000 020', 'approved'),
  ('h21', 'tb', 'Tbong Khmum Plantation Stay', 'A simple, welcoming stay among eastern plantations.', 3, 36, '🌱', 'National Road 7, Suong', '+855 42 000 021', 'approved'),
  ('h22', 'sv', 'Svay Rieng Green Gateway', 'Comfortable rooms in a peaceful eastern gateway town.', 3, 37, '🚜', 'National Road 1, Svay Rieng', '+855 44 000 022', 'approved'),
  ('h23', 'pv', 'Prey Veng Mekong View Lodge', 'A calm countryside stay close to riverside communities.', 3, 35, '🌾', 'National Road 11, Prey Veng', '+855 43 000 023', 'approved'),
  ('h24', 'tk', 'Takeo Ancient Temple Inn', 'Explore historic temples from this friendly provincial stay.', 3, 40, '🏺', 'National Road 2, Doun Kaev', '+855 32 000 024', 'approved'),
  ('h25', 'kh', 'Koh Kong Rainforest Bay Resort', 'A coastal retreat between rainforest and the Gulf.', 4, 66, '🏝️', 'National Road 48, Koh Kong', '+855 35 000 025', 'approved'),
  ('h26', 'kt', 'Kampong Chhnang Lakeside Hotel', 'A relaxed lakeside stop near pottery villages and floating homes.', 3, 39, '🏺', 'National Road 5, Kampong Chhnang', '+855 26 000 026', 'approved'),
  ('h27', 'pu', 'Pursat Cardamom Retreat', 'A nature-focused stay near the Cardamom foothills.', 3, 47, '🌲', 'National Road 5, Pursat', '+855 52 000 027', 'approved')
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

INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url) VALUES
  ('r-h1-104', 'h1', 'pp', 'Riverside Suite', 'Suite', 155, 4, '👑', ARRAY['Living room', 'River view', 'Wi-Fi']::text[], 1, '104', 'https://www.royalbenjahotel.com/asset_royalbenja/images/icon/parallax-02.jpg'),
  ('r-h1-105', 'h1', 'pp', 'Garden View Deluxe', 'Deluxe', 140, 3, '🌿', ARRAY['Garden view', 'King bed', 'Wi-Fi']::text[], 1, '105', 'https://royalhotelsaigon.com/wp-content/uploads/2025/07/ZVE07808-Edit.jpg'),
  ('r-h1-106', 'h1', 'pp', 'Royal Family Suite', 'Family', 220, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Living room', 'Breakfast']::text[], 1, '106', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtqNgPbKmv06_oxgZK_ZNyUPlKwuG3DvQzU41ciCTIGQ&s'),
  ('r-h1-107', 'h1', 'pp', 'Premier Double Room', 'Double', 96, 2, '🛌', ARRAY['City view', 'Queen bed', 'Wi-Fi']::text[], 2, '107', 'https://picsum.photos/seed/khmerstay-r-h1-107/1200/800'),
  ('r-h1-108', 'h1', 'pp', 'Executive Deluxe', 'Deluxe', 150, 3, '✨', ARRAY['Workspace', 'King bed', 'Breakfast']::text[], 1, '108', 'https://picsum.photos/seed/khmerstay-r-h1-108/1200/800'),
  ('r-h1-109', 'h1', 'pp', 'Panorama Suite', 'Suite', 195, 4, '🏙️', ARRAY['Panoramic view', 'Living room', 'Jacuzzi']::text[], 1, '109', 'https://picsum.photos/seed/khmerstay-r-h1-109/1200/800'),
  ('r-h1-110', 'h1', 'pp', 'Aurora Family Room', 'Family', 175, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Kids area', 'Breakfast']::text[], 1, '110', 'https://picsum.photos/seed/khmerstay-r-h1-110/1200/800')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url) VALUES
  ('r-h2-101', 'h2', 'pp', 'Royal Standard Room', 'Single', 78, 1, '🛏️', ARRAY['Free Wi-Fi', 'Breakfast', 'City view']::text[], 1, '101', 'https://picsum.photos/seed/khmerstay-r-h2-101/1200/800'),
  ('r-h2-102', 'h2', 'pp', 'Royal Double Room', 'Double', 88, 2, '🛌', ARRAY['Free Wi-Fi', 'Queen bed', 'Desk']::text[], 2, '102', 'https://picsum.photos/seed/khmerstay-r-h2-102/1200/800'),
  ('r-h2-103', 'h2', 'pp', 'Royal Deluxe King', 'Deluxe', 132, 3, '✨', ARRAY['King bed', 'Breakfast', 'City view']::text[], 1, '103', 'https://picsum.photos/seed/khmerstay-r-h2-103/1200/800'),
  ('r-h2-104', 'h2', 'pp', 'Royal Executive Suite', 'Suite', 198, 4, '👑', ARRAY['Living room', 'King bed', 'Lounge']::text[], 1, '104', 'https://picsum.photos/seed/khmerstay-r-h2-104/1200/800'),
  ('r-h2-105', 'h2', 'pp', 'Royal Garden Room', 'Double', 92, 2, '🌿', ARRAY['Garden view', 'Wi-Fi', 'Breakfast']::text[], 2, '105', 'https://picsum.photos/seed/khmerstay-r-h2-105/1200/800'),
  ('r-h2-106', 'h2', 'pp', 'Royal Family Suite', 'Family', 158, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Kids area', 'Breakfast']::text[], 1, '106', 'https://picsum.photos/seed/khmerstay-r-h2-106/1200/800'),
  ('r-h2-107', 'h2', 'pp', 'Royal City View Deluxe', 'Deluxe', 138, 3, '🏙️', ARRAY['City view', 'King bed', 'Coffee kit']::text[], 1, '107', 'https://picsum.photos/seed/khmerstay-r-h2-107/1200/800'),
  ('r-h2-108', 'h2', 'pp', 'Royal Premier Room', 'Double', 105, 2, '🛌', ARRAY['Balcony', 'Queen bed', 'Wi-Fi']::text[], 2, '108', 'https://picsum.photos/seed/khmerstay-r-h2-108/1200/800'),
  ('r-h2-109', 'h2', 'pp', 'Royal Panorama Suite', 'Suite', 215, 4, '🌆', ARRAY['Panoramic view', 'Living room', 'Bathtub']::text[], 1, '109', 'https://picsum.photos/seed/khmerstay-r-h2-109/1200/800'),
  ('r-h2-110', 'h2', 'pp', 'Royal Twin Room', 'Single', 84, 2, '🛏️', ARRAY['Two beds', 'Wi-Fi', 'Breakfast']::text[], 2, '110', 'https://picsum.photos/seed/khmerstay-r-h2-110/1200/800'),
  ('r-h2-111', 'h2', 'pp', 'Royal Grand Deluxe', 'Deluxe', 148, 3, '💎', ARRAY['King bed', 'Jacuzzi', 'Breakfast']::text[], 1, '111', 'https://picsum.photos/seed/khmerstay-r-h2-111/1200/800'),
  ('r-h2-112', 'h2', 'pp', 'Royal Presidential Suite', 'Suite', 260, 5, '🏛️', ARRAY['Separate living room', 'Dining area', 'Private balcony']::text[], 1, '112', 'https://picsum.photos/seed/khmerstay-r-h2-112/1200/800')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url) VALUES
  ('r-h4-201', 'h4', 'si', 'Sokha Classic Single', 'Single', 52, 1, '🛏️', ARRAY['Free Wi-Fi', 'Breakfast', 'Garden view']::text[], 1, '201', 'https://picsum.photos/seed/khmerstay-r-h4-201/1200/800'),
  ('r-h4-202', 'h4', 'si', 'Sokha Classic Double', 'Double', 64, 2, '🛌', ARRAY['Wi-Fi', 'Breakfast', 'Queen bed']::text[], 2, '202', 'https://picsum.photos/seed/khmerstay-r-h4-202/1200/800'),
  ('r-h4-203', 'h4', 'si', 'Sokha Garden Deluxe', 'Deluxe', 86, 3, '🌿', ARRAY['Garden view', 'King bed', 'Pool']::text[], 1, '203', 'https://picsum.photos/seed/khmerstay-r-h4-203/1200/800'),
  ('r-h4-204', 'h4', 'si', 'Sokha Executive Suite', 'Suite', 118, 4, '👑', ARRAY['Living room', 'King bed', 'Airport pickup']::text[], 1, '204', 'https://picsum.photos/seed/khmerstay-r-h4-204/1200/800'),
  ('r-h4-205', 'h4', 'si', 'Sokha Family Room', 'Family', 108, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Kids area', 'Breakfast']::text[], 1, '205', 'https://picsum.photos/seed/khmerstay-r-h4-205/1200/800'),
  ('r-h4-206', 'h4', 'si', 'Sokha Poolside Room', 'Double', 72, 2, '🏊', ARRAY['Pool view', 'Wi-Fi', 'Breakfast']::text[], 2, '206', 'https://picsum.photos/seed/khmerstay-r-h4-206/1200/800'),
  ('r-h4-207', 'h4', 'si', 'Sokha Superior Deluxe', 'Deluxe', 94, 3, '✨', ARRAY['Balcony', 'King bed', 'Airport pickup']::text[], 1, '207', 'https://picsum.photos/seed/khmerstay-r-h4-207/1200/800'),
  ('r-h4-208', 'h4', 'si', 'Sokha Courtyard Suite', 'Suite', 126, 4, '🏛️', ARRAY['Courtyard view', 'Living room', 'Bathtub']::text[], 1, '208', 'https://picsum.photos/seed/khmerstay-r-h4-208/1200/800'),
  ('r-h4-209', 'h4', 'si', 'Sokha Premier Family', 'Family', 132, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Living room', 'Pool']::text[], 1, '209', 'https://picsum.photos/seed/khmerstay-r-h4-209/1200/800')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url) VALUES
  ('r-h3-301', 'h3', 'si', 'Angkor Garden Superior', 'Double', 92, 2, '🛌', ARRAY['Garden view', 'Queen bed', 'Breakfast']::text[], 2, '301', 'https://picsum.photos/seed/khmerstay-r-h3-301/1200/800'),
  ('r-h3-302', 'h3', 'si', 'Angkor Temple View', 'Deluxe', 148, 3, '🏺', ARRAY['Temple view', 'King bed', 'Airport pickup']::text[], 1, '302', 'https://picsum.photos/seed/khmerstay-r-h3-302/1200/800'),
  ('r-h3-303', 'h3', 'si', 'Angkor Palace Suite', 'Suite', 218, 4, '👑', ARRAY['Living room', 'King bed', 'Pool']::text[], 1, '303', 'https://picsum.photos/seed/khmerstay-r-h3-303/1200/800'),
  ('r-h3-304', 'h3', 'si', 'Angkor Garden Family', 'Family', 198, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Kids area', 'Breakfast']::text[], 1, '304', 'https://picsum.photos/seed/khmerstay-r-h3-304/1200/800'),
  ('r-h3-305', 'h3', 'si', 'Angkor Poolside Deluxe', 'Deluxe', 152, 3, '🌴', ARRAY['Pool view', 'King bed', 'Wi-Fi']::text[], 1, '305', 'https://picsum.photos/seed/khmerstay-r-h3-305/1200/800'),
  ('r-h3-306', 'h3', 'si', 'Angkor Classic Twin', 'Single', 88, 2, '🛏️', ARRAY['Twin beds', 'Garden view', 'Breakfast']::text[], 2, '306', 'https://picsum.photos/seed/khmerstay-r-h3-306/1200/800'),
  ('r-h3-307', 'h3', 'si', 'Angkor Royal Suite', 'Suite', 238, 4, '🏛️', ARRAY['Living room', 'Bathtub', 'Private balcony']::text[], 1, '307', 'https://picsum.photos/seed/khmerstay-r-h3-307/1200/800'),
  ('r-h3-308', 'h3', 'si', 'Angkor Lotus Room', 'Double', 98, 2, '🪷', ARRAY['Courtyard view', 'Queen bed', 'Wi-Fi']::text[], 2, '308', 'https://picsum.photos/seed/khmerstay-r-h3-308/1200/800'),
  ('r-h3-309', 'h3', 'si', 'Angkor Grand Deluxe', 'Deluxe', 168, 3, '✨', ARRAY['King bed', 'Jacuzzi', 'Breakfast']::text[], 1, '309', 'https://picsum.photos/seed/khmerstay-r-h3-309/1200/800'),
  ('r-h3-310', 'h3', 'si', 'Angkor Family Garden', 'Family', 205, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Living room', 'Pool']::text[], 1, '310', 'https://picsum.photos/seed/khmerstay-r-h3-310/1200/800'),
  ('r-h3-311', 'h3', 'si', 'Angkor Presidential Suite', 'Suite', 280, 5, '💎', ARRAY['Separate living room', 'Dining area', 'Panoramic garden view']::text[], 1, '311', 'https://picsum.photos/seed/khmerstay-r-h3-311/1200/800')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url) VALUES
  ('r-h8-401', 'h8', 'ba', 'Heritage Classic Room', 'Single', 50, 1, '🎭', ARRAY['Free Wi-Fi', 'Breakfast', 'Old town view']::text[], 1, '401', 'https://picsum.photos/seed/khmerstay-r-h8-401/1200/800'),
  ('r-h8-402', 'h8', 'ba', 'Heritage Garden Double', 'Double', 62, 2, '🌿', ARRAY['Garden view', 'Queen bed', 'Wi-Fi']::text[], 2, '402', 'https://picsum.photos/seed/khmerstay-r-h8-402/1200/800'),
  ('r-h8-403', 'h8', 'ba', 'Art House Deluxe', 'Deluxe', 94, 3, '🖼️', ARRAY['Garden', 'King bed', 'Coffee kit']::text[], 1, '403', 'https://picsum.photos/seed/khmerstay-r-h8-403/1200/800'),
  ('r-h8-404', 'h8', 'ba', 'Colonial Heritage Suite', 'Suite', 142, 4, '🏛️', ARRAY['Living room', 'Balcony', 'King bed']::text[], 1, '404', 'https://picsum.photos/seed/khmerstay-r-h8-404/1200/800'),
  ('r-h8-405', 'h8', 'ba', 'Battambang Family Room', 'Family', 118, 5, '👨‍👩‍👧‍👦', ARRAY['2 bedrooms', 'Kids area', 'Breakfast']::text[], 1, '405', 'https://picsum.photos/seed/khmerstay-r-h8-405/1200/800'),
  ('r-h8-406', 'h8', 'ba', 'Heritage Courtyard Room', 'Double', 68, 2, '🏡', ARRAY['Courtyard view', 'Queen bed', 'Wi-Fi']::text[], 2, '406', 'https://picsum.photos/seed/khmerstay-r-h8-406/1200/800'),
  ('r-h8-407', 'h8', 'ba', 'Battambang Executive Deluxe', 'Deluxe', 102, 3, '✨', ARRAY['Workspace', 'King bed', 'Breakfast']::text[], 1, '407', 'https://picsum.photos/seed/khmerstay-r-h8-407/1200/800'),
  ('r-h8-408', 'h8', 'ba', 'Royal Heritage Suite', 'Suite', 158, 4, '👑', ARRAY['Private balcony', 'Living room', 'Bathtub']::text[], 1, '408', 'https://picsum.photos/seed/khmerstay-r-h8-408/1200/800')
ON CONFLICT (id) DO NOTHING;

-- Each added province has individually numbered rooms with a unique photo URL.
INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url)
SELECT 'r-' || h.id || '-' || unit.room_number,
       h.id, h.province_id, p.name_en || ' ' || unit.room_type || ' Room', unit.room_type,
       h.price_from + unit.price_delta, unit.capacity, unit.icon, unit.amenities, 1, unit.room_number,
       'https://picsum.photos/seed/khmerstay-' || h.id || '-' || unit.room_number || '/1200/800'
FROM hotels h
JOIN provinces p ON p.id = h.province_id
CROSS JOIN LATERAL (VALUES
  ('101', 'Double', 0, 2, '🛌', ARRAY['Wi-Fi', 'Breakfast']::text[]),
  ('102', 'Deluxe', 35, 3, '✨', ARRAY['Wi-Fi', 'Breakfast', 'Private balcony']::text[])
) AS unit(room_number, room_type, price_delta, capacity, icon, amenities)
WHERE h.id IN ('h9','h10','h11','h12','h13','h14','h15','h16','h17','h18','h19','h20','h21','h22','h23','h24','h25','h26','h27')
ON CONFLICT (id) DO NOTHING;

WITH numbered_rooms AS (
  SELECT id, 100 + row_number() OVER (PARTITION BY hotel_id ORDER BY id) AS room_number
  FROM rooms
  WHERE room_number = ''
)
UPDATE rooms r
SET room_number = numbered_rooms.room_number::text,
    image_url = 'https://picsum.photos/seed/khmerstay-' || r.id || '/1200/800'
FROM numbered_rooms
WHERE r.id = numbered_rooms.id;

UPDATE rooms
SET image_url = CASE id
  WHEN 'r1' THEN 'https://riversidesalisbury.co.uk/wp-content/uploads/2024/01/riverside-hotel-salisbury-contemporary-manor-house-accommodation-bar-restaurant-garden-river-salisbury-cathedral-weddings-single-room.jpg'
  WHEN 'r2' THEN 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/949316827.jpg?k=800211512ae89bf8a99570ce386a98d5bf176523e546cb5a710bdbc17967c728&o='
  WHEN 'r3' THEN 'https://royalgdeluxe.al/wp-content/uploads/RGD-Slider_1.jpg'
  WHEN 'r-h1-106' THEN 'https://image-tc.galaxy.tf/wijpeg-b786cohgmnn1vippew17xp9mc/whatsapp-image-2024-09-18-at-12-58-08-pm_wide.jpg?crop=0%2C105%2C2000%2C1125'
END
WHERE id IN ('r1', 'r2', 'r3', 'r-h1-106');

UPDATE bookings b
SET room_number = r.room_number
FROM rooms r
WHERE b.room_id = r.id AND b.room_number = '';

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
