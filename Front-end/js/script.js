/* Home Stay — Multi-Hotel Cambodia Booking Platform (Front-end — talks to the Back-end API through js/api.js) */

'use strict';

// === State ===
const KEYS = { provinces: 'khmerstay_provinces', hotels: 'khmerstay_hotels', rooms: 'khmerstay_rooms', partnerRooms: 'khmerstay_partner_rooms', bookings: 'khmerstay_bookings', partners: 'khmerstay_demo_partners', latestReceipt: 'khmerstay_latest_receipt', email: 'khmerstay_last_email', lang: 'khmerstay_lang', favorites: 'khmerstay_favorites', reviews: 'khmerstay_reviews', users: 'users', guestProfiles: 'khmerstay_guest_profiles', session: 'khmerstay_session' };
const MS_DAY = 86400000;
const KHR_RATE = 4050;
const ROOM_TYPES = ['Single', 'Double', 'Deluxe', 'Suite', 'Family'];
const REGIONS = ['Central', 'Northwest', 'Northeast', 'West', 'South', 'Southeast', 'Southwest', 'North'];

// === i18n ===
const I18N = {
  en: {
    'nav.home': 'Home', 'nav.mainLabel': 'Main navigation', 'nav.toggleLabel': 'Toggle navigation',
    'nav.provinces': 'Provinces',
    'nav.hotels': 'Hotels', 'nav.favorites': 'Favorites', 'nav.bookings': 'My Bookings', 'nav.partner': 'Partner', 'nav.admin': 'Admin',
    'home.welcome': 'Welcome to Home Stay',
    'home.title': 'Find your stay, anywhere in Cambodia.', 
    'home.discover': 'Discover Cambodia', 
    'home.popular': 'Popular provinces', 
    'home.trendingEyebrow': 'Guest favorites', 
    'home.trending': 'Trending in Cambodia', 
    'home.newEyebrow': 'Just added', 
    'home.new': 'New on Home Stay',
    'home.subtitle': 'From Phnom Penh to Ratanakiri — compare and book hotels across all 25 provinces.', 
    'home.feature1': '25 provinces, one platform', 
    'home.feature1Text': 'Explore stays across Cambodia from major cities to quiet coastal towns.', 
    'home.feature2': 'Compare local stays',
    'home.feature2Text': 'Explore sample Home Stay listings, ratings, and room options.',
    'home.feature3': 'Booking details in one place',
    'home.feature3Text': 'Review your reservation details and manage bookings from your guest area.',
    'pages.provincesEyebrow': 'Explore Cambodia', 
    'pages.provincesTitle': 'All 25 provinces', 
    'pages.provincesSubtitle': 'Discover destinations and available hotels by region.', 
    'pages.hotelsEyebrow': 'Stay options', 
    'pages.hotelsTitle': 'Find your hotel', 
    'pages.bookingEyebrow': 'Reservation', 
    'pages.bookingTitle': 'Complete your booking', 
    'pages.myEyebrow': 'Guest area', 'pages.myTitle': 'My bookings', 
    'pages.partnerEyebrow': 'Hotel owners', 
    'pages.partnerTitle': 'Become a Hotel Partner', 
    'pages.adminEyebrow': 'Dashboard', 
    'pages.adminTitle': 'Admin panel',
    'form.province': 'Province', 
    'form.checkin': 'Check-in', 
    'form.checkout': 'Check-out', 
    'form.guests': 'Guests', 
    'form.search': 'Search', 
    'form.fullName': 'Full name', 
    'form.email': 'Email', 
    'form.phone': 'Phone', 
    'form.request': 'Special request', 
    'form.submit': 'Confirm reservation', 
    'form.find': 'Find my bookings', 
    'form.hotel': 'Hotel', 'form.room': 'Room',
    'filters.priceRange': 'Price range', 
    'filters.min': 'Min', 'filters.max': 'Max', 
    'filters.sort': 'Sort by', 'filters.clear': 'Clear filters', 
    'filters.stars': 'Star rating', 
    'filters.allRatings': 'All ratings', 
    'filters.roomType': 'Room type', 
    'filters.allTypes': 'All types', 
    'filters.all': 'All provinces', 
    'filters.priceLow': 'Price low-high', 
    'filters.priceHigh': 'Price high-low', 
    'filters.starsSort': 'Star rating', 
    'filters.reviewSort': 'Most reviewed', 
    'filters.empty': 'No stays match these filters. Try another destination or reset your filters.',
    'filters.suggestions': 'Or start with a popular destination:',
    'filters.reset': 'Reset filters', 'hotel.resultsCount': '{count} hotels found', 'hotel.resultCount': '{count} hotel found', 'province.resultsCount': '{count} provinces shown',     'province.resultCount': '{count} province shown',
    'favorites.eyebrow': 'Your saved stays', 
    'favorites.title': 'My Favorites', 
    'favorites.empty': "You haven't saved any hotels yet.",
    'favorite.add': 'Add to favorites', 
    'favorite.remove': 'Remove from favorites',
    'progress.label': 'Booking progress', 
    'progress.room': 'Dates & room',
    'progress.details': 'Guest details',
    'progress.confirm': 'Payment',
    'progress.success': 'Confirmation',
    'booking.selectedRoomLabel': 'Selected room', 'booking.changeRoom': 'Change room', 'booking.back': 'Back', 'booking.continuePayment': 'Continue to Payment', 'booking.confirmBooking': 'Confirm Booking',
    'hotel.payAtHotel': 'Pay at hotel',
    'hotel.viewRooms': 'View Rooms',
    'hotel.hideRooms': 'Hide Rooms',
    'hotel.bookNow': 'Book Now', 
    'hotel.night': '/ night', 
    'hotel.reviews': 'reviews', 
    'hotel.freeCancel': 'Free Cancellation', 
    'hotel.bestPrice': 'Best Price', 
    'hotel.khmerOwned': 'Khmer-owned', 
    'hotel.bookedToday': 'people booked this hotel today', 
    'hotel.writeReview': 'Write a review', 
    'hotel.reviewName': 'Your name', 
    'hotel.reviewText': 'Your review', 
    'hotel.submitReview': 'Submit review', 
    'hotel.cleanliness': 'Cleanliness', 
    'hotel.location': 'Location', 'hotel.service': 'Service', 
    'hotel.openGoogleMaps': 'Open in Google Maps', 'hotel.locationApproximate': 'Approximate area shown; please confirm the exact hotel address with the property before travel.',
    'hotel.value': 'Value', 'hotel.noRooms': 'No rooms match these details.', 
    'hotel.close': 'Close', 'hotel.backToHotels': 'Back to Hotels',
    'hotel.amenities': 'Hotel amenities', 'hotel.checkIn': 'Check-in', 'hotel.checkOut': 'Check-out',
    'hotel.roomOptions': 'Choose a room', 'hotel.noAmenities': 'Amenity details are not available.',
    'hotel.roomsAvailable': '{count} rooms available',
    'room.viewDetails': 'View full room details',
    'empty.siemReap': 'Siem Reap', 'empty.phnomPenh': 'Phnom Penh',
    'booking.roomsAvailableForDates': '{available} of {total} rooms available for these dates', 'booking.chooseDatesToSeeAvailability': 'Choose your dates to see room availability.', 'booking.noRoomsForDates': 'No rooms are available for these dates.', 'booking.available': 'Available', 'booking.booked': 'Booked', 'booking.selectRoom': 'Select', 'booking.selectedRoom': 'Selected', 'booking.availableAgain': 'Available again {date}', 'booking.roomBecameUnavailable': 'Your selected room is no longer available for these dates. Please choose another room.', 'booking.chooseDatesFirst': 'Choose dates first', 'booking.noRoom': 'No room selected', 'booking.chooseDates': 'Choose your dates', 'booking.guestsHint': 'Guests cannot exceed the room capacity.', 'booking.addCalendar': 'Add to Calendar', 'booking.print': 'Print booking', 'booking.qr': 'Booking code QR',
    'guestHint': 'Guests cannot exceed the room capacity.', 'guest.one': 'guest', 'guest.many': 'guests', 'edit.title': 'Edit booking', 'roomModal.addTitle': 'Add room', 'roomModal.editTitle': 'Edit room', 'view.title': 'Booking details',
    'booking.yourStay': 'Your stay', 'booking.calculationLabel': 'Price calculation', 'booking.calculation': '{rate} × {count} {nights} = {total}', 'booking.oneNight': 'night', 'booking.manyNights': 'nights', 'booking.demoNotice': 'Demo booking · not confirmed with a hotel', 'booking.confirmationNotice': 'Booking request submitted to the service.',
    'my.emailAddress': 'Email address', 'my.lookupLabel': 'Email or booking code', 'partner.register': 'Register your hotel and list it across Cambodian provinces.', 'partner.manage': 'Manage room types, capacity, prices and availability.', 'partner.reservations': 'View reservations and bookings from Home Stay guests.', 'partner.comingSoon': 'Register your hotel — coming soon', 'my.enterEmail': 'Enter your email address to see your reservations.', 'common.revenueHint': 'from confirmed stays', 'common.icon': 'Icon', 'common.optional': 'optional', 'common.amenitiesHint': 'comma separated', 'common.bookingDetails': 'Booking details', 'filters.fourUp': '4★ & up',
    'booking.dates': 'Dates', 'booking.rate': 'Rate', 'booking.nights': 'Nights', 'booking.total': 'Total', 'booking.chooseRoom': '— Choose a room —', 'booking.sleeps': 'sleeps', 'booking.copyCode': 'Copy Code', 'booking.printReceipt': 'Print Receipt', 'booking.codeCopied': 'Booking code copied.', 'booking.receiptTitle': 'Booking Receipt', 'booking.reference': 'Reference code', 'booking.bookingDate': 'Booking date', 'booking.guestDetails': 'Guest details', 'booking.stayDetails': 'Stay details', 'booking.checkIn': 'Check-in', 'booking.checkOut': 'Check-out', 'booking.roomType': 'Room type', 'booking.priceBreakdown': 'Price breakdown', 'booking.nightlyRate': 'Nightly rate', 'booking.totalDue': 'Total due', 'booking.paymentMethod': 'Payment method', 'booking.receiptClose': 'Close receipt', 'common.hotel': 'Hotel', 'common.hotels': 'hotels', 'common.booking': 'Booking', 'common.bookings': 'bookings', 'common.totalBookings': 'Total bookings', 'common.guest': 'Guest', 'common.guests': 'Guests', 'common.province': 'Province', 'common.room': 'Room', 'common.roomNumber': 'Room number', 'common.roomPhoto': 'Room photo URL', 'common.status': 'Status', 'common.confirmed': 'Confirmed', 'common.cancelled': 'Cancelled', 'common.view': 'View', 'common.edit': 'Edit', 'common.cancel': 'Cancel', 'common.delete': 'Delete', 'common.close': 'Close', 'common.save': 'Save changes', 'common.addRoom': 'Add room', 'common.saveRoom': 'Save room', 'common.totalUnits': 'Total units', 'common.roomPrice': 'Price / night (USD)', 'common.capacity': 'Capacity', 'common.type': 'Type', 'common.name': 'Name', 'common.email': 'Email', 'common.total': 'Total', 'common.revenue': 'Total revenue', 'common.inventory': 'Hotel inventory', 'common.roomInventory': 'Room inventory', 'common.breakdown': 'Province breakdown', 'common.allBookings': 'All bookings', 'common.confirmReservations': 'confirmed reservations', 'common.approvedProperties': 'approved properties', 'common.provincesWithHotels': 'with hotels', 'common.records': 'records', 'common.stars': 'Stars', 'common.priceFrom': 'Price from', 'common.roomCount': 'Rooms count', 'common.actions': 'Actions', 'common.id': 'ID', 'common.dates': 'Dates', 'common.statusLabel': 'Status', 'common.areYouSure': 'Are you sure?', 'common.confirm': 'Confirm', 'common.cancelAction': 'Cancel', 'common.amenities': 'Amenities', 'common.comingBackend': 'Coming with back-end', 'common.storageRooms': 'Storage is unavailable — rooms will not persist.', 'common.storageBookings': 'Storage is unavailable — bookings will not persist.',
    'province.regionFilter': 'Province region filter',
    'regions.All': 'All', 'regions.Central': 'Central', 'regions.Northwest': 'Northwest', 'regions.Northeast': 'Northeast', 'regions.West': 'West', 'regions.South': 'South', 'regions.Southeast': 'Southeast', 'regions.Southwest': 'Southwest', 'regions.North': 'North',
    'placeholder.name': 'e.g. Sokha Chan', 'placeholder.email': 'you@example.com', 'placeholder.lookup': 'you@example.com or KH-2026-1234', 'placeholder.phone': '+855 12 345 678', 'placeholder.amenities': 'Complimentary Wi-Fi, Breakfast included', 'placeholder.photoUrl': 'https://example.com/room.jpg', 'footer.location': 'Phnom Penh, Cambodia', 'footer.disclaimer': 'Demo platform — data is stored in your browser.', 'room.single': 'Single', 'room.double': 'Double', 'room.deluxe': 'Deluxe', 'room.suite': 'Suite', 'room.family': 'Family',
    'room.descriptionLabel': 'Room description', 'room.descriptionPlaceholder': 'Describe the room view, interior, and outdoor surroundings.', 'room.descriptionTitle': 'Room and view description',
    'empty.hotels': 'No hotels match your filters. Try a different province, wider price range, or clear the filters.', 'empty.bookings': 'No bookings found for this email yet.', 'empty.admin': 'No bookings yet.',
    'validation.searchDates': 'Please choose both a check-in and a check-out date.', 'validation.past': 'Check-in cannot be in the past.', 'validation.checkout': 'Check-out must be after check-in.', 'validation.room': 'Please choose a room.', 'validation.name': 'Full name must be at least 3 characters.', 'validation.email': 'Enter a valid email.', 'validation.password': 'Password must be at least 6 characters.', 'validation.phone': 'Enter a valid phone number.', 'validation.selectCheckin': 'Please select a check-in date.', 'validation.selectCheckout': 'Please select a check-out date.', 'validation.guests': 'Select at least 1 guest.', 'validation.conflict': 'This room is already booked for those dates.', 'validation.fix': 'Please fix', 'validation.items': 'item',
    'toast.saved': 'Review saved. Thank you!', 'toast.favoriteAdded': 'Added to favorites.', 'toast.favoriteRemoved': 'Removed from favorites.', 'toast.reviewRequired': 'Please provide a rating and review.', 'toast.reviewDuplicate': 'You have already reviewed this hotel.', 'toast.storage': 'Storage is unavailable — changes may not persist.', 'toast.roomsStorage': 'Storage is unavailable — rooms will not persist.', 'toast.bookingsStorage': 'Storage is unavailable — bookings will not persist.', 'toast.roomDeleted': 'Room deleted.', 'toast.roomSaved': 'Room saved.', 'toast.bookingUpdated': 'Booking updated.', 'toast.bookingCancelled': 'Booking cancelled.', 'toast.comingSoon': 'Coming with back-end', 'toast.roomValidation': 'Complete room name, price, capacity and units.',
    'login.title': 'Sign in', 'login.user': 'Guest', 'login.partner': 'Partner', 'login.admin': 'Admin', 'login.email': 'Email', 'login.password': 'Password', 'login.passwordPlaceholder': 'At least 6 characters', 'login.showPassword': 'Show password', 'login.hidePassword': 'Hide password', 'login.submit': 'Sign in', 'login.logout': 'Logout', 'login.continueGuest': 'Continue as Guest', 'login.continueEmail': 'Continue with email', 'login.fillDemoPartner': 'Fill Demo Partner', 'login.fillDemoAdmin': 'Fill Demo Admin', 'login.ownerLink': 'Are you a hotel owner? List your property', 'login.wrongCredentials': 'The email or password is incorrect.', 'login.wrongPassword': 'The password is incorrect for this email.', 'login.accountNotFound': 'No account found for this email. Create an account first.', 'login.pendingApproval': 'Your partner account is pending admin approval. Please wait until an admin approves it.', 'login.signedInAs': 'Signed in as', 'login.adminOnly': 'Sign in with the platform admin account to view this dashboard.', 'login.partnerOnly': 'Sign in with a hotel partner account to access partner tools.', 'login.userEmail': 'you@example.com', 'login.partnerEmail': 'partner@homestay.com', 'login.partnerPassword': 'Partner password', 'login.adminEmail': 'admin@homestay.com', 'login.adminPassword': 'Admin password', 'login.userHint': 'Enter your email and password to save favorites and access your bookings.',
    'guestSignup.createAccount': 'Create account', 'guestSignup.title': 'Create Home Stay account', 'guestSignup.hint': 'Create a guest account to save favorites and manage your bookings.', 'guestSignup.fullName': 'Full name', 'guestSignup.dateOfBirth': 'Date of birth', 'guestSignup.ageConfirm': 'I confirm I am 18 years or older.', 'guestSignup.submit': 'Create account', 'guestSignup.backToSignIn': 'Back to sign in', 'guestSignup.nameRequired': 'Enter your full name.', 'guestSignup.phoneRequired': 'Enter a valid phone number.', 'guestSignup.dobRequired': 'Enter your date of birth.', 'guestSignup.ageRequired': 'You must be at least 18 years old to create an account.', 'guestSignup.ageConfirmRequired': 'Confirm that you are 18 years or older.', 'guestSignup.accountExists': 'An account already exists for this email. Sign in instead.', 'guestSignup.created': 'Home Stay account created.',
    'profile.changePhoto': 'Change Photo', 'profile.myBookings': 'My Bookings', 'profile.signOut': 'Sign out', 'profile.imageError': 'Please choose a local image smaller than 2 MB.',
    'role.guest': 'Guest', 'role.user': 'Guest', 'role.partner': 'Partner', 'role.admin': 'Admin', 'role.signedInAs': 'Signed in as',
    'header.login': 'Sign In', 'header.logout': 'Logout',
    'gate.partnerTitle': 'Hotel Partner Login', 'gate.partnerText': 'This page is for hotel partners only.', 'gate.adminTitle': 'Admin Login', 'gate.adminText': 'This page is for platform admins only.', 'gate.backHome': 'Back to Home', 'gate.partnerLogin': 'Go to Partner Login',
    'favorites.guestHint': 'Sign in as a guest to save your favorite hotels.', 'favorites.guestButton': 'Login',
    'review.guestHint': 'Please sign in to write a review.', 'review.guestButton': 'Login', 'my.guestHint': 'Enter your email or booking code to find your bookings.',
    'nav.partnerBadge': 'Partner', 'nav.adminBadge': 'Admin',
    'nav.listProperty': 'List your property', 'nav.partnerDashboard': 'Partner Dashboard', 'nav.partnerProperties': 'My Properties & Rooms', 'nav.partnerBookings': 'Hotel Bookings',
    'nav.adminOverview': 'Admin Overview', 'nav.adminBookings': 'All Bookings', 'nav.adminHotels': 'Hotels & Partners', 'nav.adminRooms': 'Rooms Inventory', 'nav.adminPartner': 'Partner view',
    'auth.roleLabel': 'Sign-in role', 'auth.localOnly': 'Demo authentication is stored in this browser and is not a production security system.',
    'auth.storageError': 'Could not save your sign-in in this browser. Check local storage and try again.',
    'partner.propertiesPlaceholder': 'Your property and room management tools will appear here. This front-end demo does not yet support property registration.',
    'partner.demoBadge': 'Demo Preview', 'partner.addProperty': 'Add Property', 'partner.addPropertyText': 'Create and publish a hotel listing.', 'partner.manageRooms': 'Manage Rooms', 'partner.manageRoomsText': 'Update room types, capacity, and inventory.', 'partner.pricingAvailability': 'Pricing & Availability', 'partner.pricingAvailabilityText': 'Control nightly rates and available dates.',
    'partner.bookingsPlaceholder': 'Hotel booking management will appear here once a partner property is registered.',
    'review.verifiedOnly': 'Only guests who have booked this property can leave a review.',
    'admin.shortcut': 'Open admin sign-in',
    'common.undo': 'Undo', 'toast.restored': 'Item restored.',
    'admin.resetDemoData': 'Reset Demo Data', 'admin.demoDataReset': 'Default hotels and rooms restored.',
    'partner.demoNotice': 'Submit new hotels for admin approval, manage your rooms and prices, and track guest bookings for your properties.',
    'partner.activeProperty': 'Active Property', 'partner.propertySummary': 'Property Summary', 'partner.partnerName': 'Partner Name', 'partner.totalRooms': 'Total Rooms', 'partner.manageRooms': 'Manage Rooms', 'partner.addHotel': '+ Add Hotel', 'partner.addHotelTitle': 'Add Hotel / Property', 'partner.addRoom': '+ Add Room', 'partner.editRoom': 'Edit Room', 'partner.roomNumber': 'Room Number', 'partner.roomName': 'Room Name', 'partner.roomType': 'Room Type', 'partner.priceUsd': 'Price USD / night', 'partner.maxGuests': 'Max Guests', 'partner.available': 'Available', 'partner.availability': 'Availability', 'partner.availableNow': 'Available', 'partner.unavailable': 'Unavailable', 'partner.toggleAvailability': 'Toggle Availability', 'partner.noRooms': 'No rooms have been added for this property yet.', 'partner.noProperties': 'No partner properties are available.', 'partner.hotelBookings': 'Hotel Bookings', 'partner.bookingsSubtitle': 'Demo bookings matching the active hotel property.', 'partner.bookingCode': 'Booking Code', 'partner.guest': 'Guest', 'partner.dates': 'Dates', 'partner.bookingTotal': 'Total', 'partner.noBookings': 'No demo bookings match this hotel yet.', 'partner.saveRoom': 'Save Room', 'partner.saveHotel': 'Save Hotel', 'partner.imageUrl': 'Image URL (optional)', 'partner.description': 'Description (optional)', 'partner.hotelSaved': 'Hotel saved pending admin approval.', 'partner.roomNumberRequired': 'Enter a room number.', 'partner.roomNameRequired': 'Enter a room name.', 'partner.priceRequired': 'Enter a valid nightly price.', 'partner.capacityRequired': 'Enter at least 1 guest.', 'partner.roomSaved': 'Room saved.', 'partner.roomDeleted': 'Room deleted.',
    'partner.managementTitle': 'Hotels & Partners', 'partner.managementSubtitle': 'Manage partner profiles, property details, and review status.', 'partner.addPartner': '+ Add Partner', 'partner.totalPartners': 'Total Partners', 'partner.approved': 'Approved', 'partner.pendingReview': 'Pending Review', 'partner.searchPlaceholder': 'Search partner, email, hotel, or province', 'partner.allProvinces': 'All Provinces', 'partner.allStatuses': 'All', 'partner.pending': 'Pending', 'partner.partner': 'Partner', 'partner.hotelProperty': 'Hotel / Property', 'partner.location': 'Location', 'partner.rooms': 'Rooms', 'partner.status': 'Status', 'partner.actions': 'Actions', 'partner.approve': 'Approve', 'partner.setPending': 'Set Pending', 'partner.delete': 'Delete', 'partner.addPartnerTitle': 'Add Partner', 'partner.fullName': 'Partner Full Name', 'partner.emailAddress': 'Email Address', 'partner.hotelName': 'Hotel / Property Name', 'partner.province': 'Province', 'partner.address': 'Street / Area Address', 'partner.initialRooms': 'Initial Rooms Count', 'partner.statusLabel': 'Status', 'partner.cancel': 'Cancel', 'partner.save': 'Save Partner', 'partner.selectProvince': 'Select province', 'partner.empty': 'No partners match these filters.', 'partner.saved': 'Partner saved.', 'partner.deleted': 'Partner deleted.', 'partner.nameRequired': 'Enter the partner full name.', 'partner.emailRequired': 'Enter a valid email address.', 'partner.hotelRequired': 'Enter the hotel or property name.', 'partner.provinceRequired': 'Select a province.', 'partner.addressRequired': 'Enter a street or area address.', 'partner.roomsRequired': 'Enter at least 1 room.',
    'dashboard.searchRooms': 'Search room number, name, hotel, or type', 'dashboard.searchBookings': 'Search guest, email, hotel, or room', 'dashboard.searchPartners': 'Search partner, email, hotel, or province', 'dashboard.clearSearch': 'Clear search', 'dashboard.noMatchingResults': 'No matching results found.', 'dashboard.noRooms': 'No rooms yet.', 'dashboard.roomsFound': '{count} rooms found', 'dashboard.bookingsFound': '{count} bookings found', 'dashboard.partnersFound': '{count} partners found',
    'payment.checkoutTitle': 'Secure payment checkout', 'payment.checkoutHint': 'Scan the ACLEDA KHQR with your banking app to pay this booking.', 'payment.demoBadge': 'Demo Payment / ការបង់ប្រាក់សាកល្បង', 'payment.merchant': 'Merchant / អ្នកទទួលប្រាក់', 'payment.amountDue': 'Amount due', 'payment.reference': 'Booking reference', 'payment.timer': 'Payment expires in', 'payment.waiting': 'Waiting for payment', 'payment.scanTitle': 'Pay with KHQR / បង់ប្រាក់តាម KHQR', 'payment.step1': 'Open your banking app and scan this QR code. / បើកកម្មវិធីធនាគារ ហើយស្កេនកូដ QR នេះ។', 'payment.step2': 'Check the merchant name and amount before confirming. / ពិនិត្យឈ្មោះម្ចាស់គណនី និងចំនួនទឹកប្រាក់មុនពេលបញ្ជាក់។', 'payment.step3': 'Review the amount and confirm payment.', 'payment.scanQr': 'Scan with your banking app', 'payment.secure': 'Secure KHQR payment · amount verified by your bank', 'payment.demoNotice': 'Demo payment QR — confirm your payment with the hotel before travel.', 'payment.noLiveCharge': 'No live charge is made by this demo.', 'payment.selectStay': 'Select a room and dates to see the payment amount.', 'payment.expired': 'Payment session expired',
    'partner.registerToggle': 'New hotel partner? Register your account', 'partner.loginToggle': 'Already registered? Back to Sign in', 'partner.registerTab': 'Register', 'partner.helperLogin': 'New hotel partner? Switch to Register above to create your account.', 'partner.helperRegister': 'Already have an account? Switch to Sign in above after Admin approval.', 'partner.alreadyRegisteredRedirect': 'This email is already registered. Please sign in below (if your account is already approved, you\'ll enter the Partner Dashboard right away).', 'partner.registerTitle': 'Partner Sign-Up', 'partner.registerHint': 'Set your own password. Your partner account stays pending until Admin approves it.', 'partner.registerSubmit': 'Register Partner Account', 'partner.registerPending': 'Registration submitted! Your partner account is pending admin approval.', 'partner.registerDuplicate': 'An account with this email already exists.',
    'partner.uniquePasswordLabel': 'Unique Partner Password', 'partner.uniquePasswordPlaceholder': 'At least 6 characters (or leave blank)', 'partner.generatePassword': 'Generate', 'partner.uniquePasswordHint': 'Set a unique password (min 6 chars) or leave blank to auto-generate one.', 'partner.tempPasswordNotice': 'Temporary password for',
    'partner.changePasswordTitle': 'Change Password', 'partner.changePasswordHint': 'Update your partner account password (minimum 6 characters).', 'partner.currentPassword': 'Current Password', 'partner.newPassword': 'New Password', 'partner.confirmPassword': 'Confirm New Password', 'partner.updatePassword': 'Update Password', 'partner.passwordUpdated': 'Password updated successfully.', 'partner.passwordMismatch': 'New password and confirmation do not match.', 'partner.passwordSame': 'New password must be different from current password.', 'partner.currentPasswordRequired': 'Enter your current password.', 'partner.currentPasswordWrong': 'Current password is incorrect.',
    'demo.badge': 'Demo mode · bookings are stored in this browser',
    'demo.bookingLabel': 'Demo booking',
    'demo.bookingTitle': 'Demo booking saved',
    'demo.bookingText': 'This booking is saved in this browser only. No live hotel reservation was made.',
    'toast.bookingDemo': 'Demo booking saved in this browser. No live reservation was made.',
    'toast.bookingSubmitted': 'Booking request submitted.',
    'toast.bookingFailed': 'Booking could not be submitted. Please try again.',
    'footer.help': 'Help & Contact', 'footer.cancellation': 'Cancellation Policy', 'footer.privacy': 'Privacy', 'footer.terms': 'Terms', 'footer.linksLabel': 'Information',
    'info.help.title': 'Help & Contact', 'info.help.body': 'To manage a reservation, open My Bookings and enter the email used at booking or your booking code. For questions about a specific stay, contact the hotel directly using its listed details.',
    'info.cancellation.title': 'Cancellation Policy', 'info.cancellation.body': 'Cancellation eligibility and fees depend on each hotel. Review the property terms before booking, then use My Bookings to request a cancellation. This demo does not confirm hotel-side cancellation.',
    'info.privacy.title': 'Privacy', 'info.privacy.body': 'This demonstration stores bookings and preferences in this browser. Do not enter sensitive payment information. A production service should provide clear consent and securely protect personal data.',
    'info.terms.title': 'Terms', 'info.terms.body': 'Home Stay is currently a demonstration. Prices, room availability, and booking status are sample data and are not confirmed with a hotel.',
  },
  km: {
    'nav.home': 'ទំព័រដើម', 'nav.mainLabel': 'ម៉ឺនុយចម្បង', 'nav.toggleLabel': 'បើក ឬបិទម៉ឺនុយ',
    'nav.provinces': 'ខេត្ត', 'nav.hotels': 'សណ្ឋាគារ', 'nav.favorites': 'ចំណូលចិត្ត', 'nav.bookings': 'ការកក់របស់ខ្ញុំ', 'nav.partner': 'ដៃគូ', 'nav.admin': 'អ្នកគ្រប់គ្រង',
    'home.welcome': 'សូមស្វាគមន៍មកកាន់ Home Stay', 'home.title': 'ស្វែងរកកន្លែងស្នាក់នៅគ្រប់ទីកន្លែងក្នុងប្រទេសកម្ពុជា។', 'home.discover': 'ស្វែងយល់ពីកម្ពុជា', 'home.popular': 'ខេត្តពេញនិយម', 'home.trendingEyebrow': 'ជម្រើសពេញនិយម', 'home.trending': 'កំពុងពេញនិយមនៅកម្ពុជា', 'home.newEyebrow': 'ទើបបន្ថែមថ្មី', 'home.new': 'ថ្មីនៅ Home Stay',
    'home.subtitle': 'ពីភ្នំពេញដល់រតនគិរី — ប្រៀបធៀប និងកក់សណ្ឋាគារនៅទូទាំងខេត្តទាំង ២៥។', 'home.feature1': '២៥ ខេត្ត ក្នុងវេទិកាតែមួយ', 'home.feature1Text': 'ស្វែងរកកន្លែងស្នាក់នៅទូទាំងកម្ពុជាពីទីក្រុងធំៗដល់តំបន់ឆ្នេរស្ងប់ស្ងាត់។', 'home.feature2': 'ប្រៀបធៀបកន្លែងស្នាក់នៅក្នុងស្រុក', 'home.feature2Text': 'ស្វែងយល់ពីបញ្ជីសាកល្បង Home Stay ការវាយតម្លៃ និងជម្រើសបន្ទប់។', 'home.feature3': 'ព័ត៌មានការកក់នៅកន្លែងតែមួយ', 'home.feature3Text': 'ពិនិត្យព័ត៌មានការកក់ និងគ្រប់គ្រងការស្នាក់នៅក្នុងផ្នែកភ្ញៀវរបស់អ្នក។',
    'pages.provincesEyebrow': 'ស្វែងយល់ពីកម្ពុជា', 'pages.provincesTitle': 'ខេត្តទាំង ២៥', 'pages.provincesSubtitle': 'ស្វែងរកគោលដៅ និងសណ្ឋាគារដែលមានតាមតំបន់។', 'pages.hotelsEyebrow': 'ជម្រើសស្នាក់នៅ', 'pages.hotelsTitle': 'ស្វែងរកសណ្ឋាគារ', 'pages.bookingEyebrow': 'ការកក់', 'pages.bookingTitle': 'បំពេញការកក់របស់អ្នក', 'pages.myEyebrow': 'តំបន់ភ្ញៀវ', 'pages.myTitle': 'ការកក់របស់ខ្ញុំ', 'pages.partnerEyebrow': 'ម្ចាស់សណ្ឋាគារ', 'pages.partnerTitle': 'ក្លាយជាដៃគូសណ្ឋាគារ', 'pages.adminEyebrow': 'ផ្ទាំងគ្រប់គ្រង', 'pages.adminTitle': 'ផ្នែកអ្នកគ្រប់គ្រង',
    'form.province': 'ខេត្ត', 'form.checkin': 'ថ្ងៃចូលស្នាក់នៅ', 'form.checkout': 'ថ្ងៃចាកចេញ', 'form.guests': 'ភ្ញៀវ', 'form.search': 'ស្វែងរក', 'form.fullName': 'ឈ្មោះពេញ', 'form.email': 'អ៊ីមែល', 'form.phone': 'ទូរស័ព្ទ', 'form.request': 'សំណើពិសេស', 'form.submit': 'បញ្ជាក់ការកក់', 'form.find': 'ស្វែងរកការកក់របស់ខ្ញុំ', 'form.hotel': 'សណ្ឋាគារ', 'form.room': 'បន្ទប់',
    'filters.priceRange': 'ជួរតម្លៃ', 'filters.min': 'អប្បបរមា', 'filters.max': 'អតិបរមា', 'filters.sort': 'តម្រៀបតាម', 'filters.clear': 'សម្អាតតម្រង', 'filters.stars': 'ចំនួនផ្កាយ', 'filters.allRatings': 'គ្រប់ការវាយតម្លៃ', 'filters.roomType': 'ប្រភេទបន្ទប់', 'filters.allTypes': 'គ្រប់ប្រភេទ', 'filters.all': 'គ្រប់ខេត្ត', 'filters.priceLow': 'តម្លៃទាបទៅខ្ពស់', 'filters.priceHigh': 'តម្លៃខ្ពស់ទៅទាប', 'filters.starsSort': 'ចំនួនផ្កាយ', 'filters.reviewSort': 'មានការវាយតម្លៃច្រើន',     'filters.empty': 'មិនមានកន្លែងស្នាក់នៅដែលត្រូវនឹងតម្រងទេ។ សាកល្បងជ្រើសគោលដៅផ្សេង ឬកំណត់តម្រងឡើងវិញ។', 'filters.suggestions': 'ឬចាប់ផ្ដើមស្វែងរកពីគោលដៅពេញនិយម៖', 'filters.reset': 'កំណត់តម្រងឡើងវិញ', 'hotel.resultsCount': 'រកឃើញសណ្ឋាគារ {count}', 'hotel.resultCount': 'រកឃើញសណ្ឋាគារ {count}', 'province.resultsCount': 'បង្ហាញខេត្ត {count}', 'province.resultCount': 'បង្ហាញខេត្ត {count}', 'empty.siemReap': 'សៀមរាប', 'empty.phnomPenh': 'ភ្នំពេញ',
    'favorites.eyebrow': 'កន្លែងស្នាក់នៅដែលបានរក្សាទុក', 'favorites.title': 'ចំណូលចិត្តរបស់ខ្ញុំ', 'favorites.empty': 'អ្នកមិនទាន់បានរក្សាទុកសណ្ឋាគារណាមួយទេ។',
    'favorite.add': 'បន្ថែមទៅចំណូលចិត្ត', 'favorite.remove': 'ដកចេញពីចំណូលចិត្ត',
    'progress.label': 'ដំណើរការកក់', 'progress.room': 'កាលបរិច្ឆេទ និងបន្ទប់', 'progress.details': 'ព័ត៌មានភ្ញៀវ', 'progress.confirm': 'ការទូទាត់', 'progress.success': 'ការបញ្ជាក់',
    'booking.selectedRoomLabel': 'បន្ទប់ដែលបានជ្រើសរើស', 'booking.changeRoom': 'ប្តូរបន្ទប់', 'booking.back': 'ត្រឡប់ក្រោយ', 'booking.continuePayment': 'បន្តទៅបង់ប្រាក់', 'booking.confirmBooking': 'បញ្ជាក់ការកក់',
    'hotel.payAtHotel': 'បង់ប្រាក់នៅសណ្ឋាគារ', 'hotel.viewRooms': 'មើលបន្ទប់', 'hotel.hideRooms': 'លាក់បន្ទប់', 'hotel.bookNow': 'កក់ឥឡូវ', 'hotel.night': '/ យប់', 'hotel.reviews': 'ការវាយតម្លៃ', 'hotel.freeCancel': 'លុបចោលឥតគិតថ្លៃ', 'hotel.bestPrice': 'តម្លៃល្អបំផុត', 'hotel.khmerOwned': 'អាជីវកម្មខ្មែរ', 'hotel.bookedToday': 'នាក់បានកក់សណ្ឋាគារនេះថ្ងៃនេះ', 'hotel.writeReview': 'សរសេរការវាយតម្លៃ', 'hotel.reviewName': 'ឈ្មោះរបស់អ្នក', 'hotel.reviewText': 'មតិយោបល់របស់អ្នក', 'hotel.submitReview': 'ផ្ញើការវាយតម្លៃ', 'hotel.cleanliness': 'អនាម័យ', 'hotel.location': 'ទីតាំង', 'hotel.openGoogleMaps': 'មើលលើ Google Maps', 'hotel.locationApproximate': 'Approximate area shown; please confirm the exact hotel address with the property before travel.', 'hotel.service': 'សេវាកម្ម', 'hotel.value': 'តម្លៃសមរម្យ', 'hotel.noRooms': 'មិនមានបន្ទប់ដែលត្រូវនឹងព័ត៌មាននេះទេ។', 'hotel.close': 'បិទ', 'hotel.backToHotels': 'ត្រឡប់ទៅសណ្ឋាគារ', 'hotel.amenities': 'សេវាកម្មសណ្ឋាគារ', 'hotel.checkIn': 'ចូលស្នាក់នៅ', 'hotel.checkOut': 'ចាកចេញ', 'hotel.roomOptions': 'ជ្រើសរើសបន្ទប់', 'hotel.noAmenities': 'មិនមានព័ត៌មានអំពីសេវាកម្មទេ។', 'hotel.roomsAvailable': 'មានបន្ទប់ {count}',
    'room.viewDetails': 'មើលព័ត៌មានបន្ទប់លម្អិត',
    'booking.noRoom': 'មិនទាន់ជ្រើសរើសបន្ទប់', 'booking.chooseDates': 'ជ្រើសរើសកាលបរិច្ឆេទ', 'booking.guestsHint': 'ចំនួនភ្ញៀវមិនអាចលើសចំណុះបន្ទប់បានទេ។', 'booking.addCalendar': 'បន្ថែមទៅប្រតិទិន', 'booking.print': 'បោះពុម្ពការកក់', 'booking.qr': 'QR កូដការកក់',
    'guestHint': 'ចំនួនភ្ញៀវមិនអាចលើសចំណុះបន្ទប់បានទេ។', 'guest.one': 'នាក់', 'guest.many': 'នាក់', 'edit.title': 'កែការកក់', 'roomModal.addTitle': 'បន្ថែមបន្ទប់', 'roomModal.editTitle': 'កែបន្ទប់', 'view.title': 'ព័ត៌មានលម្អិតការកក់',
    'booking.roomsAvailableForDates': 'មានបន្ទប់ទំនេរ {available} ក្នុងចំណោម {total} សម្រាប់ថ្ងៃនេះ', 'booking.chooseDatesToSeeAvailability': 'សូមជ្រើសរើសកាលបរិច្ឆេទ ដើម្បីមើលបន្ទប់ទំនេរ។', 'booking.noRoomsForDates': 'គ្មានបន្ទប់ទំនេរសម្រាប់កាលបរិច្ឆេទនេះទេ។', 'booking.available': 'ទំនេរ', 'booking.booked': 'បានកក់ហើយ', 'booking.selectRoom': 'ជ្រើសរើស', 'booking.selectedRoom': 'បានជ្រើសរើស', 'booking.availableAgain': 'ទំនេរវិញនៅ {date}', 'booking.roomBecameUnavailable': 'បន្ទប់ដែលអ្នកបានជ្រើសរើសមិនទំនេរសម្រាប់ថ្ងៃនេះទេ។ សូមជ្រើសរើសបន្ទប់ផ្សេង។', 'booking.chooseDatesFirst': 'សូមជ្រើសរើសកាលបរិច្ឆេទជាមុន', 'booking.yourStay': 'ការស្នាក់នៅរបស់អ្នក', 'booking.calculationLabel': 'ការគណនាតម្លៃ', 'booking.calculation': '{rate} × {count} {nights} = {total}', 'booking.oneNight': 'យប់', 'booking.manyNights': 'យប់', 'booking.demoNotice': 'ការកក់សាកល្បង · មិនទាន់បញ្ជាក់ជាមួយសណ្ឋាគារទេ', 'booking.confirmationNotice': 'បានផ្ញើសំណើកក់ទៅសេវាកម្ម។',
    'my.emailAddress': 'អាសយដ្ឋានអ៊ីមែល', 'my.lookupLabel': 'អ៊ីមែល ឬលេខកូដការកក់', 'partner.register': 'ចុះឈ្មោះសណ្ឋាគាររបស់អ្នក និងដាក់បង្ហាញនៅទូទាំងខេត្តកម្ពុជា។', 'partner.manage': 'គ្រប់គ្រងប្រភេទបន្ទប់ ចំណុះ តម្លៃ និងភាពទំនេរ។', 'partner.reservations': 'មើលការកក់ពីភ្ញៀវ Home Stay។', 'partner.comingSoon': 'ចុះឈ្មោះសណ្ឋាគារ — ឆាប់ៗនេះ', 'my.enterEmail': 'បញ្ចូលអាសយដ្ឋានអ៊ីមែលដើម្បីមើលការកក់របស់អ្នក។', 'common.revenueHint': 'ពីការស្នាក់នៅដែលបានបញ្ជាក់', 'common.icon': 'រូបតំណាង', 'common.optional': 'ស្រេចចិត្ត', 'common.amenitiesHint': 'បំបែកដោយក្បៀស', 'common.bookingDetails': 'ព័ត៌មានលម្អិតការកក់', 'filters.fourUp': '4★ ឡើងទៅ',
    'booking.dates': 'កាលបរិច្ឆេទ', 'booking.rate': 'តម្លៃ', 'booking.nights': 'ចំនួនយប់', 'booking.total': 'សរុប', 'booking.chooseRoom': '— ជ្រើសរើសបន្ទប់ —', 'booking.sleeps': 'ទទួលភ្ញៀវ', 'booking.copyCode': 'ចម្លងកូដ', 'booking.printReceipt': 'បោះពុម្ពបង្កាន់ដៃ', 'booking.codeCopied': 'បានចម្លងកូដការកក់។', 'booking.receiptTitle': 'បង្កាន់ដៃការកក់', 'booking.reference': 'លេខយោង', 'booking.bookingDate': 'កាលបរិច្ឆេទកក់', 'booking.guestDetails': 'ព័ត៌មានភ្ញៀវ', 'booking.stayDetails': 'ព័ត៌មានការស្នាក់នៅ', 'booking.checkIn': 'ថ្ងៃចូលស្នាក់នៅ', 'booking.checkOut': 'ថ្ងៃចាកចេញ', 'booking.roomType': 'ប្រភេទបន្ទប់', 'booking.priceBreakdown': 'ពត៌មានតម្លៃ', 'booking.nightlyRate': 'តម្លៃរាល់យប់', 'booking.totalDue': 'សរុបត្រូវបង់', 'booking.paymentMethod': 'វិធីបង់ប្រាក់', 'booking.receiptClose': 'បិទបង្កាន់ដៃ', 'common.hotel': 'សណ្ឋាគារ', 'common.hotels': 'សណ្ឋាគារ', 'common.booking': 'ការកក់', 'common.bookings': 'ការកក់', 'common.totalBookings': 'ការកក់សរុប', 'common.guest': 'ភ្ញៀវ', 'common.guests': 'ភ្ញៀវ', 'common.province': 'ខេត្ត', 'common.room': 'បន្ទប់', 'common.roomNumber': 'លេខបន្ទប់', 'common.roomPhoto': 'URL រូបភាពបន្ទប់', 'common.status': 'ស្ថានភាព', 'common.confirmed': 'បានបញ្ជាក់', 'common.cancelled': 'បានលុបចោល', 'common.view': 'មើល', 'common.edit': 'កែប្រែ', 'common.cancel': 'បោះបង់', 'common.delete': 'លុប', 'common.close': 'បិទ', 'common.save': 'រក្សាទុកការផ្លាស់ប្តូរ', 'common.addRoom': 'បន្ថែមបន្ទប់', 'common.saveRoom': 'រក្សាទុកបន្ទប់', 'common.totalUnits': 'ចំនួនបន្ទប់សរុប', 'common.roomPrice': 'តម្លៃ / យប់ (USD)', 'common.capacity': 'ចំណុះ', 'common.type': 'ប្រភេទ', 'common.name': 'ឈ្មោះ', 'common.email': 'អ៊ីមែល', 'common.total': 'សរុប', 'common.revenue': 'ចំណូលសរុប', 'common.inventory': 'បញ្ជីសណ្ឋាគារ', 'common.roomInventory': 'បញ្ជីបន្ទប់', 'common.breakdown': 'ស្ថិតិតាមខេត្ត', 'common.allBookings': 'ការកក់ទាំងអស់', 'common.confirmReservations': 'ការកក់ដែលបានបញ្ជាក់', 'common.approvedProperties': 'សណ្ឋាគារដែលបានអនុម័ត', 'common.provincesWithHotels': 'ខេត្តដែលមានសណ្ឋាគារ', 'common.records': 'កំណត់ត្រា', 'common.stars': 'ផ្កាយ', 'common.priceFrom': 'តម្លៃចាប់ពី', 'common.roomCount': 'ចំនួនបន្ទប់', 'common.actions': 'សកម្មភាព', 'common.id': 'លេខសម្គាល់', 'common.dates': 'កាលបរិច្ឆេទ', 'common.statusLabel': 'ស្ថានភាព', 'common.areYouSure': 'តើអ្នកប្រាកដឬទេ?', 'common.confirm': 'បញ្ជាក់', 'common.cancelAction': 'បោះបង់', 'common.amenities': 'សេវាកម្ម', 'common.comingBackend': 'នឹងមានជាមួយផ្នែក Backend', 'common.storageRooms': 'មិនអាចប្រើឃ្លាំងបានទេ — បន្ទប់នឹងមិនត្រូវបានរក្សាទុក។', 'common.storageBookings': 'មិនអាចប្រើឃ្លាំងបានទេ — ការកក់នឹងមិនត្រូវបានរក្សាទុក។',
    'regions.All': 'ទាំងអស់', 'regions.Central': 'កណ្តាល', 'regions.Northwest': 'ពាយ័ព្យ', 'regions.Northeast': 'ឦសាន', 'regions.West': 'ខាងលិច', 'regions.South': 'ខាងត្បូង', 'regions.Southeast': 'អាគ្នេយ៍', 'regions.Southwest': 'និរតី', 'regions.North': 'ខាងជើង',
    'placeholder.name': 'ឧ. សុខា ចាន់', 'placeholder.email': 'you@example.com', 'placeholder.lookup': 'you@example.com ឬ KH-2026-1234', 'placeholder.phone': '+855 12 345 678', 'placeholder.amenities': 'វ៉ាយហ្វាយឥតគិតថ្លៃ, មានអាហារពេលព្រឹក', 'placeholder.photoUrl': 'https://example.com/room.jpg', 'footer.location': 'ភ្នំពេញ ប្រទេសកម្ពុជា', 'footer.disclaimer': 'គំរូសាកល្បង — ទិន្នន័យត្រូវបានរក្សាទុកក្នុងកម្មវិធីរុករករបស់អ្នក។', 'room.single': 'បន្ទប់គ្រែ១', 'room.double': 'បន្ទប់គ្រែ២', 'room.deluxe': 'បន្ទប់ប្រណីត', 'room.suite': 'ឈុតបន្ទប់', 'room.family': 'បន្ទប់គ្រួសារ',
    'room.descriptionLabel': 'ពណ៌នាបន្ទប់', 'room.descriptionPlaceholder': 'ពណ៌នាទិដ្ឋភាពក្នុងបន្ទប់ ទិដ្ឋភាពបែរមុខ និងបរិយាកាសក្រៅបន្ទប់។', 'room.descriptionTitle': 'ពណ៌នាបន្ទប់ និងទិដ្ឋភាព',
    'empty.hotels': 'មិនមានសណ្ឋាគារដែលត្រូវនឹងតម្រងទេ។ សូមសាកល្បងជ្រើសខេត្តផ្សេង ឬសម្អាតតម្រង។', 'empty.bookings': 'មិនមានការកក់សម្រាប់អ៊ីមែលនេះទេ។', 'empty.admin': 'មិនទាន់មានការកក់ទេ។',
    'validation.searchDates': 'សូមជ្រើសរើសថ្ងៃចូលស្នាក់នៅ និងថ្ងៃចាកចេញ។', 'validation.past': 'ថ្ងៃចូលស្នាក់នៅមិនអាចជាថ្ងៃកន្លងផុតបានទេ។', 'validation.checkout': 'ថ្ងៃចាកចេញត្រូវតែក្រោយថ្ងៃចូលស្នាក់នៅ។', 'validation.room': 'សូមជ្រើសរើសបន្ទប់។', 'validation.name': 'ឈ្មោះពេញត្រូវមានយ៉ាងតិច ៣ តួអក្សរ។', 'validation.email': 'សូមបញ្ចូលអ៊ីមែលដែលត្រឹមត្រូវ។', 'validation.password': 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួអក្សរ។', 'validation.phone': 'សូមបញ្ចូលលេខទូរស័ព្ទដែលត្រឹមត្រូវ។', 'validation.selectCheckin': 'សូមជ្រើសរើសថ្ងៃចូលស្នាក់នៅ។', 'validation.selectCheckout': 'សូមជ្រើសរើសថ្ងៃចាកចេញ។', 'validation.guests': 'សូមជ្រើសរើសភ្ញៀវយ៉ាងតិច ១ នាក់។', 'validation.conflict': 'បន្ទប់នេះត្រូវបានកក់រួចហើយនៅកាលបរិច្ឆេទនេះ។', 'validation.fix': 'សូមកែតម្រូវ', 'validation.items': 'ចំណុច',
    'toast.saved': 'បានរក្សាទុកការវាយតម្លៃ។ សូមអរគុណ!', 'toast.favoriteAdded': 'បានបន្ថែមទៅចំណូលចិត្ត។', 'toast.favoriteRemoved': 'បានលុបចេញពីចំណូលចិត្ត។', 'toast.reviewRequired': 'សូមផ្តល់ពិន្ទុ និងមតិយោបល់។', 'toast.reviewDuplicate': 'អ្នកបានវាយតម្លៃសណ្ឋាគារនេះរួចហើយ។', 'toast.storage': 'មិនអាចប្រើឃ្លាំងទិន្នន័យបានទេ — ការផ្លាស់ប្តូរអាចមិនត្រូវបានរក្សាទុក។', 'toast.roomsStorage': 'មិនអាចប្រើឃ្លាំងបានទេ — បន្ទប់នឹងមិនត្រូវបានរក្សាទុក។', 'toast.bookingsStorage': 'មិនអាចប្រើឃ្លាំងបានទេ — ការកក់នឹងមិនត្រូវបានរក្សាទុក។', 'toast.roomDeleted': 'បានលុបបន្ទប់។', 'toast.roomSaved': 'បានរក្សាទុកបន្ទប់។', 'toast.bookingUpdated': 'បានកែប្រែការកក់។', 'toast.bookingCancelled': 'បានលុបចោលការកក់។', 'toast.comingSoon': 'នឹងមានជាមួយផ្នែក Backend', 'toast.roomValidation': 'សូមបំពេញឈ្មោះបន្ទប់ តម្លៃ ចំណុះ និងចំនួនបន្ទប់។',
    'login.title': 'ចូលប្រើ', 'login.user': 'ភ្ញៀវ', 'login.partner': 'ដៃគូ', 'login.admin': 'អ្នកគ្រប់គ្រង', 'login.email': 'អ៊ីមែល', 'login.password': 'ពាក្យសម្ងាត់', 'login.passwordPlaceholder': 'យ៉ាងតិច ៦ តួអក្សរ', 'login.showPassword': 'បង្ហាញពាក្យសម្ងាត់', 'login.hidePassword': 'លាក់ពាក្យសម្ងាត់', 'login.submit': 'ចូលប្រើ', 'login.logout': 'ចាកចេញ', 'login.continueGuest': 'បន្តជាភ្ញៀវ', 'login.continueEmail': 'បន្តដោយប្រើអ៊ីមែល', 'login.fillDemoPartner': 'បំពេញគណនីដៃគូសាកល្បង', 'login.fillDemoAdmin': 'បំពេញគណនីអ្នកគ្រប់គ្រងសាកល្បង', 'login.ownerLink': 'តើអ្នកជាម្ចាស់សណ្ឋាគារមែនទេ? ចុះបញ្ជីអចលនទ្រព្យរបស់អ្នក', 'login.wrongCredentials': 'អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ។', 'login.wrongPassword': 'ពាក្យសម្ងាត់មិនត្រឹមត្រូវសម្រាប់អ៊ីមែលនេះទេ។', 'login.accountNotFound': 'មិនមានគណនីសម្រាប់អ៊ីមែលនេះទេ។ សូមបង្កើតគណនីជាមុនសិន។', 'login.pendingApproval': 'គណនីដៃគូរបស់អ្នកកំពុងរង់ចាំការអនុម័តពី Admin។ សូមរង់ចាំការអនុម័តជាមុនសិន។', 'login.signedInAs': 'បានចូលជា', 'login.adminOnly': 'ចូលដោយប្រើគណនីអ្នកគ្រប់គ្រង ដើម្បីមើលផ្ទាំងនេះ។', 'login.partnerOnly': 'ចូលដោយប្រើគណនីដៃគូសណ្ឋាគារ ដើម្បីប្រើឧបករណ៍ដៃគូ។', 'login.userEmail': 'you@example.com', 'login.partnerEmail': 'partner@homestay.com', 'login.partnerPassword': 'ពាក្យសម្ងាត់ដៃគូ', 'login.adminEmail': 'admin@homestay.com', 'login.adminPassword': 'ពាក្យសម្ងាត់អ្នកគ្រប់គ្រង', 'login.userHint': 'បញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់ ដើម្បីរក្សាទុកចំណូលចិត្ត និងមើលការកក់។',
    'guestSignup.createAccount': 'បង្កើតគណនី', 'guestSignup.title': 'បង្កើតគណនីភ្ញៀវ Home Stay', 'guestSignup.hint': 'បង្កើតគណនីភ្ញៀវដើម្បីរក្សាទុកចំណូលចិត្ត និងគ្រប់គ្រងការកក់។', 'guestSignup.fullName': 'ឈ្មោះពេញ', 'guestSignup.dateOfBirth': 'ថ្ងៃកំណើត', 'guestSignup.ageConfirm': 'ខ្ញុំបញ្ជាក់ថាខ្ញុំមានអាយុ ១៨ ឆ្នាំ ឬលើសពីនេះ។', 'guestSignup.submit': 'បង្កើតគណនី', 'guestSignup.backToSignIn': 'ត្រឡប់ទៅចូលប្រើ', 'guestSignup.nameRequired': 'បញ្ចូលឈ្មោះពេញរបស់អ្នក។', 'guestSignup.phoneRequired': 'បញ្ចូលលេខទូរស័ព្ទត្រឹមត្រូវ។', 'guestSignup.dobRequired': 'បញ្ចូលថ្ងៃកំណើតរបស់អ្នក។', 'guestSignup.ageRequired': 'អ្នកត្រូវមានអាយុយ៉ាងតិច ១៨ ឆ្នាំ ដើម្បីបង្កើតគណនី។', 'guestSignup.ageConfirmRequired': 'សូមបញ្ជាក់ថាអ្នកមានអាយុ ១៨ ឆ្នាំ ឬលើសពីនេះ។', 'guestSignup.accountExists': 'មានគណនីប្រើអ៊ីមែលនេះរួចហើយ។ សូមចូលប្រើជំនួស។', 'guestSignup.created': 'បានបង្កើតគណនីភ្ញៀវ Home Stay។',
    'profile.changePhoto': 'ប្ដូររូបថត', 'profile.myBookings': 'ការកក់របស់ខ្ញុំ', 'profile.signOut': 'ចាកចេញ', 'profile.imageError': 'សូមជ្រើសរើសរូបភាពក្នុងម៉ាស៊ីនដែលតូចជាង ២ MB។',
    'role.guest': 'ភ្ញៀវ', 'role.user': 'ភ្ញៀវ', 'role.partner': 'ដៃគូ', 'role.admin': 'អ្នកគ្រប់គ្រង', 'role.signedInAs': 'បានចូលជា',
    'header.login': 'ចូលប្រើ', 'header.logout': 'ចាកចេញ',
    'gate.partnerTitle': 'ចូលសម្រាប់ដៃគូសណ្ឋាគារ', 'gate.partnerText': 'ទំព័រនេះសម្រាប់តែដៃគូសណ្ឋាគារប៉ុណ្ណោះ។', 'gate.adminTitle': 'ចូលសម្រាប់អ្នកគ្រប់គ្រង', 'gate.adminText': 'ទំព័រនេះសម្រាប់តែអ្នកគ្រប់គ្រងប្រព័ន្ធប៉ុណ្ណោះ។', 'gate.backHome': 'ត្រឡប់ទៅទំព័រដើម', 'gate.partnerLogin': 'ទៅទំព័រចូលដៃគូ',
    'favorites.guestHint': 'ចូលជាភ្ញៀវដើម្បីរក្សាទុកសណ្ឋាគារដែលអ្នកចូលចិត្ត។', 'favorites.guestButton': 'ចូលប្រើ',
    'review.guestHint': 'សូមចូលប្រើដើម្បីសរសេរការវាយតម្លៃ។', 'review.guestButton': 'ចូលប្រើ', 'my.guestHint': 'បញ្ចូលអ៊ីមែល ឬលេខកូដការកក់ដើម្បីស្វែងរកការកក់។',
    'nav.partnerBadge': 'ដៃគូ', 'nav.adminBadge': 'អ្នកគ្រប់គ្រង',
    'nav.listProperty': 'ចុះបញ្ជីអចលនទ្រព្យរបស់អ្នក', 'nav.partnerDashboard': 'ផ្ទាំងគ្រប់គ្រងដៃគូ', 'nav.partnerProperties': 'អចលនទ្រព្យ និងបន្ទប់របស់ខ្ញុំ', 'nav.partnerBookings': 'ការកក់សណ្ឋាគារ',
    'nav.adminOverview': 'ទិដ្ឋភាពទូទៅអ្នកគ្រប់គ្រង', 'nav.adminBookings': 'ការកក់ទាំងអស់', 'nav.adminHotels': 'សណ្ឋាគារ និងដៃគូ', 'nav.adminRooms': 'បញ្ជីបន្ទប់', 'nav.adminPartner': 'ទិដ្ឋភាពដៃគូ',
    'auth.roleLabel': 'តួនាទីចូលប្រើ', 'auth.localOnly': 'ការផ្ទៀងផ្ទាត់គណនីសាកល្បងត្រូវបានរក្សាទុកក្នុងកម្មវិធីរុករកនេះ ហើយមិនមែនជាប្រព័ន្ធសុវត្ថិភាពសម្រាប់ប្រើប្រាស់ពិតទេ។',
    'auth.storageError': 'មិនអាចរក្សាទុកការចូលប្រើក្នុងកម្មវិធីរុករកបានទេ។ សូមពិនិត្យឃ្លាំងទិន្នន័យ ហើយព្យាយាមម្តងទៀត។',
    'partner.propertiesPlaceholder': 'ឧបករណ៍គ្រប់គ្រងអចលនទ្រព្យ និងបន្ទប់នឹងបង្ហាញនៅទីនេះ។ ការសាកល្បងនេះមិនទាន់គាំទ្រការចុះបញ្ជីសណ្ឋាគារទេ។',
    'partner.demoBadge': 'ការបង្ហាញសាកល្បង', 'partner.addProperty': 'បន្ថែមអចលនទ្រព្យ', 'partner.addPropertyText': 'បង្កើត និងបង្ហាញបញ្ជីសណ្ឋាគារ។', 'partner.manageRooms': 'គ្រប់គ្រងបន្ទប់', 'partner.manageRoomsText': 'កែប្រែប្រភេទបន្ទប់ ចំណុះ និងស្តុក។', 'partner.pricingAvailability': 'តម្លៃ និងភាពទំនេរ', 'partner.pricingAvailabilityText': 'គ្រប់គ្រងតម្លៃរាល់យប់ និងកាលបរិច្ឆេទទំនេរ។',
    'partner.bookingsPlaceholder': 'ឧបករណ៍គ្រប់គ្រងការកក់សណ្ឋាគារនឹងបង្ហាញនៅពេលបានចុះបញ្ជីអចលនទ្រព្យដៃគូ។',
    'review.verifiedOnly': 'មានតែភ្ញៀវដែលបានកក់អចលនទ្រព្យនេះប៉ុណ្ណោះដែលអាចសរសេរការវាយតម្លៃបាន។',
    'admin.shortcut': 'បើកការចូលអ្នកគ្រប់គ្រង',
    'common.undo': 'មិនធ្វើវិញ', 'toast.restored': 'បានស្តារទិន្នន័យឡើងវិញ។',
    'admin.resetDemoData': 'កំណត់ទិន្នន័យសាកល្បងឡើងវិញ', 'admin.demoDataReset': 'បានស្តារសណ្ឋាគារ និងបន្ទប់ដើមឡើងវិញ។',
    'partner.demoNotice': 'ដាក់ស្នើសណ្ឋាគារថ្មីដើម្បីឱ្យ Admin អនុម័ត គ្រប់គ្រងបន្ទប់ និងតម្លៃ ព្រមទាំងតាមដានការកក់របស់ភ្ញៀវ។',
    'partner.activeProperty': 'អចលនទ្រព្យសកម្ម', 'partner.propertySummary': 'សង្ខេបអចលនទ្រព្យ', 'partner.partnerName': 'ឈ្មោះដៃគូ', 'partner.totalRooms': 'បន្ទប់សរុប', 'partner.manageRooms': 'គ្រប់គ្រងបន្ទប់', 'partner.addHotel': '+ បន្ថែមសណ្ឋាគារ', 'partner.addHotelTitle': 'បន្ថែមសណ្ឋាគារ / អចលនទ្រព្យ', 'partner.addRoom': '+ បន្ថែមបន្ទប់', 'partner.editRoom': 'កែប្រែបន្ទប់', 'partner.roomNumber': 'លេខបន្ទប់', 'partner.roomName': 'ឈ្មោះបន្ទប់', 'partner.roomType': 'ប្រភេទបន្ទប់', 'partner.priceUsd': 'តម្លៃ USD / យប់', 'partner.maxGuests': 'ភ្ញៀវអតិបរមា', 'partner.available': 'អាចកក់', 'partner.availability': 'ភាពទំនេរ', 'partner.availableNow': 'អាចកក់', 'partner.unavailable': 'មិនទំនេរ', 'partner.toggleAvailability': 'ប្តូរភាពទំនេរ', 'partner.noRooms': 'មិនទាន់មានបន្ទប់សម្រាប់អចលនទ្រព្យនេះទេ។', 'partner.noProperties': 'មិនមានអចលនទ្រព្យដៃគូទេ។', 'partner.hotelBookings': 'ការកក់សណ្ឋាគារ', 'partner.bookingsSubtitle': 'ការកក់សាកល្បងដែលត្រូវនឹងអចលនទ្រព្យសកម្ម។', 'partner.bookingCode': 'លេខកូដការកក់', 'partner.guest': 'ភ្ញៀវ', 'partner.dates': 'កាលបរិច្ឆេទ', 'partner.bookingTotal': 'សរុប', 'partner.noBookings': 'មិនទាន់មានការកក់សាកល្បងសម្រាប់សណ្ឋាគារនេះទេ។', 'partner.saveRoom': 'រក្សាទុកបន្ទប់', 'partner.saveHotel': 'រក្សាទុកសណ្ឋាគារ', 'partner.imageUrl': 'URL រូបភាព (ស្រេចចិត្ត)', 'partner.description': 'ការពិពណ៌នា (ស្រេចចិត្ត)', 'partner.hotelSaved': 'បានរក្សាទុកសណ្ឋាគាររង់ចាំអ្នកគ្រប់គ្រងអនុម័ត។', 'partner.roomNumberRequired': 'បញ្ចូលលេខបន្ទប់។', 'partner.roomNameRequired': 'បញ្ចូលឈ្មោះបន្ទប់។', 'partner.priceRequired': 'បញ្ចូលតម្លៃរាល់យប់ត្រឹមត្រូវ។', 'partner.capacityRequired': 'បញ្ចូលយ៉ាងតិច ១ ភ្ញៀវ។', 'partner.roomSaved': 'បានរក្សាទុកបន្ទប់។', 'partner.roomDeleted': 'បានលុបបន្ទប់។',
    'partner.managementTitle': 'សណ្ឋាគារ និងដៃគូ', 'partner.managementSubtitle': 'គ្រប់គ្រងព័ត៌មានដៃគូ អចលនទ្រព្យ និងស្ថានភាពពិនិត្យ។', 'partner.addPartner': '+ បន្ថែមដៃគូ', 'partner.totalPartners': 'ដៃគូសរុប', 'partner.approved': 'បានអនុម័ត', 'partner.pendingReview': 'រង់ចាំពិនិត្យ', 'partner.searchPlaceholder': 'ស្វែងរកដៃគូ អ៊ីមែល សណ្ឋាគារ ឬខេត្ត', 'partner.allProvinces': 'ខេត្តទាំងអស់', 'partner.allStatuses': 'ទាំងអស់', 'partner.pending': 'រង់ចាំ', 'partner.partner': 'ដៃគូ', 'partner.hotelProperty': 'សណ្ឋាគារ / អចលនទ្រព្យ', 'partner.location': 'ទីតាំង', 'partner.rooms': 'បន្ទប់', 'partner.status': 'ស្ថានភាព', 'partner.actions': 'សកម្មភាព', 'partner.approve': 'អនុម័ត', 'partner.setPending': 'កំណត់រង់ចាំ', 'partner.delete': 'លុប', 'partner.addPartnerTitle': 'បន្ថែមដៃគូ', 'partner.fullName': 'ឈ្មោះពេញលេញដៃគូ', 'partner.emailAddress': 'អាសយដ្ឋានអ៊ីមែល', 'partner.hotelName': 'ឈ្មោះសណ្ឋាគារ / អចលនទ្រព្យ', 'partner.province': 'ខេត្ត', 'partner.address': 'ផ្លូវ / តំបន់', 'partner.initialRooms': 'ចំនួនបន្ទប់ដំបូង', 'partner.statusLabel': 'ស្ថានភាព', 'partner.cancel': 'បោះបង់', 'partner.save': 'រក្សាទុកដៃគូ', 'partner.selectProvince': 'ជ្រើសរើសខេត្ត', 'partner.empty': 'មិនមានដៃគូដែលត្រូវនឹងតម្រងទេ។', 'partner.saved': 'បានរក្សាទុកដៃគូ។', 'partner.deleted': 'បានលុបដៃគូ។', 'partner.nameRequired': 'បញ្ចូលឈ្មោះពេញលេញដៃគូ។', 'partner.emailRequired': 'បញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ។', 'partner.hotelRequired': 'បញ្ចូលឈ្មោះសណ្ឋាគារ ឬអចលនទ្រព្យ។', 'partner.provinceRequired': 'ជ្រើសរើសខេត្ត។', 'partner.addressRequired': 'បញ្ចូលផ្លូវ ឬតំបន់។', 'partner.roomsRequired': 'បញ្ចូលយ៉ាងតិច ១ បន្ទប់។',
    'dashboard.searchRooms': 'ស្វែងរកលេខបន្ទប់ ឈ្មោះបន្ទប់ សណ្ឋាគារ ឬប្រភេទ', 'dashboard.searchBookings': 'ស្វែងរកភ្ញៀវ អ៊ីមែល សណ្ឋាគារ ឬបន្ទប់', 'dashboard.searchPartners': 'ស្វែងរកដៃគូ អ៊ីមែល សណ្ឋាគារ ឬខេត្ត', 'dashboard.clearSearch': 'សម្អាតការស្វែងរក', 'dashboard.noMatchingResults': 'មិនមានលទ្ធផលដែលត្រូវគ្នាទេ។', 'dashboard.noRooms': 'មិនទាន់មានបន្ទប់ទេ។', 'dashboard.roomsFound': 'រកឃើញ {count} បន្ទប់', 'dashboard.bookingsFound': 'រកឃើញ {count} ការកក់', 'dashboard.partnersFound': 'រកឃើញ {count} ដៃគូ',
    'payment.checkoutTitle': 'បង់ប្រាក់សុវត្ថិភាព', 'payment.checkoutHint': 'ស្កែន ACLEDA KHQR ដោយកម្មវិធីធនាគារដើម្បីបង់ការកក់នេះ។', 'payment.demoBadge': 'Demo Payment / ការបង់ប្រាក់សាកល្បង', 'payment.merchant': 'Merchant / អ្នកទទួលប្រាក់', 'payment.amountDue': 'ចំនួនត្រូវបង់', 'payment.reference': 'លេខយោងការកក់', 'payment.timer': 'ការបង់ប្រាក់ផុតកំណត់ក្នុង', 'payment.waiting': 'កំពុងរង់ចាំការបង់ប្រាក់', 'payment.scanTitle': 'Pay with KHQR / បង់ប្រាក់តាម KHQR', 'payment.step1': 'Open your banking app and scan this QR code. / បើកកម្មវិធីធនាគារ ហើយស្កេនកូដ QR នេះ។', 'payment.step2': 'Check the merchant name and amount before confirming. / ពិនិត្យឈ្មោះម្ចាស់គណនី និងចំនួនទឹកប្រាក់មុនពេលបញ្ជាក់។', 'payment.step3': 'ពិនិត្យចំនួន និងបញ្ជាក់ការបង់ប្រាក់។', 'payment.scanQr': 'ស្កែនដោយកម្មវិធីធនាគារ', 'payment.secure': 'បង់ប្រាក់ KHQR សុវត្ថិភាព · ចំនួនត្រូវបានពិនិត្យដោយធនាគារ', 'payment.demoNotice': 'QR បង់ប្រាក់សាកល្បង — សូមបញ្ជាក់ការបង់ប្រាក់ជាមួយសណ្ឋាគារមុនធ្វើដំណើរ។', 'payment.noLiveCharge': 'Demo នេះមិនគិតប្រាក់ពិតប្រាកដទេ។', 'payment.selectStay': 'ជ្រើសបន្ទប់ និងកាលបរិច្ឆេទដើម្បីមើលចំនួនបង់ប្រាក់។', 'payment.expired': 'សម័យបង់ប្រាក់បានផុតកំណត់',
    'partner.registerToggle': 'ជាដៃគូសណ្ឋាគារថ្មី? ចុះឈ្មោះគណនី', 'partner.loginToggle': 'បានចុះឈ្មោះរួចហើយ? ត្រឡប់ទៅចូលប្រើ', 'partner.registerTab': 'ចុះឈ្មោះ', 'partner.helperLogin': 'ជាម្ចាស់សណ្ឋាគារថ្មី? ចុចផ្ទាំង «ចុះឈ្មោះ» ខាងលើដើម្បីបង្កើតគណនី។', 'partner.helperRegister': 'មានគណនីរួចហើយ? ចុចផ្ទាំង «ចូលប្រើ» ខាងលើក្រោយពេល Admin អនុម័ត។', 'partner.alreadyRegisteredRedirect': 'អ៊ីមែលនេះបានចុះឈ្មោះរួចហើយ។ សូមចូលប្រើខាងក្រោម (បើគណនីរបស់អ្នកត្រូវបានអនុម័តរួច អ្នកនឹងចូលទៅ Partner Dashboard ភ្លាមៗ)។', 'partner.registerTitle': 'ចុះឈ្មោះដៃគូ', 'partner.registerHint': 'កំណត់ពាក្យសម្ងាត់ផ្ទាល់ខ្លួនរបស់អ្នក។ គណនីដៃគូនឹងរង់ចាំការអនុម័តពី Admin ជាមុនសិន។', 'partner.registerSubmit': 'ចុះឈ្មោះគណនីដៃគូ', 'partner.registerPending': 'បានផ្ញើការចុះឈ្មោះ! គណនីដៃគូរបស់អ្នកកំពុងរង់ចាំការអនុម័តពី Admin។', 'partner.registerDuplicate': 'មានគណនីប្រើអ៊ីមែលនេះរួចហើយ។',
    'partner.uniquePasswordLabel': 'ពាក្យសម្ងាត់ផ្ទាល់ខ្លួនរបស់ដៃគូ', 'partner.uniquePasswordPlaceholder': 'យ៉ាងតិច ៦ តួអក្សរ (ឬទុកទទេ)', 'partner.generatePassword': 'បង្កើត', 'partner.uniquePasswordHint': 'កំណត់ពាក្យសម្ងាត់ផ្ទាល់ខ្លួន (យ៉ាងតិច ៦ តួអក្សរ) ឬទុកទទេដើម្បីបង្កើតដោយស្វ័យប្រវត្តិ។', 'partner.tempPasswordNotice': 'ពាក្យសម្ងាត់បណ្ដោះអាសន្នសម្រាប់',
    'partner.changePasswordTitle': 'ផ្លាស់ប្តូរពាក្យសម្ងាត់', 'partner.changePasswordHint': 'ធ្វើបច្ចុប្បន្នភាពពាក្យសម្ងាត់គណនីដៃគូរបស់អ្នក (យ៉ាងតិច ៦ តួអក្សរ)។', 'partner.currentPassword': 'ពាក្យសម្ងាត់បច្ចុប្បន្ន', 'partner.newPassword': 'ពាក្យសម្ងាត់ថ្មី', 'partner.confirmPassword': 'បញ្ជាក់ពាក្យសម្ងាត់ថ្មី', 'partner.updatePassword': 'ធ្វើបច្ចុប្បន្នភាពពាក្យសម្ងាត់', 'partner.passwordUpdated': 'បានធ្វើបច្ចុប្បន្នភាពពាក្យសម្ងាត់ដោយជោគជ័យ។', 'partner.passwordMismatch': 'ពាក្យសម្ងាត់ថ្មី និងការបញ្ជាក់មិនដូចគ្នាទេ។', 'partner.passwordSame': 'ពាក្យសម្ងាត់ថ្មីត្រូវតែខុសពីពាក្យសម្ងាត់បច្ចុប្បន្ន។', 'partner.currentPasswordRequired': 'បញ្ចូលពាក្យសម្ងាត់បច្ចុប្បន្នរបស់អ្នក។', 'partner.currentPasswordWrong': 'ពាក្យសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវទេ។',
    'demo.badge': 'របៀបសាកល្បង · ការកក់ត្រូវបានរក្សាទុកក្នុងកម្មវិធីរុករកនេះ',
    'demo.bookingLabel': 'ការកក់សាកល្បង', 'demo.bookingTitle': 'បានរក្សាទុកការកក់សាកល្បង',
    'demo.bookingText': 'ការកក់នេះត្រូវបានរក្សាទុកតែក្នុងកម្មវិធីរុករកនេះប៉ុណ្ណោះ។ មិនមានការកក់សណ្ឋាគារពិតប្រាកដទេ។',
    'toast.bookingDemo': 'បានរក្សាទុកការកក់សាកល្បងក្នុងកម្មវិធីរុករកនេះ។ មិនមានការកក់ពិតប្រាកដទេ។',
    'toast.bookingSubmitted': 'បានផ្ញើសំណើកក់។', 'toast.bookingFailed': 'មិនអាចផ្ញើសំណើកក់បានទេ។ សូមព្យាយាមម្តងទៀត។',
    'footer.help': 'ជំនួយ និងទំនាក់ទំនង', 'footer.cancellation': 'គោលការណ៍លុបចោល', 'footer.privacy': 'ឯកជនភាព', 'footer.terms': 'លក្ខខណ្ឌ', 'footer.linksLabel': 'ព័ត៌មាន',
    'province.regionFilter': 'តម្រងតំបន់ខេត្ត',
    'info.help.title': 'ជំនួយ និងទំនាក់ទំនង', 'info.help.body': 'ដើម្បីគ្រប់គ្រងការកក់ សូមបើកការកក់របស់ខ្ញុំ ហើយបញ្ចូលអ៊ីមែលដែលបានប្រើពេលកក់ ឬលេខកូដការកក់។ សម្រាប់សំណួរអំពីការស្នាក់នៅ សូមទាក់ទងសណ្ឋាគារដោយផ្ទាល់តាមព័ត៌មានរបស់វា។',
    'info.cancellation.title': 'គោលការណ៍លុបចោល', 'info.cancellation.body': 'លក្ខខណ្ឌ និងថ្លៃលុបចោលអាស្រ័យលើសណ្ឋាគារនីមួយៗ។ ពិនិត្យលក្ខខណ្ឌរបស់សណ្ឋាគារមុនពេលកក់ ហើយប្រើការកក់របស់ខ្ញុំដើម្បីស្នើសុំលុបចោល។ ការសាកល្បងនេះមិនអាចបញ្ជាក់ការលុបចោលជាមួយសណ្ឋាគារបានទេ។',
    'info.privacy.title': 'ឯកជនភាព', 'info.privacy.body': 'ការបង្ហាញសាកល្បងនេះរក្សាទុកការកក់ និងចំណូលចិត្តក្នុងកម្មវិធីរុករកនេះ។ កុំបញ្ចូលព័ត៌មានបង់ប្រាក់រសើប។ ប្រព័ន្ធពិតគួរតែទទួលបានការយល់ព្រមច្បាស់លាស់ និងការពារទិន្នន័យផ្ទាល់ខ្លួនដោយសុវត្ថិភាព។',
    'info.terms.title': 'លក្ខខណ្ឌ', 'info.terms.body': 'Home Stay បច្ចុប្បន្នជាការបង្ហាញសាកល្បង។ តម្លៃ ភាពទំនេរនៃបន្ទប់ និងស្ថានភាពការកក់ជាទិន្នន័យគំរូ ហើយមិនទាន់បានបញ្ជាក់ជាមួយសណ្ឋាគារទេ។'
  }
};
  function loggedInPartnerName() {
    const email = getAuthEmail('partner');
    const partner = state.partners.find(item => String(item.email || '').toLowerCase() === email && item.demo);
    return partner?.partnerName || (email === 'partner@homestay.com' ? 'Sokha Chenda' : email.split('@')[0]);
  }
  function partnerIdentityName(email) {
    if (email === DEMO_PARTNER_ACCOUNTS[0].email) return 'Sokha Chenda';
    try {
      const apiUser = JSON.parse(localStorage.getItem('khmerstay_api_user') || '{}');
      if (apiUser.email === email && apiUser.name) return apiUser.name;
    } catch (e) { }
    const partner = state.partners.find(item =>
      item.role === 'partner'
      && String(item.email || '').toLowerCase() === email);
    return partner?.partnerName || email.split('@')[0] || 'Partner';
  }
  function saveApiUser(user) {
    try { localStorage.setItem('khmerstay_api_user', JSON.stringify(user || {})) } catch (e) { return false }
    return true;
  }
  function openPartnerHotelModal() {
    $('#partnerHotelForm').reset();
    clearFieldErrors($('#partnerHotelForm'));
    $('#partnerHotelFormError').hidden = true;
    $('#partnerHotelFormError').innerHTML = '';
    const options = state.provinces.map(p => `<option value="${p.id}">${escapeHtml(state.lang === 'km' ? p.nameKh : p.nameEn)}</option>`).join('');
    $('#partnerHotelProvince').innerHTML = `<option value="">${t('partner.selectProvince')}</option>${options}`;
    openModal('#partnerHotelModal');
  }
  function onPartnerHotelSubmit(e) {
    e.preventDefault();
    const email = getAuthEmail('partner');
    const name = $('#partnerHotelNameInput').value.trim();
    const provinceId = $('#partnerHotelProvince').value;
    const address = $('#partnerHotelAddress').value.trim();
    const imageUrl = $('#partnerHotelImage').value.trim();
    const description = $('#partnerHotelDescription').value.trim();
    const errors = [];
    if (!name) errors.push({ field: 'hotelName', message: t('partner.hotelRequired') });
    if (!provinceId) errors.push({ field: 'provinceId', message: t('partner.provinceRequired') });
    if (!address) errors.push({ field: 'address', message: t('partner.addressRequired') });
    showErrors($('#partnerHotelFormError'), errors, PARTNER_HOTEL_FIELD_MAP, $('#partnerHotelForm'));
    if (errors.length) return;
    const partner = {
      id: `partner-hotel-${Date.now()}`,
      partnerName: loggedInPartnerName(),
      email,
      hotelName: name,
      provinceId,
      address,
      imageUrl,
      description,
      rooms: 0,
      status: 'pending',
      demo: true,
      ownedByEmail: email
    };
    state.partners.push(partner);
    savePartners();
    if (API.isOnline()) {
      API.createPartnerHotel({ name, provinceId, address, description, imageUrl }).then(saved => {
        if (saved?.id) {
          partner.hotelId = saved.id;
          partner.status = saved.status || 'pending';
          savePartners();
          renderPartnerProperties();
        }
      }).catch(() => toast(t('toast.bookingFailed'), 'error'));
    }
    state.activePartnerId = partner.id;
    closeModal('#partnerHotelModal');
    renderPartnerProperties();
    renderPartnerBookings();
    toast(t('partner.hotelSaved'), 'success');
  }

