const MENU_KEY = 'restaurant_menu';
const ORDERS_KEY = 'restaurant_orders';
const MENU_VERSION = '3'; // unsplash rasmlari

// Versiya o'zgarganda menyuni yangilash
if (localStorage.getItem('menu_version') !== MENU_VERSION) {
  localStorage.removeItem(MENU_KEY);
  localStorage.setItem('menu_version', MENU_VERSION);
}

// Boshlang'ich menyu
const defaultMenu = [
  { id: 1, name: "Osh", price: 25000, category: "taom", emoji: "🍚",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80" },
  { id: 2, name: "Shashlik", price: 35000, category: "taom", emoji: "🍢",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80" },
  { id: 3, name: "Lag'mon", price: 22000, category: "taom", emoji: "🍜",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80" },
  { id: 4, name: "Manti", price: 20000, category: "taom", emoji: "🥟",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80" },
  { id: 5, name: "Coca-Cola", price: 8000, category: "ichimlik", emoji: "🥤",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&q=80" },
  { id: 6, name: "Choy", price: 5000, category: "ichimlik", emoji: "🍵",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80" },
  { id: 7, name: "Limonad", price: 10000, category: "ichimlik", emoji: "🍋",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80" },
  { id: 8, name: "Tort", price: 18000, category: "desert", emoji: "🎂",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80" },
  { id: 9, name: "Muzqaymoq", price: 12000, category: "desert", emoji: "🍦",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80" },
];

function getMenu() {
  const stored = localStorage.getItem(MENU_KEY);
  if (!stored) {
    localStorage.setItem(MENU_KEY, JSON.stringify(defaultMenu));
    return defaultMenu;
  }
  return JSON.parse(stored);
}

function saveMenu(menu) {
  localStorage.setItem(MENU_KEY, JSON.stringify(menu));
}

function getOrders() {
  return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function formatPrice(p) {
  return p.toLocaleString('uz-UZ') + " so'm";
}

function statusLabel(s) {
  const map = {
    pending: "⏳ Kutilmoqda",
    preparing: "👨‍🍳 Tayyorlanmoqda",
    ready: "✅ Tayyor",
    delivered: "🎉 Yetkazildi"
  };
  return map[s] || s;
}
