-- =========================================================
-- KhmerStay — PostgreSQL schema
-- Safe to run more than once (CREATE ... IF NOT EXISTS)
-- =========================================================

CREATE TABLE IF NOT EXISTS provinces (
  seq         BIGINT GENERATED ALWAYS AS IDENTITY,
  id          TEXT PRIMARY KEY,
  name_kh     TEXT NOT NULL,
  name_en     TEXT NOT NULL,
  region      TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  emoji       TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS users (
  id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('guest', 'partner', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS hotels (
  seq         BIGINT GENERATED ALWAYS AS IDENTITY,
  id          TEXT PRIMARY KEY,
  province_id TEXT NOT NULL REFERENCES provinces(id),
  name        TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  star_rating SMALLINT NOT NULL CHECK (star_rating BETWEEN 1 AND 5),
  price_from  INTEGER NOT NULL CHECK (price_from >= 0),
  emoji       TEXT NOT NULL DEFAULT '',
  address     TEXT NOT NULL DEFAULT '',
  phone       TEXT NOT NULL DEFAULT '',
  partner_id  BIGINT REFERENCES users(id) ON DELETE SET NULL,
  status      TEXT NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'approved'))
);
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS partner_id BIGINT REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE hotels ALTER COLUMN status SET DEFAULT 'pending';
UPDATE hotels SET status='pending' WHERE status='rejected';
ALTER TABLE hotels DROP CONSTRAINT IF EXISTS hotels_status_check;
ALTER TABLE hotels ADD CONSTRAINT hotels_status_check CHECK (status IN ('pending', 'approved'));
CREATE INDEX IF NOT EXISTS idx_hotels_province ON hotels(province_id);
CREATE INDEX IF NOT EXISTS idx_hotels_partner ON hotels(partner_id);

CREATE TABLE IF NOT EXISTS rooms (
  seq         BIGINT GENERATED ALWAYS AS IDENTITY,
  id          TEXT PRIMARY KEY,
  hotel_id    TEXT NOT NULL REFERENCES hotels(id) ON DELETE CASCADE,
  province_id TEXT NOT NULL REFERENCES provinces(id),
  name        TEXT NOT NULL,
  type        TEXT NOT NULL CHECK (type IN ('Single', 'Double', 'Deluxe', 'Suite', 'Family')),
  price       INTEGER NOT NULL CHECK (price >= 1),
  capacity    SMALLINT NOT NULL CHECK (capacity BETWEEN 1 AND 8),
  icon        TEXT NOT NULL DEFAULT '🛏️',
  amenities   TEXT[] NOT NULL DEFAULT '{}',
  total_units SMALLINT NOT NULL DEFAULT 1 CHECK (total_units BETWEEN 1 AND 20),
  room_number TEXT NOT NULL DEFAULT '',
  image_url   TEXT NOT NULL DEFAULT '',
  available   BOOLEAN NOT NULL DEFAULT true
);
ALTER TABLE rooms ADD COLUMN IF NOT EXISTS room_number TEXT NOT NULL DEFAULT '';
ALTER TABLE rooms ADD COLUMN IF NOT EXISTS image_url TEXT NOT NULL DEFAULT '';
ALTER TABLE rooms ADD COLUMN IF NOT EXISTS available BOOLEAN NOT NULL DEFAULT true;
CREATE INDEX IF NOT EXISTS idx_rooms_hotel ON rooms(hotel_id);
CREATE UNIQUE INDEX IF NOT EXISTS uq_rooms_hotel_room_number
  ON rooms(hotel_id, room_number) WHERE room_number <> '';

-- Booking rows keep a snapshot of hotel / room / price at booking time,
-- so history stays correct even if a room is edited or deleted later.
CREATE TABLE IF NOT EXISTS bookings (
  id            TEXT PRIMARY KEY,
  booking_code  TEXT NOT NULL UNIQUE,
  room_id       TEXT REFERENCES rooms(id) ON DELETE SET NULL,
  hotel_id      TEXT REFERENCES hotels(id) ON DELETE SET NULL,
  province_id   TEXT REFERENCES provinces(id) ON DELETE SET NULL,
  room_name     TEXT NOT NULL,
  room_number   TEXT NOT NULL DEFAULT '',
  room_type     TEXT NOT NULL,
  hotel_name    TEXT NOT NULL,
  province_name TEXT NOT NULL,
  icon          TEXT NOT NULL DEFAULT '',
  rate          INTEGER NOT NULL CHECK (rate >= 0),
  guest_name    TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT NOT NULL,
  check_in      DATE NOT NULL,
  check_out     DATE NOT NULL,
  guests        SMALLINT NOT NULL CHECK (guests >= 1),
  request       TEXT NOT NULL DEFAULT '',
  nights        INTEGER NOT NULL CHECK (nights >= 1),
  total         INTEGER NOT NULL CHECK (total >= 0),
  payment_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (payment_amount >= 0),
  payment_currency TEXT NOT NULL DEFAULT 'USD' CHECK (payment_currency IN ('USD', 'KHR')),
  payment_reference TEXT NOT NULL DEFAULT '',
  status        TEXT NOT NULL DEFAULT 'confirmed',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (check_out > check_in)
);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS room_number TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_amount NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (payment_amount >= 0);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_currency TEXT NOT NULL DEFAULT 'USD' CHECK (payment_currency IN ('USD', 'KHR'));
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_reference TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings DROP CONSTRAINT IF EXISTS bookings_status_check;
ALTER TABLE bookings ADD CONSTRAINT bookings_status_check
  CHECK (status IN ('pending_payment', 'confirmed', 'cancelled'));
CREATE INDEX IF NOT EXISTS idx_bookings_email ON bookings(email);
CREATE INDEX IF NOT EXISTS idx_bookings_room_dates ON bookings(room_id, check_in, check_out);
CREATE UNIQUE INDEX IF NOT EXISTS uq_bookings_payment_reference
  ON bookings(payment_reference) WHERE payment_reference <> '';

CREATE TABLE IF NOT EXISTS reviews (
  seq        BIGINT GENERATED ALWAYS AS IDENTITY,
  id         TEXT PRIMARY KEY,
  hotel_id   TEXT NOT NULL REFERENCES hotels(id) ON DELETE CASCADE,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL DEFAULT '',   -- reviewer's login email ('' for the sample reviews)
  text       TEXT NOT NULL,
  rating     SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  breakdown  SMALLINT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- If you created the tables with an older schema, add the new column
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS email TEXT NOT NULL DEFAULT '';
DROP INDEX IF EXISTS uq_reviews_hotel_name;

-- One review per guest (email) per hotel, same rule as the front-end
CREATE UNIQUE INDEX IF NOT EXISTS uq_reviews_hotel_email ON reviews(hotel_id, email) WHERE email <> '';
CREATE UNIQUE INDEX IF NOT EXISTS uq_reviews_hotel_name ON reviews(hotel_id, lower(name)) WHERE email = '';