const DEFAULT_PROVINCES = [
  ['pp', 'ភ្នំពេញ', 'Phnom Penh', 'Central', 'The capital blends culture, history and riverside life', './images/icons/visual.svg'], ['si', 'សៀមរាប', 'Siem Reap', 'Northwest', 'The gateway to Angkor and northern heritage', './images/icons/visual.svg'], ['ba', 'បាត់ដំបង', 'Battambang', 'Northwest', 'A relaxed province known for rice fields and art', './images/icons/visual.svg'], ['po', 'ប៉ៃលិន', 'Pailin', 'Northwest', 'A small hillside province rich in gems and forests', './images/icons/visual.svg'], ['bd', 'បន្ទាយមានជ័យ', 'Banteay Meanchey', 'Northwest', 'A northern province beside Thai border markets', './images/icons/visual.svg'], ['od', 'ឧត្តរមានជ័យ', 'Oddar Meanchey', 'North', 'A remote northern region of temples and forest', './images/icons/visual.svg'], ['pr', 'ព្រះវិហារ', 'Preah Vihear', 'North', 'Mountain temples overlook Cambodia and beyond', './images/icons/visual.svg'], ['sr', 'ស្ទឹងត្រែង', 'Stung Treng', 'Northeast', 'A Mekong province of islands and waterfalls', './images/icons/visual.svg'], ['rk', 'រតនគិរី', 'Ratanakiri', 'Northeast', 'Volcanic landscapes and Indigenous culture await', './images/icons/visual.svg'], ['mk', 'មណ្ឌលគិរី', 'Mondulkiri', 'Northeast', 'Cool hills, forests and elephants define the province', './images/icons/visual.svg'], ['kr', 'ក្រចេះ', 'Kratie', 'Northeast', 'The Mekong is home to rare freshwater dolphins', './images/icons/visual.svg'], ['kp', 'កំពង់ធំ', 'Kampong Thom', 'Central', 'Ancient Sambor Prei Kuk lies among green plains', './images/icons/visual.svg'], ['kc', 'កំពង់ចាម', 'Kampong Cham', 'Central', 'A quiet Mekong province of orchards and farms', './images/icons/visual.svg'], ['ks', 'កំពង់ស្ពឺ', 'Kampong Speu', 'Central', 'Mountains and pepper farms surround the province', './images/icons/visual.svg'], ['kk', 'កណ្ដាល', 'Kandal', 'Central', 'Riverside communities circle Phnom Penh', './images/icons/visual.svg'], ['tb', 'ត្បូងឃ្មុំ', 'Tbong Khmum', 'Southeast', 'Eastern plantations and farms shape the landscape', './images/icons/visual.svg'], ['sv', 'ស្វាយរៀង', 'Svay Rieng', 'Southeast', 'Cambodia is an eastern gateway that is green and peaceful', './images/icons/visual.svg'], ['pv', 'ព្រៃវែង', 'Prey Veng', 'Southeast', 'A rural Mekong province of rivers and villages', './images/icons/visual.svg'], ['ka', 'កំពត', 'Kampot', 'South', 'Pepper hills meet the river and sea', './images/icons/visual.svg'], ['ke', 'កែប', 'Kep', 'South', 'Tiny Kep is famous for crab and quiet beaches', './images/icons/visual.svg'], ['tk', 'តាកែវ', 'Takeo', 'South', 'A historic province of temples and rice fields', './images/icons/visual.svg'], ['kh', 'កោះកុង', 'Koh Kong', 'Southwest', 'Rainforests, islands and waterfalls meet the coast', './images/icons/visual.svg'], ['ps', 'ព្រះសីហនុ', 'Preah Sihanouk', 'Southwest', 'Cambodia beaches and islands face the Gulf', './images/icons/visual.svg'], ['kt', 'កំពង់ឆ្នាំង', 'Kampong Chhnang', 'West', 'Lakeside pottery and floating villages fill the province', './images/icons/visual.svg'], ['pu', 'ពោធិ៍សាត់', 'Pursat', 'West', 'Cardamom foothills shelter forests and waterfalls', './images/icons/visual.svg']
].map(([id, nameKh, nameEn, region, description, emoji]) => ({ id, nameKh, nameEn, region, description, emoji }));

