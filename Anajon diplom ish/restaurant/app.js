let cart = [];
let currentCategory = 'all';

function renderMenu() {
  const menu = getMenu();
  const grid = document.getElementById('menuGrid');
  const filtered = currentCategory === 'all' ? menu : menu.filter(i => i.category === currentCategory);

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="empty-msg">Bu kategoriyada taom yo\'q</p>';
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="menu-card">
      <div class="menu-card-img-wrap">
        ${item.image
          ? `<img src="${item.image}" alt="${item.name}" onerror="this.parentElement.innerHTML='<span class=\\'card-emoji\\'>${item.emoji || '🍽️'}</span>'" />`
          : `<span class="card-emoji">${item.emoji || '🍽️'}</span>`
        }
      </div>
      <div class="menu-card-body">
        <div class="category-badge">${item.category}</div>
        <h3>${item.name}</h3>
        <div class="price">${formatPrice(item.price)}</div>
        <button class="btn-add" onclick="addToCart(${item.id})"><span>+ Savatga qo'shish</span></button>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  const menu = getMenu();
  const item = menu.find(i => i.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartBar();
  showToast(`${item.name} savatga qo'shildi`);
}

function updateCartBar() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = `${total} ta mahsulot`;
}

function openCart() {
  renderCartItems();
  document.getElementById('cartModal').classList.add('open');
}

function closeCart() {
  document.getElementById('cartModal').classList.remove('open');
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-msg">Savatcha bo\'sh</p>';
    document.getElementById('cartTotal').textContent = '0';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span class="cart-item-name">${item.emoji || '🍽️'} ${item.name}</span>
      <div class="cart-item-controls">
        <button onclick="changeQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
      <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
    </div>
  `).join('');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = formatPrice(total);
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  renderCartItems();
  updateCartBar();
}

function placeOrder() {
  if (cart.length === 0) return;
  const tableSelect = document.getElementById('tableSelect');
  const table = tableSelect.value;
  if (!table) {
    tableSelect.style.borderColor = '#e74c3c';
    tableSelect.focus();
    showToast('Iltimos, stol tanlang!');
    return;
  }
  tableSelect.style.borderColor = '#c0392b';
  const orders = getOrders();
  const newOrder = {
    id: Date.now(),
    table: table,
    items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price, emoji: i.emoji })),
    total: cart.reduce((s, i) => s + i.price * i.qty, 0),
    status: 'pending',
    date: new Date().toLocaleString('uz-UZ')
  };
  orders.unshift(newOrder);
  saveOrders(orders);
  cart = [];
  tableSelect.value = '';
  updateCartBar();
  closeCart();
  showToast('Buyurtma muvaffaqiyatli berildi!');
}

function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Category tabs
document.querySelectorAll('.tab[data-cat]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab[data-cat]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.cat;
    renderMenu();
  });
});

renderMenu();
