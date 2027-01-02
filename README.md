# KhmerStay — Cambodia Hotel Booking

Full-stack project: **Front-end** (HTML/CSS/JS) + **Back-end** (Node.js / Express) + **Database** (PostgreSQL).

```
Hotel-Booking/
├── Front-end/
│   ├── index.html
│   ├── css/style.css
│   ├── js/
│   │   ├── api.js        <- talks to the Back-end
│   │   └── script.js     <- the app (UI logic)
│   └── images/
├── Back-end/
│   ├── server.js         <- starts Express, serves /api and the Front-end
│   ├── config/db.js      <- PostgreSQL connection
│   ├── routes/           <- API URLs
│   ├── controllers/      <- logic + validation (bookings, rooms, reviews)
│   ├── middleware/       <- error handler
│   ├── scripts/initDb.js <- creates tables + loads sample data
│   └── .env.example      <- copy to .env
├── Database/
│   ├── schema.sql        <- tables
│   └── seed.sql        <- 25 provinces, 27 sample hotels, 65 numbered rooms, 16 reviews
└── .vscode/settings.json <- Live Server port 5501
```

## Run it

### With Docker

Build and start the complete application (PostgreSQL + API + Front-end):

```bash
docker compose up --build
```

Open **http://localhost:3001**. The database is initialized automatically and stored in a Docker volume.

Stop the containers:

```bash
docker compose down
```

To remove the database data as well:

```bash
docker compose down -v
```

### With Node.js and PostgreSQL

1. Install Node.js and PostgreSQL.
2. Create an empty database:
   ```
   psql -U postgres -c "CREATE DATABASE khmerstay;"
   ```
3. Set up the Back-end:
   ```
   cd Back-end
   copy .env.example .env     # Mac/Linux: cp .env.example .env  -> then put your DB password inside
   # Set ADMIN_PAYMENT_KEY in .env to a long random secret before approving payments
   npm install
   npm run db:init            # creates tables + sample data and applies schema updates
   npm start
   ```
4. Open **http://localhost:3001** (or the port set in `Back-end/.env`).

You can also open `Front-end/index.html` with VS Code Live Server (port 5501) or directly as a file; both connect to the API on port 3001. Bookings are only confirmed after the API stores them in PostgreSQL. Start the back-end and database before submitting a booking.

## Demo accounts (front-end demo login)

| Role | Sample name | Email | Password |
|------|-------------|-------|----------|
| Guest | Your name at booking | any valid email | none |
| Partner | Sokha Chenda | partner@homestay.com | partner123 |
| Admin | Sotheary Vann | admin@homestay.com | admin123 |

## API

| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/api/health` | Check server + database |
| GET | `/api/data` | Provinces, hotels, rooms, bookings, reviews |
| GET | `/api/bookings?email=` | List bookings (all, or one guest) |
| POST | `/api/bookings` | Create a payment-pending booking after a 20% deposit reference is submitted |
| PATCH | `/api/bookings/:id` | Edit/cancel a booking, or confirm a payment with the Admin payment key |
| POST / PUT / DELETE | `/api/rooms` , `/api/rooms/:id` | Manage rooms (admin) |
| POST | `/api/reviews` | Add a review (only guests who booked that hotel) |

## Notes

- The demo catalogue includes at least one sample hotel in every province. Room numbers and unique room-photo URLs are stored with each room; room records can be edited in the admin panel.
- After updating an existing database, run `npm run db:init` from `Back-end/` to add the new room fields and load the expanded sample catalogue.
- Prices, nights and totals are always calculated on the **server**, never trusted from the browser.
- Guests pay at least 20% through the ABA QR, submit the transaction reference, and wait while Admin checks the actual transfer amount and reference in ABA. The QR itself does not verify payment automatically.
- To approve a payment while the API is online, configure `ADMIN_PAYMENT_KEY` in the back-end `.env` and enter that same key in the Admin bookings panel. Never commit or share the real key.
- Favourites, language, dark-mode and the signed-in email stay in the browser (per-user settings).
- **Not done yet — full login security.** The Partner/Admin login only exists in the browser (the passwords are inside `script.js`), and most API endpoints do not check who is calling. Payment approval has a separate server key, but add server-side authentication (users table, hashed passwords, tokens) before real use.