/* ---------------------------------------------------------
   Province images (link addresses)
   Put your own direct image link for each province here.
   If a link is empty or broken, the emoji is shown instead.
   --------------------------------------------------------- */
const PROVINCE_IMAGES = {
  pp: 'https://img.magnific.com/premium-photo/beautiful-cambodia-land-scape-view-15-1_1179582-1611.jpg?semt=ais_hybrid&w=740&q=80',
  si: 'https://wanderlustphotosblog.com/wp-content/uploads/2026/04/Siem-Reap-5.webp',
  ba: 'https://cambodia-travelpartner.com/wp-content/uploads/2024/07/Battambang-3x2-1.jpg',
  po: 'https://www.cambotours.com/userfiles/thumbs/phnom-yat-pagoda.jpg',
  bd: 'https://iamcambodiataxi.com/images/attraction/site-thumbnail/banteay-meanchey.jpg',
  od: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRftQ3L4ZYG6UFZGKXQod-hSUvpfbapgWoWtMIIihPNAoHvJpgTKh1B5Uj0&s=10',
  pr: 'https://www.khmertimeskh.com/wp-content/uploads/2024/07/85038.jpg',
  sr: 'https://www.guidetrip.info/asset/img/gallery_album/5b28ce30b7e68.jpg',
  rk: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyFdcz-U25jcZQJ0Pu4m0PGaewCmdwoGOsywBMA-GPsUKyeRHyscrZzu4&s=10',
  mk: 'https://cloudfront-us-east-1.images.arcpublishing.com/radiofreeasia/Y4CYH5DUVJJZI2DAUPE3EXRQ4A.jpg',
  kr: 'https://www.khmertimeskh.com/wp-content/uploads/2026/03/25032601.jpg',
  kp: 'https://s9.kh1.co/__image/w=650,h=419,q=100/0e/0ed47dc0ce9d9820844bd1b9f27604b3abe9423f.jpeg',
  kc: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh8niYO_LazA_REVsCgI7VlJBvlK1I6-eKIRRM-PhHTVfJvhyphenhyphenlYsFh59eRK4nZRhF2kyrfh2Nh0QEjxaFXs6m2arKqGirF5o9-a-KPt3uM_ud4_NvPI1UEbxZ-HzrRR69Q8g0XnuU0e8knY/s640/kompongcham.jpg',
  ks: 'https://www.asiakingtravel.com/cuploads/files/Kampong-Speu-1(2).jpg',
  kk: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW1PpcJFyjyb3QuUN_iEgCfl5c4RKUNYnzaxDH-OdvLzljWmIGo8PDSBU&s=10',
  tb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMnxynMwdezq-L0x7zHbLkmK-C5TQehWAVpHLIppSNU-zNEbhbq1xpb9c&s=10',
  sv: 'https://dnf06fpg9xipc.cloudfront.net/geocambodia/province-landmark/20.jpg',
  pv: 'https://tameninaru-info.com/wp-content/uploads/2025/02/46f4cfc0-1448-4a27-af25-b1e4e8a28fca-1.jpg',
  ka: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxu5ygS8dU1DlyW68pjgGBTrI1KdRXSrUsfytH_ZDi_XxDG_vKw4Fr785U&s=10',
  ke: 'https://www.cpp.org.kh/wp-content/uploads/2019/02/36886-768x511.jpg',
  tk: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlOBFIZ13nC5LtWSvOXasnBouVxAgOESqlJK4A31ayHDh6eH748KcyDBY&s=10',
  kh: 'https://c8.alamy.com/comp/RJ5T7C/cambodia-preah-koh-kong-krong-khemara-phoumin-koh-kong-province-maritime-port-monument-on-highway-48-RJ5T7C.jpg',
  ps: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf-vk1cca1ZLb_FGn8RLiPGgrn_T1GjaFlz3-sb4989A&s=10',
  kt: 'https://cambodialifestyle.com/wp-content/uploads/2024/04/Kampong-Chhnang-1-1024x576.jpg',
  pu: 'https://cambodia.thajsko.com/wp-content/uploads/Pursat-02.jpg'
};

// Seed hotels are demo properties. Coordinates identify their listed town or
// neighborhood area; they are not verified door-level hotel locations.
const DEFAULT_HOTEL_LOCATIONS = {
  h1: { address: '132 Preah Monivong Boulevard (93), Phnom Penh, Cambodia', landmarkDistance: 'Approx. 270 m from Central Market', latitude: 11.56979, longitude: 104.91865 },
  h2: { address: 'Norodom Boulevard, Phnom Penh, Cambodia', landmarkDistance: 'Approx. 0.8 km from Independence Monument', latitude: 11.5565, longitude: 104.9275 },
  h3: { address: 'Wat Bo Road, Siem Reap, Cambodia', landmarkDistance: 'Approx. 1.2 km from Old Market', latitude: 13.356, longitude: 103.862 },
  h4: { address: 'Sivatha Boulevard, Siem Reap, Cambodia', landmarkDistance: 'Approx. 0.5 km from Pub Street', latitude: 13.357, longitude: 103.856 },
  h5: { address: 'Riverside Road, Kampot, Cambodia', landmarkDistance: 'Approx. 0.3 km from Kampot Riverside', latitude: 10.61028, longitude: 104.18139 },
  h6: { address: 'Crab Market Road, Kep, Cambodia', landmarkDistance: 'Approx. 0.2 km from Kep Crab Market', latitude: 10.48278, longitude: 104.31667 },
  h7: { address: 'Ochheuteal Street, Sihanoukville, Cambodia', landmarkDistance: 'Approx. 1 km from Ochheuteal Beach', latitude: 10.63583, longitude: 103.50167 },
  h8: { address: 'Street 1, Battambang, Cambodia', landmarkDistance: 'Approx. 0.6 km from Battambang Central Market', latitude: 13.10278, longitude: 103.19833 },
  h9: { address: 'Phnom Yat Road, Pailin, Cambodia', landmarkDistance: 'Approx. 0.7 km from Pailin town center', latitude: 12.84889, longitude: 102.60917 },
  h10: { address: 'National Road 5, Serei Saophoan, Cambodia', landmarkDistance: 'Approx. 0.4 km from Serei Saophoan Market', latitude: 13.58583, longitude: 102.97361 },
  h11: { address: 'National Road 68, Samraong, Cambodia', landmarkDistance: 'Approx. 0.8 km from Samraong town center', latitude: 14.18167, longitude: 103.5175 },
  h12: { address: 'National Road 62, Tbaeng Meanchey, Cambodia', landmarkDistance: 'Approx. 0.8 km from Tbaeng Meanchey Market', latitude: 13.80722, longitude: 104.98056 },
  h13: { address: 'Riverside Road, Stung Treng, Cambodia', landmarkDistance: 'Approx. 0.5 km from Stung Treng Riverside', latitude: 13.52583, longitude: 105.96833 },
  h14: { address: 'Yeak Laom Road, Banlung, Cambodia', landmarkDistance: 'Approx. 5 km from Yeak Laom Lake', latitude: 13.73944, longitude: 106.98722 },
  h15: { address: 'Sen Monorom town center, Cambodia', landmarkDistance: 'Approx. 1 km from Sen Monorom Market', latitude: 12.45583, longitude: 107.18806 },
  h16: { address: 'Preah Soramarith Street, Kratie City, Cambodia', landmarkDistance: 'Near the Mekong Riverside', latitude: 12.4914, longitude: 106.0159 },
  h17: { address: 'National Road #6, Phum Balang Khang Lech, Sangkat Damrei Choan Khla, Krong Steung Saen, Kampong Thom, Cambodia', landmarkDistance: 'Approx. 33 km from Sambor Prei Kuk', latitude: 12.687939, longitude: 104.899191 },
  h18: { address: 'Mekong Road, Kampong Cham, Cambodia', landmarkDistance: 'Approx. 1 km from Koh Pen ferry', latitude: 11.99333, longitude: 105.464 },
  h19: { address: 'National Road 4, Chbar Mon, Cambodia', landmarkDistance: 'Approx. 0.5 km from Chbar Mon Market', latitude: 11.45333, longitude: 104.52083 },
  h20: { address: 'National Road 21, Ta Khmau, Cambodia', landmarkDistance: 'Approx. 1 km from Ta Khmau Riverside', latitude: 11.48333, longitude: 104.95 },
  h21: { address: 'National Road 7, Suong, Cambodia', landmarkDistance: 'Approx. 0.5 km from Suong Market', latitude: 11.91167, longitude: 105.65833 },
  h22: { address: 'National Road 1, Svay Rieng, Cambodia', landmarkDistance: 'Approx. 0.6 km from Svay Rieng Market', latitude: 11.08778, longitude: 105.79944 },
  h23: { address: 'National Road 11, Prey Veng, Cambodia', landmarkDistance: 'Approx. 0.5 km from Prey Veng Market', latitude: 11.48694, longitude: 105.32528 },
  h24: { address: 'National Road 2, Doun Kaev, Takeo, Cambodia', landmarkDistance: 'Approx. 0.8 km from Doun Kaev Market', latitude: 10.99083, longitude: 104.785 },
  h25: { address: 'National Road 48, Koh Kong, Cambodia', landmarkDistance: 'Approx. 1 km from Koh Kong Riverside', latitude: 11.61528, longitude: 102.98389 },
  h26: { address: 'National Road 5, Kampong Chhnang, Cambodia', landmarkDistance: 'Approx. 1 km from Kampong Chhnang Market', latitude: 12.25, longitude: 104.66667 },
  h27: { address: 'National Road 5, Pursat, Cambodia', landmarkDistance: 'Approx. 0.5 km from Pursat Riverside', latitude: 12.53889, longitude: 103.91917 }
};
Object.values(DEFAULT_HOTEL_LOCATIONS).forEach(location => {
  location.mapQuery = location.address;
});
const DEFAULT_HOTEL_MAP_QUERIES = {
  h1: 'Aurea Central Hotel, Phnom Penh, Cambodia',
  h2: 'Somerset Norodom Phnom Penh, Cambodia',
  h3: 'Serey Garden Retreat, Siem Reap, Cambodia',
  h4: 'Sokha Angkor Resort, Siem Reap, Cambodia',
  h5: 'Kampot Riverfront Boutique, Kampot, Cambodia',
  h6: 'Kep Bay Hotel & Resort, Kep, Cambodia',
  h7: 'Ream YoHo Resort, Sihanoukville, Cambodia',
  h8: 'The Sanctuary Villa Battambang, Cambodia',
  h9: 'Memoria Palace & Resort, Pailin, Cambodia',
  h10: 'Pyramid Hotel & Spa, Serei Saophoan, Cambodia',
  h11: 'Choranay Inn, Samraong, Oddar Meanchey, Cambodia',
  h12: 'Sokha Home Guesthouse, Krong Preah Vihear, Cambodia',
  h13: 'Stung Treng Resort, Stung Treng, Cambodia',
  h14: 'Yeak Loam Hotel, Banlung, Ratanakiri, Cambodia',
  h15: 'Pidoma Resort by EHM, Senmonorom, Mondulkiri, Cambodia',
  h16: 'Mekong Dolphin Hotel, Kratie, Cambodia',
  h17: 'Glorious Hotel & Spa, Kampong Thom, Cambodia',
  h18: 'LBN Asian Hotel, Kampong Cham, Cambodia',
  h19: 'Palm River Hotel, Chbar Mon, Kampong Speu, Cambodia',
  h20: 'Villa Minou Ta Khmau, Kandal, Cambodia',
  h21: 'Suong Town, Tboung Khmum, Cambodia',
  h22: 'Waikor Hotel, Svay Rieng, Cambodia',
  h23: 'Daily Prey Veng Guest House, Prey Veng, Cambodia',
  h24: 'Alice Villa Hotel, Doun Kaev, Takeo, Cambodia',
  h25: 'Koh Kong Resort, Koh Kong, Cambodia',
  h26: 'Sovannaphum Hotel, Kampong Chhnang, Cambodia',
  h27: 'Pursat Riverside Hotel & Spa, Pursat, Cambodia'
};
Object.entries(DEFAULT_HOTEL_MAP_QUERIES).forEach(([id, mapQuery]) => {
  DEFAULT_HOTEL_LOCATIONS[id].mapQuery = mapQuery;
});

const EXTRA_PROVINCE_HOTELS = [
  ['h9', 'po', 'Pailin Gem Valley Lodge', 'A welcoming hillside lodge with easy access to Pailin’s gem markets and forest trails.', 3, 42, './images/icons/visual.svg', 'Phnom Yat Road, Pailin', '+855 55 000 009', 'approved'],
  ['h10', 'bd', 'Grand Serei Saophoan Hotel', 'A comfortable city hotel near Serei Saophoan’s markets and regional transport links.', 3, 38, './images/icons/visual.svg', 'National Road 5, Serei Saophoan', '+855 54 000 010', 'approved'],
  ['h11', 'od', 'Dangrek Canopy Retreat', 'A quiet forest retreat for guests exploring the Dangrek foothills and northern temples.', 3, 40, './images/icons/visual.svg', 'National Road 68, Samraong', '+855 65 000 011', 'approved'],
  ['h12', 'pr', 'Preah Vihear Heritage Lodge', 'A refined highland base for visiting the province’s historic temples and countryside.', 4, 45, './images/icons/visual.svg', 'National Road 62, Tbaeng Meanchey', '+855 64 000 012', 'approved'],
  ['h13', 'sr', 'Mekong Veranda Riverside Lodge', 'Settle beside the Mekong and explore Stung Treng’s river islands and waterfalls.', 3, 43, './images/icons/visual.svg', 'Riverside Road, Stung Treng', '+855 74 000 013', 'approved'],
  ['h14', 'rk', 'Yeak Laom Highlands Resort', 'A nature-led highland escape within reach of Yeak Laom Lake and Banlung.', 4, 58, './images/icons/visual.svg', 'Yeak Laom Road, Banlung', '+855 75 000 014', 'approved'],
  ['h15', 'mk', 'Mondulkiri Highland Lodge', 'A cool-climate retreat with forested hill views near Sen Monorom.', 4, 62, './images/icons/visual.svg', 'Sen Monorom Hill Road', '+855 76 000 015', 'approved'],
  ['h16', 'kr', 'Mekong Dolphin Hotel', 'A relaxed riverside lodge for exploring the Mekong and its dolphin habitat.', 3, 49, './images/icons/visual.svg', 'Preah Soramarith Street, Kratie City, Cambodia', '+855 72 000 016', 'approved'],
  ['h17', 'kp', 'Glorious Hotel & Spa', 'A gracious countryside stay within reach of Sambor Prei Kuk’s historic temple complex.', 3, 39, './images/icons/visual.svg', 'National Road #6, Kampong Thom, Cambodia', '+855 62 000 017', 'approved'],
  ['h18', 'kc', 'Koh Pen Riverside Retreat', 'A leafy riverside retreat near Kampong Cham’s orchards and Koh Pen island.', 3, 41, './images/icons/visual.svg', 'Mekong Road, Kampong Cham', '+855 42 000 018', 'approved'],
  ['h19', 'ks', 'Kampong Speu Mountain Resort', 'A relaxed mountain escape with convenient access to local trails and countryside.', 4, 48, './images/icons/visual.svg', 'National Road 4, Chbar Mon', '+855 25 000 019', 'approved'],
  ['h20', 'kk', 'Bassac Garden Riverside Hotel', 'A polished riverside base in Takhmao, close to Phnom Penh and the Bassac River.', 3, 44, './images/icons/visual.svg', 'National Road 21, Takhmao', '+855 23 000 020', 'approved'],
  ['h21', 'tb', 'Suong Palm Grove Resort', 'A welcoming resort in Suong, set among the quiet landscapes of eastern Cambodia.', 3, 36, './images/icons/visual.svg', 'National Road 7, Suong', '+855 42 000 021', 'approved'],
  ['h22', 'sv', 'Emerald Gate Hotel, Svay Rieng', 'A comfortable, well-appointed stay near Svay Rieng’s town centre and eastern border routes.', 3, 37, './images/icons/visual.svg', 'National Road 1, Svay Rieng', '+855 44 000 022', 'approved'],
  ['h23', 'pv', 'Bassac Meadow Lodge', 'A restful countryside lodge near Prey Veng’s riverside communities and open farmland.', 3, 35, './images/icons/visual.svg', 'National Road 11, Prey Veng', '+855 43 000 023', 'approved'],
  ['h24', 'tk', 'Angkor Borei Heritage House', 'A welcoming heritage stay for discovering Takeo’s ancient sites and rural landscapes.', 3, 40, './images/icons/visual.svg', 'National Road 2, Doun Kaev', '+855 32 000 024', 'approved'],
  ['h25', 'kh', 'Koh Kong Rainforest Bay Resort', 'A coastal retreat between the Cardamom rainforest and the Gulf of Thailand.', 4, 66, './images/icons/visual.svg', 'National Road 48, Koh Kong', '+855 35 000 025', 'approved'],
  ['h26', 'kt', 'Tonle Sap Artisan Riverside Hotel', 'A relaxed riverside hotel near Kampong Chhnang’s pottery workshops and floating villages.', 3, 39, './images/icons/visual.svg', 'National Road 5, Kampong Chhnang', '+855 26 000 026', 'approved'],
  ['h27', 'pu', 'Cardamom Foothills Retreat', 'A nature-focused retreat near the Cardamom foothills, forests and waterfalls of Pursat.', 3, 47, './images/icons/visual.svg', 'National Road 5, Pursat', '+855 52 000 027', 'approved']
].map(([id, provinceId, name, description, starRating, priceFrom, emoji, address, phone, status]) => ({ id, provinceId, name, description, starRating, priceFrom, emoji, address, phone, status, ...DEFAULT_HOTEL_LOCATIONS[id] }));

