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

1. Install Node.js and PostgreSQL.
2. Create an empty database:
   ```
   psql -U postgres -c "CREATE DATABASE khmerstay;"
   ```
3. Set up the Back-end:
   ```
   cd Back-end
   copy .env.example .env     # Mac/Linux: cp .env.example .env  -> then put your DB password inside
   npm install
   npm run db:init            # creates tables + sample data (safe to run again)
   npm start
   ```
4. Open **http://localhost:3000**

You can also open `Front-end/index.html` with VS Code Live Server (port 5501); it will call the API on port 3000.
If the server or database is offline, the site still works in *demo mode* using browser storage.

## Demo accounts (front-end demo login)

| Role | Email | Password |
|------|-------|----------|
| Guest | any valid email | none |
| Partner | partner@khmerstay.com | partner123 |
| Admin | admin@khmerstay.com | admin123 |

## API

| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/api/health` | Check server + database |
| GET | `/api/data` | Provinces, hotels, rooms, bookings, reviews |
| GET | `/api/bookings?email=` | List bookings (all, or one guest) |
| POST | `/api/bookings` | Create a booking (blocks double-booking) |
| PATCH | `/api/bookings/:id` | Edit dates/guests, or `{ "status": "cancelled" }` |
| POST / PUT / DELETE | `/api/rooms` , `/api/rooms/:id` | Manage rooms (admin) |
| POST | `/api/reviews` | Add a review (only guests who booked that hotel) |

## Notes

- The demo catalogue includes at least one sample hotel in every province. Room numbers and unique room-photo URLs are stored with each room; room records can be edited in the admin panel.
- After updating an existing database, run `npm run db:init` from `Back-end/` to add the new room fields and load the expanded sample catalogue.
- Prices, nights and totals are always calculated on the **server**, never trusted from the browser.
- Favourites, language, dark-mode and the signed-in email stay in the browser (per-user settings).
- **Not done yet — real login security.** The Partner/Admin login only exists in the browser (the passwords are inside `script.js`), and the API itself does not check who is calling. Anyone who knows the API can create rooms or list all bookings. Add server-side authentication (users table, hashed passwords, tokens) before real use.
