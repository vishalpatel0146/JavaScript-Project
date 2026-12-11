const target = document.getElementById('demoOrders');
let orders = [];
try { const value = JSON.parse(localStorage.getItem('rc-demo-orders') || '[]'); orders = Array.isArray(value) ? value : []; } catch { orders = []; }
const money = amount => `₹${Number(amount || 0).toLocaleString('en-IN')}`;
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[char]));
if (!orders.length) {
  target.innerHTML = '<div class="demo-notice"><strong>No demo orders yet</strong><span>Visit the food menu and try the sample checkout to create a local demo order.</span><a href="food.html">Open food menu →</a></div>';
} else {
  target.innerHTML = orders.map(order => `<article class="live-card demo-order-card"><div class="d-flex justify-content-between flex-wrap gap-2"><div><h2>${escapeHtml(order.id)}</h2><small>${escapeHtml(new Date(order.createdAt).toLocaleString('en-IN'))}</small></div><span class="sample-tag">DEMO ONLY</span></div><ul>${(Array.isArray(order.items) ? order.items : []).map(item => `<li>${escapeHtml(item.name)} × ${Number(item.qty) || 0} — ${money((Number(item.price)||0)*(Number(item.qty)||0))}</li>`).join('')}</ul><strong>Total: ${money(order.total)}</strong><h3 class="mt-3">Illustrative tracking timeline</h3><ol class="demo-tracking"><li>Demo order created</li><li>Sample preparation step</li><li>Sample completion step</li></ol><p class="mb-0"><small>This timeline is a UI demonstration. No real order, preparation or delivery exists.</small></p></article>`).join('');
}