const DEFAULT_HOTELS = [
  ['h1', 'pp', 'Aurea Central Hotel', 'An elegant riverside address with considered service and sweeping Tonle Sap views.', 5, 58, './images/icons/visual.svg', '132 Preah Monivong Boulevard (93), Phnom Penh, Cambodia', '+855 23 000 001', 'approved'],
  ['h2', 'pp', 'Norodom Grand Hotel', 'Contemporary rooms, thoughtful Khmer dining and a central Phnom Penh address.', 4, 72, './images/icons/visual.svg', 'Norodom Boulevard, Phnom Penh', '+855 23 000 002', 'approved'],
  ['h3', 'si', 'Angkor Serey Garden Retreat', 'A tranquil garden retreat with convenient access to Angkor and Siem Reap’s old market.', 5, 85, './images/icons/visual.svg', 'Wat Bo Road, Siem Reap', '+855 63 000 003', 'approved'],
  ['h4', 'si', 'Sokha Angkor Boutique Hotel', 'Warm boutique hospitality in a convenient location near Siem Reap’s night market.', 3, 48, './images/icons/visual.svg', 'Pokambor Avenue, Siem Reap', '+855 63 000 004', 'approved'],
  ['h5', 'ka', 'Kampot Pepper & River House', 'A characterful riverside stay inspired by Kampot’s celebrated pepper and colonial charm.', 4, 55, './images/icons/visual.svg', 'Riverside Road, Kampot', '+855 33 000 005', 'approved'],
  ['h6', 'ke', 'Kep Shoreline Retreat', 'A relaxed coastal lodge near Kep’s seafood market and quiet Gulf shoreline.', 3, 62, './images/icons/visual.svg', 'Ocean Road, Kep', '+855 36 000 006', 'approved'],
  ['h7', 'ps', 'Ream Bay Resort & Spa', 'A coastal resort with spacious suites and an easy connection to the islands and Gulf.', 5, 110, './images/icons/visual.svg', 'Serendipity Road, Sihanoukville', '+855 34 000 007', 'approved'],
  ['h8', 'ba', 'Battambang Heritage House', 'A gracious heritage stay in the heart of Battambang’s art and architecture district.', 4, 46, './images/icons/visual.svg', 'Street 1, Battambang', '+855 53 000 008', 'approved']
].map(([id, provinceId, name, description, starRating, priceFrom, emoji, address, phone, status]) => ({ id, provinceId, name, description, starRating, priceFrom, emoji, address, phone, status, ...DEFAULT_HOTEL_LOCATIONS[id] })).concat(EXTRA_PROVINCE_HOTELS);
const HOTEL_PHOTOS = {
  h1: { cover: './assets/images/hotels/h1.jpg', room: '' },
  h2: { cover: './assets/images/hotels/h2.jpg', room: '' },
  h3: { cover: './assets/images/hotels/h3.jpg', room: '' },
  h4: { cover: './assets/images/hotels/sokha-angkor-inn.jpg', room: '' },
  h5: { cover: './assets/images/hotels/h5.jpg', room: '' },
  h6: { cover: './assets/images/hotels/h6.jpg', room: '' },
  h7: { cover: './assets/images/hotels/h7.jpg', room: '' },
  h8: { cover: './assets/images/hotels/battambang-heritage-house.png', room: '' },
  h9: { cover: './assets/images/hotels/pailin-gem-valley-lodge.jpg', room: '' },
  h10: { cover: './assets/images/hotels/h10.jpg', room: '' },
  h11: { cover: './assets/images/hotels/h11.jpg', room: '' },
  h12: { cover: './assets/images/hotels/h12.jpg', room: '' },
  h13: { cover: './assets/images/hotels/stung-treng-mekong-inn.jpg', room: '' },
  h14: { cover: './assets/images/hotels/h14.jpg', room: '' },
  h15: { cover: './assets/images/hotels/mondulkiri-highland-lodge.jpg', room: '' },
  h16: { cover: './assets/images/hotels/h16.jpg', room: '' },
  h17: { cover: './assets/images/hotels/h17.jpg', room: '' },
  h18: { cover: './assets/images/hotels/h18.jpg', room: '' },
  h19: { cover: './assets/images/hotels/kampong-speu-mountain-resort.jpg', room: '' },
  h20: { cover: './assets/images/hotels/h20.jpg', room: '' },
  h21: { cover: './assets/images/hotels/tbong-khmum-plantation-stay.png', room: '' },
  h22: { cover: './assets/images/hotels/svay-rieng-green-gateway.png', room: '' },
  h23: { cover: './assets/images/hotels/prey-veng-mekong-view-lodge.png', room: '' },
  h24: { cover: './assets/images/hotels/h24.jpg', room: '' },
  h25: { cover: './assets/images/hotels/h25.jpg', room: '' },
  h26: { cover: './assets/images/hotels/h26.jpg', room: '' },
  h27: { cover: './assets/images/hotels/h27.jpg', room: '' }
};
const ROOM_PHOTOS = {
  standard: 'photo-1611892440504-42a792e24d32',
  modern: 'photo-1618773928121-c32242e63f39',
  luxury: 'photo-1590490360182-c33d57733427',
  suite: 'photo-1595576508898-0ad5c879a061',
  family: 'photo-1616486338812-3dadae4b4ace'
};
const DEFAULT_PHOTO = 'photo-1566073771259-6a8506099945';
function hotelPhotoUrl(hotelId, variant) {
  const publicHotel = publicPartnerHotels().find(hotel => hotel.id === hotelId);
  if (publicHotel?.imageUrl) return publicHotel.imageUrl;
  const photos = HOTEL_PHOTOS[hotelId] || {};
  const value = (photos[variant] || photos.cover || DEFAULT_PHOTO).trim();
  // Unsplash ID -> build the Unsplash link
  if (value.startsWith('photo-')) {
    return `https://images.unsplash.com/${value}?auto=format&fit=crop&w=${variant === 'cover' ? 1200 : 900}&q=80`;
  }
  // Full link (https://...) or a file in your project (images/hotel.jpg) -> use as is
  return value;
}
function roomPhotoUrl(room) {
  if (room.imageUrl) return room.imageUrl;
  const type = String(room.type || '').toLowerCase();
  const price = Number(room.price) || 0;
  const photo = type === 'family' ? ROOM_PHOTOS.family
    : type === 'suite' ? ROOM_PHOTOS.suite
      : price >= 130 ? ROOM_PHOTOS.luxury
        : price >= 80 || type === 'deluxe' ? ROOM_PHOTOS.modern
          : ROOM_PHOTOS.standard;
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=85`;
}

const DEFAULT_REVIEWS = [
  ['h1', 'Dara Sok', 'Wonderful river views and a very helpful team.', 5, [5, 5, 5, 4]], ['h1', 'Lina Pich', 'Comfortable room and an excellent breakfast.', 4, [5, 4, 4, 4]],
  ['h2', 'Sokha Vannak', 'Great central location and clean rooms.', 5, [5, 5, 5, 4]], ['h2', 'Maly Kimsan', 'Friendly staff and good value for the city.', 4, [4, 5, 4, 5]],
  ['h3', 'Chantha Rasmey', 'Beautiful garden and easy access to Angkor.', 5, [5, 5, 5, 4]], ['h3', 'Vanna Chenda', 'A peaceful stay after a day at the temples.', 5, [5, 4, 5, 4]],
  ['h4', 'Sophea Nary', 'A welcoming small hotel near the market.', 4, [4, 5, 5, 5]], ['h4', 'Bora Thavy', 'Convenient location and a nice pool.', 4, [4, 5, 4, 4]],
  ['h5', 'Nita Sreymom', 'Lovely riverside atmosphere and great service.', 5, [5, 5, 5, 5]], ['h5', 'Kim Heng', 'Relaxed stay with easy access to town.', 4, [4, 5, 4, 5]],
  ['h6', 'Srey Pich', 'A short walk to the crab market and sea.', 4, [4, 5, 4, 4]], ['h6', 'David Lim', 'Comfortable rooms for a quiet weekend.', 4, [4, 4, 5, 4]],
  ['h7', 'Mony Vichea', 'Beautiful coastline and spacious rooms.', 5, [5, 5, 5, 4]], ['h7', 'Sina Kunthea', 'Excellent views and attentive service.', 5, [5, 5, 5, 4]],
  ['h8', 'Rithy Bun', 'Charming heritage details and a great location.', 5, [5, 5, 5, 5]], ['h8', 'Mira Davy', 'Clean, comfortable, and good value.', 4, [5, 4, 4, 5]]
].map(([hotelId, name, text, rating, breakdown], index) => ({ id: `seed-${hotelId}-${index}`, hotelId, name, text, rating, breakdown, createdAt: '2026-01-01T00:00:00.000Z' }));

const ROOM_IMAGE_POOLS = {
  budget: [
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=85'
  ],
  mid: [
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85'
  ],
  upper: [
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'
  ],
  luxury: [
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85'
  ]
};
function uniqueRoomImageUrl(roomId, price) {
  const tier = price < 65 ? 'budget'
    : price < 100 ? 'mid'
      : price < 140 ? 'upper'
        : 'luxury';
  const trailingNumber = Number(String(roomId).match(/(\d+)$/)?.[1] || 0);
  const pool = ROOM_IMAGE_POOLS[tier];
  return pool[trailingNumber % pool.length];
}
const ROOM_IMAGE_OVERRIDES = {
  r1: uniqueRoomImageUrl('r1', 58),
  r2: uniqueRoomImageUrl('r2', 82),
  r3: uniqueRoomImageUrl('r3', 125),
  'r-h1-104': uniqueRoomImageUrl('r-h1-104', 155),
  'r-h1-105': uniqueRoomImageUrl('r-h1-105', 140),
  'r-h1-106': uniqueRoomImageUrl('r-h1-106', 220),
  'r-h27-101': './images/pursat-riverside-double-room.jpeg',
  'r-h27-102': './images/pursat-riverside-deluxe-room.jpg'
};
function addRoomPresentation(rooms) {
  const hotelCounts = {};
  return rooms.map(room => {
    const roomIndex = hotelCounts[room.hotelId] || 0;
    hotelCounts[room.hotelId] = roomIndex + 1;
    const defaultImageUrl = uniqueRoomImageUrl(room.id, room.price);
    const overrideImageUrl = ROOM_IMAGE_OVERRIDES[room.id];
    return {
      ...room,
      roomNumber: String(roomIndex < 9 ? 101 + roomIndex : 200 + roomIndex - 9),
      imageUrl: !room.imageUrl || room.imageUrl.includes('picsum') || (overrideImageUrl && room.imageUrl !== overrideImageUrl)
        ? overrideImageUrl || defaultImageUrl
        : room.imageUrl
    };
  });
}
const EXTRA_PROVINCE_ROOMS = EXTRA_PROVINCE_HOTELS.flatMap(({ id: hotelId, provinceId, priceFrom }) => {
  const province = DEFAULT_PROVINCES.find(item => item.id === provinceId);
  return [
    { id: `r-${hotelId}-101`, hotelId, provinceId, name: 'Classic Double', type: 'Double', price: priceFrom, capacity: 2, icon: './images/icons/visual.svg', amenities: ['Complimentary Wi-Fi', 'Breakfast included'], totalUnits: 1, roomNumber: '101', imageUrl: hotelId === 'h27' ? ROOM_IMAGE_OVERRIDES['r-h27-101'] : undefined },
    { id: `r-${hotelId}-102`, hotelId, provinceId, name: 'Signature Deluxe', type: 'Deluxe', price: priceFrom + 35, capacity: 3, icon: './images/icons/visual.svg', amenities: ['Complimentary Wi-Fi', 'Breakfast included', 'Private balcony'], totalUnits: 1, roomNumber: '102', imageUrl: hotelId === 'h27' ? ROOM_IMAGE_OVERRIDES['r-h27-102'] : undefined }
  ];
});
const EXTRA_AURORA_ROOMS = [
  { id: 'r-h1-104', hotelId: 'h1', provinceId: 'pp', name: 'Crown Riverside Suite', type: 'Suite', price: 155, capacity: 4, icon: './images/icons/visual.svg', amenities: ['Living room', 'River view', 'Complimentary Wi-Fi'], totalUnits: 1, roomNumber: '104' },
  { id: 'r-h1-105', hotelId: 'h1', provinceId: 'pp', name: 'Garden View Deluxe', type: 'Deluxe', price: 140, capacity: 3, icon: './images/icons/visual.svg', amenities: ['Garden view', 'King-size bed', 'Complimentary Wi-Fi'], totalUnits: 1, roomNumber: '105' },
  { id: 'r-h1-106', hotelId: 'h1', provinceId: 'pp', name: 'Royal Family Suite', type: 'Family', price: 220, capacity: 5, icon: './images/icons/visual.svg', amenities: ['2 bedrooms', 'Living room', 'Breakfast included'], totalUnits: 1, roomNumber: '106' }
];
const EXTRA_ROOM_COUNTS = {
  h1: 12, h2: 9, h3: 15, h4: 9, h8: 13,
  h9: 9, h10: 11, h11: 10, h12: 9, h13: 10, h14: 15, h15: 9,
  h16: 15, h17: 12, h18: 12, h19: 9, h20: 9, h21: 9, h22: 12,
  h23: 13, h5: 11, h6: 16, h24: 9, h25: 9, h7: 9, h26: 9, h27: 11
};
const EXTRA_REQUESTED_ROOMS = Object.entries(EXTRA_ROOM_COUNTS).flatMap(([hotelId, count]) => {
  const hotel = DEFAULT_HOTELS.find(item => item.id === hotelId);
  if (!hotel) return [];
  const templates = [
    ['Signature Deluxe', 'Deluxe', 3, './images/icons/visual.svg', ['King-size bed', 'Breakfast included', 'Complimentary Wi-Fi'], 1],
    ['Classic Double', 'Double', 2, './images/icons/visual.svg', ['Queen-size bed', 'Breakfast included', 'Complimentary Wi-Fi'], 2],
    ['Family Residence', 'Family', 5, './images/icons/visual.svg', ['2 bedrooms', 'Living room', 'Breakfast included'], 1],
    ['Executive Suite', 'Suite', 4, './images/icons/visual.svg', ['Living room', 'King-size bed', 'Private balcony'], 1],
    ['Classic Single', 'Single', 1, 'room', ['Desk', 'Complimentary Wi-Fi', 'Breakfast included'], 1]
  ];
  return Array.from({ length: count }, (_, index) => {
    const number = 501 + index;
    const price = hotel.priceFrom + 35 + index * 8;
    const [suffix, type, capacity, icon, amenities, totalUnits] = templates[index % templates.length];
    const id = `r-${hotelId}-${number}`;
    return {
      id,
      hotelId,
      provinceId: hotel.provinceId,
      name: suffix,
      type,
      price,
      capacity,
      icon,
      amenities,
      totalUnits,
      roomNumber: String(number),
      imageUrl: uniqueRoomImageUrl(id, price)
    };
  });
});
const DEFAULT_ROOMS = addRoomPresentation([
  ['r1', 'h1', 'pp', 'Riverside Classic Single', 'Single', 58, 1, 'room', ['Complimentary Wi-Fi', 'Breakfast included', 'City view'], 1],
  ['r2', 'h1', 'pp', 'Riverside Deluxe Double', 'Double', 82, 2, './images/icons/visual.svg', ['Complimentary Wi-Fi', 'Breakfast included', 'Queen-size bed'], 2],
  ['r3', 'h1', 'pp', 'Crown River Deluxe', 'Deluxe', 125, 3, './images/icons/visual.svg', ['River view', 'King-size bed', 'Bathtub'], 1],
  ['r4', 'h2', 'pp', 'Norodom Classic Single', 'Single', 72, 1, 'room', ['Complimentary Wi-Fi', 'Desk', 'Breakfast included'], 2],
  ['r5', 'h2', 'pp', 'Norodom Executive Suite', 'Suite', 188, 4, './images/icons/visual.svg', ['Living room', 'King-size bed', 'Lounge'], 1],
  ['r6', 'h2', 'pp', 'Norodom Family Residence', 'Family', 145, 5, './images/icons/visual.svg', ['2 bedrooms', 'Kitchenette', 'Family play area'], 1],
  ['r7', 'h3', 'si', 'Angkor Garden Single', 'Single', 85, 1, './images/icons/visual.svg', ['Complimentary Wi-Fi', 'Breakfast included', 'Garden view'], 2],
  ['r8', 'h3', 'si', 'Angkor Signature Deluxe', 'Deluxe', 142, 3, './images/icons/visual.svg', ['Pool', 'King-size bed', 'Airport transfer'], 2],
  ['r9', 'h3', 'si', 'Angkor Family Suite', 'Family', 210, 5, './images/icons/visual.svg', ['Living room', '2 bedrooms', 'Pool'], 1],
  ['r10', 'h4', 'si', 'Old Market Double', 'Double', 48, 2, './images/icons/visual.svg', ['Complimentary Wi-Fi', 'Breakfast included', 'Old market view'], 3],
  ['r11', 'h4', 'si', 'Sokha Signature Deluxe', 'Deluxe', 78, 3, './images/icons/visual.svg', ['Pool', 'King-size bed', 'Bicycle hire'], 1],
  ['r12', 'h4', 'si', 'Angkor Family Room', 'Family', 96, 4, './images/icons/visual.svg', ['Sofa bed', 'Breakfast included', 'Family play area'], 1],
  ['r13', 'h5', 'ka', 'Pepper Garden Double', 'Double', 55, 2, './images/icons/visual.svg', ['River view', 'Breakfast included', 'Complimentary Wi-Fi'], 2],
  ['r14', 'h5', 'ka', 'Kampot River Deluxe', 'Deluxe', 92, 3, './images/icons/visual.svg', ['Balcony', 'King-size bed', 'In-room coffee and tea'], 1],
  ['r15', 'h5', 'ka', 'Kampot River Suite', 'Suite', 155, 4, './images/icons/visual.svg', ['Living room', 'River terrace', 'Jacuzzi'], 1],
  ['r16', 'h6', 'ke', 'Kep Seaside Double', 'Double', 62, 2, './images/icons/visual.svg', ['Sea view', 'Breakfast included', 'Complimentary Wi-Fi'], 2],
  ['r17', 'h6', 'ke', 'Kep Garden Deluxe', 'Deluxe', 105, 3, './images/icons/visual.svg', ['Balcony', 'Bathtub', 'Bicycle hire'], 1],
  ['r18', 'h7', 'ps', 'Ream Bay Double', 'Double', 110, 2, './images/icons/visual.svg', ['Sea view', 'Breakfast included', 'Complimentary Wi-Fi'], 3],
  ['r19', 'h7', 'ps', 'Ream Bay Ocean Suite', 'Suite', 240, 4, './images/icons/visual.svg', ['Ocean view', 'Living room', 'Jacuzzi'], 2],
  ['r20', 'h7', 'ps', 'Island Family Residence', 'Family', 180, 5, './images/icons/visual.svg', ['2 bedrooms', 'Pool', 'Family recreation club'], 1],
  ['r21', 'h8', 'ba', 'Heritage Courtyard Double', 'Double', 46, 2, './images/icons/visual.svg', ['Complimentary Wi-Fi', 'Breakfast included', 'Old town view'], 2],
  ['r22', 'h8', 'ba', 'Artist Courtyard Deluxe', 'Deluxe', 88, 3, './images/icons/visual.svg', ['Garden', 'King-size bed', 'In-room coffee and tea'], 1],
  ['r23', 'h8', 'ba', 'Battambang Heritage Suite', 'Suite', 135, 4, './images/icons/visual.svg', ['Living room', 'Balcony', 'Airport transfer'], 1],
  ['r24', 'h3', 'si', 'Wat Bo Garden Single', 'Single', 68, 1, 'room', ['Complimentary Wi-Fi', 'Breakfast included', 'Garden'], 2]
].map(([id, hotelId, provinceId, name, type, price, capacity, icon, amenities, totalUnits]) => ({ id, hotelId, provinceId, name, type, price, capacity, icon, amenities, totalUnits })).concat(EXTRA_PROVINCE_ROOMS, EXTRA_AURORA_ROOMS, EXTRA_REQUESTED_ROOMS));

const state = { provinces: [], hotels: [], rooms: [], partnerRooms: [], bookings: [], partners: [], activePartnerId: null, editPartnerRoomId: null, favorites: [], reviews: [], lang: 'km', filters: { provinceId: 'all', star: 'all', type: 'all', minPrice: 0, maxPrice: 400, sort: 'price-low' }, search: null, detailHotelId: null, detailSurface: null, editBookingId: null, editRoomId: null, confirmAction: null, region: 'All', infoModalKey: null, paymentReference: null, bookingHotelId: null, bookingRoomNotice: '', bookingRoomTypeFilter: 'all', bookingStep: 1 };
let lastDeleted = null;
let paymentTimerInterval = null;
const HERO_SLIDES = [
  { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=88', alt: 'Luxury Cambodia hotel at sunset' },
  { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=2000&q=88', alt: 'Modern luxury hotel room in Cambodia' },
  { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2000&q=88', alt: 'Cambodia resort pool and tropical gardens' },
  { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2000&q=88', alt: 'Luxury hotel suite with scenic views' },
  { url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2000&q=88', alt: 'Luxury Cambodia resort beside the water' }
];
const AUTH_KEYS = { user: 'khmerstay_user_email', partner: 'khmerstay_partner', admin: 'khmerstay_admin' };
// Demo only - replace with backend API
const DEMO_PARTNER_ACCOUNTS = [{ email: 'partner@homestay.com', password: 'partner123' }];
// Demo only - replace with backend API
const DEMO_ADMIN = { email: 'admin@homestay.com', password: 'admin123' };

// === UI ===
const $ = (s, r = document) => r.querySelector(s); const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const KHMER_APPROXIMATE_LOCATION_NOTE = 'ទីតាំងលើផែនទីជាតំបន់ប្រហាក់ប្រហែល។ សូមបញ្ជាក់អាសយដ្ឋានសណ្ឋាគារពិតប្រាកដជាមួយម្ចាស់សណ្ឋាគារមុនពេលធ្វើដំណើរ។';
function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key }
function roomTypeLabel(type) { return t(`room.${String(type || '').toLowerCase()}`) }
function bilingualRoomType(type) {
  const value = String(type || '').toLowerCase();
  const key = `room.${value}`;
  const en = I18N.en[key] || type;
  const kh = I18N.km[key] || type;
  return state.lang === 'km' ? `${kh} \u00b7 ${en}` : `${en} \u00b7 ${kh}`;
}
const HOTEL_DESCRIPTIONS_KM = {
  h1: 'សណ្ឋាគារមាត់ទន្លេដ៏ប្រណីត ផ្តល់សេវាកម្មយកចិត្តទុកដាក់ និងទេសភាពទន្លេសាបដ៏ទូលាយ។',
  h2: 'បន្ទប់ទំនើប ម្ហូបខ្មែរដែលរៀបចំយ៉ាងយកចិត្តទុកដាក់ និងទីតាំងកណ្តាលរាជធានីភ្នំពេញ។',
  h3: 'កន្លែងសម្រាកស្ងប់ស្ងាត់ក្នុងសួនច្បារ ងាយស្រួលធ្វើដំណើរទៅអង្គរ និងផ្សារចាស់សៀមរាប។',
  h4: 'បដិសណ្ឋារកិច្ចបែបប៊ូទិកដ៏កក់ក្តៅ នៅទីតាំងងាយស្រួលជិតផ្សាររាត្រីសៀមរាប។',
  h5: 'កន្លែងស្នាក់នៅមាត់ទន្លេប្រកបដោយបុគ្គលិកលក្ខណៈ បំផុសគំនិតពីម្រេចកំពត និងស្ថាបត្យកម្មបុរាណ។',
  h6: 'ផ្ទះសំណាក់មាត់សមុទ្រដ៏ស្ងប់ស្ងាត់ នៅជិតផ្សារគ្រឿងសមុទ្រកែប និងឆ្នេរសមុទ្រស្រស់ស្អាត។',
  h7: 'រមណីយដ្ឋានមាត់សមុទ្រមានបន្ទប់ស្វីតធំទូលាយ និងងាយស្រួលធ្វើដំណើរទៅកោះនានា។',
  h8: 'កន្លែងស្នាក់នៅបែបបេតិកភណ្ឌដ៏ប្រណីត នៅចំកណ្តាលតំបន់សិល្បៈ និងស្ថាបត្យកម្មបាត់ដំបង។',
  h9: 'ផ្ទះសំណាក់លើភ្នំដ៏រួសរាយ ជិតផ្សារត្បូង និងផ្លូវដើរកម្សាន្តក្នុងព្រៃនៃខេត្តប៉ៃលិន។',
  h10: 'សណ្ឋាគារក្រុងមានផាសុកភាព នៅជិតផ្សារសិរីសោភ័ណ និងបណ្តាញដឹកជញ្ជូនក្នុងតំបន់។',
  h11: 'កន្លែងសម្រាកស្ងប់ស្ងាត់ក្បែរព្រៃ សម្រាប់ស្វែងយល់ពីជួរភ្នំដងរែក និងប្រាសាទបុរាណ។',
  h12: 'កន្លែងស្នាក់នៅលើតំបន់ខ្ពង់រាប សម្រាប់ទស្សនាប្រាសាទបុរាណ និងទេសភាពជនបទ។',
  h13: 'កន្លែងស្នាក់នៅមាត់ទន្លេ សម្រាប់ស្វែងយល់ពីកោះតូចៗ និងទឹកជ្រោះក្នុងខេត្តស្ទឹងត្រែង។',
  h14: 'កន្លែងសម្រាកបែបធម្មជាតិនៅតំបន់ខ្ពង់រាប ជិតបឹងយក្សឡោម និងទីក្រុងបានលុង។',
  h15: 'កន្លែងសម្រាកក្នុងអាកាសធាតុត្រជាក់ មានទេសភាពភ្នំព្រៃជិតក្រុងសែនមនោរម្យ។',
  h16: 'ផ្ទះសំណាក់មាត់ទន្លេដ៏ស្ងប់ស្ងាត់ សម្រាប់ស្វែងយល់ពីទន្លេមេគង្គ និងជម្រកផ្សោត។',
  h17: 'កន្លែងស្នាក់នៅជនបទដ៏ប្រណីត នៅជិតតំបន់ប្រាសាទបុរាណសំបូរព្រៃគុក។',
  h18: 'កន្លែងសម្រាកមាត់ទន្លេមានសួនបៃតង ជិតចម្ការក្នុងក្រុងកំពង់ចាម និងកោះប៉ែន។',
  h19: 'កន្លែងកម្សាន្តលើភ្នំដ៏ស្ងប់ស្ងាត់ ងាយស្រួលទៅកាន់ផ្លូវដើរលេង និងតំបន់ជនបទ។',
  h20: 'សណ្ឋាគារមាត់ទន្លេមានផាសុកភាព នៅតាខ្មៅ ជិតរាជធានីភ្នំពេញ និងទន្លេបាសាក់។',
  h21: 'រមណីយដ្ឋានកក់ក្តៅនៅក្រុងសួង ហ៊ុំព័ទ្ធដោយទេសភាពស្ងប់ស្ងាត់នៃភាគខាងកើតកម្ពុជា។',
  h22: 'កន្លែងស្នាក់នៅមានផាសុកភាព ជិតកណ្តាលក្រុងស្វាយរៀង និងផ្លូវទៅកាន់ព្រំដែនភាគខាងកើត។',
  h23: 'ផ្ទះសំណាក់ជនបទដ៏ស្ងប់ស្ងាត់ ជិតសហគមន៍មាត់ទន្លេ និងវាលស្រែខេត្តព្រៃវែង។',
  h24: 'កន្លែងស្នាក់នៅបែបបេតិកភណ្ឌ សម្រាប់ស្វែងយល់ពីទីតាំងបុរាណ និងទេសភាពជនបទខេត្តតាកែវ។',
  h25: 'រមណីយដ្ឋានមាត់សមុទ្ររវាងព្រៃក្រវាញ និងឈូងសមុទ្រថៃ។',
  h26: 'សណ្ឋាគារមាត់ទន្លេដ៏ស្ងប់ស្ងាត់ ជិតសិក្ខាសាលាស្មូនឆ្នាំង និងភូមិបណ្តែតទឹកកំពង់ឆ្នាំង។',
  h27: 'កន្លែងសម្រាកបែបធម្មជាតិ ជិតជើងភ្នំក្រវាញ ព្រៃឈើ និងទឹកជ្រោះខេត្តពោធិ៍សាត់។'
};
const PROVINCE_DESCRIPTIONS_KM = {
  pp: 'រាជធានីរួមបញ្ចូលវប្បធម៌ ប្រវត្តិសាស្ត្រ និងជីវិតមាត់ទន្លេ។',
  si: 'ច្រកទៅកាន់អង្គរ និងបេតិកភណ្ឌភាគខាងជើង។',
  ba: 'ខេត្តស្ងប់ស្ងាត់ដែលល្បីដោយវាលស្រែ និងសិល្បៈ។',
  po: 'ខេត្តតូចនៅលើភ្នំ សម្បូរត្បូង និងព្រៃឈើ។',
  bd: 'ខេត្តភាគខាងជើងជាប់ផ្សារព្រំដែនថៃ។',
  od: 'តំបន់ភាគខាងជើងដាច់ស្រយាល មានប្រាសាទ និងព្រៃឈើ។',
  pr: 'ប្រាសាទលើភ្នំមើលឃើញទេសភាពកម្ពុជា និងតំបន់ជុំវិញ។',
  sr: 'ខេត្តមេគង្គដែលមានកោះ និងទឹកជ្រោះ។',
  rk: 'ទេសភាពភ្នំភ្លើង និងវប្បធម៌ជនជាតិដើមភាគតិច។',
  mk: 'ភ្នំត្រជាក់ ព្រៃឈើ និងដំរីជាលក្ខណៈពិសេសរបស់ខេត្ត។',
  kr: 'ទន្លេមេគង្គជាជម្រកផ្សោតទឹកសាបដ៏កម្រ។',
  kp: 'សំបូរព្រៃគុកបុរាណស្ថិតនៅកណ្ដាលវាលបៃតង។',
  kc: 'ខេត្តមេគង្គស្ងប់ស្ងាត់ មានចម្ការ និងកសិដ្ឋាន។',
  ks: 'ភ្នំ និងចម្ការម្រេចព័ទ្ធជុំវិញខេត្ត។',
  kk: 'សហគមន៍មាត់ទន្លេព័ទ្ធជុំវិញរាជធានីភ្នំពេញ។',
  tb: 'ចម្ការ និងកសិដ្ឋានភាគខាងកើតបង្កើតទេសភាពខេត្ត។',
  sv: 'ច្រកចូលភាគខាងកើតរបស់កម្ពុជា ដែលស្រស់បំព្រង និងស្ងប់ស្ងាត់។',
  pv: 'ខេត្តមេគង្គជនបទដែលមានទន្លេ និងភូមិជាច្រើន។',
  ka: 'ភ្នំម្រេចជួបជាមួយទន្លេ និងសមុទ្រ។',
  ke: 'កែបតូចស្ងប់ស្ងាត់ ល្បីដោយក្តាម និងឆ្នេរ។',
  tk: 'ខេត្តប្រវត្តិសាស្ត្រដែលមានប្រាសាទ និងវាលស្រែ។',
  kh: 'ព្រៃភ្លៀង កោះ និងទឹកជ្រោះជួបគ្នានៅតំបន់ឆ្នេរ។',
  ps: 'ឆ្នេរ និងកោះកម្ពុជាបែរមុខទៅឈូងសមុទ្រថៃ។',
  kt: 'ភូមិធ្វើក្អម និងភូមិបណ្ដែតទឹកនៅតាមមាត់បឹង។',
  pu: 'ជើងភ្នំក្រវាញជួយការពារព្រៃឈើ និងទឹកជ្រោះ។'
};
const SEEDED_REVIEW_TEXTS_KM = {
  'seed-h1-0': 'ទេសភាពមាត់ទន្លេស្អាត និងសេវាកម្មល្អ។',
  'seed-h1-1': 'បន្ទប់ស្អាត និងមានផាសុកភាព។',
  'seed-h2-2': 'អាហារពេលព្រឹកមានជម្រើសច្រើន និងតំបន់ល្អ។',
  'seed-h2-3': 'បន្ទប់ទំនើប និងសេវាកម្មរួសរាយរាក់ទាក់។',
  'seed-h3-4': 'សួនស្អាត និងងាយស្រួលទៅកាន់អង្គរ។',
  'seed-h3-5': 'ស្នាក់នៅស្ងប់ស្ងាត់បន្ទាប់ពីទស្សនាប្រាសាទ។',
  'seed-h4-6': 'សណ្ឋាគារតូចរួសរាយរាក់ទាក់នៅជិតផ្សារ។',
  'seed-h4-7': 'ទីតាំងងាយស្រួល និងមានអាងហែលទឹកល្អ។',
  'seed-h5-8': 'បរិយាកាសមាត់ទន្លេល្អ និងសេវាកម្មអស្ចារ្យ។',
  'seed-h5-9': 'ស្នាក់នៅស្ងប់ស្ងាត់ និងងាយស្រួលទៅកាន់ក្រុង។',
  'seed-h6-10': 'ដើរតែបន្តិចទៅដល់ផ្សារក្តាម និងសមុទ្រ។',
  'seed-h6-11': 'បន្ទប់មានផាសុកភាពសម្រាប់ចុងសប្តាហ៍ស្ងប់ស្ងាត់។',
  'seed-h7-12': 'ឆ្នេរសមុទ្រស្អាត និងបន្ទប់ធំទូលាយ។',
  'seed-h7-13': 'ទេសភាពស្រស់ស្អាត និងសេវាកម្មយកចិត្តទុកដាក់។',
  'seed-h8-14': 'ព័ត៌មានលម្អិតបែបបេតិកភណ្ឌ និងទីតាំងល្អ។',
  'seed-h8-15': 'ស្អាត មានផាសុកភាព និងតម្លៃសមរម្យ។'
};
const AMENITIES_KM = {
  'Complimentary Wi-Fi': 'វ៉ាយហ្វាយឥតគិតថ្លៃ', 'Breakfast included': 'មានអាហារពេលព្រឹក',
  'City view': 'ទេសភាពទីក្រុង', 'Queen-size bed': 'គ្រែ Queen', 'River view': 'ទេសភាពទន្លេ',
  'King-size bed': 'គ្រែ King', 'Bathtub': 'អាងងូតទឹក', 'Desk': 'តុធ្វើការ',
  'Living room': 'បន្ទប់ទទួលភ្ញៀវ', 'Lounge': 'កន្លែងអង្គុយសម្រាក', '2 bedrooms': 'បន្ទប់គេង ២',
  'Kitchenette': 'ផ្ទះបាយតូច', 'Family play area': 'កន្លែងលេងសម្រាប់គ្រួសារ', 'Family recreation club': 'ក្លឹបកម្សាន្តសម្រាប់គ្រួសារ',
  'Garden view': 'ទេសភាពសួនច្បារ', 'Pool': 'អាងហែលទឹក', 'Airport transfer': 'សេវាដឹកជញ្ជូនទៅព្រលានយន្តហោះ',
  'Old market view': 'ទេសភាពផ្សារចាស់', 'Bicycle hire': 'សេវាជួលកង់', 'Sofa bed': 'សាឡុងគ្រែ',
  'Balcony': 'យ៉រ', 'In-room coffee and tea': 'កាហ្វេ និងតែក្នុងបន្ទប់', 'River terrace': 'រានហាលមាត់ទន្លេ',
  'Jacuzzi': 'អាង Jacuzzi', 'Sea view': 'ទេសភាពសមុទ្រ', 'Ocean view': 'ទេសភាពមហាសមុទ្រ',
  'Old town view': 'ទេសភាពក្រុងចាស់', 'Garden': 'សួនច្បារ', 'Private balcony': 'យ៉រឯកជន'
};
function hotelDescription(hotel) { return state.lang === 'km' ? HOTEL_DESCRIPTIONS_KM[hotel.id] || hotel.description : hotel.description }
function amenityLabel(amenity) { return state.lang === 'km' ? AMENITIES_KM[amenity] || amenity : amenity }
function provinceDescription(province) { return state.lang === 'km' ? PROVINCE_DESCRIPTIONS_KM[province.id] || province.description : province.description }
function roomDescription(room, hotel) {
  if (room?.description) return room.description;
  const province = provinceById(room?.provinceId || hotel?.provinceId);
  if (state.lang === 'km') {
    return `${room?.name || 'បន្ទប់នេះ'} មានបរិយាកាសស្ងប់ស្ងាត់ក្នុងបន្ទប់ និងបែរមុខទៅកាន់ទីតាំងជុំវិញ${province ? ` ខេត្ត${province.nameKh}` : 'សណ្ឋាគារ'}។ អ្នកភ្ញៀវអាចមើលទេសភាពក្នុងសណ្ឋាគារ និងបរិយាកាសក្រៅបន្ទប់ពីបង្អួច ឬតំបន់នៃការស្នាក់នៅ។`;
  }
  return `${room?.name || 'This room'} offers a calm interior and views toward the surrounding ${province ? province.nameEn : 'hotel'} area. Guests can enjoy the indoor setting and nearby outdoor scenery from the room window or hotel grounds.`;
}
function reviewText(review) { return state.lang === 'km' ? SEEDED_REVIEW_TEXTS_KM[review.id] || review.text : review.text }
function clone(o) { return JSON.parse(JSON.stringify(o)) } function escapeHtml(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;') }
function handleImageFallback(image) {
  image.onerror = null;
  image.onload = null;
  if (image.closest('.brand-mark')) { image.hidden = true; return }
  if (image.hasAttribute('data-province-photo')) {
    const fallback = document.createElement('span');
    fallback.className = 'province-emoji province-photo-fallback';
    fallback.innerHTML = `<img src="images/icons/province.svg" alt="" aria-hidden="true">`;
    image.replaceWith(fallback);
    return;
  }
  const parent = image.parentElement;
  image.hidden = true;
  if (!parent) return;
  parent.classList.add('photo-fallback');
  if (!parent.querySelector('.photo-fallback-emoji')) {
    const fallback = document.createElement('span');
    fallback.className = 'photo-fallback-emoji';
    fallback.setAttribute('aria-hidden', 'true');
    const fallbackIcon = image.closest('.room-photo-button') ? 'bed.svg' : 'hotel.svg';
    fallback.innerHTML = `<img src="images/icons/${fallbackIcon}" alt="" aria-hidden="true">`;
    parent.append(fallback);
  }
}
function handleImageQuality(image) {
  if (!image.hasAttribute('data-province-photo') && image.naturalWidth && image.naturalWidth < 480) handleImageFallback(image);
}
function todayISO() { const n = new Date(), d = new Date(n.getTime() - n.getTimezoneOffset() * 60000); return d.toISOString().slice(0, 10) }
function addDaysISO(iso, days) { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10) }
function nightsBetween(a, b) { const x = Date.UTC(...a.split('-').map((v, i) => i === 1 ? +v - 1 : +v)), y = Date.UTC(...b.split('-').map((v, i) => i === 1 ? +v - 1 : +v)); return Math.round((y - x) / MS_DAY) }
function formatDate(iso) {
  if (!iso) return '—';
  const date = new Date(`${iso}T00:00:00`);
  if (state.lang !== 'km') return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const months = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];
  const number = value => new Intl.NumberFormat('km-KH', { useGrouping: false }).format(value);
  return `${number(date.getDate())} ${months[date.getMonth()]} ${number(date.getFullYear())}`;
}
const formatUsd = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(n) || 0);
const formatKhr = n => `${new Intl.NumberFormat(state.lang === 'km' ? 'km-KH' : 'en-US', { maximumFractionDigits: 0 }).format(Math.round((Number(n) || 0) * KHR_RATE / 1000) * 1000)}៛`;
const formatPrice = n => state.lang === 'km' ? formatKhr(n) : formatUsd(n);
const money = n => formatPrice(n);
function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim()) }
function isPhone(v) { const d = String(v).replace(/\D/g, ''); return /^\+?[\d\s\-()]+$/.test(String(v).trim()) && d.length >= 7 && d.length <= 15 }
function seedIfEmpty() { try { if (!localStorage.getItem(KEYS.provinces)) localStorage.setItem(KEYS.provinces, JSON.stringify(DEFAULT_PROVINCES)); if (!localStorage.getItem(KEYS.hotels)) localStorage.setItem(KEYS.hotels, JSON.stringify(DEFAULT_HOTELS)); if (!localStorage.getItem(KEYS.rooms)) localStorage.setItem(KEYS.rooms, JSON.stringify(DEFAULT_ROOMS)); if (!localStorage.getItem(KEYS.bookings)) localStorage.setItem(KEYS.bookings, '[]'); if (!localStorage.getItem(KEYS.reviews)) localStorage.setItem(KEYS.reviews, JSON.stringify(DEFAULT_REVIEWS)); if (localStorage.getItem(KEYS.favorites) === null) localStorage.setItem(KEYS.favorites, '[]'); if (localStorage.getItem(KEYS.email) === null) localStorage.setItem(KEYS.email, '') } catch (e) { toast(t('toast.storage'), 'error') } }
/* Attach image links to provinces every time data loads, so old localStorage data still gets the new images */
function withProvinceImages(list) { return list.map(p => ({ ...p, image: PROVINCE_IMAGES[p.id] || p.image || '' })) }
function mergeCatalog(saved, defaults) { const items = Array.isArray(saved) ? saved : []; const ids = new Set(items.map(item => item.id)); return items.concat(defaults.filter(item => !ids.has(item.id))) }
function loadData() {
  seedIfEmpty();
  try { state.provinces = JSON.parse(localStorage.getItem(KEYS.provinces)) || clone(DEFAULT_PROVINCES) } catch (e) { state.provinces = clone(DEFAULT_PROVINCES) }
  state.provinces = withProvinceImages(state.provinces);

  try { state.hotels = mergeCatalog(JSON.parse(localStorage.getItem(KEYS.hotels)), DEFAULT_HOTELS) } catch (e) { state.hotels = clone(DEFAULT_HOTELS) }
  const defaultHotelById = new Map(DEFAULT_HOTELS.map(h => [h.id, h]));
  state.hotels = state.hotels.map(h => {
    const def = defaultHotelById.get(h.id);
    return def ? { ...def, ...h, name: def.name, description: def.description, provinceId: h.provinceId || def.provinceId, address: def.address, landmarkDistance: def.landmarkDistance, latitude: def.latitude, longitude: def.longitude, mapQuery: def.mapQuery, status: h.status || def.status || 'approved' } : h;
  });
  try { localStorage.setItem(KEYS.hotels, JSON.stringify(state.hotels)) } catch (e) { }

  let savedRooms = [];
  try { savedRooms = mergeCatalog(JSON.parse(localStorage.getItem(KEYS.rooms)), DEFAULT_ROOMS) } catch (e) { savedRooms = clone(DEFAULT_ROOMS) }
  const defaultRoomById = new Map(DEFAULT_ROOMS.map(room => [room.id, room]));
  savedRooms = savedRooms.map(room => {
    const def = defaultRoomById.get(room.id);
    return def ? { ...room, name: def.name, type: def.type, amenities: def.amenities } : room;
  });
  state.rooms = addRoomPresentation(savedRooms);
  saveRooms();
  loadPartners();
  loadPartnerRooms();

  try { state.bookings = JSON.parse(localStorage.getItem(KEYS.bookings)) || [] } catch (e) { state.bookings = [] }
  try { state.reviews = JSON.parse(localStorage.getItem(KEYS.reviews)) || clone(DEFAULT_REVIEWS) } catch (e) { state.reviews = clone(DEFAULT_REVIEWS) }
  const defaultReviewById = new Map(DEFAULT_REVIEWS.map(review => [review.id, review]));
  state.reviews = state.reviews.map(review => {
    const def = defaultReviewById.get(review.id);
    return def ? { ...review, name: def.name } : review;
  });
  saveReviews();

  try { const saved = JSON.parse(localStorage.getItem(KEYS.favorites) || '[]'); state.favorites = Array.isArray(saved) ? saved.filter(id => state.hotels.some(h => h.id === id)) : [] } catch (e) { state.favorites = [] }
  try { state.lang = localStorage.getItem(KEYS.lang) === 'en' ? 'en' : 'km' } catch (e) { state.lang = 'km' }
}
function saveRooms() { try { localStorage.setItem(KEYS.rooms, JSON.stringify(state.rooms)) } catch (e) { toast(t('toast.roomsStorage'), 'error') } }
function saveBookings() { try { localStorage.setItem(KEYS.bookings, JSON.stringify(state.bookings)) } catch (e) { toast(t('toast.bookingsStorage'), 'error') } }
function loadPartners() {
  const defaults = state.hotels.map(h => ({ id: `hotel-${h.id}`, hotelId: h.id, partnerName: h.name, email: `partner-${h.id}@homestay.demo`, hotelName: h.name, provinceId: h.provinceId, address: h.address || '', rooms: state.rooms.filter(r => r.hotelId === h.id).length, status: h.status === 'pending' ? 'pending' : 'approved', demo: false }));
  let saved = [];
  try { const parsed = JSON.parse(localStorage.getItem(KEYS.partners) || '[]'); saved = Array.isArray(parsed) ? parsed : [] } catch (e) { saved = [] }
  const normalizedSaved = saved.map(partner => partner.demo
    ? { ...partner, role: 'partner', password: partner.password || '' }
    : partner);
  const savedById = new Map(normalizedSaved.map(partner => [partner.id, partner]));
  state.partners = defaults.map(partner => savedById.get(partner.id) || partner).concat(normalizedSaved.filter(partner => !defaults.some(item => item.id === partner.id)));
  savePartners();
}
function savePartners() { try { localStorage.setItem(KEYS.partners, JSON.stringify(state.partners)) } catch (e) { toast(t('toast.storage'), 'error') } }
function loadPartnerRooms() { try { const saved = JSON.parse(localStorage.getItem(KEYS.partnerRooms) || '[]'); state.partnerRooms = Array.isArray(saved) ? saved : [] } catch (e) { state.partnerRooms = [] } }
function savePartnerRooms() { try { localStorage.setItem(KEYS.partnerRooms, JSON.stringify(state.partnerRooms)) } catch (e) { toast(t('toast.storage'), 'error') } }
function readPartnerRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEYS.partners) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}
function readPartnerRoomRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEYS.partnerRooms) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}
function publicPartnerHotelId(partner) { return partner.hotelId || `partner-${partner.id}` }
function publicPartnerHotels() {
  const partners = readPartnerRecords();
  const approved = partners.filter(partner => String(partner.status || '').toLowerCase() === 'approved');
  const existingIds = new Set(state.hotels.map(hotel => hotel.id));
  const partnerHotels = approved
    .filter(partner => !partner.hotelId || !existingIds.has(partner.hotelId))
    .map(partner => {
      const rooms = readPartnerRoomRecords().filter(room => room.partnerId === partner.id && room.available === true);
      const priceFrom = rooms.length ? Math.min(...rooms.map(room => Number(room.price) || 0)) : 1;
      return {
        id: publicPartnerHotelId(partner),
        provinceId: partner.provinceId,
        name: partner.hotelName,
        description: partner.description || partner.address || '',
        starRating: 4,
        priceFrom,
        emoji: './images/icons/visual.svg',
        address: partner.address || '',
        phone: '',
        status: 'approved',
        partnerId: partner.id,
        partnerName: partner.partnerName,
        partnerEmail: partner.email,
        imageUrl: partner.imageUrl || '',
        publicPartner: true
      };
    });
  const statusByHotelId = new Map(partners.filter(partner => partner.hotelId).map(partner => [partner.hotelId, String(partner.status || '').toLowerCase()]));
  return state.hotels.filter(hotel => statusByHotelId.get(hotel.id) !== 'pending').concat(partnerHotels);
}
function publicPartnerRooms() {
  const partners = readPartnerRecords();
  const partnerById = new Map(partners.map(partner => [partner.id, partner]));
  const statusByHotelId = new Map(partners.filter(partner => partner.hotelId).map(partner => [partner.hotelId, String(partner.status || '').toLowerCase()]));
  const baseRooms = state.rooms.filter(room => statusByHotelId.get(room.hotelId) !== 'pending');
  const partnerRooms = readPartnerRoomRecords()
    .filter(room => room.available === true && partnerById.has(room.partnerId) && String(partnerById.get(room.partnerId).status || '').toLowerCase() === 'approved')
    .map(room => {
      const partner = partnerById.get(room.partnerId);
      return {
        id: `public-${room.id}`,
        hotelId: publicPartnerHotelId(partner),
        provinceId: partner.provinceId,
        roomNumber: room.roomNumber,
        name: room.name,
        type: room.type,
        price: Number(room.price) || 0,
        capacity: Number(room.capacity) || 1,
        icon: 'room',
        amenities: [],
        description: room.description || '',
        totalUnits: 1,
        available: true,
        partnerRoom: true
      };
    });
  return baseRooms.concat(partnerRooms);
}
function saveLatestReceipt(booking) { try { localStorage.setItem(KEYS.latestReceipt, JSON.stringify(booking)) } catch (e) { toast(t('toast.storage'), 'error') } }
function saveFavorites() { try { localStorage.setItem(KEYS.favorites, JSON.stringify(state.favorites)) } catch (e) { toast(t('toast.storage'), 'error') } }
function saveReviews() { try { localStorage.setItem(KEYS.reviews, JSON.stringify(state.reviews)) } catch (e) { toast(t('toast.storage'), 'error') } }
function setLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'km';
  try { localStorage.setItem(KEYS.lang, state.lang) } catch (e) { toast(t('toast.storage'), 'error') }
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n) });
  $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder) });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  $$('[data-i18n-title]').forEach(el => el.setAttribute('title', t(el.dataset.i18nTitle)));
  $('#languageFlag').src = state.lang === 'km' ? 'https://i.pinimg.com/736x/ca/39/77/ca3977938d563ec954c73d9a31607d40.jpg' : 'images/flag-gb.svg';
  $('#languageFlag').alt = state.lang === 'km' ? 'Cambodia flag' : 'United Kingdom flag';
  $('#languageFlag').hidden = false;
  $('#languageLabel').textContent = state.lang === 'km' ? 'KH' : 'EN';
  $('#languageToggle').setAttribute('aria-label', state.lang === 'km' ? 'ប្តូរភាសា' : 'Switch language');
  $('#demoModeBadge').textContent = t('demo.badge');
  $('#demoModeBadge').hidden = API.isOnline();
  $('#searchProvince').setAttribute('aria-label', t('form.province'));
  $('#searchCheckIn').setAttribute('aria-label', t('form.checkin'));
  $('#searchCheckOut').setAttribute('aria-label', t('form.checkout'));
  $('#searchGuests').setAttribute('aria-label', t('form.guests'));
  $('#filterMinPrice').setAttribute('aria-label', state.lang === 'km' ? 'តម្លៃអប្បបរមា' : 'Minimum price');
  $('#filterPrice').setAttribute('aria-label', state.lang === 'km' ? 'តម្លៃអតិបរមា' : 'Maximum price');
  ['searchGuests', 'bookingGuests', 'editGuests'].forEach(id => $$(`#${id} option`).forEach(option => {
    if (option.value) { const count = Number(option.value); option.textContent = `${count} ${t(count === 1 ? 'guest.one' : 'guest.many')}` }
  }));
  if ($('#bookingModal').classList.contains('is-open')) $('#editTitle').textContent = t('edit.title');
  if ($('#roomModal').classList.contains('is-open')) $('#roomModalTitle').textContent = t(roomById(state.editRoomId) ? 'roomModal.editTitle' : 'roomModal.addTitle');
  if ($('#partnerModal').classList.contains('is-open')) $('#partnerModalTitle').textContent = t('partner.addPartnerTitle');
  if ($('#partnerRoomModal').classList.contains('is-open')) $('#partnerRoomModalTitle').textContent = t(state.editPartnerRoomId ? 'partner.editRoom' : 'partner.addRoom');
  if ($('#viewModal').classList.contains('is-open')) $('#viewTitle').textContent = t('view.title');
  if (state.infoModalKey) openInfoModal(state.infoModalKey);
  populateSelects(); populatePartnerProvinceOptions(); populateRoomSelects(); renderPopular(); renderProvinces(); renderHotels(); renderFavorites(); renderHomeHotels(); renderMyBookings(); renderAdmin(); renderPartnerProperties(); renderPartnerBookings(); renderSummary();
  if (state.detailHotelId) { renderHotelDetail(state.detailHotelId); syncReviewAccess() }
  syncAuthUI()
}
function safeGetEmail() { try { return localStorage.getItem(KEYS.email) || '' } catch (e) { return '' } }
function safeSetEmail(v) { try { localStorage.setItem(KEYS.email, v) } catch (e) { } }
function readUserSession() {
  try {
    const session = JSON.parse(localStorage.getItem(KEYS.session) || 'null');
    return session && typeof session === 'object' ? session : {};
  } catch (e) { return {} }
}
function saveUserSession(email, profilePhoto = '') {
  const current = readUserSession();
  const session = { email: email.trim().toLowerCase(), profilePhoto: profilePhoto || current.profilePhoto || '', signedIn: true };
  localStorage.setItem(KEYS.session, JSON.stringify(session));
  return session;
}
function loadUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(KEYS.users) || '{}');
    return users && typeof users === 'object' && !Array.isArray(users) ? users : {};
  } catch (e) { return {} }
}
function loadGuestProfiles() {
  try {
    const profiles = JSON.parse(localStorage.getItem(KEYS.guestProfiles) || '{}');
    return profiles && typeof profiles === 'object' && !Array.isArray(profiles) ? profiles : {};
  } catch (e) { return {}; }
}
function saveGuestProfiles(profiles) {
  try { localStorage.setItem(KEYS.guestProfiles, JSON.stringify(profiles)); return true; }
  catch (e) { return false; }
}
function saveUsers(users) {
  try {
    localStorage.setItem(KEYS.users, JSON.stringify(users));
    return true;
  } catch (e) { return false }
}
async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, '0')).join('');
}
function isAdult(dateValue) {
  if (!dateValue) return false;
  const birth = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return false;
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) age--;
  return age >= 18;
}
function showGuestSignupError(message) {
  const error = $('#guestSignupError');
  error.textContent = t(message);
  error.hidden = false;
}
function toggleGuestSignup(show) {
  $('#loginForm').hidden = show;
  $('#guestSignupForm').hidden = !show;
  $('#loginModalTitle').textContent = t(show ? 'guestSignup.title' : 'login.title');
  if (!show) $('#guestSignupError').hidden = true;
}
function openGuestLoginModal() {
  toggleGuestSignup(false);
  openModal('#loginModal');
}
async function submitGuestSignup(e) {
  e.preventDefault();
  const name = $('#guestSignupName').value.trim();
  const email = $('#guestSignupEmail').value.trim().toLowerCase();
  const phone = $('#guestSignupPhone').value.trim();
  const dob = $('#guestSignupDob').value;
  const password = $('#guestSignupPassword').value;
  const confirmed = $('#guestSignupAgeConfirm').checked;
  $('#guestSignupError').hidden = true;
  if (name.length < 3) { showGuestSignupError('guestSignup.nameRequired'); return; }
  if (!isEmail(email)) { showGuestSignupError('validation.email'); return; }
  if (!isPhone(phone)) { showGuestSignupError('guestSignup.phoneRequired'); return; }
  if (!dob) { showGuestSignupError('guestSignup.dobRequired'); return; }
  if (!isAdult(dob)) { showGuestSignupError('guestSignup.ageRequired'); return; }
  if (!confirmed) { showGuestSignupError('guestSignup.ageConfirmRequired'); return; }
  if (password.length < 6) { showGuestSignupError('validation.password'); return; }
  const users = loadUsers();
  if (users[email]) { showGuestSignupError('guestSignup.accountExists'); return; }
  let passwordHash;
  try { passwordHash = await hashPassword(password); }
  catch (e) { showGuestSignupError('auth.storageError'); return; }
  const profiles = loadGuestProfiles();
  profiles[email] = { name, email, phone, dateOfBirth: dob, createdAt: new Date().toISOString() };
  if (!saveGuestProfiles(profiles)) { showGuestSignupError('auth.storageError'); return; }
  users[email] = passwordHash;
  if (!saveUsers(users)) {
    delete profiles[email];
    saveGuestProfiles(profiles);
    showGuestSignupError('auth.storageError');
    return;
  }
  if (!saveAuthEmail('user', email)) { showGuestSignupError('auth.storageError'); return; }
  $('#guestSignupForm').reset();
  toggleGuestSignup(false);
  closeModal('#loginModal');
  syncAuthUI();
  toast(t('guestSignup.created'), 'success');
}
function getAuthEmail(role) {
  try {
    if (role === 'user') {
      const session = readUserSession();
      if (session.signedIn && session.email) return session.email.trim().toLowerCase();
    }
    return (localStorage.getItem(AUTH_KEYS[role]) || '').trim().toLowerCase();
  } catch (e) { return '' }
}
function pendingLocalPartner(email) {
  if (email === DEMO_PARTNER_ACCOUNTS[0].email) return null;
  const fromState = state.partners.find(partner =>
    String(partner?.status || '').toLowerCase() === 'pending'
    && String(partner.email || '').trim().toLowerCase() === email
    && (partner.role === 'partner' || partner.demo === true));
  if (fromState) return fromState;
  try {
    const saved = JSON.parse(localStorage.getItem(KEYS.partners) || '[]');
    return Array.isArray(saved)
      ? saved.find(partner =>
        String(partner?.status || '').toLowerCase() === 'pending'
        && String(partner.email || '').trim().toLowerCase() === email
        && (partner.role === 'partner' || partner.demo === true))
      : null;
  } catch (e) {
    return null;
  }
}
function isGuest() { return !isUser() && !isPartner() && !isAdmin() }
function isUser() { return !!getAuthEmail('user') }
function isPartner() { return !!getAuthEmail('partner') }
function isAdmin() { return !!getAuthEmail('admin') }
function currentRole() { return isAdmin() ? 'admin' : isPartner() ? 'partner' : isUser() ? 'user' : 'guest' }
function hasPartnerAccess() { return isPartner() || isAdmin() }
function saveAuthEmail(role, email) {
  try {
    localStorage.setItem(AUTH_KEYS[role], email);
    if (role === 'user') saveUserSession(email);
    Object.keys(AUTH_KEYS).filter(otherRole => otherRole !== role).forEach(otherRole => localStorage.removeItem(AUTH_KEYS[otherRole]));
    return true;
  } catch (e) { toast(t('toast.storage'), 'error'); return false }
}
function clearAuthEmail(role) {
  try {
    localStorage.removeItem(AUTH_KEYS[role]);
    if (role === 'user') localStorage.removeItem(KEYS.session);
    return true;
  } catch (e) { toast(t('toast.storage'), 'error'); return false }
}
function profileInitials(email) {
  const local = String(email || '').split('@')[0].replace(/[^a-z0-9]/gi, ' ').trim();
  if (!local) return 'P';
  const words = local.split(/\s+/).filter(Boolean);
  return words.length > 1 ? `${words[0][0]}${words[1][0]}`.toUpperCase() : words[0][0].toUpperCase();
}
function renderProfileMenu(email) {
  const session = readUserSession();
  const photo = session.profilePhoto || '';
  const initial = profileInitials(email);
  $('#profileEmail').textContent = email;
  $('#profileAvatarInitial').textContent = initial;
  $('#profileAvatarInitial').hidden = !!photo;
  $('#profileAvatarImage').hidden = !photo;
  if (photo) $('#profileAvatarImage').src = photo;
  else $('#profileAvatarImage').removeAttribute('src');
  $('#profileAvatar').setAttribute('aria-label', email);
  closeProfileDropdown();
}
function closeProfileDropdown() {
  $('#profileDropdown').hidden = true;
  $('#profileAvatar').setAttribute('aria-expanded', 'false');
}
function closeAdminDropdown() {
  $('#adminDropdown').hidden = true;
  $('#adminBadge').setAttribute('aria-expanded', 'false');
}
function closePartnerDropdown() {
  $('#partnerDropdown').hidden = true;
  $('#partnerBadge').setAttribute('aria-expanded', 'false');
}
function saveProfilePhoto(dataUrl) {
  const email = getAuthEmail('user');
  if (!email) return false;
  try {
    saveUserSession(email, dataUrl);
    syncAuthUI();
    return true;
  } catch (e) {
    toast(t('toast.storage'), 'error');
    return false;
  }
}
function syncAuthUI() {
  const role = currentRole(), email = role === 'guest' ? '' : getAuthEmail(role);
  $('#siteHeader').classList.toggle('is-authenticated', role !== 'guest');
  $('#loginOpen').hidden = role !== 'guest';
  $('#profileMenu').hidden = role !== 'user';
  $('#adminMenu').hidden = role !== 'admin';
  $('#partnerMenu').hidden = role !== 'partner';
  $('#partnerEmail').textContent = role === 'partner' ? email : '';
  $('#partnerBadgeName').textContent = role === 'partner' ? partnerIdentityName(email) : '';
  $('#partnerBadge').setAttribute('aria-label', role === 'partner' ? `${t('role.signedInAs')} ${t('role.partner')} ${email}` : '');
  $('#adminEmail').textContent = role === 'admin' ? email : '';
  $('#adminBadge').setAttribute('aria-label', role === 'admin' ? `${t('role.signedInAs')} ${t('role.admin')} ${email}` : '');
  if (role !== 'admin') closeAdminDropdown();
  if (role !== 'partner') closePartnerDropdown();
  if (role === 'user') renderProfileMenu(email);
  $$('[data-role-nav]').forEach(link => { link.hidden = !link.dataset.roleNav.split(/\s+/).includes(role) });
  $('#partnerNavBadge').hidden = !isPartner();
  $('#adminNavBadge').hidden = !isAdmin();
  $('#partnerLoginGate').hidden = hasPartnerAccess();
  $('#partnerContent').hidden = !hasPartnerAccess();
  if ($('#partnerPasswordSection')) $('#partnerPasswordSection').hidden = !isPartner();
  $('#adminLoginGate').hidden = isAdmin();
  $('#adminContent').hidden = !isAdmin();
  renderFavorites();
  if (state.detailHotelId) renderHotelDetail(state.detailHotelId);
  syncReviewAccess();
  renderAdmin();
}
function showAuthError(error, message) {
  error.textContent = t(message);
  error.hidden = false;
}
function fillDemoRole(role) {
  const account = role === 'partner' ? DEMO_PARTNER_ACCOUNTS[0] : role === 'admin' ? DEMO_ADMIN : null;
  const form = role === 'partner' ? $('#partnerLoginGate form') : role === 'admin' ? $('#adminLoginGate form') : null;
  if (!account || !form) return;
  form.elements.email.value = account.email;
  form.elements.password.value = account.password;
  const error = form.querySelector('[data-auth-error]');
  error.hidden = true;
}
async function submitAuthForm(form) {
  let role = form.dataset.authRole;
  const emailInput = form.elements.email;
  const email = emailInput.value.trim().toLowerCase();
  const error = form.querySelector('[data-auth-error]');
  const password = form.elements.password ? form.elements.password.value : '';
  let valid = false;
  if (role === 'user') {
    if (!isEmail(email)) { showAuthError(error, 'validation.email'); return }
    if (password.length < 6) { showAuthError(error, 'validation.password'); return }
    let passwordHash;
    try {
      passwordHash = await hashPassword(password);
    } catch (e) {
      showAuthError(error, 'auth.storageError');
      return;
    }
    const users = loadUsers();
    if (users[email] && users[email] !== passwordHash) {
      showAuthError(error, 'login.wrongPassword');
      return;
    }
    if (!users[email]) { showAuthError(error, 'login.accountNotFound'); return; }
    if (!saveAuthEmail(role, email)) { showAuthError(error, 'auth.storageError'); return }
    safeSetEmail(email);
    valid = true;
  } else if (role === 'partner') {
    if ($('#partnerLoginNotice')) $('#partnerLoginNotice').hidden = true;
    if (pendingLocalPartner(email)) {
      showAuthError(error, 'login.pendingApproval');
      return;
    }
    let apiUser = null;
    if (API.isOnline()) {
      try {
        const result = await API.authLogin({ email, password });
        apiUser = result.user;
        API.setToken(result.token);
      } catch (apiError) {
        if (apiError.status === 403) {
          showAuthError(error, 'login.pendingApproval');
          return;
        }
        if (apiError.status !== 401) {
          showAuthError(error, 'toast.bookingFailed');
          return;
        }
      }
    }
    if (apiUser) {
      role = apiUser.role;
      if (role !== 'partner') { showAuthError(error, 'login.wrongCredentials'); return }
      if (!saveAuthEmail('partner', apiUser.email)) { showAuthError(error, 'auth.storageError'); return }
      saveApiUser(apiUser);
      valid = true;
    } else {
      const savedForEmail = state.partners.find(partner =>
        (partner.role === 'partner' || partner.demo === true)
        && String(partner.email || '').trim().toLowerCase() === email);
      if (savedForEmail && String(savedForEmail.status || '').toLowerCase() === 'pending') {
        showAuthError(error, 'login.pendingApproval');
        return;
      }
      const defaultPartner = !savedForEmail
        ? DEMO_PARTNER_ACCOUNTS.find(account => account.email === email && account.password === password)
        : null;
      const savedPartner = savedForEmail && String(savedForEmail.password || '') === password ? savedForEmail : null;
      if (!defaultPartner && !savedPartner) { showAuthError(error, 'login.wrongCredentials'); return }
      if (!saveAuthEmail(role, email)) { showAuthError(error, 'auth.storageError'); return }
      valid = true;
    }
  } else if (role === 'admin') {
    let apiUser = null;
    if (API.isOnline()) {
      try {
        const result = await API.authLogin({ email, password });
        apiUser = result.user;
        API.setToken(result.token);
      } catch (apiError) {
        if (apiError.status !== 401) { showAuthError(error, 'toast.bookingFailed'); return }
      }
    }
    if (apiUser) {
      role = apiUser.role;
      if (role !== 'admin') { showAuthError(error, 'login.wrongCredentials'); return }
      if (!saveAuthEmail('admin', apiUser.email)) { showAuthError(error, 'auth.storageError'); return }
      saveApiUser(apiUser);
      valid = true;
    } else {
      if (email !== DEMO_ADMIN.email || password !== DEMO_ADMIN.password) { showAuthError(error, 'login.wrongCredentials'); return }
      if (!saveAuthEmail(role, email)) { showAuthError(error, 'auth.storageError'); return }
      valid = true;
    }
  }
  if (!valid) {
    error.textContent = t('login.wrongCredentials');
    error.hidden = false;
    return;
  }
  error.hidden = true;
  form.reset();
  syncAuthUI();
  if (role === 'user') {
    $('#myEmail').value = email;
    renderMyBookings();
  }
  if (form.id === 'loginForm') closeModal('#loginModal');
  toast(`${t('login.signedInAs')} ${email}`, 'success');
  if (role === 'partner') navigate('partner');
  if (role === 'admin') navigate('admin');
}
function logoutRole(role) {
  if (role === 'current') role = currentRole();
  if (!AUTH_KEYS[role]) return;
  if (!clearAuthEmail(role)) return;
  API.clearToken();
  try { localStorage.removeItem('khmerstay_api_user') } catch (e) { }
  if (role === 'user' || !isUser()) {
    $('#myEmail').value = isUser() ? getAuthEmail('user') : '';
    renderMyBookings();
  }
  syncAuthUI();
  if (role === 'admin') navigate('admin');
}
function provinceById(id) { return state.provinces.find(p => p.id === id) }
function provinceNameFor(id, fallback = '') { const p = provinceById(id); return p ? (state.lang === 'km' ? p.nameKh : p.nameEn) : fallback }
function hotelById(id) { return publicPartnerHotels().find(h => h.id === id) }
function roomById(id) { return publicPartnerRooms().find(r => r.id === id) }
function uniqueBookingId() { const code = String(Math.floor(1000 + Math.random() * 9000)); return state.bookings.some(b => b.id === `BK-${new Date().getFullYear()}-${code}`) ? uniqueBookingId() : `BK-${new Date().getFullYear()}-${code}` }
function hasConflict(roomId, checkIn, checkOut, ignoreId) { return state.bookings.some(b => b.roomId === roomId && b.status === 'confirmed' && b.id !== ignoreId && b.checkIn < checkOut && checkIn < b.checkOut) }

