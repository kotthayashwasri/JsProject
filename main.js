/* ArtistryHub - Shared JS: cart, wishlist, search, product rendering */

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function setCart(arr) {
  localStorage.setItem('cart', JSON.stringify(arr));
}

function getWishlist() {
  return JSON.parse(localStorage.getItem('wishlist') || '[]');
}

function setWishlist(arr) {
  localStorage.setItem('wishlist', JSON.stringify(arr));
}

function updateCartCount() {
  const el = document.getElementById('cartCount');
  if (el) el.textContent = getCart().length;
}

function updateWishlistCount() {
  const el = document.getElementById('wishlistCount');
  if (el) el.textContent = getWishlist().length;
}

function addToCart(id) {
  const cart = getCart();
  cart.push(id);
  setCart(cart);
  updateCartCount();
  if (typeof showToast === 'function') showToast('Added to cart');
  else alert('Added to cart');
}

function addToWishlist(id) {
  let wishlist = getWishlist();
  if (wishlist.includes(id)) {
    if (typeof showToast === 'function') showToast('Already in wishlist');
    return;
  }
  wishlist.push(id);
  setWishlist(wishlist);
  updateWishlistCount();
  if (typeof showToast === 'function') showToast('Added to wishlist ❤️');
  else alert('Added to wishlist ❤️');
}

function removeFromCart(id) {
  const cart = getCart();
  const idx = cart.indexOf(id);
  if (idx > -1) {
    cart.splice(idx, 1);
    setCart(cart);
    updateCartCount();
  }
}

function removeFromWishlist(id) {
  let wishlist = getWishlist().filter(x => x !== id);
  setWishlist(wishlist);
  updateWishlistCount();
}

function formatPrice(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

function productCard(p, options) {
  const showDiscount = p.originalPrice || p.discount;
  const discountBadge = p.discount ? `<span class="badge-discount">${p.discount}</span>` : '';
  const priceHtml = showDiscount && p.originalPrice
    ? `<span class="product-price">${formatPrice(p.price)} <small>${formatPrice(p.originalPrice)}</small> ${discountBadge}</span>`
    : `<span class="product-price">${formatPrice(p.price)}</span> ${discountBadge}`;
  return `
    <div class="product-card card">
      <a href="#" onclick="event.preventDefault();" class="text-decoration-none text-dark">
        <img src="${p.image}" class="card-img-top" alt="${(p.name || '').replace(/"/g, '&quot;')}" onerror="this.src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64'" />
        <div class="card-body">
          <h6 class="product-title">${p.name}</h6>
          <p class="product-desc">${p.description || ''}</p>
          ${priceHtml}
        </div>
      </a>
      <div class="card-footer bg-white border-0 d-flex justify-content-between align-items-center">
        <button type="button" class="btn btn-sm btn-outline-primary" onclick="addToCart(${p.id})">Add to Cart</button>
        <button type="button" class="btn btn-sm btn-outline-danger" onclick="addToWishlist(${p.id})"><i class="bi bi-heart"></i></button>
      </div>
    </div>
  `;
}

function renderProductScroll(list, container) {
  if (!container) return;
  container.innerHTML = '';
  list.forEach(p => {
    const wrap = document.createElement('div');
    wrap.innerHTML = productCard(p);
    const card = wrap.firstElementChild;
    if (card) container.appendChild(card);
  });
}

function renderProducts(list, container, useGrid) {
  const target = container || document.getElementById('productGrid');
  if (!target) return;
  target.innerHTML = '';
  const row = document.createElement('div');
  row.className = useGrid !== false ? 'row g-3 product-grid' : 'row g-3';
  list.forEach(p => {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-4 col-lg-3';
    col.innerHTML = productCard(p);
    row.appendChild(col);
  });
  target.appendChild(row);
}

function handleSearch() {
  const q = document.getElementById('searchInput');
  const query = (q && q.value && q.value.trim()) || '';
  if (query) window.location.href = 'search.html?q=' + encodeURIComponent(query);
  else window.location.href = 'search.html';
}

function getProductsByCategory(cat) {
  if (typeof products === 'undefined') return [];
  return products.filter(p => p.category === cat);
}

function searchProducts(query) {
  if (typeof products === 'undefined') return [];
  const q = (query || '').toLowerCase();
  if (!q) return products;
  return products.filter(p =>
    (p.name && p.name.toLowerCase().includes(q)) ||
    (p.category && p.category.toLowerCase().includes(q)) ||
    (p.description && p.description.toLowerCase().includes(q))
  );
}

function getProductById(id) {
  if (typeof products === 'undefined') return null;
  return products.find(p => p.id === parseInt(id, 10));
}
