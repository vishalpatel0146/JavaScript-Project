const restaurants = [
  { id: 1, name: 'Platform Pantry', type: 'North Indian meals', rating: '4.5', time: '25–30 min', emoji: '🍱' },
  { id: 2, name: 'Trackside Cafe', type: 'Snacks and beverages', rating: '4.3', time: '15–20 min', emoji: '☕' },
  { id: 3, name: 'Express Kitchen', type: 'South Indian and wraps', rating: '4.6', time: '20–25 min', emoji: '🥪' }
];
const menu = [
  { id: 1, restaurantId: 1, name: 'Veg Meal Box', desc: 'Rice, dal, seasonal vegetable and roti.', price: 140, emoji: '🍱' },
  { id: 2, restaurantId: 1, name: 'Paneer Thali', desc: 'Paneer curry, dal, rice and roti.', price: 180, emoji: '🍛' },
  { id: 3, restaurantId: 2, name: 'Veg Sandwich', desc: 'Grilled sandwich with vegetable filling.', price: 90, emoji: '🥪' },
  { id: 4, restaurantId: 2, name: 'Tea', desc: 'A cup of hot tea.', price: 25, emoji: '☕' },
  { id: 5, restaurantId: 2, name: 'Fruit Bowl', desc: 'Seasonal cut fruit bowl.', price: 70, emoji: '🍎' },
  { id: 6, restaurantId: 3, name: 'Idli Sambar', desc: 'Steamed idli with sambar and chutney.', price: 80, emoji: '🥣' },
  { id: 7, restaurantId: 3, name: 'Paneer Wrap', desc: 'Paneer and fresh vegetables in a soft wrap.', price: 110, emoji: '🌯' }
];
const CART_KEY = 'rc-food-cart';
const ORDERS_KEY = 'rc-demo-orders';
const money = value => `₹${value.toLocaleString('en-IN')}`;
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(item => menu.some(product => product.id === Number(item.id)) && Number.isInteger(Number(item.qty)) && Number(item.qty) > 0).map(item => ({ id: Number(item.id), qty: Math.min(99, Number(item.qty)) })) : [];
  } catch { return []; }
}
let cart = readCart();
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}
function renderRestaurants() {
  const restaurantElement = document.getElementById('restaurantList');
  restaurantElement.innerHTML = restaurants.map(item => `<article class="restaurant-card"><span>${item.emoji}</span><div><strong>${item.name}</strong><small>${item.type} · ★ ${item.rating} · ${item.time}</small></div><span class="restaurant-tag">DEMO</span></article>`).join('');
}
function renderMenu() {
  const menuElement = document.getElementById('foodMenu');
  menuElement.innerHTML = menu.map(item => `
    <article class="food-item">
      <div class="food-emoji">${item.emoji}</div><small>${restaurants.find(r => r.id === item.restaurantId).name}</small><h3>${item.name}</h3><p>${item.desc}</p>
      <div class="food-item-bottom"><strong>${money(item.price)}</strong><button class="btn btn-primary btn-sm" type="button" data-add="${item.id}">Add to cart</button></div>
    </article>`).join('');
  menuElement.querySelectorAll('[data-add]').forEach(button => button.addEventListener('click', () => {
    const id = Number(button.dataset.add);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.qty = Math.min(99, existing.qty + 1);
    else cart.push({ id, qty: 1 });
    saveCart();
  }));
}
function renderCart() {
  const wrap = document.getElementById('cartItems');
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + menu.find(product => product.id === item.id).price * item.qty, 0);
  document.getElementById('cartCount').textContent = `${count} item${count === 1 ? '' : 's'}`;
  document.getElementById('cartTotal').textContent = money(total);
  wrap.innerHTML = cart.length ? cart.map(item => {
    const product = menu.find(entry => entry.id === item.id);
    return `<div class="cart-row"><div><strong>${product.name}</strong><small>${money(product.price)} each</small></div>
      <div class="cart-quantity"><button type="button" aria-label="Decrease ${product.name}" data-minus="${item.id}">−</button><span>${item.qty}</span><button type="button" aria-label="Increase ${product.name}" data-plus="${item.id}">+</button><button type="button" data-remove="${item.id}" aria-label="Remove ${product.name}">Remove</button></div>
      <strong>${money(product.price * item.qty)}</strong></div>`;
  }).join('') : '<p class="cart-empty">Your cart is empty.</p>';
  wrap.querySelectorAll('[data-plus]').forEach(button => button.addEventListener('click', () => changeQuantity(Number(button.dataset.plus), 1)));
  wrap.querySelectorAll('[data-minus]').forEach(button => button.addEventListener('click', () => changeQuantity(Number(button.dataset.minus), -1)));
  wrap.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => {
    cart = cart.filter(item => item.id !== Number(button.dataset.remove));
    saveCart();
  }));
}
function changeQuantity(id, delta) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(entry => entry.id !== id);
  else item.qty = Math.min(99, item.qty);
  saveCart();
}
document.getElementById('checkoutButton').addEventListener('click', () => {
  const message = document.getElementById('checkoutMessage');
  if (!cart.length) { message.textContent = 'Add an item before demo checkout.'; return; }
  let orders = [];
  try { const savedOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); orders = Array.isArray(savedOrders) ? savedOrders : []; } catch { orders = []; }
  const total = cart.reduce((sum, item) => sum + menu.find(product => product.id === item.id).price * item.qty, 0);
  const order = {
    id: `RC-DEMO-${Date.now().toString().slice(-7)}`,
    createdAt: new Date().toISOString(),
    items: cart.map(item => ({ ...item, name: menu.find(product => product.id === item.id).name, price: menu.find(product => product.id === item.id).price })),
    total,
    status: 'DEMO CONFIRMED'
  };
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.slice(0, 20)));
  cart = [];
  saveCart();
  message.textContent = `Demo order ${order.id} created. No restaurant was contacted and no real delivery or payment occurred. View it on the Demo orders page.`;
});
renderRestaurants();
renderMenu();
renderCart();