// === Navigation ===
const PAGES = ['home', 'provinces', 'hotels', 'favorites', 'booking', 'my', 'partner', 'partner-properties', 'partner-bookings', 'admin', 'admin-bookings', 'admin-hotels', 'admin-rooms'];
const ROUTES = {
  'partner-properties': { page: 'partner', panel: 'properties' },
  'partner-bookings': { page: 'partner', panel: 'bookings' },
  'admin-bookings': { page: 'admin', panel: 'bookings' },
  'admin-hotels': { page: 'admin', panel: 'hotels' },
  'admin-rooms': { page: 'admin', panel: 'rooms' }
};
function showPage(name) {
  const route = ROUTES[name] || { page: name, panel: name === 'partner' ? 'dashboard' : 'overview' };
  const page = route.page;
  $$('.page').forEach(p => p.classList.toggle('is-active', p.id === `page-${page}`));
  $$('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.route ? a.dataset.route === name : a.dataset.page === page));
  $('#partnerLoginGate').hidden = hasPartnerAccess();
  $('#partnerContent').hidden = !hasPartnerAccess();
  if ($('#partnerPasswordSection')) $('#partnerPasswordSection').hidden = !isPartner();
  $('#adminLoginGate').hidden = isAdmin();
  $('#adminContent').hidden = !isAdmin();
  $$('[data-partner-panel]').forEach(panel => { panel.hidden = panel.dataset.partnerPanel !== (route.panel || 'dashboard') });
  $$('[data-admin-panel]').forEach(panel => { panel.hidden = panel.dataset.adminPanel !== (route.panel || 'overview') });
  closeNav();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'provinces') renderProvinces();
  if (page === 'hotels') renderHotels();
  if (page === 'favorites') renderFavorites();
  if (page === 'booking') renderSummary();
  if (page === 'my') {
    $('#myEmail').value = isUser() ? getAuthEmail('user') : safeGetEmail();
    renderMyBookings();
  }
  if (page === 'admin') renderAdmin();
  if (page === 'partner') {
    if (route.panel === 'properties') renderPartnerProperties();
    if (route.panel === 'bookings') renderPartnerBookings();
  }
}
function navigate(name) { if (location.hash === `#${name}`) showPage(name); else location.hash = name }
function handleHash() { const name = (location.hash || '#home').replace('#', ''); showPage(PAGES.includes(name) ? name : 'home') }
function closeNav() { $('#mainNav').classList.remove('is-open'); $('#navToggle').setAttribute('aria-expanded', 'false') }
function initDateInputs() { const today = todayISO();[['#searchCheckIn', '#searchCheckOut'], ['#bookingCheckIn', '#bookingCheckOut'], ['#editCheckIn', '#editCheckOut']].forEach(([a, b]) => { const x = $(a), y = $(b); if (!x || !y) return; x.min = today; y.min = addDaysISO(today, 1); x.addEventListener('change', () => { y.min = addDaysISO(x.value || today, 1); if (y.value && y.value <= x.value) y.value = ''; if (a === '#bookingCheckIn') renderSummary() }); y.addEventListener('change', () => { if (a === '#bookingCheckIn') renderSummary() }) }) }
function init() { loadData(); populateSelects(); setLanguage(state.lang); initDateInputs(); initPriceFilter(); renderPopular(); renderHomeHotels(); renderProvinces(); renderHotels(); populateRoomSelects(); $('#myEmail').value = isUser() ? getAuthEmail('user') : safeGetEmail(); syncAuthUI(); $('#year').textContent = new Date().getFullYear(); handleHash(); window.addEventListener('hashchange', handleHash); window.addEventListener('scroll', () => $('#siteHeader').classList.toggle('scrolled', window.scrollY > 8), { passive: true }) }

// === Hero Slideshow ===
let heroTimer = null;
let heroIndex = 0;
let heroPaused = false;

function setHeroSlide(index) {
  const slides = $$('.hero-slide');
  const dots = $$('.hero-dot');
  if (!slides.length) return;
  heroIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('is-active', i === heroIndex));
  dots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === heroIndex);
    dot.setAttribute('aria-current', i === heroIndex ? 'true' : 'false');
  });
}

function startHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    if (!heroPaused) setHeroSlide(heroIndex + 1);
  }, 5000);
}

function initHeroSlideshow() {
  const slides = $('#heroSlides');
  const controls = $('#heroControls');
  if (!slides || !controls) return;
  slides.innerHTML = HERO_SLIDES.map((slide, i) =>
    `<div class="hero-slide ${i === 0 ? 'is-active' : ''}" style="background-image:url('${escapeHtml(slide.url)}')" role="img" aria-label="${escapeHtml(slide.alt)}"></div>`
  ).join('');
  controls.innerHTML = HERO_SLIDES.map((slide, i) =>
    `<button class="hero-dot ${i === 0 ? 'is-active' : ''}" type="button" data-hero-slide="${i}" aria-label="${escapeHtml(slide.alt)}" aria-current="${i === 0 ? 'true' : 'false'}"></button>`
  ).join('');
  controls.addEventListener('mouseenter', () => { heroPaused = true; });
  controls.addEventListener('mouseleave', () => { heroPaused = false; });
  controls.addEventListener('focusin', () => { heroPaused = true; });
  controls.addEventListener('focusout', () => { heroPaused = false; });
  controls.addEventListener('click', event => {
    const dot = event.target.closest('[data-hero-slide]');
    if (!dot) return;
    setHeroSlide(Number(dot.dataset.heroSlide));
    startHeroTimer();
  });
  setHeroSlide(0);
  startHeroTimer();
}

// === Provinces ===
function provinceCard(p, popular = false) {
  const count = publicPartnerHotels().filter(h => h.provinceId === p.id).length;
  const media = p.image
    ? `<img class="province-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.nameEn)}" loading="lazy" decoding="async" data-province-photo data-emoji="${escapeHtml(p.emoji)}" onload="handleImageQuality(this)" onerror="this.onerror=null;this.src='./images/koh-kong-rainforest-bay-resort.png'">`
    : `<span class="province-emoji"><img src="images/icons/province.svg" alt="" aria-hidden="true"></span>`;
  const primaryName = state.lang === 'km' ? p.nameKh : p.nameEn;
  return `<article class="province-card" tabindex="0" role="button" data-province="${p.id}" aria-label="${state.lang === 'km' ? 'មើលសណ្ឋាគារនៅ' : 'View hotels in'} ${escapeHtml(primaryName)}">${media}<span class="region-badge region-${p.region}">${t(`regions.${p.region}`)}</span><h3>${escapeHtml(primaryName)}</h3><p>${escapeHtml(provinceDescription(p))}</p><p><strong>${count} ${t(count === 1 ? 'common.hotel' : 'common.hotels')}</strong></p></article>`
}
function renderPopular() { const ids = ['pp', 'si', 'ka', 'ke', 'ps', 'rk', 'ba', 'tb']; $('#popularProvinces').innerHTML = ids.map(id => provinceCard(provinceById(id))).join('').slice(0) }
function renderProvinces() { const region = state.region; const list = region === 'All' ? state.provinces : state.provinces.filter(p => p.region === region); $('#provinceGrid').innerHTML = list.map(p => provinceCard(p)).join(''); $('#provinceResultCount').textContent = t(list.length === 1 ? 'province.resultCount' : 'province.resultsCount').replace('{count}', list.length); $('#regionFilter').innerHTML = ['All', ...REGIONS].map(r => `<button type="button" class="${r === region ? 'active' : ''}" data-region="${r}">${t(`regions.${r}`)}</button>`).join('') }
function populateSelects() { const searchValue = $('#searchProvince').value, filterValue = $('#filterProvince').value, allLabel = t('filters.all'); const provinceOptions = `<option value="all">${allLabel}</option>` + state.provinces.map(p => `<option value="${p.id}">${escapeHtml(`${p.nameKh} — ${p.nameEn}`)}</option>`).join(''); $('#searchProvince').innerHTML = provinceOptions; $('#filterProvince').innerHTML = provinceOptions; if (state.provinces.some(p => p.id === searchValue) || searchValue === 'all') $('#searchProvince').value = searchValue; if (state.provinces.some(p => p.id === filterValue) || filterValue === 'all') $('#filterProvince').value = filterValue; $$('#searchGuests option').forEach((option, index) => { option.textContent = state.lang === 'km' ? `${index + 1} នាក់` : `${index + 1} ${index ? 'guests' : 'guest'}` }) }
function populatePartnerProvinceOptions() {
  const filterValue = $('#partnerProvinceFilter').value, modalValue = $('#partnerProvince').value;
  const regValue = $('#partnerRegProvince') ? $('#partnerRegProvince').value : '';
  const options = state.provinces.map(p => `<option value="${p.id}">${escapeHtml(`${p.nameKh} — ${p.nameEn}`)}</option>`).join('');
  $('#partnerProvinceFilter').innerHTML = `<option value="all">${t('partner.allProvinces')}</option>${options}`;
  $('#partnerProvince').innerHTML = `<option value="">${t('partner.selectProvince')}</option>${options}`;
  if ($('#partnerRegProvince')) $('#partnerRegProvince').innerHTML = `<option value="">${t('partner.selectProvince')}</option>${options}`;
  if (state.provinces.some(p => p.id === filterValue) || filterValue === 'all') $('#partnerProvinceFilter').value = filterValue || 'all';
  if (state.provinces.some(p => p.id === modalValue)) $('#partnerProvince').value = modalValue;
  if ($('#partnerRegProvince') && state.provinces.some(p => p.id === regValue)) $('#partnerRegProvince').value = regValue;
}

