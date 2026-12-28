'use strict';

const PROVINCE_REGIONS = ['Central', 'Northwest', 'Northeast', 'West', 'South', 'Southeast', 'Southwest', 'North'];

const CAMBODIA_PROVINCES = [
  { id: 'pp', name: 'Phnom Penh', region: 'Central', description: 'Explore a lively capital of riverside promenades, royal landmarks and Khmer culture.', hotels: 2, image: 'https://img.magnific.com/premium-photo/beautiful-cambodia-land-scape-view-15-1_1179582-1611.jpg?semt=ais_hybrid&w=740&q=80' },
  { id: 'si', name: 'Siem Reap', region: 'Northwest', description: 'A welcoming gateway to Angkor’s ancient temples, bustling markets and local arts.', hotels: 2, image: 'https://wanderlustphotosblog.com/wp-content/uploads/2026/04/Siem-Reap-5.webp' },
  { id: 'ba', name: 'Battambang', region: 'Northwest', description: 'Slow down among rice fields, colonial architecture and a celebrated creative scene.', hotels: 1, image: 'https://cambodia-travelpartner.com/wp-content/uploads/2024/07/Battambang-3x2-1.jpg' },
  { id: 'po', name: 'Pailin', region: 'Northwest', description: 'Discover forested hills, gem-country history and peaceful countryside near the border.', hotels: 1, image: 'https://www.cambotours.com/userfiles/thumbs/phnom-yat-pagoda.jpg' },
  { id: 'bd', name: 'Banteay Meanchey', region: 'Northwest', description: 'Visit lively border towns and the historic Banteay Chhmar temple complex.', hotels: 1, image: 'https://iamcambodiataxi.com/images/attraction/site-thumbnail/banteay-meanchey.jpg' },
  { id: 'od', name: 'Oddar Meanchey', region: 'North', description: 'Find quiet northern landscapes, forest trails and lesser-known Khmer heritage.', hotels: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRftQ3L4ZYG6UFZGKXQod-hSUvpfbapgWoWtMIIihPNAoHvJpgTKh1B5Uj0&s=10' },
  { id: 'pr', name: 'Preah Vihear', region: 'North', description: 'Take in dramatic mountain scenery and the clifftop sanctuary of Preah Vihear.', hotels: 1, image: 'https://www.khmertimeskh.com/wp-content/uploads/2024/07/85038.jpg' },
  { id: 'sr', name: 'Stung Treng', region: 'Northeast', description: 'Follow the Mekong through river islands, wetlands and spectacular waterfalls.', hotels: 1, image: 'https://www.guidetrip.info/asset/img/gallery_album/5b28ce30b7e68.jpg' },
  { id: 'rk', name: 'Ratanakiri', region: 'Northeast', description: 'Explore volcanic lakes, red-earth trails and the highlands of Cambodia’s northeast.', hotels: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyFdcz-U25jcZQJ0Pu4m0PGaewCmdwoGOsywBMA-GPsUKyeRHyscrZzu4&s=10' },
  { id: 'mk', name: 'Mondulkiri', region: 'Northeast', description: 'Enjoy cool highland air, rolling hills, waterfalls and forest conservation areas.', hotels: 1, image: 'https://cloudfront-us-east-1.images.arcpublishing.com/radiofreeasia/Y4CYH5DUVJJZI2DAUPE3EXRQ4A.jpg' },
  { id: 'kr', name: 'Kratie', region: 'Northeast', description: 'Watch the Mekong flow past sleepy riverside towns and rare dolphin habitats.', hotels: 1, image: 'https://www.khmertimeskh.com/wp-content/uploads/2026/03/25032601.jpg' },
  { id: 'kp', name: 'Kampong Thom', region: 'Central', description: 'Uncover the forest temples of Sambor Prei Kuk and the heartland’s open plains.', hotels: 1, image: 'https://s9.kh1.co/__image/w=650,h=419,q=100/0e/0ed47dc0ce9d9820844bd1b9f27604b3abe9423f.jpeg' },
  { id: 'kc', name: 'Kampong Cham', region: 'Central', description: 'Visit Mekong-side pagodas, orchards and relaxed communities along the river.', hotels: 1, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh8niYO_LazA_REVsCgI7VlJBvlK1I6-eKIRRM-PhHTVfJvhyphenhyphenlYsFh59eRK4nZRhF2kyrfh2Nh0QEjxaFXs6m2arKqGirF5o9-a-KPt3uM_ud4_NvPI1UEbxZ-HzrRR69Q8g0XnuU0e8knY/s640/kompongcham.jpg' },
  { id: 'ks', name: 'Kampong Speu', region: 'Central', description: 'Escape toward mountain foothills, palm-sugar farms and countryside trails.', hotels: 1, image: 'https://www.asiakingtravel.com/cuploads/files/Kampong-Speu-1(2).jpg' },
  { id: 'kk', name: 'Kandal', region: 'Central', description: 'Discover riverside villages, local markets and countryside just beyond the capital.', hotels: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW1PpcJFyjyb3QuUN_iEgCfl5c4RKUNYnzaxDH-OdvLzljWmIGo8PDSBU&s=10' },
  { id: 'tb', name: 'Tbong Khmum', region: 'Southeast', description: 'See the quieter east through rubber plantations, farmland and small-town life.', hotels: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMnxynMwdezq-L0x7zHbLkmK-C5TQehWAVpHLIppSNU-zNEbhbq1xpb9c&s=10' },
  { id: 'sv', name: 'Svay Rieng', region: 'Southeast', description: 'A gentle eastern getaway of green fields, friendly towns and borderland culture.', hotels: 1, image: 'https://dnf06fpg9xipc.cloudfront.net/geocambodia/province-landmark/20.jpg' },
  { id: 'pv', name: 'Prey Veng', region: 'Southeast', description: 'Travel through fertile lowlands, temple sites and villages along the Mekong basin.', hotels: 1, image: 'https://tameninaru-info.com/wp-content/uploads/2025/02/46f4cfc0-1448-4a27-af25-b1e4e8a28fca-1.jpg' },
  { id: 'ka', name: 'Kampot', region: 'South', description: 'Pair riverside sunsets with pepper farms, limestone hills and a relaxed old town.', hotels: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxu5ygS8dU1DlyW68pjgGBTrI1KdRXSrUsfytH_ZDi_XxDG_vKw4Fr785U&s=10' },
  { id: 'ke', name: 'Kep', region: 'South', description: 'A quiet coastal hideaway known for fresh crab, sea views and leafy lanes.', hotels: 1, image: 'https://www.cpp.org.kh/wp-content/uploads/2019/02/36886-768x511.jpg' },
  { id: 'tk', name: 'Takeo', region: 'South', description: 'Explore ancient temples, peaceful lakes and the historic landscapes of the south.', hotels: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlOBFIZ13nC5LtWSvOXasnBouVxAgOESqlJK4A31ayHDh6eH748KcyDBY&s=10' },
  { id: 'kh', name: 'Koh Kong', region: 'Southwest', description: 'Discover rainforest, island coves and waterfalls where mountains meet the sea.', hotels: 1, image: 'https://c8.alamy.com/comp/RJ5T7C/cambodia-preah-koh-kong-krong-khemara-phoumin-koh-kong-province-maritime-port-monument-on-highway-48-RJ5T7C.jpg' },
  { id: 'ps', name: 'Preah Sihanouk', region: 'Southwest', description: 'Set out for sandy beaches, island-hopping and sunsets over the Gulf of Thailand.', hotels: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf-vk1cca1ZLb_FGn8RLiPGgrn_T1GjaFlz3-sb4989A&s=10' },
  { id: 'kt', name: 'Kampong Chhnang', region: 'West', description: 'Experience floating villages, lakeside scenery and Cambodia’s pottery traditions.', hotels: 1, image: 'https://cambodialifestyle.com/wp-content/uploads/2024/04/Kampong-Chhnang-1-1024x576.jpg' },
  { id: 'pu', name: 'Pursat', region: 'West', description: 'Head toward the Cardamom foothills for forest, waterfalls and open countryside.', hotels: 1, image: 'https://cambodia.thajsko.com/wp-content/uploads/Pursat-02.jpg' }
];

const REGION_LABELS = {
  All: 'All',
  Central: 'Central',
  Northwest: 'Northwest',
  Northeast: 'Northeast',
  West: 'West',
  South: 'South',
  Southeast: 'Southeast',
  Southwest: 'Southwest',
  North: 'North'
};

const HOTEL_ICON = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 20V5.8c0-.5.4-.8.8-.8h7.4c.5 0 .8.3.8.8V20M12 10h8.2c.5 0 .8.3.8.8V20M2 20h20M6 8h3m-3 4h3m-3 4h3m7-3h2m-2 3h2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const filterContainer = document.querySelector('#provinceFilters');
const provinceGrid = document.querySelector('#provinceGrid');
const provinceResultCount = document.querySelector('#provinceResultCount');
const provinceDialog = document.querySelector('#provinceDialog');
let activeRegion = 'All';

function renderFilters() {
  filterContainer.innerHTML = ['All', ...PROVINCE_REGIONS].map(region => `
    <button class="province-filter${region === activeRegion ? ' is-active' : ''}"
      type="button" data-region="${region}" aria-pressed="${region === activeRegion}">
      ${REGION_LABELS[region]}
    </button>
  `).join('');
}

function provinceCard(province) {
  return `
    <button class="province-card" type="button" data-province-id="${province.id}"
      aria-label="Explore ${province.name}, ${province.region}">
      <span class="province-card-image-wrap">
        <img class="province-card-image" src="${province.image}" alt="${province.name}, Cambodia"
          loading="lazy" decoding="async" data-fallback="false">
        <span class="province-region-badge">${province.region}</span>
      </span>
      <span class="province-card-content">
        <span class="province-card-title" role="heading" aria-level="2">${province.name}</span>
        <span class="province-card-description">${province.description}</span>
        <span class="province-card-meta">${HOTEL_ICON}<span>${province.hotels} ${province.hotels === 1 ? 'hotel' : 'hotels'} available</span></span>
      </span>
    </button>
  `;
}

function renderProvinces() {
  const provinces = activeRegion === 'All'
    ? CAMBODIA_PROVINCES
    : CAMBODIA_PROVINCES.filter(province => province.region === activeRegion);

  provinceGrid.innerHTML = provinces.length
    ? provinces.map(provinceCard).join('')
    : '<p class="province-empty">No provinces found in this region.</p>';
  provinceResultCount.textContent = `${provinces.length} ${provinces.length === 1 ? 'province' : 'provinces'}${activeRegion === 'All' ? ' across Cambodia' : ` in ${activeRegion}`}`;
}

function showProvinceDetails(province) {
  document.querySelector('#provinceDialogImage').src = province.image;
  document.querySelector('#provinceDialogImage').alt = `${province.name}, Cambodia`;
  document.querySelector('#provinceDialogRegion').textContent = province.region;
  document.querySelector('#provinceDialogTitle').textContent = province.name;
  document.querySelector('#provinceDialogDescription').textContent = province.description;
  document.querySelector('#provinceDialogCount').textContent = province.hotels;
  provinceDialog.showModal();
}

filterContainer.addEventListener('click', event => {
  const button = event.target.closest('[data-region]');
  if (!button) return;
  activeRegion = button.dataset.region;
  renderFilters();
  renderProvinces();
});

provinceGrid.addEventListener('click', event => {
  const card = event.target.closest('[data-province-id]');
  if (!card) return;
  const province = CAMBODIA_PROVINCES.find(item => item.id === card.dataset.provinceId);
  if (province) showProvinceDetails(province);
});

provinceGrid.addEventListener('error', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || image.dataset.fallback === 'true') return;
  image.dataset.fallback = 'true';
  image.classList.add('is-fallback');
  image.src = 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=80';
}, true);

document.querySelector('[data-close-dialog]').addEventListener('click', () => provinceDialog.close());
provinceDialog.addEventListener('click', event => {
  if (event.target === provinceDialog) provinceDialog.close();
});

renderFilters();
renderProvinces();
