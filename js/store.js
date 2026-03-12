function renderStoreList() {
  const list = document.getElementById('store-list');
  if (!list || !Array.isArray(stores)) return;

  list.innerHTML = stores.map(store => `
    <button type="button" onclick="selectStore(${store.id})" id="store-card-${store.id}" class="w-full text-left p-6 rounded-2xl bg-white border border-transparent hover:border-stone-100 cursor-pointer transition-all">
      <h3 class="font-bold text-[#1e3932] text-sm mb-1">${store.name}</h3>
      <p class="text-[10px] text-stone-400 font-bold mb-3">${store.address}</p>
      <div class="flex items-center text-[9px] font-black tracking-widest text-stone-400 uppercase">
        <i data-lucide="clock" class="w-3 h-3 mr-1.5"></i>
        ${store.hours}
      </div>
      <p class="mt-3 text-[10px] text-stone-500 font-medium">${store.loc}</p>
    </button>
  `).join('');

  initializeIcons();
  selectStore(1);
}

function selectStore(id) {
  const store = stores.find(s => s.id === id);
  if (!store) return;

  document.querySelectorAll('[id^="store-card-"]').forEach(el => el.classList.remove('store-active'));
  const activeCard = document.getElementById(`store-card-${id}`);
  if (activeCard) activeCard.classList.add('store-active');

  const iframe = document.getElementById('google-map');
  const overlay = document.getElementById('map-overlay');
  if (!iframe) return;

  if (overlay) overlay.style.opacity = '1';

  const query = encodeURIComponent(`${store.address} ${store.name}`);
  iframe.src = `https://maps.google.com/maps?q=${query}&z=16&output=embed&iwloc=addr`;

  iframe.onload = () => {
    if (overlay) overlay.style.opacity = '0';
  };

  initializeIcons();
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page === 'store') {
    renderStoreList();
  }
});