// === Hotels & Filters ===
function initPriceFilter() { const maxRoom = Math.max(...publicPartnerRooms().map(r => r.price), 100); const max = Math.ceil(maxRoom / 10) * 10; const input = $('#filterPrice'); input.max = max; input.value = Math.min(state.filters.maxPrice, max); $('#filterMinPrice').max = max; $('#filterMinPrice').value = state.filters.minPrice; state.filters.maxPrice = Number(input.value); updatePriceSlider() }
function updatePriceSlider() { const max = Number($('#filterPrice').value), min = Number($('#filterMinPrice').value); $('#priceLabel').textContent = `${money(min)}–${money(max)}` }
function availableRoomForHotel(h) { const search = state.search; return publicPartnerRooms().filter(r => r.hotelId === h.id && (state.filters.type === 'all' || r.type === state.filters.type) && r.price >= state.filters.minPrice && r.price <= state.filters.maxPrice && (!search || (r.capacity >= Number(search.guests) && !hasConflict(r.id, search.checkIn, search.checkOut)))).sort((a, b) => a.price - b.price)[0] }
function getFilteredHotels() { let list = publicPartnerHotels().filter(h => { if (h.status !== 'approved') return false; if (state.filters.provinceId !== 'all' && h.provinceId !== state.filters.provinceId) return false; if (state.filters.star === '4up' ? h.starRating < 4 : state.filters.star !== 'all' && h.starRating !== Number(state.filters.star)) return false; return h.publicPartner || !!availableRoomForHotel(h) }); const price = h => availableRoomForHotel(h)?.price || h.priceFrom; const reviewCount = h => reviewsFor(h.id).length; return list.sort((a, b) => state.filters.sort === 'price-high' ? price(b) - price(a) : state.filters.sort === 'stars' ? b.starRating - a.starRating : state.filters.sort === 'reviews' ? reviewCount(b) - reviewCount(a) : price(a) - price(b)) }
function reviewsFor(hotelId) { return state.reviews.filter(r => r.hotelId === hotelId) }
function reviewStats(hotelId) { const reviews = reviewsFor(hotelId); return { count: reviews.length, average: reviews.length ? reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length : 0 } }
function favoriteButton(hotelId, room = false) { const saved = state.favorites.includes(hotelId); return `<button class="favorite-btn ${saved ? 'is-favorite' : ''}" type="button" data-favorite="${escapeHtml(hotelId)}" aria-label="${t(saved ? 'favorite.remove' : 'favorite.add')}" aria-pressed="${saved}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>${room ? ` <span class="sr-only">${t('favorite.add')}</span>` : ''}</button>` }
function hotelCard(h, surface = 'hotels') {
  const p = provinceById(h.provinceId);
  const room = availableRoomForHotel(h) || publicPartnerRooms().filter(r => r.hotelId === h.id).sort((a, b) => a.price - b.price)[0];
  const stats = reviewStats(h.id), rating = stats.count ? stats.average.toFixed(1) : h.starRating.toFixed(1);
  const price = room ? room.price : h.priceFrom;
  const provinceLabel = escapeHtml(state.lang === 'km' ? p.nameKh : p.nameEn);
  return `<article class="hotel-card" data-hotel-id="${escapeHtml(h.id)}" data-hotel-surface="${surface}"><div class="hotel-banner grad-${p.region.toLowerCase()}"><img src="${hotelPhotoUrl(h.id, 'cover')}" alt="${escapeHtml(h.name)} — ${provinceLabel}" loading="lazy" decoding="async" data-hotel-photo data-fallback-emoji="./images/icons/visual.svg" onload="handleImageQuality(this)" onerror="this.onerror=null;this.src='./images/koh-kong-rainforest-bay-resort.png'">${favoriteButton(h.id)}</div><div class="hotel-body"><div class="hotel-card-heading"><h3>${escapeHtml(h.name)}</h3><span class="hotel-rating-pill" aria-label="${h.starRating} stars, ${rating} ${t('hotel.reviews')}">★ ${rating}</span></div><span class="hotel-location-line"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.5" fill="currentColor"/></svg>${provinceLabel}</span>${h.landmarkDistance ? `<span class="hotel-landmark-line"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9" r="2.2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>${escapeHtml(h.landmarkDistance)}</span>` : ''}<p class="hotel-description">${escapeHtml(hotelDescription(h))}</p><div class="hotel-foot"><span class="hotel-pay-badge">${t('hotel.payAtHotel')}</span><div class="hotel-price"><div class="hotel-price-primary"><strong>${formatPrice(price)}</strong><span>${t('hotel.night')}</span></div></div></div></div></article>`;
}
function renderNotice() { const n = $('#roomsNotice'); if (!state.search) { n.hidden = true; n.innerHTML = ''; return } const province = provinceById(state.search.provinceId); n.hidden = false; n.innerHTML = `${t('form.province')}: <strong>${state.search.provinceId === 'all' ? t('filters.all') : escapeHtml(state.lang === 'km' ? province?.nameKh : province?.nameEn) || t('filters.all')}</strong> · ${formatDate(state.search.checkIn)} → ${formatDate(state.search.checkOut)} · ${state.search.guests} ${t('common.guests')} <button class="btn btn-sm btn-ghost" type="button" data-clear-search style="margin-left:.5rem">${state.lang === 'km' ? 'សម្អាតការស្វែងរក' : 'Clear search'}</button>` }
function renderExpandedHotelCard(surface) {
  if (!state.detailHotelId || state.detailSurface !== surface) return;
  const card = $$('.hotel-card').find(item => item.dataset.hotelId === state.detailHotelId && item.dataset.hotelSurface === surface);
  if (!card) {
    closeHotelDetail();
    return;
  }
  renderHotelDetail(state.detailHotelId);
}
function renderHotels() { renderNotice(); const list = getFilteredHotels(); $('#hotelsGrid').innerHTML = list.map(h => hotelCard(h, 'hotels')).join(''); $('#hotelsGrid').hidden = list.length === 0; $('#hotelResultCount').textContent = t(list.length === 1 ? 'hotel.resultCount' : 'hotel.resultsCount').replace('{count}', list.length); $('#hotelsEmpty').hidden = list.length > 0; renderExpandedHotelCard('hotels'); syncReviewAccess() }
function resetHotelFilters(provinceId = 'all') {
  if (typeof provinceId !== 'string') provinceId = 'all';
  state.search = null;
  state.filters = { provinceId, star: 'all', type: 'all', minPrice: 0, maxPrice: Number($('#filterPrice').max), sort: 'price-low' };
  $('#filterProvince').value = provinceId;
  $('#filterStar').value = 'all';
  $('#filterType').value = 'all';
  $('#filterSort').value = 'price-low';
  $('#filterMinPrice').value = 0;
  $('#filterPrice').value = $('#filterPrice').max;
  $('#searchProvince').value = 'all';
  $('#searchCheckIn').value = '';
  $('#searchCheckOut').value = '';
  updatePriceSlider();
  renderHotels();
}
function renderFavorites() {
  const guest = isGuest(), grid = $('#favoritesGrid'), guestGate = $('#favoritesGuestGate'), empty = $('#favoritesEmpty');
  guestGate.hidden = !guest;
  grid.hidden = guest;
  if (guest) {
    if (state.detailSurface === 'favorites') {
      closeHotelDetail();
    }
    grid.innerHTML = '';
    empty.hidden = true;
    return;
  }
  const hotels = state.favorites.map(hotelById).filter(Boolean);
  grid.innerHTML = hotels.map(h => hotelCard(h, 'favorites')).join('');
  renderExpandedHotelCard('favorites');
  empty.hidden = hotels.length > 0;
}
function renderHomeHotels() { const hotels = publicPartnerHotels().filter(h => h.status === 'approved'); $('#trendingHotels').innerHTML = hotels.slice().sort((a, b) => reviewStats(b.id).average - reviewStats(a.id).average).slice(0, 3).map(h => hotelCard(h, 'trending')).join(''); $('#newHotels').innerHTML = hotels.slice(-3).reverse().map(h => hotelCard(h, 'new')).join(''); renderExpandedHotelCard('trending'); renderExpandedHotelCard('new') }
function roomCard(r) {
  const h = hotelById(r.hotelId), p = provinceById(r.provinceId), title = `#${r.roomNumber || '—'} · ${r.name}`;
  const provinceName = p ? (state.lang === 'km' ? p.nameKh : p.nameEn) : '';
  const amenities = Array.isArray(r.amenities) ? r.amenities : [];
  return `<article class="room-card"><div class="room-media"><button class="room-photo-button" type="button" data-room-details="${escapeHtml(r.id)}" aria-label="${escapeHtml(t('room.viewDetails'))}: ${escapeHtml(title)}"><img src="${escapeHtml(roomPhotoUrl(r))}" alt="" loading="lazy" decoding="async" data-hotel-photo data-fallback-emoji="./images/icons/visual.svg" onload="handleImageQuality(this)" onerror="this.onerror=null;this.src='./images/koh-kong-rainforest-bay-resort.png'"></button><span class="room-type-badge">${escapeHtml(roomTypeLabel(r.type))}</span>${h ? favoriteButton(h.id, true) : ''}</div><div class="room-body"><h3><button class="room-title-toggle" type="button" data-room-title-toggle aria-expanded="false" aria-label="${escapeHtml(title)}"><span>${escapeHtml(title)}</span></button></h3><p class="hotel-location">${escapeHtml(h?.name || '')}${provinceName ? ` · ${escapeHtml(provinceName)}` : ''}</p><div class="amenities">${amenities.map(a => `<li>${escapeHtml(amenityLabel(a))}</li>`).join('')}</div><div class="room-foot"><div class="room-price"><div class="room-price-primary"><strong>${formatPrice(r.price)}</strong><span>${t('hotel.night')}</span></div></div><button class="btn btn-gold room-book-btn btn-sm" type="button" data-book="${escapeHtml(r.id)}">${t('hotel.bookNow')}</button></div></div></article>`;
}
function roomAmenityIcon(amenity) {
  const label = escapeHtml(amenityLabel(amenity));
  const normalized = String(amenity).toLowerCase();
  const icon = /wi-?fi|internet/.test(normalized)
    ? '<path d="M3 9a14 14 0 0 1 18 0M6.5 12.5a9 9 0 0 1 11 0M10 16a3.5 3.5 0 0 1 4 0M12 20h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    : /breakfast|meal|dining|food/.test(normalized)
      ? '<path d="M4 11h16a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7ZM7 7v2m4-4v4m4-2v2M5 21h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
      : /view|scenery|garden|river|sea|ocean|city|mountain|beach/.test(normalized)
        ? '<path d="m3 18 6-7 4 4 3-5 5 8H3Zm3-11h.01M5 21h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
        : /pool|jacuzzi/.test(normalized)
          ? '<path d="M4 15c1.2 0 1.2 1 2.4 1s1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1M4 19c1.2 0 1.2 1 2.4 1s1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1 1.2 1 2.4 1 1.2-1 2.4-1M7 11V5h5v6m0-3h5v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
          : '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>';
  return `<li class="room-amenity-icon" role="img" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></li>`;
}
function openRoomDetails(roomId) {
  const room = roomById(roomId);
  if (!room) return;
  const hotel = hotelById(room.hotelId);
  if (!hotel) return;
  const province = provinceById(room.provinceId || hotel.provinceId);
  const provinceName = province ? (state.lang === 'km' ? province.nameKh : province.nameEn) : '';
  const title = `#${room.roomNumber || '—'} · ${room.name}`;
  const amenities = Array.isArray(room.amenities) ? room.amenities : [];
  const capacity = Number(room.capacity) || 1;
  const roomPriceLabel = t('common.roomPrice').replace(/\s*\(USD\)/i, '');
  const description = roomDescription(room, hotel);
  $('#roomDetailContent').innerHTML = `
    <div class="room-detail-hero">
      <img class="room-detail-photo" src="${escapeHtml(roomPhotoUrl(room))}" alt="${escapeHtml(room.name)}" onerror="this.onerror=null;this.src='./images/koh-kong-rainforest-bay-resort.png'">
      <button class="room-detail-close btn btn-ghost" type="button" data-close-modal aria-label="${escapeHtml(t('common.close'))}">×</button>
    </div>
    <div class="room-detail-content">
      <p class="eyebrow navy">${escapeHtml(hotel.name)}</p>
      <h2 id="roomDetailTitle">${escapeHtml(title)}</h2>
      <p class="hotel-location">${escapeHtml(provinceName)}</p>
      <span class="room-type-badge room-detail-type">${escapeHtml(roomTypeLabel(room.type))}</span>
      ${amenities.length ? `<ul class="room-amenity-icons" aria-label="${escapeHtml(t('common.amenities'))}">${amenities.map(roomAmenityIcon).join('')}</ul>` : ''}
      <dl class="room-detail-facts">
        <div><dt>${t('common.capacity')}</dt><dd>${capacity} ${escapeHtml(t(capacity === 1 ? 'guest.one' : 'guest.many'))}</dd></div>
        <div><dt>${escapeHtml(roomPriceLabel)}</dt><dd>${formatPrice(room.price)} ${escapeHtml(t('hotel.night'))}</dd></div>
      </dl>
      <section class="room-detail-description">
        <h3>${escapeHtml(t('room.descriptionTitle'))}</h3>
        <p>${escapeHtml(description)}</p>
      </section>
      <div class="room-detail-actions"><button class="btn btn-gold" type="button" data-book="${escapeHtml(room.id)}">${t('hotel.bookNow')}</button></div>
    </div>`;
  openModal('#roomDetailModal');
}
function renderHotelDetail(id, target) {
  const h = hotelById(id);
  if (!h) return;
  const card = $$('.hotel-card').find(item => item.dataset.hotelId === id && item.dataset.hotelSurface === state.detailSurface);
  const detail = target || $('#hotelDetailContent');
  if (!detail) return;
  const p = provinceById(h.provinceId), reviews = reviewsFor(id), stats = reviewStats(id);
  const inventory = publicPartnerRooms().filter(r => r.hotelId === id);
  const rooms = inventory.filter(r => (!state.search || (r.capacity >= state.search.guests && !hasConflict(r.id, state.search.checkIn, state.search.checkOut))) && (state.filters.type === 'all' || r.type === state.filters.type) && r.price >= state.filters.minPrice && r.price <= state.filters.maxPrice);
  const amenities = [...new Set(inventory.flatMap(r => Array.isArray(r.amenities) ? r.amenities : []))].slice(0, 8);
  const breakdown = ['Cleanliness', 'Location', 'Service', 'Value'];
  const averages = breakdown.map((label, i) => ({ label, score: reviews.length ? reviews.reduce((n, r) => n + Number(r.breakdown?.[i] || r.rating), 0) / reviews.length : 0 }));
  const rating = stats.count ? stats.average.toFixed(1) : h.starRating.toFixed(1);
  const count = t('hotel.roomsAvailable').replace('{count}', String(rooms.length));
  const photo = escapeHtml(hotelPhotoUrl(id, 'cover'));
  const checkInTime = escapeHtml(h.checkInTime || '14:00');
  const checkOutTime = escapeHtml(h.checkOutTime || '12:00');
  const provinceLabel = escapeHtml(state.lang === 'km' ? p.nameKh : p.nameEn);
  const candidateMapQuery = String(h.mapQuery || '').trim();
  const isBareCoordinateQuery = /^-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?$/.test(candidateMapQuery);
  const mapQuery = candidateMapQuery && !isBareCoordinateQuery
    ? candidateMapQuery
    : (DEFAULT_HOTEL_LOCATIONS[h.id] && h.address ? `${h.address}, ${p.nameEn}, Cambodia` : `${h.name}, ${p.nameEn}, Cambodia`);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`;
  const mapOpenUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`;
  const approximateLocationNote = DEFAULT_HOTEL_LOCATIONS[h.id]
    ? `<p class="hotel-map-note">${state.lang === 'km' ? KHMER_APPROXIMATE_LOCATION_NOTE : t('hotel.locationApproximate')}</p>`
    : '';
  detail.innerHTML = `
    <article class="hotel-detail">
      <div class="hotel-detail-hero">
        <img class="hotel-detail-photo" src="${photo}" alt="${escapeHtml(h.name)}" data-fallback-emoji="./images/icons/visual.svg" onload="handleImageQuality(this)" onerror="this.onerror=null;this.src='./images/koh-kong-rainforest-bay-resort.png'">
      </div>
      <div class="hotel-detail-content">
        <header class="hotel-detail-header">
          <div>
            <p class="eyebrow navy">${provinceLabel}</p>
            <h2 id="hotelDetailTitle">${escapeHtml(h.name)}</h2>
            <div class="star-row">${'★'.repeat(h.starRating)} <span class="rating-meta">${rating} · ${stats.count} ${t('hotel.reviews')}</span></div>
            <p>${escapeHtml(hotelDescription(h))}</p>
            <p class="hotel-location">${escapeHtml(h.phone)}</p>
          </div>
          <button class="btn btn-ghost hotel-detail-close" type="button" data-close-detail aria-label="${escapeHtml(t('hotel.close'))}">${t('hotel.close')}</button>
        </header>
        <div class="hotel-detail-stay-info">
          <div><span>${t('hotel.checkIn')}</span><strong>${checkInTime}</strong></div>
          <div><span>${t('hotel.checkOut')}</span><strong>${checkOutTime}</strong></div>
        </div>
        <section class="hotel-map-card" aria-labelledby="hotelLocationTitle">
          <div class="hotel-map-heading">
            <div><h3 id="hotelLocationTitle">${t('hotel.location')}</h3><p class="hotel-map-address">${escapeHtml(h.address || `${p.nameEn}, Cambodia`)}</p>${h.landmarkDistance ? `<p class="hotel-map-distance">${escapeHtml(h.landmarkDistance)}</p>` : ''}</div>
            <a class="btn btn-gold hotel-map-link" href="${escapeHtml(mapOpenUrl)}" target="_blank" rel="noopener noreferrer">${t('hotel.openGoogleMaps')}</a>
          </div>
          <div class="hotel-map-body">
            <a class="hotel-map-photo-link" href="${escapeHtml(mapOpenUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t('hotel.openGoogleMaps'))}: ${escapeHtml(h.name)}">
              <img src="${photo}" alt="${escapeHtml(h.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='./images/koh-kong-rainforest-bay-resort.png'">
              <span class="hotel-map-photo-caption"><strong>${escapeHtml(h.name)}</strong><span>${t('hotel.openGoogleMaps')}</span></span>
            </a>
            <iframe class="hotel-map-frame" src="${escapeHtml(mapEmbedUrl)}" title="${escapeHtml(`${h.name} location on Google Maps`)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          </div>
          ${approximateLocationNote}
        </section>
        <section class="hotel-detail-amenities">
          <h3>${t('hotel.amenities')}</h3>
          ${amenities.length ? `<ul>${amenities.map(a => `<li>${escapeHtml(amenityLabel(a))}</li>`).join('')}</ul>` : `<p>${t('hotel.noAmenities')}</p>`}
        </section>
        <section class="hotel-detail-rooms">
          <header><h3>${t('hotel.roomOptions')}</h3><span>${count}</span></header>
          <div class="rooms-grid hotel-detail-room-grid">${rooms.map(roomCard).join('') || `<p class="empty-state">${t('hotel.noRooms')}</p>`}</div>
        </section>
        <div class="rating-breakdown">${averages.map(x => `<div><span>${t(`hotel.${x.label.toLowerCase()}`)}</span><span class="rating-track"><i style="width:${x.score * 20}%"></i></span><strong>${x.score.toFixed(1)}</strong></div>`).join('')}</div>
        <section class="reviews-section">
          <h3>${t('hotel.writeReview')}</h3>
          <form id="reviewForm" data-review-hotel="${escapeHtml(id)}" class="review-form">
            <label class="field"><span>${t('hotel.reviewName')}</span><input id="reviewName" name="name" required maxlength="60"></label>
            <label class="field"><span>${t('hotel.reviewText')}</span><textarea id="reviewText" name="text" required maxlength="600" rows="3"></textarea></label>
            <label class="field"><span>${t('hotel.reviews')}</span><select id="reviewRating" name="rating"><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option></select></label>
            <div class="field-row">${averages.map((x, i) => `<label class="field"><span>${t(`hotel.${x.label.toLowerCase()}`)}</span><select name="score${i + 1}"><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></label>`).join('')}</div>
            <button class="btn btn-navy" type="submit">${t('hotel.submitReview')}</button>
          </form>
          <div class="review-list">${reviews.slice().reverse().map(r => `<article class="review-card"><div class="star-row">${'★'.repeat(Number(r.rating))}${'☆'.repeat(5 - Number(r.rating))}</div><strong>${escapeHtml(r.name)}</strong><p>${escapeHtml(reviewText(r))}</p></article>`).join('')}</div>
        </section>
      </div>
    </article>`;
  card?.classList.add('is-expanded');
}

function closeHotelDetail() {
  $$('.hotel-card.is-expanded').forEach(card => {
    card.classList.remove('is-expanded');
  });
  state.detailHotelId = null;
  state.detailSurface = null;
  $('#hotelDetailContent').innerHTML = '';
  $('#hotelDetailContent').classList.remove('is-opening');
  if ($('#hotelDetailModal').classList.contains('is-open')) closeModal('#hotelDetailModal');
}

function hasVerifiedStay(hotelId, email = getAuthEmail('user')) {
  const normalizedEmail = email.trim().toLowerCase();
  return !!normalizedEmail && state.bookings.some(booking => String(booking.hotelId) === String(hotelId) && String(booking.email || '').trim().toLowerCase() === normalizedEmail);
}
function canReviewHotel(hotelId) { return currentRole() === 'user' && hasVerifiedStay(hotelId, getAuthEmail('user')) }
function syncReviewAccess() {
  const form = $('#hotelDetailModal.is-open #reviewForm'), section = form?.closest('.reviews-section');
  if (!form || !section) return;
  let gate = $('.review-guest-gate', section);
  const allowed = canReviewHotel(form.dataset.reviewHotel);
  form.hidden = !allowed;
  if (allowed) { if (gate) gate.remove(); return }
  if (!gate) {
    gate = document.createElement('div');
    gate.className = 'guest-empty-state review-guest-gate';
    form.after(gate);
  }
  const needsLogin = currentRole() !== 'user';
  gate.innerHTML = `<p>${escapeHtml(t(needsLogin ? 'review.guestHint' : 'review.verifiedOnly'))}</p>${needsLogin ? `<button class="btn btn-navy" type="button" data-open-login>${escapeHtml(t('review.guestButton'))}</button>` : ''}`;
}

// === Search ===
function onSearchSubmit(e) {
  e.preventDefault();
  const provinceId = $('#searchProvince').value;
  const checkIn = $('#searchCheckIn').value;
  const checkOut = $('#searchCheckOut').value;
  const guests = Number($('#searchGuests').value);
  const box = $('#searchError');
  if ((checkIn && !checkOut) || (!checkIn && checkOut)) {
    box.textContent = t('validation.searchDates');
    box.hidden = false;
    return;
  }
  if (checkIn && checkIn < todayISO()) {
    box.textContent = t('validation.past');
    box.hidden = false;
    return;
  }
  if (checkIn && checkOut <= checkIn) {
    box.textContent = t('validation.checkout');
    box.hidden = false;
    return;
  }
  box.hidden = true;
  state.search = checkIn && checkOut ? { provinceId, checkIn, checkOut, guests } : null;
  state.filters.provinceId = provinceId;
  $('#filterProvince').value = provinceId;
  if (state.search) {
    $('#bookingCheckIn').value = checkIn;
    $('#bookingCheckOut').min = addDaysISO(checkIn, 1);
    $('#bookingCheckOut').value = checkOut;
  }
  navigate('hotels');
}

