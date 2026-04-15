// ---- PAROL ----
const ADMIN_PIN = '1234'; // <-- shu yerda parolni o'zgartiring

function checkPin() {
  const input = document.getElementById('pinInput').value;
  if (input === ADMIN_PIN) {
    sessionStorage.setItem('adminAuth', 'true');
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminContent').style.display = 'block';
    renderAdminOrders();
    renderAdminMenu();
  } else {
    document.getElementById('pinError').textContent = '❌ Parol noto\'g\'ri!';
    document.getElementById('pinInput').value = '';
    document.getElementById('pinInput').focus();
  }
}

function logout() {
  sessionStorage.removeItem('adminAuth');
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('adminContent').style.display = 'none';
  document.getElementById('pinInput').value = '';
  document.getElementById('pinError').textContent = '';
}

window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('adminAuth') === 'true') {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminContent').style.display = 'block';
    renderAdminOrders();
    renderAdminMenu();
  }
});

function showTab(tabId, btn) {
  document.querySelectorAll('.admin-section').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.admin-tabs .tab').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).style.display = 'block';
  btn.classList.add('active');
}

// ---- ORDERS ----
function renderAdminOrders() {
  const orders = getOrders();
  const container = document.getElementById('adminOrdersList');

  if (orders.length === 0) {
    container.innerHTML = '<p class="empty-msg">Hali buyurtma yo\'q</p>';
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <span class="order-id">🪑 ${order.table}-stol &nbsp;|&nbsp; #${order.id}</span>
        <select class="status-select" onchange="updateStatus(${order.id}, this.value)">
          <option value="pending"   ${order.status === 'pending'   ? 'selected' : ''}>⏳ Kutilmoqda</option>
          <option value="preparing" ${order.status === 'preparing' ? 'selected' : ''}>👨‍🍳 Tayyorlanmoqda</option>
          <option value="ready"     ${order.status === 'ready'     ? 'selected' : ''}>✅ Tayyor</option>
          <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>🎉 Yetkazildi</option>
        </select>
      </div>
      <div class="order-items">
        ${order.items.map(i => `${i.emoji || '🍽️'} ${i.name} × ${i.qty}`).join(' &nbsp;|&nbsp; ')}
      </div>
      <div class="order-total">${formatPrice(order.total)}</div>
      <div class="order-date">${order.date}</div>
    </div>
  `).join('');
}

function updateStatus(orderId, newStatus) {
  const orders = getOrders();
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    saveOrders(orders);
  }
}

// ---- MENU ----
function renderAdminMenu() {
  const menu = getMenu();
  const grid = document.getElementById('adminMenuGrid');

  grid.innerHTML = menu.map(item => `
    <div class="admin-menu-card">
      <div class="admin-card-img">
        ${item.image
          ? `<img src="${item.image}" alt="${item.name}" onerror="this.parentElement.innerHTML='<span style=\\'font-size:2.4rem\\'>${item.emoji || '🍽️'}</span>'" />`
          : `<span style="font-size:2.4rem">${item.emoji || '🍽️'}</span>`
        }
      </div>
      <h3>${item.name}</h3>
      <div class="price">${formatPrice(item.price)}</div>
      <div class="category-badge">${item.category}</div>
      <div class="card-actions" style="margin-top:10px">
        <button class="btn-edit" onclick="editItem(${item.id})">✏️ Tahrir</button>
        <button class="btn-danger" onclick="deleteItem(${item.id})">🗑️ O'chir</button>
      </div>
    </div>
  `).join('');
}

function editItem(id) {
  const menu = getMenu();
  const item = menu.find(i => i.id === id);
  if (!item) return;
  document.getElementById('editId').value = item.id;
  document.getElementById('itemName').value = item.name;
  document.getElementById('itemPrice').value = item.price;
  document.getElementById('itemCategory').value = item.category;
  document.getElementById('itemEmoji').value = item.emoji || '';
  document.getElementById('itemImage').value = item.image || '';
}

function deleteItem(id) {
  if (!confirm('Haqiqatan ham o\'chirmoqchimisiz?')) return;
  const menu = getMenu().filter(i => i.id !== id);
  saveMenu(menu);
  renderAdminMenu();
}

function resetForm() {
  document.getElementById('editId').value = '';
  document.getElementById('menuForm').reset();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('menuForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const menu = getMenu();
    const editId = document.getElementById('editId').value;
    const name = document.getElementById('itemName').value.trim();
    const price = parseInt(document.getElementById('itemPrice').value);
    const category = document.getElementById('itemCategory').value;
    const emoji = document.getElementById('itemEmoji').value.trim() || '🍽️';
    const image = document.getElementById('itemImage').value.trim();

    if (editId) {
      const item = menu.find(i => i.id === parseInt(editId));
      if (item) { item.name = name; item.price = price; item.category = category; item.emoji = emoji; item.image = image; }
    } else {
      menu.push({ id: Date.now(), name, price, category, emoji, image });
    }

    saveMenu(menu);
    resetForm();
    renderAdminMenu();
  });
});
