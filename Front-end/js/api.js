/* =========================================================
   KhmerStay — API client (Front-end ⇄ Back-end)

   How it works
   1. On page load, bootstrap() downloads provinces, hotels, rooms,
      bookings and reviews from the server and stores them in the
      same localStorage keys script.js already reads.
   2. When the user books / edits / cancels / manages rooms / writes
      a review, script.js updates the screen immediately and calls
      one of the functions below to save the change in the database.
   3. If the server is not running, booking submissions fail instead
      of being shown as saved when they are only in browser storage.
   ========================================================= */
'use strict';

const API = (() => {
  // Live Server, file://, or another local dev port -> talk to Express on :3001
  // Served by Express / nginx -> use the same origin
  const isLocalDev = location.protocol === 'file:' ||
    (['localhost', '127.0.0.1'].includes(location.hostname) && !['3000', '3001'].includes(location.port));
  const BASE = isLocalDev ? 'http://localhost:3001/api' : '/api';

  let online = false;
  const TOKEN_KEY = 'khmerstay_token';
  const getToken = () => {
    try { return localStorage.getItem(TOKEN_KEY) || '' } catch (e) { return '' }
  };
  const setToken = token => {
    try { localStorage.setItem(TOKEN_KEY, token || '') } catch (e) { return false }
    return true;
  };
  const clearToken = () => {
    try { localStorage.removeItem(TOKEN_KEY) } catch (e) { return false }
    return true;
  };

  const say = (en, km, type) => {
    const lang = localStorage.getItem('khmerstay_lang') === 'en' ? 'en' : 'km';
    if (typeof toast === 'function') toast(lang === 'km' ? km : en, type);
  };

  async function request(path, { method = 'GET', body, headers = {} } = {}) {
    const requestHeaders = { ...headers };
    const token = getToken();
    if (token && !requestHeaders.Authorization) requestHeaders.Authorization = `Bearer ${token}`;
    if (body) requestHeaders['Content-Type'] = 'application/json';
    const res = await fetch(BASE + path, {
      method,
      headers: Object.keys(requestHeaders).length ? requestHeaders : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  // Run a save call. If the server rejects it, tell the user and reload
  // so the screen shows the real data from the database.
  async function sync(action) {
    if (!online) return null;
    try {
      return await action();
    } catch (err) {
      if (err.status) {
        say(err.message, err.message, 'error');
        setTimeout(() => location.reload(), 2200);
      } else {
        online = false;
        say('Server unreachable — changes are saved in this browser only.',
            'មិនអាចភ្ជាប់ទៅ server បានទេ — ទិន្នន័យរក្សាទុកតែក្នុង browser នេះប៉ុណ្ណោះ។', 'error');
      }
      return null;
    }
  }

  async function bootstrap() {
    try {
      const data = await request('/data');
      // Never overwrite the catalogue with an empty database
      if (data.provinces.length && data.hotels.length && data.rooms.length) {
        localStorage.setItem('khmerstay_provinces', JSON.stringify(data.provinces));
        localStorage.setItem('khmerstay_hotels', JSON.stringify(data.hotels));
        localStorage.setItem('khmerstay_rooms', JSON.stringify(data.rooms));
        localStorage.setItem('khmerstay_bookings', JSON.stringify(data.bookings));
        localStorage.setItem('khmerstay_reviews', JSON.stringify(data.reviews));
        online = true;
      } else {
        console.warn('[API] Database is empty. Run "npm run db:init" in Back-end/.');
      }
    } catch (err) {
      console.warn('[API] Back-end not reachable, using browser data.', err.message);
    }
    if (!online) {
      setTimeout(() => say('Demo mode: server is offline, data is stored in this browser.',
                           'របៀបសាកល្បង៖ server មិនដំណើរការ ទិន្នន័យរក្សាទុកក្នុង browser។'), 600);
    }
  }

  return {
    bootstrap,
    isOnline: () => online,
    getToken,
    setToken,
    clearToken,

    authLogin: credentials => request('/auth/login', { method: 'POST', body: credentials }),
    authRegister: account => request('/auth/register', { method: 'POST', body: account }),

    adminPartners: () => request('/admin/partners'),
    createAdminPartner: partner => request('/admin/partners', { method: 'POST', body: partner }),
    updateAdminPartnerStatus: (id, status) => request(`/admin/partners/${encodeURIComponent(id)}/status`, {
      method: 'PATCH', body: { status }
    }),
    updateAdminHotelStatus: (id, status) => request(`/admin/hotels/${encodeURIComponent(id)}/status`, {
      method: 'PATCH', body: { status }
    }),

    partnerHotels: () => request('/partner/hotels'),
    createPartnerHotel: hotel => request('/partner/hotels', { method: 'POST', body: hotel }),
    createPartnerRoom: room => request('/partner/rooms', { method: 'POST', body: room }),
    updatePartnerRoom: (id, room) => request(`/partner/rooms/${encodeURIComponent(id)}`, {
      method: 'PUT', body: room
    }),
    deletePartnerRoom: id => request(`/partner/rooms/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    partnerBookings: () => request('/partner/bookings'),
    changePartnerPassword: payload => request('/partner/password', { method: 'PATCH', body: payload }),

    // Bookings
    async createBooking(booking) {
      if (!online) {
        throw new Error('Booking service is offline. Start the back-end and connect the database before booking.');
      }
      const saved = await request('/bookings', { method: 'POST', body: booking });
      if (saved) {
        Object.assign(booking, saved);
        if (typeof saveBookings === 'function') saveBookings();
      }
    },
    async confirmBookingPayment(id, adminKey) {
      if (!online) return null;
      return request(`/bookings/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: { status: 'confirmed' },
        headers: { 'X-Admin-Payment-Key': adminKey }
      });
    },
    updateBooking: b => sync(() => request(`/bookings/${encodeURIComponent(b.id)}`, {
      method: 'PATCH',
      body: { checkIn: b.checkIn, checkOut: b.checkOut, guests: b.guests, request: b.request }
    })),
    cancelBooking: id => sync(() => request(`/bookings/${encodeURIComponent(id)}`, {
      method: 'PATCH', body: { status: 'cancelled' }
    })),

    // Rooms (admin)
    saveRoom: (room, isEdit) => sync(() => request(isEdit ? `/rooms/${encodeURIComponent(room.id)}` : '/rooms', {
      method: isEdit ? 'PUT' : 'POST', body: room
    })),
    deleteRoom: id => sync(() => request(`/rooms/${encodeURIComponent(id)}`, { method: 'DELETE' })),

    // Reviews
    createReview: review => sync(() => request('/reviews', { method: 'POST', body: review }))
  };
})();