// === Booking ===
function populateRoomSelects() { const current = $('#bookingRoom').value, hotels = publicPartnerHotels(), rooms = publicPartnerRooms(); let html = `<option value="">${t('booking.chooseRoom')}</option>`; hotels.forEach(h => { const hotelRooms = rooms.filter(r => r.hotelId === h.id); if (!hotelRooms.length) return; const p = provinceById(h.provinceId); html += `<optgroup label="${escapeHtml(`${h.name} — ${p?.nameKh || ''} — ${p?.nameEn || ''}`)}">${hotelRooms.map(r => `<option value="${r.id}">#${escapeHtml(r.roomNumber || '—')} · ${escapeHtml(r.name)} · ${escapeHtml(bilingualRoomType(r.type))} · ${money(r.price)}/${state.lang === 'km' ? 'យប់' : 'night'} (${t('booking.sleeps')} ${r.capacity})</option>`).join('')}</optgroup>` }); $('#bookingRoom').innerHTML = html; if (rooms.some(r => r.id === current)) $('#bookingRoom').value = current }
function fillGuestOptions(select, max, keepValue) { const previous = Number(keepValue ?? select.value) || 1, limit = Math.max(1, max); select.innerHTML = Array.from({ length: limit }, (_, i) => `<option value="${i + 1}">${i + 1} ${state.lang === 'km' ? 'នាក់' : `guest${i ? 's' : ''}`}</option>`).join(''); select.value = Math.min(previous, limit) }
function selectedRoom() { return roomById($('#bookingRoom').value) }
function updateBookingProgress() { const current = state.bookingStep; const steps = $$('#bookingProgress li'); steps.forEach((step, i) => { step.classList.toggle('is-current', i === current - 1); step.classList.toggle('is-complete', i < current - 1) }); $$('.booking-wizard-panel').forEach(panel => { const active = Number(panel.dataset.bookingStep) === current; panel.hidden = !active; panel.classList.toggle('is-active', active) }) }
function setBookingStep(step) { state.bookingStep = Math.max(1, Math.min(3, step)); updateBookingProgress(); renderSummary(); if (step > 1) $('#page-booking .booking-layout').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function bookingRoomInventory() {
  const hotelId = state.bookingHotelId || selectedRoom()?.hotelId;
  return publicPartnerRooms().filter(room => !hotelId || room.hotelId === hotelId);
}
function bookingRoomStatus(room, checkIn, checkOut) {
  if (!checkIn || !checkOut || checkOut <= checkIn) return { known: false, available: false, nextDate: '' };
  if (room.available === false) return { known: true, available: false, nextDate: '' };
  const conflicts = state.bookings.filter(booking => booking.roomId === room.id && booking.status === 'confirmed' && booking.checkIn < checkOut && checkIn < booking.checkOut);
  const nextDate = conflicts.reduce((latest, booking) => booking.checkOut > latest ? booking.checkOut : latest, '');
  return { known: true, available: !conflicts.length, nextDate };
}
function renderBookingRoomCards() {
  const container = $('#bookingRoomCards');
  if (!container) return;
  const rooms = bookingRoomInventory();
  const filterContainer = $('#bookingRoomFilters');
  const filterOptions = [
    ['all', state.lang === 'km' ? 'ទាំងអស់' : 'All'],
    ...['single', 'double', 'deluxe', 'suite', 'family'].map(type => [type, roomTypeLabel(type)])
  ];
  filterContainer.innerHTML = filterOptions.map(([value, label]) => `<button class="booking-room-filter${state.bookingRoomTypeFilter === value ? ' is-active' : ''}" type="button" data-booking-room-filter="${value}" aria-pressed="${state.bookingRoomTypeFilter === value}">${escapeHtml(label)}</button>`).join('');
  const checkIn = $('#bookingCheckIn').value, checkOut = $('#bookingCheckOut').value;
  const datesValid = !!checkIn && !!checkOut && checkOut > checkIn;
  const selectedId = $('#bookingRoom').value;
  const availableCount = rooms.filter(room => bookingRoomStatus(room, checkIn, checkOut).available).length;
  $('#bookingRoomAvailability').textContent = datesValid
    ? (availableCount ? t('booking.roomsAvailableForDates').replace('{available}', String(availableCount)).replace('{total}', String(rooms.length)) : t('booking.noRoomsForDates'))
    : t('booking.chooseDatesToSeeAvailability');
  $('#bookingRoomNotice').textContent = state.bookingRoomNotice;
  $('#bookingRoomNotice').hidden = !state.bookingRoomNotice;
  const visibleRooms = state.bookingRoomTypeFilter === 'all'
    ? rooms
    : rooms.filter(room => String(room.type || '').toLowerCase() === state.bookingRoomTypeFilter);
  container.innerHTML = visibleRooms.length ? visibleRooms.map(room => {
    const status = bookingRoomStatus(room, checkIn, checkOut);
    const selected = room.id === selectedId;
    const blocked = datesValid && !status.available;
    const disabled = !datesValid || blocked;
    const statusLabel = !datesValid ? t('booking.chooseDatesFirst') : status.available ? t('booking.available') : t('booking.booked');
    const returnLine = status.nextDate ? `<small class="booking-room-return">${escapeHtml(t('booking.availableAgain').replace('{date}', formatDate(status.nextDate)))}</small>` : '';
    return `<article class="booking-room-card${selected ? ' is-selected' : ''}${blocked ? ' is-unavailable' : ''}">
      <div class="booking-room-info"><div class="booking-room-heading"><h4>${escapeHtml(room.name)}</h4><span class="booking-room-number">#${escapeHtml(room.roomNumber || '—')}</span></div>
      <p class="booking-room-type">${escapeHtml(bilingualRoomType(room.type))}</p>
      <div class="booking-room-meta"><span class="booking-room-capacity"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm2 5a4 4 0 0 1 4 4v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>${room.capacity} ${escapeHtml(t(room.capacity === 1 ? 'guest.one' : 'guest.many'))}</span><span class="booking-room-status ${status.available && datesValid ? 'is-available' : blocked ? 'is-booked' : 'is-pending'}">${escapeHtml(statusLabel)}</span></div>${returnLine}</div>
      <div class="booking-room-action"><strong class="booking-room-price">${escapeHtml(money(room.price))}<small>${escapeHtml(t('hotel.night'))}</small></strong><button class="booking-room-choice" type="button" data-booking-room="${escapeHtml(room.id)}" aria-pressed="${selected}" ${disabled ? 'disabled' : ''}>${selected ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>${escapeHtml(t('booking.selectedRoom'))}` : escapeHtml(t('booking.selectRoom'))}</button></div>
    </article>`;
  }).join('') : `<p class="booking-room-filter-empty">${escapeHtml(t('hotel.noRooms'))}</p>`;
}
function renderSummary() {
  const r = selectedRoom();
  const h = r ? hotelById(r.hotelId) : hotelById(state.bookingHotelId);
  const p = h ? provinceById(h.provinceId) : null;
  const a = $('#bookingCheckIn').value;
  const b = $('#bookingCheckOut').value;
  const nights = a && b && b > a ? nightsBetween(a, b) : 0;
  $('#summaryRoom').textContent = r ? `#${r.roomNumber || '—'} · ${r.name} · ${roomTypeLabel(r.type)} · ${t('booking.sleeps')} ${r.capacity} ${t(r.capacity === 1 ? 'guest.one' : 'guest.many')}` : t('booking.noRoom');
  $('#summaryHotel').textContent = h ? h.name : '—';
  $('#summaryProvince').textContent = p ? (state.lang === 'km' ? p.nameKh : p.nameEn) : '—';
  $('#bookingHotel').value = h ? h.name : '';
  $('#summaryDates').textContent = a && b ? `${formatDate(a)} → ${formatDate(b)}` : t('booking.chooseDates');
  $('#summaryRate').textContent = r ? `${money(r.price)} ${t('hotel.night')}` : '—';
  $('#summaryNights').textContent = nights ? `${nights} ${state.lang === 'km' ? 'យប់' : nights === 1 ? 'night' : 'nights'}` : '—';
  $('#summaryTotal').textContent = r && nights ? money(r.price * nights) : '—';
  $('#bookingSelectedRoomName').textContent = r ? r.name : t('booking.noRoom');
  $('#bookingSelectedRoomMeta').textContent = r ? `#${r.roomNumber || '—'} · ${money(r.price)} ${t('hotel.night')}` : '';
  $('#bookingSummaryInline').innerHTML = `<div><span>${escapeHtml(t('common.hotel'))}</span><strong>${escapeHtml(h?.name || '—')}</strong></div><div><span>${escapeHtml(t('booking.dates'))}</span><strong>${escapeHtml(a && b ? `${formatDate(a)} → ${formatDate(b)}` : t('booking.chooseDates'))}</strong></div><div><span>${escapeHtml(t('booking.rate'))}</span><strong>${escapeHtml(r ? `${money(r.price)} ${t('hotel.night')}` : '—')}</strong></div><div><span>${escapeHtml(t('booking.total'))}</span><strong>${escapeHtml(r && nights ? money(r.price * nights) : '—')}</strong></div>`;
  $('#summaryCalculation').textContent = r && nights
    ? t('booking.calculation')
      .replace('{rate}', money(r.price).split(' / ')[0])
      .replace('{count}', String(nights))
      .replace('{nights}', t(nights === 1 ? 'booking.oneNight' : 'booking.manyNights'))
      .replace('{total}', money(r.price * nights).split(' / ')[0])
    : '';
  if (r) fillGuestOptions($('#bookingGuests'), r.capacity, $('#bookingGuests').value);
  $('#guestHint').textContent = r ? (state.lang === 'km' ? `អាចមានភ្ញៀវរហូតដល់ ${r.capacity} នាក់ ក្នុង ${r.name}.` : `Up to ${r.capacity} ${t(r.capacity === 1 ? 'guest.one' : 'guest.many')} in ${r.name}.`) : t('guestHint');
  updatePaymentCheckout(r, nights);
  renderBookingRoomCards();
}
function updatePaymentCheckout(r, nights) {
  if (state.bookingStep < 3) {
    if (paymentTimerInterval) clearInterval(paymentTimerInterval);
    paymentTimerInterval = null;
    state.paymentReference = null;
    return;
  }
  const valid = !!r && nights > 0;
  if (!valid) {
    $('#bookingPaymentAmount').textContent = '—';
    $('#bookingPaymentReference').textContent = '—';
    $('#bookingPaymentTimer').textContent = '--:--';
    $('#bookingPaymentStatus').textContent = t('payment.selectStay');
    if (paymentTimerInterval) clearInterval(paymentTimerInterval);
    paymentTimerInterval = null;
    state.paymentReference = null;
    return;
  }
  if (!state.paymentReference) state.paymentReference = uniqueBookingCode();
  const total = r.price * nights;
  $('#bookingPaymentAmount').textContent = money(total);
  $('#bookingPaymentReference').textContent = state.paymentReference;
  $('#bookingPaymentStatus').textContent = t('payment.waiting');
  if (!paymentTimerInterval) {
    let seconds = 15 * 60;
    const renderTimer = () => {
      const minutes = Math.floor(seconds / 60);
      const remainder = seconds % 60;
      $('#bookingPaymentTimer').textContent = `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
      if (seconds <= 0) {
        clearInterval(paymentTimerInterval);
        paymentTimerInterval = null;
        $('#bookingPaymentStatus').textContent = t('payment.expired');
      }
      seconds--;
    };
    renderTimer();
    paymentTimerInterval = setInterval(renderTimer, 1000);
  }
}
function startBooking(roomId) { const r = roomById(roomId); if (!r) return; state.bookingHotelId = r.hotelId; state.bookingStep = 1; state.bookingRoomNotice = ''; if ($('#roomDetailModal').classList.contains('is-open')) closeModal('#roomDetailModal'); if ($('#hotelDetailModal').classList.contains('is-open')) closeHotelDetail(); populateRoomSelects(); $('#bookingRoom').value = r.id; fillGuestOptions($('#bookingGuests'), r.capacity, state.search?.guests || 1); if (state.search) { $('#bookingCheckIn').value = state.search.checkIn; $('#bookingCheckOut').value = state.search.checkOut; $('#bookingCheckOut').min = addDaysISO(state.search.checkIn, 1); if (!bookingRoomStatus(r, state.search.checkIn, state.search.checkOut).available) { $('#bookingRoom').value = ''; state.bookingRoomNotice = t('booking.roomBecameUnavailable') } } renderSummary(); updateBookingProgress(); navigate('booking') }
function onRoomSelectChange() { renderSummary(); clearFieldErrors($('#bookingForm')) }
async function onBookingSubmit(e) {
  e.preventDefault();
  if (state.bookingStep !== 3) {
    if (state.bookingStep === 2) $('#bookingContinuePayment').click();
    return;
  }
  const data = { roomId: $('#bookingRoom').value, name: $('#bookingName').value, email: $('#bookingEmail').value, phone: $('#bookingPhone').value, checkIn: $('#bookingCheckIn').value, checkOut: $('#bookingCheckOut').value, guests: $('#bookingGuests').value };
  const errors = validateBooking(data);
  showErrors($('#bookingErrors'), errors, BOOKING_FIELD_MAP, $('#bookingForm'));
  if (errors.length) {
    $('#bookingErrors').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const r = roomById(data.roomId), h = hotelById(r.hotelId), p = provinceById(r.provinceId), nights = nightsBetween(data.checkIn, data.checkOut);
  const booking = { id: uniqueBookingId(), bookingCode: state.paymentReference || uniqueBookingCode(), roomId: r.id, roomName: r.name, roomNumber: r.roomNumber, roomType: r.type, hotelId: h.id, hotelName: h.name, provinceId: p.id, provinceName: p.nameEn, icon: h.emoji, rate: r.price, guestName: data.name.trim(), email: data.email.trim().toLowerCase(), phone: data.phone.trim(), checkIn: data.checkIn, checkOut: data.checkOut, guests: Number(data.guests), request: $('#bookingRequest').value.trim(), nights, total: nights * r.price, status: 'confirmed', createdAt: new Date().toISOString() };
  const submitButton = $('#bookingSubmit'), spinner = $('#bookingSpinner');
  submitButton.disabled = true;
  submitButton.setAttribute('aria-busy', 'true');
  spinner.hidden = false;
  state.bookings.push(booking);
  saveBookings();
  try {
    await API.createBooking(booking);
    booking.demo = false;
    saveBookings();
    saveLatestReceipt(booking);
    $('#demoModeBadge').hidden = API.isOnline();
    safeSetEmail(booking.email);
    $('#myEmail').value = booking.email;
    state.paymentReference = null;
    if (paymentTimerInterval) clearInterval(paymentTimerInterval);
    paymentTimerInterval = null;
    showBookingSuccess(booking, booking.demo);
    renderMyBookings();
    renderAdmin();
    renderHotels();
    toast(booking.demo ? t('toast.bookingDemo') : t('toast.bookingSubmitted'), 'success');
  } catch (error) {
    state.bookings = state.bookings.filter(item => item.id !== booking.id);
    saveBookings();
    console.error('Booking submission failed.', error);
    // Show the real reason from the server
    toast(error.message || t('toast.bookingFailed'), 'error');
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute('aria-busy');
    spinner.hidden = true;
  }
}
function uniqueBookingCode() { const y = new Date().getFullYear(); let code; do { code = `KH-${y}-${Math.floor(1000 + Math.random() * 9000)}` } while (state.bookings.some(b => b.bookingCode === code)); return code }
function gfMultiply(x, y) { let result = 0; for (let i = 7; i >= 0; i--) { result = (result << 1) ^ ((result >>> 7) * 0x11d); if ((y >>> i) & 1) result ^= x } return result }
function bookingQrSvg(text) {
  const bytes = Array.from(new TextEncoder().encode(text)); if (bytes.length > 17) throw new Error('Booking code is too long for the built-in QR generator.'); const bits = []; const append = (value, length) => { for (let i = length - 1; i >= 0; i--)bits.push((value >>> i) & 1) }; append(4, 4); append(bytes.length, 8); bytes.forEach(byte => append(byte, 8)); for (let i = 0; i < Math.min(4, 152 - bits.length); i++)bits.push(0); while (bits.length % 8) bits.push(0); const data = []; for (let i = 0; i < bits.length; i += 8)data.push(bits.slice(i, i + 8).reduce((n, b) => (n << 1) | b, 0)); for (let pad = 0; data.length < 19; pad++)data.push(pad % 2 ? 0x11 : 0xec);
  const exp = new Array(512), log = new Array(256); let value = 1; for (let i = 0; i < 255; i++) { exp[i] = value; log[value] = i; value <<= 1; if (value & 0x100) value ^= 0x11d } for (let i = 255; i < 512; i++)exp[i] = exp[i - 255]; const multiply = (a, b) => a && b ? exp[log[a] + log[b]] : 0; let generator = [1]; for (let i = 0; i < 7; i++) { const next = new Array(generator.length + 1).fill(0); generator.forEach((coefficient, index) => { next[index] ^= coefficient; next[index + 1] ^= multiply(coefficient, exp[i]) }); generator = next } const remainder = data.concat(new Array(7).fill(0)); for (let i = 0; i < 19; i++) { const factor = remainder[i]; if (factor) for (let j = 0; j < generator.length; j++)remainder[i + j] ^= multiply(generator[j], factor) } const codewords = data.concat(remainder.slice(19));
  const size = 21, matrix = Array.from({ length: size }, () => Array(size).fill(null)); const set = (x, y, dark) => { if (x >= 0 && x < size && y >= 0 && y < size) matrix[y][x] = dark }; const finder = (ox, oy) => { for (let y = -1; y <= 7; y++)for (let x = -1; x <= 7; x++) { const inside = x >= 0 && x <= 6 && y >= 0 && y <= 6; set(ox + x, oy + y, inside && (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4))) } }; finder(0, 0); finder(14, 0); finder(0, 14); for (let i = 8; i < 13; i++) { set(i, 6, i % 2 === 0); set(6, i, i % 2 === 0) }
  const formatData = 0b01000, formatValue = (formatData << 10); let formatRemainder = formatValue; for (let i = 14; i >= 10; i--)if ((formatRemainder >>> i) & 1) formatRemainder ^= 0x537 << (i - 10); const formatBits = (formatValue | formatRemainder) ^ 0x5412; for (let i = 0; i <= 5; i++)set(i, 8, ((formatBits >>> i) & 1) !== 0); set(7, 8, ((formatBits >>> 6) & 1) !== 0); set(8, 8, ((formatBits >>> 7) & 1) !== 0); set(8, 7, ((formatBits >>> 8) & 1) !== 0); for (let i = 9; i < 15; i++)set(8, 14 - i, ((formatBits >>> i) & 1) !== 0); for (let i = 0; i < 8; i++)set(8, 20 - i, ((formatBits >>> i) & 1) !== 0); for (let i = 8; i < 15; i++)set(14 + i - 8, 8, ((formatBits >>> i) & 1) !== 0); set(8, 13, true);
  let bitIndex = 0, up = true; for (let right = 20; right >= 1; right -= 2) { if (right === 6) right--; for (let vertical = 0; vertical < size; vertical++) { const y = up ? size - 1 - vertical : vertical; for (let offset = 0; offset < 2; offset++) { const x = right - offset; if (matrix[y][x] !== null) continue; const bitIndexValue = bitIndex < codewords.length * 8 ? (codewords[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1 : 0; bitIndex++; set(x, y, (bitIndexValue ^ ((x + y) % 2 === 0)) === 1) } } up = !up }
  const squares = []; for (let y = 0; y < size; y++)for (let x = 0; x < size; x++)if (matrix[y][x]) squares.push(`M${x + 4} ${y + 4}h1v1h-1z`); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29" role="img" aria-label="${escapeHtml(t('booking.qr'))} ${escapeHtml(text)}"><path fill="#fff" d="M0 0h29v29H0z"/><path fill="#0b2140" d="${squares.join('')}"/></svg>`
}
function showBookingSuccess(b, isDemo = false) {
  const el = $('#bookingSuccess'); el.hidden = false;
  let qrMarkup = '';
  try {
    qrMarkup = `<figure class="booking-qr"><img src="./images/booking-payment-qr.png" alt="${escapeHtml(t('booking.qr'))}" loading="lazy"><figcaption>${t('booking.qr')}</figcaption></figure>`;
  } catch (error) { console.warn('Booking QR code could not be generated.', error) }
  const heading = isDemo ? t('demo.bookingTitle') : (state.lang === 'km' ? `សូមអរគុណ ${escapeHtml(b.guestName.split(' ')[0])}!` : `Thank you, ${escapeHtml(b.guestName.split(' ')[0])}!`);
  const notice = isDemo ? `<p class="demo-booking-note">${t('demo.bookingText')}</p>` : `<p>${t('booking.confirmationNotice')}</p>`;
  const confirmation = `<div class="booking-success-layout">
    <div class="booking-success-copy">
      <h3>${heading}</h3>
      ${notice}
      <p>${escapeHtml(b.hotelName)} · ${escapeHtml(provinceNameFor(b.provinceId, b.provinceName))} · #${escapeHtml(b.roomNumber || '—')} ${escapeHtml(b.roomName)}</p>
      <p>${formatDate(b.checkIn)} → ${formatDate(b.checkOut)} · ${b.nights} ${state.lang === 'km' ? 'យប់' : `night${b.nights > 1 ? 's' : ''}`} · ${money(b.total)}</p>
      <span class="booking-code">${escapeHtml(b.bookingCode)}</span>
      <div class="receipt-actions"><button class="btn btn-sm btn-ghost" type="button" data-copy-code="${escapeHtml(b.bookingCode)}">${t('booking.copyCode')}</button><button class="btn btn-sm btn-navy" type="button" data-print-receipt="${escapeHtml(b.id)}">${t('booking.printReceipt')}</button></div>
    </div>
    ${qrMarkup}
  </div>`;
  el.innerHTML = confirmation;
  $('#bookingConfirmation').innerHTML = confirmation;
  state.bookingStep = 4;
  updateBookingProgress();
}

async function copyBookingCode(code) {
  try {
    await navigator.clipboard.writeText(code);
  } catch (error) {
    const input = document.createElement('textarea');
    input.value = code;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.append(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  toast(t('booking.codeCopied'), 'success');
}

// === Validation ===
const BOOKING_FIELD_MAP = { room: 'bookingRoom', name: 'bookingName', email: 'bookingEmail', phone: 'bookingPhone', checkIn: 'bookingCheckIn', checkOut: 'bookingCheckOut', guests: 'bookingGuests' };
const EDIT_FIELD_MAP = { checkIn: 'editCheckIn', checkOut: 'editCheckOut', guests: 'editGuests' };
const PARTNER_FIELD_MAP = { name: 'partnerName', email: 'partnerEmailInput', password: 'partnerPassword', hotelName: 'partnerHotelName', provinceId: 'partnerProvince', address: 'partnerAddress', rooms: 'partnerRooms' };
const PARTNER_REG_FIELD_MAP = { name: 'partnerRegName', email: 'partnerRegEmail', password: 'partnerRegPassword', hotelName: 'partnerRegHotelName', provinceId: 'partnerRegProvince', address: 'partnerRegAddress' };
const PARTNER_HOTEL_FIELD_MAP = { hotelName: 'partnerHotelNameInput', provinceId: 'partnerHotelProvince', address: 'partnerHotelAddress' };
const PARTNER_ROOM_FIELD_MAP = { roomNumber: 'partnerRoomNumber', name: 'partnerRoomName', price: 'partnerRoomPrice', capacity: 'partnerRoomCapacity' };
function validateBooking(data, options = {}) { const errors = [], r = roomById(data.roomId), ignoreId = options.ignoreId || null, today = todayISO(); if (!r) errors.push({ field: 'room', message: t('validation.room') }); if (!data.name || data.name.trim().length < 3) errors.push({ field: 'name', message: t('validation.name') }); if (!isEmail(data.email)) errors.push({ field: 'email', message: t('validation.email') }); if (!isPhone(data.phone)) errors.push({ field: 'phone', message: t('validation.phone') }); if (!data.checkIn) errors.push({ field: 'checkIn', message: t('validation.selectCheckin') }); else if (data.checkIn < today) errors.push({ field: 'checkIn', message: t('validation.past') }); if (!data.checkOut) errors.push({ field: 'checkOut', message: t('validation.selectCheckout') }); else if (data.checkIn && data.checkOut <= data.checkIn) errors.push({ field: 'checkOut', message: t('validation.checkout') }); const guests = Number(data.guests); if (!Number.isInteger(guests) || guests < 1) errors.push({ field: 'guests', message: t('validation.guests') }); else if (r && guests > r.capacity) errors.push({ field: 'guests', message: state.lang === 'km' ? `${r.name} អាចទទួលភ្ញៀវបានរហូតដល់ ${r.capacity} នាក់។` : `${r.name} sleeps up to ${r.capacity} guests.` }); if (r && data.checkIn && data.checkOut && data.checkOut > data.checkIn && hasConflict(r.id, data.checkIn, data.checkOut, ignoreId)) errors.push({ field: 'room', message: t('validation.conflict') }); return errors }
function showErrors(box, errors, map, form) {
  if (form) clearFieldErrors(form);
  if (!errors.length) { box.hidden = true; box.innerHTML = ''; return }
  box.hidden = false;
  box.innerHTML = `<strong>${t('validation.fix')} ${errors.length} ${t('validation.items')}:</strong><ul>${errors.map(e => `<li>${escapeHtml(e.message)}</li>`).join('')}</ul>`;
  errors.forEach(e => {
    const field = document.getElementById(map[e.field]);
    if (!field) return;
    const wrapper = field.closest('.field');
    if (!wrapper) return;
    wrapper.classList.add('has-error');
    const message = document.createElement('span');
    message.className = 'field-error';
    message.id = `field-error-${map[e.field]}`;
    message.setAttribute('role', 'alert');
    message.textContent = e.message;
    wrapper.append(message);
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', message.id);
  });
}
function clearFieldErrors(scope) {
  $$('.field.has-error', scope || document).forEach(field => {
    field.classList.remove('has-error');
    field.querySelectorAll('.field-error').forEach(message => message.remove());
    field.querySelectorAll('[aria-invalid]').forEach(input => {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    });
  });
}

// === My Bookings ===
function renderMyBookings() {
  const query = ($('#myEmail').value || '').trim().toLowerCase(), list = $('#myBookingsList'), empty = $('#myEmpty');
  if (!query) {
    list.innerHTML = '';
    empty.hidden = false;
    empty.textContent = t('my.guestHint');
    return;
  }
  const results = state.bookings.filter(b => isEmail(query)
    ? String(b.email || '').trim().toLowerCase() === query
    : String(b.bookingCode || '').trim().toLowerCase() === query).sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  list.innerHTML = results.map(bookingCard).join('');
  empty.hidden = results.length > 0;
  empty.textContent = t('empty.bookings');
}
function bookingCard(b) {
  const cancelled = b.status === 'cancelled';
  const qr = `<figure class="booking-card-qr"><img src="./images/booking-payment-qr.png" alt="${escapeHtml(t('booking.qr'))}" loading="lazy"><figcaption>${escapeHtml(b.bookingCode || b.id)}</figcaption></figure>`;
  const hotelImage = hotelPhotoUrl(b.hotelId, 'cover');
  const hotelLabel = t('common.hotel'), roomLabel = t('common.room'), provinceLabel = t('common.province');
  return `<article class="booking-item ${cancelled ? 'is-cancelled' : ''}"><div class="booking-thumb" aria-hidden="true"><img src="${escapeHtml(hotelImage)}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='./images/koh-kong-rainforest-bay-resort.png'"></div><div class="booking-main"><h3>${escapeHtml(b.hotelName || hotelLabel)} · #${escapeHtml(b.roomNumber || '—')} ${escapeHtml(b.roomName || roomLabel)} <span class="booking-id">${escapeHtml(b.bookingCode || b.id)}</span></h3>${b.demo ? `<span class="demo-booking-note">${t('demo.bookingLabel')}</span>` : ''}<p class="booking-meta">${escapeHtml(provinceNameFor(b.provinceId, b.provinceName || provinceLabel))} · ${formatDate(b.checkIn)} → ${formatDate(b.checkOut)} · ${b.nights} ${t(b.nights === 1 ? 'booking.oneNight' : 'booking.manyNights')} · ${b.guests} ${t(b.guests === 1 ? 'guest.one' : 'guest.many')}</p><p class="booking-total">${money(b.total)} ${t('common.total')}</p>${qr}</div><div class="booking-side"><span class="badge ${cancelled ? 'badge-cancelled' : 'badge-confirmed'}">${cancelled ? t('common.cancelled') : t('common.confirmed')}</span><div class="booking-actions"><button class="btn btn-sm btn-ghost" type="button" data-view="${b.id}">${t('common.view')}</button><button class="btn btn-sm btn-ghost" type="button" data-calendar="${b.id}">${t('booking.addCalendar')}</button><button class="btn btn-sm btn-ghost" type="button" data-print-booking="${b.id}">${t('booking.print')}</button>${cancelled ? '' : `<button class="btn btn-sm btn-ghost" type="button" data-edit="${b.id}">${t('common.edit')}</button><button class="btn btn-sm btn-danger" type="button" data-cancel="${b.id}">${t('common.cancel')}</button>`}</div></div></article>`;
}
function downloadCalendar(id) { const b = state.bookings.find(item => item.id === id); if (!b) return; const stamp = new Date(b.createdAt || Date.now()).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); const start = b.checkIn.replace(/-/g, '') + 'T140000'; const end = b.checkOut.replace(/-/g, '') + 'T100000'; const escapeIcs = value => String(value || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); const content = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KhmerStay//Booking//EN', 'BEGIN:VEVENT', `UID:${escapeIcs(b.id)}@khmerstay`, `DTSTAMP:${stamp}Z`, `DTSTART:${start}`, `DTEND:${end}`, `SUMMARY:${escapeIcs(`${b.hotelName} - ${b.bookingCode}`)}`, `DESCRIPTION:${escapeIcs(`${b.roomName}; booking ${b.bookingCode}`)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'); const url = URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' })); const link = document.createElement('a'); link.href = url; link.download = `${b.bookingCode}.ics`; link.click(); URL.revokeObjectURL(url) }
function printBooking(id) { openReceipt(id); setTimeout(() => window.print(), 100) }
function latestReceipt() { try { return JSON.parse(localStorage.getItem(KEYS.latestReceipt)) || null } catch (e) { return null } }
function openReceipt(id) {
  const latest = latestReceipt();
  const b = state.bookings.find(x => x.id === id) || (latest?.id === id ? latest : null);
  if (!b) return;
  const nights = Number(b.nights) || nightsBetween(b.checkIn, b.checkOut);
  const rate = Number(b.rate) || 0;
  const total = rate * nights;
  const status = b.status === 'cancelled' ? t('common.cancelled') : t('common.confirmed');
  const guestContact = [b.email ? `<span>${escapeHtml(b.email)}</span>` : '', b.phone ? `<span>${escapeHtml(b.phone)}</span>` : ''].join('');
  $('#receiptTitle').textContent = t('booking.receiptTitle');
  $('#receiptBody').innerHTML = `<div class="receipt-header"><div><p class="receipt-kicker">KHMERSTAY</p><h3>${escapeHtml(b.hotelName)}</h3><p>${escapeHtml(provinceNameFor(b.provinceId, b.provinceName))}</p></div><div class="receipt-status"><span class="badge badge-confirmed">${escapeHtml(status)}</span><small>${t('hotel.payAtHotel')}</small></div></div><div class="receipt-reference"><div><span>${t('booking.reference')}</span><strong>${escapeHtml(b.bookingCode || b.id)}</strong></div><div><span>${t('common.id')}</span><strong>${escapeHtml(b.id)}</strong></div><div><span>${t('booking.bookingDate')}</span><strong>${formatDate(String(b.createdAt || '').slice(0, 10))}</strong></div></div><section class="receipt-section"><h4>${t('booking.guestDetails')}</h4><div class="receipt-grid"><div><span>${t('common.name')}</span><strong>${escapeHtml(b.guestName)}</strong></div><div class="receipt-contact">${guestContact || '<span>—</span>'}</div></div></section><section class="receipt-section"><h4>${t('booking.stayDetails')}</h4><div class="receipt-grid"><div><span>${t('booking.checkIn')}</span><strong>${formatDate(b.checkIn)}</strong></div><div><span>${t('booking.checkOut')}</span><strong>${formatDate(b.checkOut)}</strong></div><div><span>${t('booking.nights')}</span><strong>${nights}</strong></div><div><span>${t('common.guests')}</span><strong>${b.guests}</strong></div><div><span>${t('common.room')}</span><strong>#${escapeHtml(b.roomNumber || '—')} · ${escapeHtml(b.roomName)}</strong></div><div><span>${t('booking.roomType')}</span><strong>${escapeHtml(roomTypeLabel(b.roomType))}</strong></div></div></section><section class="receipt-section"><h4>${t('booking.priceBreakdown')}</h4><div class="receipt-price-row"><span>${t('booking.nightlyRate')} × ${nights} ${t(nights === 1 ? 'booking.oneNight' : 'booking.manyNights')}</span><strong>${formatPrice(rate)} × ${nights}</strong></div><div class="receipt-price-row receipt-total"><span>${t('booking.totalDue')}</span><strong>${formatPrice(total)}</strong></div></section><div class="receipt-payment"><span>${t('booking.paymentMethod')}</span><strong>${t('hotel.payAtHotel')}</strong></div>${b.request ? `<div class="receipt-request"><span>${t('form.request')}</span><p>${escapeHtml(b.request)}</p></div>` : ''}`;
  $('#receiptPrint').dataset.printReceipt = b.id;
  openModal('#receiptModal');
}
function openBookingView(id) { openReceipt(id) }
function openBookingEdit(id) { const b = state.bookings.find(x => x.id === id), r = roomById(b?.roomId); if (!b || !r) return; state.editBookingId = b.id; $('#editTitle').textContent = t('edit.title'); $('#editRoomName').value = `${b.hotelName} — ${b.roomName}`; $('#editCheckIn').min = todayISO(); $('#editCheckIn').value = b.checkIn; $('#editCheckOut').min = addDaysISO(b.checkIn, 1); $('#editCheckOut').value = b.checkOut; fillGuestOptions($('#editGuests'), r.capacity, b.guests); $('#editRequest').value = b.request || ''; $('#editErrors').hidden = true; clearFieldErrors($('#bookingModal')); openModal('#bookingModal') }
function onEditSubmit(e) { e.preventDefault(); const b = state.bookings.find(x => x.id === state.editBookingId); if (!b) return; const data = { roomId: b.roomId, name: b.guestName, email: b.email, phone: b.phone, checkIn: $('#editCheckIn').value, checkOut: $('#editCheckOut').value, guests: $('#editGuests').value }; const errors = validateBooking(data, { ignoreId: b.id }); showErrors($('#editErrors'), errors, EDIT_FIELD_MAP, $('#editForm')); if (errors.length) return; b.checkIn = data.checkIn; b.checkOut = data.checkOut; b.guests = Number(data.guests); b.request = $('#editRequest').value.trim(); b.nights = nightsBetween(data.checkIn, data.checkOut); b.total = b.nights * b.rate; saveBookings(); API.updateBooking(b); closeModal('#bookingModal'); renderMyBookings(); renderHotels(); renderAdmin(); toast(`${state.lang === 'km' ? 'ការកក់' : 'Booking'} ${b.bookingCode || b.id} ${t('toast.bookingUpdated')}`, 'success') }
function confirmDelete(itemEn, itemKm) {
  const message = state.lang === 'km'
    ? `តើអ្នកប្រាកដថាចង់លុប ${itemKm} នេះមែនទេ? សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។`
    : `Are you sure you want to delete this ${itemEn}? This action cannot be undone.`;
  return window.confirm(message);
}
function requestCancel(id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  const code = b.bookingCode || b.id;
  if (!confirmDelete(`booking (${code})`, `ការកក់ (${code})`)) return;
  b.status = 'cancelled';
  saveBookings();
  API.cancelBooking(b.id);
  renderMyBookings();
  renderHotels();
  renderAdmin();
  toast(`${state.lang === 'km' ? 'ការកក់' : 'Booking'} ${code} ${t('toast.bookingCancelled')}`, 'success');
}

// === Admin ===
function activePartner() {
  const email = getAuthEmail('partner');
  const owned = state.partners.filter(partner => partner.ownedByEmail === email || (partner.demo && String(partner.email || '').toLowerCase() === email));
  const choices = email === DEMO_PARTNER_ACCOUNTS[0].email ? state.partners : (owned.length ? owned : []);
  const current = choices.find(partner => partner.id === state.activePartnerId);
  if (current) return current;
  const selected = choices.find(partner => partner.demo && partner.status === 'approved')
    || choices.find(partner => partner.status === 'approved')
    || choices[0];
  state.activePartnerId = selected?.id || null;
  return selected || null;
}
async function renderPartnerProperties() {
  if (API.isOnline()) {
    try {
      const apiHotels = await API.partnerHotels();
      const email = getAuthEmail('partner');
      const name = partnerIdentityName(email);
      (Array.isArray(apiHotels) ? apiHotels : []).forEach(hotel => {
        if (state.partners.some(partner => partner.hotelId === hotel.id)) return;
        state.partners.push({
          id: `api-hotel-${hotel.id}`,
          hotelId: hotel.id,
          partnerName: name,
          email,
          ownedByEmail: email,
          hotelName: hotel.name,
          provinceId: hotel.provinceId,
          address: hotel.address || '',
          rooms: 0,
          status: hotel.status || 'pending',
          demo: true
        });
      });
      savePartners();
    } catch (error) { }
  }
  const partner = activePartner();
  const email = getAuthEmail('partner');
  const owned = state.partners.filter(item => item.ownedByEmail === email || (item.demo && String(item.email || '').toLowerCase() === email));
  const choices = email === DEMO_PARTNER_ACCOUNTS[0].email ? state.partners : owned;
  const options = choices.map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.hotelName)} — ${escapeHtml(item.partnerName)}</option>`).join('');
  $('#partnerPropertySelect').innerHTML = options;
  if (partner) $('#partnerPropertySelect').value = partner.id;
  $('#partnerPropertyEmpty').hidden = !!partner;
  $('#partnerAddRoom').disabled = !partner;
  $('#partnerPropertySummary').hidden = !partner;
  if (!partner) {
    $('#partnerPropertySummary').innerHTML = '';
    $('#partnerRoomsBody').innerHTML = '';
    $('#partnerRoomsEmpty').hidden = false;
    return;
  }
  const province = provinceById(partner.provinceId);
  const addedRooms = state.partnerRooms.filter(room => room.partnerId === partner.id);
  const totalRooms = (Number(partner.rooms) || 0) + addedRooms.length;
  const statusLabel = partner.status === 'approved' ? t('partner.approved') : t('partner.pending');
  $('#partnerPropertySummary').innerHTML = `<div class="partner-summary-title"><div><span>${t('partner.propertySummary')}</span><h3>${escapeHtml(partner.hotelName)}</h3></div><span class="partner-status partner-status-${partner.status}">${escapeHtml(statusLabel)}</span></div><dl class="partner-summary-grid"><div><dt>${t('partner.partnerName')}</dt><dd>${escapeHtml(partner.partnerName)}</dd></div><div><dt>${t('common.province')}</dt><dd>${escapeHtml(province ? (state.lang === 'km' ? province.nameKh : province.nameEn) : partner.provinceId)}</dd></div><div><dt>${t('partner.address')}</dt><dd>${escapeHtml(partner.address || '—')}</dd></div><div><dt>${t('partner.totalRooms')}</dt><dd>${totalRooms}</dd></div></dl>`;
  $('#partnerRoomsBody').innerHTML = addedRooms.map(room => `<tr><td><strong>${escapeHtml(room.roomNumber)}</strong></td><td>${escapeHtml(room.name)}</td><td>${escapeHtml(roomTypeLabel(room.type))}</td><td>${formatPrice(room.price)}</td><td>${room.capacity}</td><td><span class="partner-availability ${room.available ? 'is-available' : 'is-unavailable'}">${room.available ? t('partner.availableNow') : t('partner.unavailable')}</span></td><td><div class="partner-room-actions"><button class="btn btn-sm btn-ghost" type="button" data-partner-room-edit="${escapeHtml(room.id)}">${t('common.edit')}</button><button class="btn btn-sm btn-ghost" type="button" data-partner-room-toggle="${escapeHtml(room.id)}">${t('partner.toggleAvailability')}</button><button class="btn btn-sm btn-danger" type="button" data-partner-room-delete="${escapeHtml(room.id)}">${t('partner.delete')}</button></div></td></tr>`).join('');
  $('#partnerRoomsEmpty').hidden = addedRooms.length > 0;
}
async function renderPartnerBookings() {
  const partner = activePartner();
  const name = partner?.hotelName || '';
  $('#partnerBookingsProperty').textContent = name;
  let bookings = partner ? state.bookings.filter(booking => String(booking.hotelName || '').trim().toLowerCase() === name.trim().toLowerCase()) : [];
  if (API.isOnline()) {
    try {
      const apiBookings = await API.partnerBookings();
      bookings = Array.isArray(apiBookings) ? apiBookings.filter(booking => String(booking.hotelName || '').trim().toLowerCase() === name.trim().toLowerCase()) : bookings;
    } catch (error) { }
  }
  const query = $('#partnerBookingSearch').value.trim().toLowerCase();
  const filtered = bookings.filter(booking => {
    const searchable = `${booking.guestName || ''} ${booking.guestEmail || booking.email || ''} ${booking.hotelName || ''} ${booking.roomNumber || ''} ${booking.roomName || ''}`.toLowerCase();
    return !query || searchable.includes(query);
  });
  $('#partnerBookingsBody').innerHTML = filtered.map(booking => `<tr><td><strong>${escapeHtml(booking.bookingCode || booking.id)}</strong></td><td>${escapeHtml(booking.guestName)}</td><td>${formatDate(booking.checkIn)} → ${formatDate(booking.checkOut)}</td><td>#${escapeHtml(booking.roomNumber || '—')} · ${escapeHtml(booking.roomName || '—')}</td><td>${money(booking.total)}</td><td><span class="partner-status partner-status-${booking.status === 'confirmed' ? 'approved' : 'pending'}">${booking.status === 'confirmed' ? t('partner.approved') : t('partner.pending')}</span></td></tr>`).join('');
  $('#partnerBookingsCount').textContent = t('dashboard.bookingsFound').replace('{count}', filtered.length);
  $('#partnerBookingsEmpty').hidden = filtered.length > 0;
  $('#partnerBookingsEmpty').textContent = query && bookings.length ? t('dashboard.noMatchingResults') : t('partner.noBookings');
}
function openPartnerRoomModal(id) {
  const partner = activePartner();
  if (!partner) return;
  const room = id ? state.partnerRooms.find(item => item.id === id && item.partnerId === partner.id) : null;
  state.editPartnerRoomId = room?.id || null;
  $('#partnerRoomForm').reset();
  clearFieldErrors($('#partnerRoomForm'));
  $('#partnerRoomFormError').hidden = true;
  $('#partnerRoomFormError').innerHTML = '';
  $('#partnerRoomModalTitle').textContent = t(room ? 'partner.editRoom' : 'partner.addRoom');
  $('#partnerRoomId').value = room?.id || '';
  $('#partnerRoomNumber').value = room?.roomNumber || '';
  $('#partnerRoomName').value = room?.name || '';
  $('#partnerRoomType').value = room?.type || 'Double';
  $('#partnerRoomPrice').value = room?.price || '';
  $('#partnerRoomCapacity').value = room?.capacity || 2;
  $('#partnerRoomDescription').value = room?.description || '';
  $('#partnerRoomAvailable').checked = room ? room.available !== false : true;
  openModal('#partnerRoomModal');
}
function onPartnerRoomSubmit(e) {
  e.preventDefault();
  const partner = activePartner();
  if (!partner) return;
  const id = $('#partnerRoomId').value;
  const data = { roomNumber: $('#partnerRoomNumber').value.trim(), name: $('#partnerRoomName').value.trim(), type: $('#partnerRoomType').value, price: Number($('#partnerRoomPrice').value), capacity: Number($('#partnerRoomCapacity').value), description: $('#partnerRoomDescription').value.trim(), available: $('#partnerRoomAvailable').checked };
  const errors = [];
  if (!data.roomNumber) errors.push({ field: 'roomNumber', message: t('partner.roomNumberRequired') });
  if (!data.name) errors.push({ field: 'name', message: t('partner.roomNameRequired') });
  if (!Number.isFinite(data.price) || data.price < 1) errors.push({ field: 'price', message: t('partner.priceRequired') });
  if (!Number.isInteger(data.capacity) || data.capacity < 1) errors.push({ field: 'capacity', message: t('partner.capacityRequired') });
  showErrors($('#partnerRoomFormError'), errors, PARTNER_ROOM_FIELD_MAP, $('#partnerRoomForm'));
  if (errors.length) return;
  const room = { id: id || `partner-room-${Date.now()}`, partnerId: partner.id, hotelName: partner.hotelName, roomNumber: data.roomNumber, name: data.name, type: data.type, price: data.price, capacity: data.capacity, description: data.description, available: data.available };
  const index = state.partnerRooms.findIndex(item => item.id === room.id);
  if (index >= 0) state.partnerRooms[index] = room;
  else state.partnerRooms.push(room);
  savePartnerRooms();
  if (API.isOnline()) {
    const apiRoom = { hotelId: partner.hotelId, roomNumber: data.roomNumber, name: data.name, type: data.type, price: data.price, capacity: data.capacity, description: data.description, available: data.available };
    const apiCall = id ? API.updatePartnerRoom(id, apiRoom) : API.createPartnerRoom(apiRoom);
    apiCall.then(saved => {
      if (saved?.id) {
        const local = state.partnerRooms.find(item => item.id === (id || room.id));
        if (local) local.id = saved.id;
        savePartnerRooms();
        renderPartnerProperties();
      }
    }).catch(() => toast(t('toast.bookingFailed'), 'error'));
  }
  closeModal('#partnerRoomModal');
  renderPartnerProperties();
  toast(t('partner.roomSaved'), 'success');
}
function togglePartnerRoomAvailability(id) {
  const room = state.partnerRooms.find(item => item.id === id);
  if (!room) return;
  room.available = room.available === false;
  savePartnerRooms();
  if (API.isOnline()) API.updatePartnerRoom(id, { roomNumber: room.roomNumber, name: room.name, type: room.type, price: room.price, capacity: room.capacity, available: room.available }).catch(() => toast(t('toast.bookingFailed'), 'error'));
  renderPartnerProperties();
}
function undoLastDelete() {
  if (!lastDeleted) return;
  const { type, item, index } = lastDeleted;
  lastDeleted = null;
  if (type === 'adminRoom') {
    if (!state.rooms.some(x => x.id === item.id)) {
      state.rooms.splice(Math.min(index, state.rooms.length), 0, item);
      saveRooms();
      if (API.isOnline()) API.saveRoom(item, false);
    }
    initPriceFilter();
    populateRoomSelects();
    renderHotels();
    renderAdmin();
  } else if (type === 'partner') {
    if (!state.partners.some(x => x.id === item.id)) {
      state.partners.splice(Math.min(index, state.partners.length), 0, item);
      savePartners();
    }
    renderPartnerManagement();
  } else if (type === 'partnerRoom') {
    if (!state.partnerRooms.some(x => x.id === item.id)) {
      state.partnerRooms.splice(Math.min(index, state.partnerRooms.length), 0, item);
      savePartnerRooms();
      if (API.isOnline() && item.hotelId) {
        API.createPartnerRoom({ hotelId: item.hotelId, roomNumber: item.roomNumber, name: item.name, type: item.type, price: item.price, capacity: item.capacity, available: item.available }).catch(() => {});
      }
    }
    renderPartnerProperties();
  }
  toast(t('toast.restored'), 'success');
}
function resetDemoData() {
  const message = state.lang === 'km'
    ? 'តើអ្នកប្រាកដថាចង់កំណត់សណ្ឋាគារ និងបន្ទប់សាកល្បងទាំងអស់ឡើងវិញមែនទេ? វានឹងស្តារទិន្នន័យដើមដែលបានលុបឡើងវិញ។'
    : 'Are you sure you want to reset all demo hotels and rooms to their defaults? This will restore any deleted default items.';
  if (!window.confirm(message)) return;
  state.provinces = withProvinceImages(clone(DEFAULT_PROVINCES));
  state.hotels = clone(DEFAULT_HOTELS);
  state.rooms = addRoomPresentation(clone(DEFAULT_ROOMS));
  try {
    localStorage.setItem(KEYS.provinces, JSON.stringify(state.provinces));
    localStorage.setItem(KEYS.hotels, JSON.stringify(state.hotels));
  } catch (e) { toast(t('toast.storage'), 'error') }
  saveRooms();
  loadPartners();
  initPriceFilter();
  populateSelects();
  populateRoomSelects();
  renderPopular();
  renderProvinces();
  renderHomeHotels();
  renderHotels();
  renderAdmin();
  toast(t('admin.demoDataReset'), 'success');
}
function deletePartnerRoom(id) {
  const room = state.partnerRooms.find(item => item.id === id);
  if (!room) return;
  if (!confirmDelete(`room (${room.name})`, `បន្ទប់ (${room.name})`)) return;
  const index = state.partnerRooms.findIndex(item => item.id === id);
  lastDeleted = { type: 'partnerRoom', item: clone(room), index };
  state.partnerRooms = state.partnerRooms.filter(item => item.id !== id);
  savePartnerRooms();
  if (API.isOnline()) API.deletePartnerRoom(id).catch(() => toast(t('toast.bookingFailed'), 'error'));
  renderPartnerProperties();
  toast(t('partner.roomDeleted'), 'success', { undo: undoLastDelete });
}
async function renderPartnerManagement() {
  let partners = state.partners;
  if (API.isOnline()) {
    try {
      const apiPartners = await API.adminPartners();
      if (Array.isArray(apiPartners)) {
        partners = apiPartners.map(u => {
          const firstHotel = Array.isArray(u.hotels) && u.hotels.length ? u.hotels[0] : null;
          return {
            id: `api-partner-${u.id}`,
            apiUserId: u.id,
            hotelId: firstHotel?.id || null,
            partnerName: u.name,
            email: u.email,
            role: 'partner',
            hotelName: firstHotel?.name || '—',
            provinceId: firstHotel?.provinceId || 'pp',
            address: '',
            rooms: Number(u.roomCount) || 0,
            status: u.status === 'approved' ? 'approved' : 'pending',
            demo: false
          };
        });
        state.apiPartners = partners;
      }
    } catch (error) { }
  }
  const approved = partners.filter(partner => partner.status === 'approved').length;
  const pending = partners.length - approved;
  $('#partnerKpiTotal').textContent = partners.length;
  $('#partnerKpiApproved').textContent = approved;
  $('#partnerKpiPending').textContent = pending;
  const query = $('#partnerSearch').value.trim().toLowerCase();
  const province = $('#partnerProvinceFilter').value;
  const status = $('#partnerStatusFilter').value;
  const filtered = partners.filter(partner => {
    const provinceName = provinceById(partner.provinceId);
    const provinceText = provinceName ? `${provinceName.nameEn} ${provinceName.nameKh}` : partner.provinceId;
    const searchable = `${partner.partnerName} ${partner.email} ${partner.hotelName} ${provinceText}`.toLowerCase();
    return (!query || searchable.includes(query))
      && (province === 'all' || partner.provinceId === province)
      && (status === 'all' || partner.status === status);
  });
  $('#adminHotelsBody').innerHTML = filtered.map(partner => {
    const p = provinceById(partner.provinceId);
    const statusLabel = partner.status === 'approved' ? t('partner.approved') : t('partner.pending');
    const toggleLabel = partner.status === 'approved' ? t('partner.setPending') : t('partner.approve');
    return `<tr><td><strong class="partner-table-name">${escapeHtml(partner.partnerName)}</strong><small class="partner-table-email">${escapeHtml(partner.email)}</small></td><td>${escapeHtml(partner.hotelName)}</td><td><strong>${escapeHtml(p ? (state.lang === 'km' ? p.nameKh : p.nameEn) : partner.provinceId)}</strong><small class="partner-table-address">${escapeHtml(partner.address || '—')}</small></td><td><span class="partner-room-count">${Number(partner.rooms) || 0}</span></td><td><span class="partner-status partner-status-${partner.status}">${escapeHtml(statusLabel)}</span></td><td><div class="partner-actions"><button class="btn btn-sm btn-ghost" type="button" data-partner-toggle="${escapeHtml(partner.id)}"><img src="images/icons/toggle.svg" alt="" aria-hidden="true">${escapeHtml(toggleLabel)}</button>${partner.demo ? `<button class="btn btn-sm btn-danger" type="button" data-partner-delete="${escapeHtml(partner.id)}"><img src="images/icons/trash.svg" alt="" aria-hidden="true">${t('partner.delete')}</button>` : ''}</div></td></tr>`;
  }).join('');
  $('#partnerResultCount').textContent = t('dashboard.partnersFound').replace('{count}', filtered.length);
  $('#partnerEmpty').hidden = filtered.length > 0;
}
function generateTempPassword(length = 12) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%';
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => chars[b % chars.length]).join('');
}
function togglePartnerAuthMode(mode) {
  const showRegister = mode === 'register';
  $('#partnerLoginForm').hidden = showRegister;
  $('#partnerRegisterForm').hidden = !showRegister;
  if ($('#partnerTabLogin')) {
    $('#partnerTabLogin').classList.toggle('active', !showRegister);
    $('#partnerTabLogin').setAttribute('aria-selected', String(!showRegister));
  }
  if ($('#partnerTabRegister')) {
    $('#partnerTabRegister').classList.toggle('active', showRegister);
    $('#partnerTabRegister').setAttribute('aria-selected', String(showRegister));
  }
  if ($('#partnerAuthHelper')) {
    const helperKey = showRegister ? 'partner.helperRegister' : 'partner.helperLogin';
    $('#partnerAuthHelper').dataset.i18n = helperKey;
    $('#partnerAuthHelper').textContent = t(helperKey);
  }
  if ($('#partnerLoginNotice')) $('#partnerLoginNotice').hidden = true;
  if (showRegister) populatePartnerProvinceOptions();
  $('#partnerRegError').hidden = true;
  clearFieldErrors($('#partnerRegisterForm'));
}
function redirectDuplicatePartnerToLogin(email) {
  togglePartnerAuthMode('login');
  const loginForm = $('#partnerLoginForm');
  loginForm.elements.email.value = email;
  const authError = loginForm.querySelector('[data-auth-error]');
  if (authError) authError.hidden = true;
  const notice = $('#partnerLoginNotice');
  if (notice) {
    notice.textContent = t('partner.alreadyRegisteredRedirect');
    notice.hidden = false;
  }
  setTimeout(() => loginForm.elements.password?.focus(), 0);
}
async function onPartnerRegisterSubmit(e) {
  e.preventDefault();
  const data = {
    name: $('#partnerRegName').value.trim(),
    email: $('#partnerRegEmail').value.trim().toLowerCase(),
    password: $('#partnerRegPassword').value,
    hotelName: $('#partnerRegHotelName').value.trim(),
    provinceId: $('#partnerRegProvince').value,
    address: $('#partnerRegAddress').value.trim()
  };
  const errors = [];
  if (!data.name) errors.push({ field: 'name', message: t('partner.nameRequired') });
  if (!isEmail(data.email)) errors.push({ field: 'email', message: t('partner.emailRequired') });
  if (data.password.length < 6) errors.push({ field: 'password', message: t('validation.password') });
  if (!data.hotelName) errors.push({ field: 'hotelName', message: t('partner.hotelRequired') });
  if (!data.provinceId) errors.push({ field: 'provinceId', message: t('partner.provinceRequired') });
  if (!data.address) errors.push({ field: 'address', message: t('partner.addressRequired') });
  showErrors($('#partnerRegError'), errors, PARTNER_REG_FIELD_MAP, $('#partnerRegisterForm'));
  if (errors.length) return;
  if (API.isOnline()) {
    try {
      await API.authRegister({ name: data.name, email: data.email, password: data.password, role: 'partner' });
    } catch (error) {
      if (error.status === 409 || /already exists|already registered|duplicate|unique/i.test(error.message || '')) {
        redirectDuplicatePartnerToLogin(data.email);
        return;
      }
      showErrors($('#partnerRegError'), [{ field: 'email', message: error.message || t('toast.bookingFailed') }], PARTNER_REG_FIELD_MAP, $('#partnerRegisterForm'));
      return;
    }
  } else if (state.partners.some(partner => (partner.role === 'partner' || partner.demo === true) && String(partner.email || '').trim().toLowerCase() === data.email)) {
    redirectDuplicatePartnerToLogin(data.email);
    return;
  }
  state.partners.push({
    id: `partner-${Date.now()}`,
    partnerName: data.name,
    email: data.email,
    password: data.password,
    role: 'partner',
    hotelName: data.hotelName,
    provinceId: data.provinceId,
    address: data.address,
    rooms: 1,
    status: 'pending',
    demo: true
  });
  savePartners();
  $('#partnerRegisterForm').reset();
  togglePartnerAuthMode('login');
  $('#partnerLoginForm').elements.email.value = data.email;
  toast(t('partner.registerPending'), 'success');
}
async function onPartnerChangePasswordSubmit(e) {
  e.preventDefault();
  const email = getAuthEmail('partner');
  const currentPassword = $('#partnerCurrentPassword').value;
  const newPassword = $('#partnerNewPassword').value;
  const confirmPassword = $('#partnerConfirmPassword').value;
  const box = $('#partnerPasswordError');
  const showPwdErr = msg => { box.textContent = msg; box.hidden = false };
  box.hidden = true;
  if (!currentPassword) { showPwdErr(t('partner.currentPasswordRequired')); return }
  if (newPassword.length < 6) { showPwdErr(t('validation.password')); return }
  if (newPassword !== confirmPassword) { showPwdErr(t('partner.passwordMismatch')); return }
  if (currentPassword === newPassword) { showPwdErr(t('partner.passwordSame')); return }
  if (API.isOnline()) {
    try {
      await API.changePartnerPassword({ currentPassword, newPassword });
    } catch (error) {
      showPwdErr(error.message || t('toast.bookingFailed'));
      return;
    }
  } else {
    let partner = state.partners.find(item => item.role === 'partner' && String(item.email || '').toLowerCase() === email);
    const expected = partner ? String(partner.password || '') : (DEMO_PARTNER_ACCOUNTS.find(a => a.email === email)?.password || '');
    if (!expected || currentPassword !== expected) {
      showPwdErr(t('partner.currentPasswordWrong'));
      return;
    }
    if (!partner) {
      partner = { id: `partner-${Date.now()}`, partnerName: partnerIdentityName(email), email, role: 'partner', hotelName: 'Sokha Chenda Hospitality', provinceId: 'pp', address: '', rooms: 1, status: 'approved', demo: true };
      state.partners.push(partner);
    }
    partner.password = newPassword;
    savePartners();
  }
  $('#partnerChangePasswordForm').reset();
  toast(t('partner.passwordUpdated'), 'success');
}
function openPartnerModal() {
  $('#partnerForm').reset();
  clearFieldErrors($('#partnerForm'));
  $('#partnerFormError').hidden = true;
  $('#partnerFormError').innerHTML = '';
  $('#partnerPassword').type = 'password';
  populatePartnerProvinceOptions();
  $('#partnerRooms').value = 1;
  $('#partnerStatus').value = 'approved';
  openModal('#partnerModal');
}
async function onPartnerSubmit(e) {
  e.preventDefault();
  const rawPassword = $('#partnerPassword').value.trim();
  const data = { name: $('#partnerName').value.trim(), email: $('#partnerEmailInput').value.trim().toLowerCase(), password: rawPassword, hotelName: $('#partnerHotelName').value.trim(), provinceId: $('#partnerProvince').value, address: $('#partnerAddress').value.trim(), rooms: Number($('#partnerRooms').value), status: $('#partnerStatus').value };
  const errors = [];
  if (!data.name) errors.push({ field: 'name', message: t('partner.nameRequired') });
  if (!isEmail(data.email)) errors.push({ field: 'email', message: t('partner.emailRequired') });
  if (!data.hotelName) errors.push({ field: 'hotelName', message: t('partner.hotelRequired') });
  if (!data.provinceId) errors.push({ field: 'provinceId', message: t('partner.provinceRequired') });
  if (!data.address) errors.push({ field: 'address', message: t('partner.addressRequired') });
  if (!Number.isInteger(data.rooms) || data.rooms < 1) errors.push({ field: 'rooms', message: t('partner.roomsRequired') });
  if (rawPassword && rawPassword.length < 6) errors.push({ field: 'password', message: t('validation.password') });
  showErrors($('#partnerFormError'), errors, PARTNER_FIELD_MAP, $('#partnerForm'));
  if (errors.length) return;
  let tempPassword = rawPassword ? null : (!API.isOnline() ? generateTempPassword() : null);
  const localPassword = rawPassword || tempPassword || '';
  state.partners.push({ id: `partner-${Date.now()}`, partnerName: data.name, email: data.email, password: localPassword, role: 'partner', hotelName: data.hotelName, provinceId: data.provinceId, address: data.address, rooms: data.rooms, status: data.status, demo: true });
  savePartners();
  if (API.isOnline()) {
    try {
      const saved = await API.createAdminPartner({ name: data.name, email: data.email, password: rawPassword, hotelName: data.hotelName, provinceId: data.provinceId, address: data.address, status: data.status });
      const local = state.partners[state.partners.length - 1];
      if (saved?.hotel?.id) local.hotelId = saved.hotel.id;
      if (saved?.temporaryPassword) {
        tempPassword = saved.temporaryPassword;
        local.password = saved.temporaryPassword;
      }
      savePartners();
    } catch (error) { toast(t('toast.bookingFailed'), 'error') }
  }
  closeModal('#partnerModal');
  renderPartnerManagement();
  toast(tempPassword ? `${t('partner.tempPasswordNotice')} ${data.email}: ${tempPassword}` : t('partner.saved'), 'success');
}
async function togglePartnerStatus(id) {
  const list = API.isOnline() && Array.isArray(state.apiPartners) ? state.apiPartners : state.partners;
  const partner = list.find(item => item.id === id);
  if (!partner) return;
  const nextStatus = partner.status === 'approved' ? 'pending' : 'approved';
  partner.status = nextStatus;
  if (API.isOnline() && partner.apiUserId) {
    try {
      await API.updateAdminPartnerStatus(partner.apiUserId, nextStatus);
      if (partner.hotelId) await API.updateAdminHotelStatus(partner.hotelId, nextStatus);
    } catch (error) { toast(t('toast.bookingFailed'), 'error') }
  } else {
    savePartners();
    if (API.isOnline() && partner.hotelId) {
      try { await API.updateAdminHotelStatus(partner.hotelId, nextStatus) } catch (error) { toast(t('toast.bookingFailed'), 'error') }
    }
  }
  await renderPartnerManagement();
}
function deletePartner(id) {
  const partner = state.partners.find(item => item.id === id);
  if (!partner?.demo) return;
  if (!confirmDelete(`partner (${partner.partnerName})`, `ដៃគូ (${partner.partnerName})`)) return;
  const index = state.partners.findIndex(item => item.id === id);
  lastDeleted = { type: 'partner', item: clone(partner), index };
  state.partners = state.partners.filter(item => item.id !== id);
  savePartners();
  renderPartnerManagement();
  toast(t('partner.deleted'), 'success', { undo: undoLastDelete });
}
function renderAdmin() {
  if (!getAuthEmail('admin')) return;
  const confirmed = state.bookings.filter(b => b.status === 'confirmed'), hotels = state.hotels.length, provinceIds = [...new Set(state.hotels.map(h => h.provinceId))];
  const revenue = confirmed.reduce((n, b) => n + b.total, 0);
  $('#statBookings').textContent = confirmed.length;
  $('#statRevenue').innerHTML = `<span class="stat-revenue-value"><strong class="stat-revenue-primary">${formatPrice(revenue)}</strong></span>`;
  $('#statHotels').textContent = hotels;
  $('#statProvinces').textContent = provinceIds.length;
  const bookingQuery = $('#adminBookingSearch').value.trim().toLowerCase();
  const filteredBookings = state.bookings.filter(b => {
    const searchable = `${b.guestName} ${b.guestEmail || b.email || ''} ${b.hotelName} ${b.roomNumber || ''} ${b.roomName || ''}`.toLowerCase();
    return !bookingQuery || searchable.includes(bookingQuery);
  });
  $('#bookingsCount').textContent = t('dashboard.bookingsFound').replace('{count}', filteredBookings.length);
  $('#adminBookingsEmpty').hidden = filteredBookings.length > 0;
  $('#adminBookingsEmpty').textContent = bookingQuery && state.bookings.length ? t('dashboard.noMatchingResults') : t('empty.admin');
  $('#adminBookingsBody').innerHTML = filteredBookings.map(b => `<tr><td><span class="booking-id">${escapeHtml(b.bookingCode || b.id)}</span></td><td>${escapeHtml(b.guestName)}</td><td>${escapeHtml(b.hotelName)}</td><td>${escapeHtml(provinceNameFor(b.provinceId, b.provinceName))}</td><td>#${escapeHtml(b.roomNumber || '—')} · ${escapeHtml(b.roomName)}</td><td>${formatDate(b.checkIn)} → ${formatDate(b.checkOut)}</td><td>${b.guests}</td><td>${money(b.total)}</td><td><span class="badge ${b.status === 'confirmed' ? 'badge-confirmed' : 'badge-cancelled'}">${t(`common.${b.status}`)}</span></td><td class="actions"><button class="btn btn-sm btn-ghost" type="button" data-view="${b.id}"><img src="images/icons/view.svg" alt="" aria-hidden="true">${t('common.view')}</button></td></tr>`).join('');
  renderPartnerManagement();
  const roomQuery = $('#adminRoomSearch').value.trim().toLowerCase();
  const roomType = $('#adminRoomTypeFilter').value;
  const filteredRooms = state.rooms.filter(r => {
    const h = hotelById(r.hotelId);
    const searchable = `${r.roomNumber || ''} ${r.name} ${h?.name || ''} ${r.type || ''}`.toLowerCase();
    return (!roomQuery || searchable.includes(roomQuery)) && (roomType === 'all' || r.type === roomType);
  });
  $('#adminRoomsCount').textContent = t('dashboard.roomsFound').replace('{count}', filteredRooms.length);
  $('#adminRoomsEmpty').hidden = filteredRooms.length > 0;
  $('#adminRoomsEmpty').textContent = roomQuery || roomType !== 'all' ? t('dashboard.noMatchingResults') : t('dashboard.noRooms');
  $('#adminRoomsBody').innerHTML = filteredRooms.map(r => { const h = hotelById(r.hotelId); return `<tr><td>#${escapeHtml(r.roomNumber || '—')} · ${escapeHtml(r.name)}</td><td>${escapeHtml(h?.name || '—')}</td><td>${escapeHtml(roomTypeLabel(r.type))}</td><td>${money(r.price)}</td><td>${r.capacity}</td><td class="actions"><button class="btn btn-sm btn-ghost" type="button" data-edit-room="${r.id}"><img src="images/icons/edit.svg" alt="" aria-hidden="true">${t('common.edit')}</button><button class="btn btn-sm btn-danger" type="button" data-delete-room="${r.id}"><img src="images/icons/trash.svg" alt="" aria-hidden="true">${t('common.delete')}</button></td></tr>` }).join('');
  $('#provinceBreakdown').innerHTML = state.provinces.map(p => { const hotelCount = state.hotels.filter(h => h.provinceId === p.id).length, bookingCount = state.bookings.filter(b => b.provinceId === p.id).length; if (!hotelCount && !bookingCount) return ''; return `<div class="breakdown-item"><strong><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.5" fill="currentColor"/></svg> ${escapeHtml(state.lang === 'km' ? p.nameKh : p.nameEn)}</strong><span>${hotelCount} ${t('common.hotels')} · ${bookingCount} ${t('common.bookings')}</span></div>` }).join('')
}

function updateSearchClearButtons() {
  $$('[data-clear-search]').filter(button => button.dataset.clearSearch).forEach(button => {
    const input = $('#' + button.dataset.clearSearch);
    const resetSelects = (button.dataset.resetSelects || '').split(',').filter(Boolean).map(id => $('#' + id));
    const hasFilter = resetSelects.some(select => select.value !== 'all');
    button.hidden = !input.value.trim() && !hasFilter;
  });
}

function clearLiveSearch(button) {
  const input = $('#' + button.dataset.clearSearch);
  input.value = '';
  (button.dataset.resetSelects || '').split(',').filter(Boolean).forEach(id => {
    const select = $('#' + id);
    if (select) select.value = 'all';
  });
  input.dispatchEvent(new Event('input', { bubbles: true }));
  (button.dataset.resetSelects || '').split(',').filter(Boolean).forEach(id => {
    const select = $('#' + id);
    if (select) select.dispatchEvent(new Event('change', { bubbles: true }));
  });
  updateSearchClearButtons();
}

// === Room Modals ===
function openRoomModal(id) { state.editRoomId = id || null; const r = id ? roomById(id) : null; $('#roomModalTitle').textContent = t(r ? 'roomModal.editTitle' : 'roomModal.addTitle'); $('#roomId').value = r?.id || ''; $('#roomHotel').innerHTML = state.hotels.map(h => { const p = provinceById(h.provinceId); return `<option value="${h.id}">${escapeHtml(`${h.name} — ${p?.nameKh || ''} — ${p?.nameEn || ''}`)}</option>` }).join(''); if (r) { $('#roomHotel').value = r.hotelId; $('#roomName').value = r.name; $('#roomNumber').value = r.roomNumber || ''; $('#roomImageUrl').value = r.imageUrl || ''; $('#roomType').value = r.type; $('#roomPrice').value = r.price; $('#roomCapacity').value = r.capacity; $('#roomAmenities').value = r.amenities.join(', '); $('#roomUnits').value = r.totalUnits || 1; $('#roomDescription').value = r.description || '' } else { $('#roomForm').reset(); $('#roomUnits').value = 1; $('#roomDescription').value = '' } openModal('#roomModal') }
function onRoomSubmit(e) {
  e.preventDefault();
  const id = $('#roomId').value || `r${Date.now()}`;
  const roomName = $('#roomName').value.trim();
  const roomNumber = $('#roomNumber').value.trim();
  const imageUrl = $('#roomImageUrl').value.trim();
  const hotelId = $('#roomHotel').value;
  const r = {
    id,
    hotelId,
    provinceId: hotelById(hotelId).provinceId,
    name: roomName,
    roomNumber,
    imageUrl: imageUrl || uniqueRoomImageUrl(id, Number($('#roomPrice').value)),
    type: $('#roomType').value,
    price: Number($('#roomPrice').value),
    capacity: Number($('#roomCapacity').value),
    icon: 'room',
    amenities: $('#roomAmenities').value.split(',').map(x => x.trim()).filter(Boolean),
    description: $('#roomDescription').value.trim(),
    totalUnits: Number($('#roomUnits').value || 1)
  };
  if (!r.name || !r.roomNumber || r.price < 1 || r.capacity < 1 || r.totalUnits < 1) {
    showRoomErrors([t('toast.roomValidation')]);
    return;
  }
  if (state.rooms.some(x => x.hotelId === r.hotelId && x.roomNumber === r.roomNumber && x.id !== r.id)) {
    showRoomErrors([state.lang === 'km' ? 'លេខបន្ទប់នេះមានរួចហើយនៅសណ្ឋាគារនេះ។' : 'That room number is already used by this hotel.']);
    return;
  }
  const i = state.rooms.findIndex(x => x.id === r.id);
  if (i >= 0) state.rooms[i] = r;
  else state.rooms.push(r);
  saveRooms();
  API.saveRoom(r, i >= 0);
  closeModal('#roomModal');
  initPriceFilter();
  populateRoomSelects();
  renderHotels();
  renderAdmin();
  toast(`${r.name} — ${t('toast.roomSaved')}`, 'success');
}
function showRoomErrors(list) { const b = $('#roomErrors'); b.hidden = false; b.innerHTML = `<ul>${list.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` }
function deleteRoom(id) {
  const r = roomById(id);
  if (!r) return;
  if (!confirmDelete(`room (${r.name})`, `បន្ទប់ (${r.name})`)) return;
  const index = state.rooms.findIndex(x => x.id === id);
  lastDeleted = { type: 'adminRoom', item: clone(r), index };
  state.rooms = state.rooms.filter(x => x.id !== id);
  saveRooms();
  API.deleteRoom(id);
  renderHotels();
  renderAdmin();
  initPriceFilter();
  toast(t('toast.roomDeleted'), 'success', { undo: undoLastDelete });
}

// === Global UI ===
function openModal(sel) { const m = $(sel); m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); const f = m.querySelector('button,input,select,textarea'); setTimeout(() => f?.focus(), 50) }
function closeModal(sel) { const m = $(sel); m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); if (m.id === 'infoModal') state.infoModalKey = null }
function openInfoModal(key) {
  if (!['help', 'cancellation', 'privacy', 'terms'].includes(key)) return;
  state.infoModalKey = key;
  $('#infoModalTitle').textContent = t(`info.${key}.title`);
  $('#infoModalBody').textContent = t(`info.${key}.body`);
  openModal('#infoModal');
}
function openConfirm(title, message, action, label = 'Confirm') { $('#confirmTitle').textContent = title; $('#confirmMessage').textContent = message; state.confirmAction = action; $('#confirmOk').textContent = label; openModal('#confirmModal') }
function toast(message, type = '', options = {}) {
  const w = $('#toastWrap'), e = document.createElement('div');
  e.className = `toast ${type}`;
  const text = document.createElement('span');
  text.textContent = message;
  e.appendChild(text);
  if (typeof options.undo === 'function') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm btn-ghost';
    btn.style.marginLeft = '.5rem';
    btn.textContent = t('common.undo');
    btn.addEventListener('click', () => {
      e.remove();
      options.undo();
    });
    e.appendChild(btn);
  }
  w.appendChild(e);
  setTimeout(() => { e.remove() }, typeof options.undo === 'function' ? 6000 : 3200);
}
document.addEventListener('DOMContentLoaded', async () => {
  await API.bootstrap();
  init();
  initHeroSlideshow();
  $('#navToggle').addEventListener('click', () => { const open = $('#mainNav').classList.toggle('is-open'); $('#navToggle').setAttribute('aria-expanded', String(open)) });
  $('#mainNav').addEventListener('click', e => { if (e.target.closest('a.nav-link')) closeNav() });
  $('#languageToggle').addEventListener('click', () => setLanguage(state.lang === 'km' ? 'en' : 'km'));
  $('#loginOpen').addEventListener('click', openGuestLoginModal);
  $('#guestSignupOpen').addEventListener('click', () => toggleGuestSignup(true));
  $('#guestSignupBack').addEventListener('click', () => toggleGuestSignup(false));
  $('#guestSignupForm').addEventListener('submit', submitGuestSignup);
  $('#partnerBadge').addEventListener('click', () => {
    const open = $('#partnerDropdown').hidden;
    $('#partnerDropdown').hidden = !open;
    $('#partnerBadge').setAttribute('aria-expanded', String(open));
  });
  $('#partnerLogout').addEventListener('click', () => {
    closePartnerDropdown();
    logoutRole('partner');
    navigate('home');
  });
  $('#adminBadge').addEventListener('click', () => {
    const open = $('#adminDropdown').hidden;
    $('#adminDropdown').hidden = !open;
    $('#adminBadge').setAttribute('aria-expanded', String(open));
  });
  $('#adminLogout').addEventListener('click', () => {
    closeAdminDropdown();
    logoutRole('admin');
  });
  $('#profilePhotoInput').addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      toast(t('profile.imageError'), 'error');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (saveProfilePhoto(reader.result)) closeProfileDropdown();
      e.target.value = '';
    };
    reader.onerror = () => {
      toast(t('profile.imageError'), 'error');
      e.target.value = '';
    };
    reader.readAsDataURL(file);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeProfileDropdown();
      closeAdminDropdown();
      closePartnerDropdown();
      $$('.modal.is-open').forEach(m => m.id === 'hotelDetailModal' ? closeHotelDetail() : closeModal('#' + m.id));
    }
    const province = e.target instanceof Element ? e.target.closest('[data-province][role="button"]') : null;
    if (province && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); province.click() }
  });
  $('#searchForm').addEventListener('submit', onSearchSubmit);
  $('#filterProvince').addEventListener('change', e => { state.filters.provinceId = e.target.value; renderHotels() });
  $('#filterStar').addEventListener('change', e => { state.filters.star = e.target.value; renderHotels() });
  $('#filterType').addEventListener('change', e => { state.filters.type = e.target.value; renderHotels() });
  $('#filterSort').addEventListener('change', e => { state.filters.sort = e.target.value; renderHotels() });
  $('#filterPrice').addEventListener('input', e => { state.filters.maxPrice = Math.max(state.filters.minPrice, Number(e.target.value)); e.target.value = state.filters.maxPrice; updatePriceSlider(); renderHotels() });
  $('#filterMinPrice').addEventListener('input', e => { state.filters.minPrice = Math.min(state.filters.maxPrice, Number(e.target.value) || 0); e.target.value = state.filters.minPrice; updatePriceSlider(); renderHotels() });
  $('#filterClear').addEventListener('click', resetHotelFilters);
  $('#bookingRoom').addEventListener('change', () => { onRoomSelectChange(); updateBookingProgress() });
  $('#bookingRoomFilters').addEventListener('click', event => {
    const button = event.target.closest('[data-booking-room-filter]');
    if (!button) return;
    state.bookingRoomTypeFilter = button.dataset.bookingRoomFilter;
    renderBookingRoomCards();
  });
  $('#bookingRoomCards').addEventListener('click', event => {
    const button = event.target.closest('[data-booking-room]');
    if (!button || button.disabled) return;
    const room = roomById(button.dataset.bookingRoom);
    if (!room) return;
    state.bookingRoomNotice = '';
    $('#bookingRoom').value = room.id;
    onRoomSelectChange();
    setBookingStep(2);
  });
  $('#bookingChangeRoom').addEventListener('click', () => { $('#bookingErrors').hidden = true; setBookingStep(1) });
  $('#bookingBackToRoom').addEventListener('click', () => { $('#bookingErrors').hidden = true; setBookingStep(1) });
  $('#bookingBackToDetails').addEventListener('click', () => setBookingStep(2));
  $('#bookingContinuePayment').addEventListener('click', () => {
    const data = { roomId: $('#bookingRoom').value, name: $('#bookingName').value, email: $('#bookingEmail').value, phone: $('#bookingPhone').value, checkIn: $('#bookingCheckIn').value, checkOut: $('#bookingCheckOut').value, guests: $('#bookingGuests').value };
    const errors = validateBooking(data);
    showErrors($('#bookingErrors'), errors, BOOKING_FIELD_MAP, $('#bookingForm'));
    if (errors.length) { $('#bookingErrors').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    $('#bookingErrors').hidden = true;
    setBookingStep(3);
  });
  $('#bookingForm').addEventListener('submit', onBookingSubmit);
  ['bookingName', 'bookingEmail', 'bookingPhone', 'bookingGuests'].forEach(id => ['input', 'change'].forEach(eventName => $('#' + id).addEventListener(eventName, updateBookingProgress)));
  ['bookingCheckIn', 'bookingCheckOut'].forEach(id => {
    $('#' + id).addEventListener('input', updateBookingProgress);
    $('#' + id).addEventListener('change', () => {
      const checkIn = $('#bookingCheckIn').value;
      $('#bookingCheckOut').min = checkIn ? addDaysISO(checkIn, 1) : '';
      const checkOut = $('#bookingCheckOut').value;
      const selected = selectedRoom();
      if (selected && checkIn && checkOut && checkOut > checkIn && !bookingRoomStatus(selected, checkIn, checkOut).available) {
        $('#bookingRoom').value = '';
        state.bookingRoomNotice = t('booking.roomBecameUnavailable');
      } else if (selected && checkIn && checkOut && checkOut > checkIn) {
        state.bookingRoomNotice = '';
      }
      renderSummary();
      updateBookingProgress();
    });
  });
  $('#myBookingsForm').addEventListener('submit', e => { e.preventDefault(); const query = $('#myEmail').value.trim().toLowerCase(); if (isEmail(query)) safeSetEmail(query); renderMyBookings() });
  $('#editForm').addEventListener('submit', onEditSubmit); $('#roomForm').addEventListener('submit', onRoomSubmit);
  $('#partnerForm').addEventListener('submit', onPartnerSubmit);
  $('#partnerRegisterForm').addEventListener('submit', onPartnerRegisterSubmit);
  $('#partnerChangePasswordForm').addEventListener('submit', onPartnerChangePasswordSubmit);
  $('#showPartnerLogin').addEventListener('click', () => togglePartnerAuthMode('login'));
  $$('[data-partner-tab]').forEach(btn => btn.addEventListener('click', () => togglePartnerAuthMode(btn.dataset.partnerTab)));
  $('#generatePartnerPassword').addEventListener('click', () => {
    $('#partnerPassword').value = generateTempPassword();
    $('#partnerPassword').type = 'text';
  });
  $('#partnerHotelForm').addEventListener('submit', onPartnerHotelSubmit);
  $('#partnerRoomForm').addEventListener('submit', onPartnerRoomSubmit);
  $('#adminAddPartner').addEventListener('click', openPartnerModal);
  $('#partnerAddHotel').addEventListener('click', openPartnerHotelModal);
  $('#partnerAddRoom').addEventListener('click', () => openPartnerRoomModal());
  $('#partnerPropertySelect').addEventListener('change', e => {
    state.activePartnerId = e.target.value;
    renderPartnerProperties();
    renderPartnerBookings();
  });
  ['partnerSearch', 'partnerProvinceFilter', 'partnerStatusFilter'].forEach(id => $('#' + id).addEventListener(id === 'partnerSearch' ? 'input' : 'change', renderPartnerManagement));
  ['adminBookingSearch', 'adminRoomSearch'].forEach(id => $('#' + id).addEventListener('input', renderAdmin));
  $('#adminRoomTypeFilter').addEventListener('change', renderAdmin);
  $('#partnerBookingSearch').addEventListener('input', renderPartnerBookings);
  $$('[data-clear-search]').filter(button => button.dataset.clearSearch).forEach(button => button.addEventListener('click', () => clearLiveSearch(button)));
  ['partnerSearch', 'adminBookingSearch', 'adminRoomSearch', 'partnerBookingSearch'].forEach(id => $('#' + id).addEventListener('input', updateSearchClearButtons));
  ['partnerProvinceFilter', 'partnerStatusFilter', 'adminRoomTypeFilter'].forEach(id => $('#' + id).addEventListener('change', updateSearchClearButtons));
  updateSearchClearButtons();
  $('#adminAddRoom').addEventListener('click', () => openRoomModal());
  $('#adminResetDemoData').addEventListener('click', resetDemoData);
  $('#confirmOk').addEventListener('click', () => { const action = state.confirmAction; state.confirmAction = null; closeModal('#confirmModal'); if (action) action() });
  document.addEventListener('submit', e => {
    if (e.target.id === 'reviewForm') {
      e.preventDefault();
      const form = e.target, hotelId = form.dataset.reviewHotel;
      if (!canReviewHotel(hotelId)) {
        if (currentRole() !== 'user') openGuestLoginModal()
        else toast(t('review.verifiedOnly'), 'error');
        return;
      }
      const name = $('#reviewName', form).value.trim(), text = $('#reviewText', form).value.trim(), rating = Number($('#reviewRating', form).value), email = getAuthEmail('user');
      if (!name || !text || rating < 1 || rating > 5) { toast(t('toast.reviewRequired'), 'error'); return }
      const duplicate = reviewsFor(hotelId).some(review => email ? review.email === email : !review.email && review.name.toLowerCase() === name.toLowerCase());
      if (duplicate) { toast(t('toast.reviewDuplicate'), 'error'); return }
      state.reviews.push({ id: `review-${Date.now()}`, hotelId, name, email, text, rating, breakdown: [1, 2, 3, 4].map(i => Number($(`[name="score${i}"]`, form).value)), createdAt: new Date().toISOString() });
      saveReviews(); API.createReview(state.reviews[state.reviews.length - 1]); renderHotels(); renderFavorites(); renderHomeHotels(); if (state.detailHotelId) renderHotelDetail(state.detailHotelId); toast(t('toast.saved'), 'success');
      return;
    }
    if (e.target.matches('[data-auth-form]')) { e.preventDefault(); submitAuthForm(e.target) }
  });
  document.addEventListener('click', e => {
    const target = e.target;
    if (!target.closest('#profileMenu')) closeProfileDropdown();
    if (!target.closest('#adminMenu')) closeAdminDropdown();
    if (!target.closest('#partnerMenu')) closePartnerDropdown();
    const roomTitle = target.closest('[data-room-title-toggle]');
    if (roomTitle) {
      const expanded = roomTitle.getAttribute('aria-expanded') !== 'true';
      roomTitle.setAttribute('aria-expanded', String(expanded));
      roomTitle.classList.toggle('is-expanded', expanded);
      return;
    }
    $$('[data-room-title-toggle][aria-expanded="true"]').forEach(button => {
      button.setAttribute('aria-expanded', 'false');
      button.classList.remove('is-expanded');
    });
    const passwordToggle = target.closest('[data-password-toggle]');
    if (passwordToggle) {
      const input = $('#' + passwordToggle.dataset.passwordToggle);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      passwordToggle.setAttribute('aria-label', t(show ? 'login.hidePassword' : 'login.showPassword'));
      passwordToggle.dataset.i18nAria = show ? 'login.hidePassword' : 'login.showPassword';
      return;
    }
    if (target.closest('#profileAvatar')) {
      const dropdown = $('#profileDropdown');
      const open = dropdown.hidden;
      dropdown.hidden = !open;
      $('#profileAvatar').setAttribute('aria-expanded', String(open));
      return;
    }
    if (target.closest('#changePhoto')) {
      $('#profilePhotoInput').click();
      return;
    }
    if (target.closest('#profileBookings')) {
      closeProfileDropdown();
      navigate('my');
      return;
    }
    if (target.closest('#profileSignOut')) {
      closeProfileDropdown();
      logoutRole('user');
      return;
    }
    const copyCode = target.closest('[data-copy-code]');
    if (copyCode) { copyBookingCode(copyCode.dataset.copyCode); return }
    const printReceipt = target.closest('[data-print-receipt]');
    if (printReceipt) { printBooking(printReceipt.dataset.printReceipt); return }
    const pageLink = target.closest('a[data-page]');
    if (pageLink) {
      e.preventDefault();
      if (pageLink.hasAttribute('data-owner-login-link')) closeModal('#loginModal');
      navigate(pageLink.dataset.route || pageLink.dataset.page);
      return;
    }
    const infoLink = target.closest('[data-info]'); if (infoLink) { e.preventDefault(); openInfoModal(infoLink.dataset.info); return }
    if (target.closest('[data-reset-filters]')) { resetHotelFilters(); return }
    const closeButton = target.closest('[data-close-modal]'); if (closeButton) { const modal = closeButton.closest('.modal'); if (modal) modal.id === 'hotelDetailModal' ? closeHotelDetail() : closeModal(`#${modal.id}`); return }
    const logoutButton = target.closest('[data-auth-logout]'); if (logoutButton) { logoutRole(logoutButton.dataset.authLogout); return }
    const fillDemo = target.closest('[data-fill-demo-role]'); if (fillDemo) { fillDemoRole(fillDemo.dataset.fillDemoRole); return }
    if (target.closest('#continueGuest')) { closeModal('#loginModal'); $('#loginError').hidden = true; return }
    if (target.closest('[data-open-login]')) { openGuestLoginModal(); return }
    const favorite = target.closest('[data-favorite]'); if (favorite) { e.stopPropagation(); if (isGuest()) { openGuestLoginModal(); return } const id = favorite.dataset.favorite; if (state.favorites.includes(id)) { const hotel = hotelById(id); const label = hotel ? hotel.name : id; if (!confirmDelete(`favorite (${label})`, `ចំណូលចិត្ត (${label})`)) return; state.favorites = state.favorites.filter(saved => saved !== id); toast(t('toast.favoriteRemoved'), 'success') } else { state.favorites.push(id); toast(t('toast.favoriteAdded'), 'success') } saveFavorites(); renderHotels(); renderFavorites(); renderHomeHotels(); return }
    const suggestedProvince = target.closest('[data-empty-province]'); if (suggestedProvince) { resetHotelFilters(suggestedProvince.dataset.emptyProvince); return }
    const province = target.closest('[data-province]'); if (province) { state.filters.provinceId = province.dataset.province; $('#filterProvince').value = province.dataset.province; navigate('hotels') }
    const region = target.closest('[data-region]'); if (region) { state.region = region.dataset.region; renderProvinces() }
    const roomDetails = target.closest('[data-room-details]');
    if (roomDetails) { openRoomDetails(roomDetails.dataset.roomDetails); return }
    const hotelCard = target.closest('.hotel-card');
    if (hotelCard) {
      const isOpen = state.detailHotelId === hotelCard.dataset.hotelId
        && state.detailSurface === hotelCard.dataset.hotelSurface
        && $('#hotelDetailModal').classList.contains('is-open');
      if (state.detailHotelId) closeHotelDetail();
      if (isOpen) return;
      state.detailHotelId = hotelCard.dataset.hotelId;
      state.detailSurface = hotelCard.dataset.hotelSurface;
      renderHotelDetail(state.detailHotelId);
      $('#hotelDetailContent').classList.add('is-opening');
      openModal('#hotelDetailModal');
      syncReviewAccess();
      return;
    }
    if (target.closest('[data-close-detail]')) {
      closeHotelDetail();
      return;
    }
    const book = target.closest('[data-book]'); if (book && book.dataset.book) startBooking(book.dataset.book);
    const view = target.closest('[data-view]'); if (view) openBookingView(view.dataset.view);
    const partnerToggle = target.closest('[data-partner-toggle]'); if (partnerToggle) { togglePartnerStatus(partnerToggle.dataset.partnerToggle); return }
    const partnerDelete = target.closest('[data-partner-delete]'); if (partnerDelete) { deletePartner(partnerDelete.dataset.partnerDelete); return }
    const partnerRoomEdit = target.closest('[data-partner-room-edit]'); if (partnerRoomEdit) { openPartnerRoomModal(partnerRoomEdit.dataset.partnerRoomEdit); return }
    const partnerRoomToggle = target.closest('[data-partner-room-toggle]'); if (partnerRoomToggle) { togglePartnerRoomAvailability(partnerRoomToggle.dataset.partnerRoomToggle); return }
    const partnerRoomDelete = target.closest('[data-partner-room-delete]'); if (partnerRoomDelete) { deletePartnerRoom(partnerRoomDelete.dataset.partnerRoomDelete); return }
    const edit = target.closest('[data-edit]'); if (edit) openBookingEdit(edit.dataset.edit);
    const cancel = target.closest('[data-cancel]'); if (cancel) requestCancel(cancel.dataset.cancel);
    const calendar = target.closest('[data-calendar]'); if (calendar) downloadCalendar(calendar.dataset.calendar);
    const print = target.closest('[data-print-booking]'); if (print) printBooking(print.dataset.printBooking);
    const editRoom = target.closest('[data-edit-room]'); if (editRoom) openRoomModal(editRoom.dataset.editRoom);
    const deleteRoomButton = target.closest('[data-delete-room]'); if (deleteRoomButton) deleteRoom(deleteRoomButton.dataset.deleteRoom);
    if (target.closest('[data-clear-search]')) { state.search = null; $('#filterProvince').value = state.filters.provinceId; renderHotels() }
  });

  
});
