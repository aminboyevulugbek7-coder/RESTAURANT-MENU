function renderOrders() {
  const orders = getOrders();
  const container = document.getElementById('ordersList');

  if (orders.length === 0) {
    container.innerHTML = '<p class="empty-msg">Hali buyurtma berilmagan</p>';
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <span class="order-id">🪑 ${order.table}-stol &nbsp;|&nbsp; #${order.id}</span>
        <span class="status-badge status-${order.status}">${statusLabel(order.status)}</span>
      </div>
      <div class="order-items">
        ${order.items.map(i => `${i.emoji || '🍽️'} ${i.name} × ${i.qty}`).join(' &nbsp;|&nbsp; ')}
      </div>
      <div class="order-total">${formatPrice(order.total)}</div>
      <div class="order-date">${order.date}</div>
    </div>
  `).join('');
}

renderOrders();
