const STARUP = {
  currentUser: null,
  users: [],
  products: [],
  orders: [],
  reviews: [],
  cart: []
};

const VENDEDORES = [
  {
    id: 'v1',
    name: 'Frutas Frescas Martínez',
    owner: 'Carlos Martínez',
    email: 'carlos@frutas.com',
    phone: '555-123-4567',
    address: 'Mercado Central, Local 42, Pasillo 3',
    schedule: 'Lunes a Sábado: 6:00 AM - 4:00 PM',
    scheduleDetails: {
      lunes: '6:00 AM - 4:00 PM',
      martes: '6:00 AM - 4:00 PM',
      miercoles: '6:00 AM - 4:00 PM',
      jueves: '6:00 AM - 4:00 PM',
      viernes: '6:00 AM - 5:00 PM',
      sabado: '6:00 AM - 3:00 PM',
      domingo: 'Cerrado'
    },
    description: 'Frutas frescas de temporada traídas directamente del campo. Orgánicas y de alta calidad.',
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400',
    banner: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800'
  },
  {
    id: 'v2',
    name: 'Verduras Doña Rosa',
    owner: 'Rosa Elena Gómez',
    email: 'rosa@verduras.com',
    phone: '555-234-5678',
    address: 'Mercado Sur, Local 15, Pasillo 1',
    schedule: 'Lunes a Domingo: 5:00 AM - 3:00 PM',
    scheduleDetails: {
      lunes: '5:00 AM - 3:00 PM',
      martes: '5:00 AM - 3:00 PM',
      miercoles: '5:00 AM - 3:00 PM',
      jueves: '5:00 AM - 3:00 PM',
      viernes: '5:00 AM - 4:00 PM',
      sabado: '5:00 AM - 2:00 PM',
      domingo: '6:00 AM - 1:00 PM'
    },
    description: 'Verduras cultivadas en invernaderos locales. Frescura garantizada todos los días.',
    rating: 4.6,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400',
    banner: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800'
  },
  {
    id: 'v4',
    name: 'Abarrotes La Esquina',
    owner: 'Ana y Pedro López',
    email: 'contacto@abarrotes.com',
    phone: '555-456-7890',
    address: 'Centro Comercial, Planta Baja, Local 7',
    schedule: 'Lunes a Domingo: 8:00 AM - 9:00 PM',
    scheduleDetails: {
      lunes: '8:00 AM - 9:00 PM',
      martes: '8:00 AM - 9:00 PM',
      miercoles: '8:00 AM - 9:00 PM',
      jueves: '8:00 AM - 9:00 PM',
      viernes: '8:00 AM - 10:00 PM',
      sabado: '8:00 AM - 10:00 PM',
      domingo: '9:00 AM - 8:00 PM'
    },
    description: 'Todo lo que necesitas para tu despensa. Precios accesibles y gran variedad de marcas.',
    rating: 4.4,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400',
    banner: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800'
  },
  {
    id: 'v5',
    name: 'Papelería Escolar Plus',
    owner: 'María Fernanda Castillo',
    email: 'maria@papeleria.com',
    phone: '555-567-8901',
    address: 'Plaza del Estudiante, Local 3, Nivel 2',
    schedule: 'Lunes a Sábado: 9:00 AM - 7:00 PM',
    scheduleDetails: {
      lunes: '9:00 AM - 7:00 PM',
      martes: '9:00 AM - 7:00 PM',
      miercoles: '9:00 AM - 7:00 PM',
      jueves: '9:00 AM - 7:00 PM',
      viernes: '9:00 AM - 8:00 PM',
      sabado: '9:00 AM - 6:00 PM',
      domingo: 'Cerrado'
    },
    description: 'Material escolar, artículos de oficina y papelería creativa. Descuentos para estudiantes.',
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a6?w=400',
    banner: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a6?w=800'
  }
];

const PRODUCTOS_PRELOAD = [
  { id: 1, name: 'Manzana Roja Gala', description: 'Manzanas rojas Gala, dulces y jugosas, perfectas para comer frescas o en ensaladas.', price: 35, stock: 50, category: 'frutas', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0c6d6e6?w=400', sellerId: 'v1', sales: 245 },
  { id: 2, name: 'Plátano Orgánico', description: 'Plátanos orgánicos de Chiapas, madurados naturalmente.', price: 18, stock: 100, category: 'frutas', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b3e6?w=400', sellerId: 'v1', sales: 389 },
  { id: 3, name: 'Naranja Valencia', description: 'Naranjas jugosas para exprimir. Rico en vitamina C.', price: 22, stock: 75, category: 'frutas', image: 'https://images.unsplash.com/photo-1547514701-427821047d52?w=400', sellerId: 'v1', sales: 178 },
  { id: 4, name: 'Fresa Fresca', description: 'Fresas de temporada, dulces y aromáticas. Empaque de 500g.', price: 55, stock: 30, category: 'frutas', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400', sellerId: 'v1', sales: 134 },
  { id: 5, name: 'Sandía Personal', description: 'Sandías pequeñas, perfectas para una persona. Muy dulces.', price: 28, stock: 40, category: 'frutas', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400', sellerId: 'v1', sales: 98 },
  { id: 6, name: 'Tomate Roma', description: 'Tomates roma firmes, ideales para salsas y guisos.', price: 24, stock: 60, category: 'verduras', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400', sellerId: 'v2', sales: 312 },
  { id: 7, name: 'Lechuga Romana', description: 'Lechuga romana fresca y crujiente. Organica.', price: 15, stock: 45, category: 'verduras', image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400', sellerId: 'v2', sales: 267 },
  { id: 8, name: 'Zanahoria Baby', description: 'Zanahorias baby tiernas, listas para comer o cocinar.', price: 20, stock: 80, category: 'verduras', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400', sellerId: 'v2', sales: 198 },
  { id: 9, name: 'Papa Blanca', description: 'Papas blancas para todo uso. Bolsa de 1kg.', price: 25, stock: 90, category: 'verduras', image: 'https://images.unsplash.com/photo-1518977676651-f71f7bdc7528?w=400', sellerId: 'v2', sales: 445 },
  { id: 10, name: 'Cebolla Morada', description: 'Cebolla morada, perfecta para ensaladas y ceviches.', price: 16, stock: 70, category: 'verduras', image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400', sellerId: 'v2', sales: 223 },

  { id: 16, name: 'Arroz Blanco', description: 'Arroz blanco de grano largo. 1kg.', price: 22, stock: 100, category: 'abarrotes', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', sellerId: 'v4', sales: 567 },
  { id: 17, name: 'Frijol Negro', description: 'Frijol negro de la region. Bolsa de 1kg.', price: 28, stock: 80, category: 'abarrotes', image: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6b?w=400', sellerId: 'v4', sales: 445 },
  { id: 18, name: 'Aceite Vegetal', description: 'Aceite vegetal 100% puro. Botella de 1 litro.', price: 35, stock: 60, category: 'abarrotes', image: 'https://images.unsplash.com/photo-1474979266404-7caddbed1d81?w=400', sellerId: 'v4', sales: 378 },
  { id: 19, name: 'Pasta Espagueti', description: 'Pasta espagueti de trigo. Paquete de 500g.', price: 15, stock: 120, category: 'abarrotes', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d8116f?w=400', sellerId: 'v4', sales: 289 },
  { id: 20, name: 'Azucar Estándar', description: 'Azucar blanca refinada. 1kg.', price: 18, stock: 90, category: 'abarrotes', image: 'https://images.unsplash.com/photo-1622484212850-eb571b880391?w=400', sellerId: 'v4', sales: 334 },
  { id: 21, name: 'Cuaderno Profesional', description: 'Cuaderno profesional de 200 hojas, cuadricula. Tapa dura.', price: 45, stock: 50, category: 'papeleria', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400', sellerId: 'v5', sales: 234 },
  { id: 22, name: 'Plumas BIC Azul', description: 'Paquete con 12 plumas de bola azul, punto medio.', price: 35, stock: 75, category: 'papeleria', image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400', sellerId: 'v5', sales: 445 },
  { id: 23, name: 'Lápices de Colores', description: 'Caja con 24 lápices de colores. Madera premium.', price: 65, stock: 40, category: 'papeleria', image: 'https://images.unsplash.com/photo-1596548438137-d51fd5bd5973?w=400', sellerId: 'v5', sales: 178 },
  { id: 24, name: 'Marcadores Sharpie', description: 'Set de 8 marcadores permanentes. Colores surtidos.', price: 120, stock: 25, category: 'papeleria', image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400', sellerId: 'v5', sales: 98 },
  { id: 25, name: 'Grapadora Oficina', description: 'Grapadora metalica para oficina. Incluye grapas.', price: 55, stock: 30, category: 'papeleria', image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400', sellerId: 'v5', sales: 67 }
];

const CATEGORIES = [
  { id: 'frutas', name: 'Frutas', icon: 'fa-apple-alt', color: '#e74c3c' },
  { id: 'verduras', name: 'Verduras', icon: 'fa-carrot', color: '#27ae60' },

  { id: 'abarrotes', name: 'Abarrotes', icon: 'fa-shopping-basket', color: '#f39c12' },
  { id: 'papeleria', name: 'Papelería', icon: 'fa-pencil-alt', color: '#8e44ad' }
];

function init() {
  const saved = localStorage.getItem('starup_data');
  if (saved) {
    const data = JSON.parse(saved);
    STARUP.users = data.users || [];
    STARUP.products = data.products || [];
    STARUP.orders = data.orders || [];
    STARUP.reviews = data.reviews || [];
    STARUP.cart = data.cart || [];
  } else {
    STARUP.products = [...PRODUCTOS_PRELOAD];
  }
  const savedUser = localStorage.getItem('starup_user');
  if (savedUser) {
    STARUP.currentUser = JSON.parse(savedUser);
  }
  setupRoutes();
  updateNav();
}

function save() {
  localStorage.setItem('starup_data', JSON.stringify({
    users: STARUP.users,
    products: STARUP.products,
    orders: STARUP.orders,
    reviews: STARUP.reviews,
    cart: STARUP.cart
  }));
  if (STARUP.currentUser) {
    localStorage.setItem('starup_user', JSON.stringify(STARUP.currentUser));
  }
}

function getUser() { return STARUP.currentUser; }
function setUser(u) { STARUP.currentUser = u; save(); updateNav(); }

function updateNav() {
  const user = getUser();
  const navLinks = document.getElementById('navLinks');
  const navAuth = document.getElementById('navAuth');
  if (!navLinks || !navAuth) return;
  if (user) {
    navLinks.innerHTML = `
      <a href="dashboard.html"><i class="fas fa-th-large"></i> Panel</a>
      <a href="tienda.html"><i class="fas fa-store"></i> Tienda</a>
      <a href="cart.html" class="cart-link"><i class="fas fa-shopping-cart"></i> Carrito <span class="cart-badge" id="cartBadge">0</span></a>
    `;
    navAuth.innerHTML = `
      <span class="user-greeting"><i class="fas fa-user-circle"></i> ${user.name}</span>
      <button class="btn btn-small btn-outline" onclick="logout()"><i class="fas fa-sign-out-alt"></i></button>
    `;
  } else {
    navLinks.innerHTML = `
      <a href="index.html"><i class="fas fa-home"></i> Inicio</a>
      <a href="tienda.html"><i class="fas fa-store"></i> Tienda</a>
    `;
    navAuth.innerHTML = `
      <a href="login.html" class="btn btn-small btn-outline">Iniciar Sesión</a>
      <a href="register.html" class="btn btn-small btn-primary">Registrarse</a>
    `;
  }
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (badge) {
    const count = STARUP.cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline' : 'none';
  }
}

function logout() {
  STARUP.currentUser = null;
  localStorage.removeItem('starup_user');
  window.location.href = 'index.html';
}

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3000);
}

function openModal(id) { const el = document.getElementById(id); if (!el) return; el.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
function closeModal(id) { const el = document.getElementById(id); if (!el) return; el.style.display = 'none'; document.body.style.overflow = 'auto'; }

function getSeller(id) { return VENDEDORES.find(v => v.id === id); }
function getProduct(id) { return STARUP.products.find(p => p.id == id); }
function getProductsByCategory(cat) { return STARUP.products.filter(p => p.category === cat); }
function getProductsBySeller(sid) { return STARUP.products.filter(p => p.sellerId === sid); }

function getSellerTodayStatus(seller) {
  const days = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
  const today = days[new Date().getDay()];
  const schedule = seller.scheduleDetails[today];
  if (schedule === 'Cerrado') return { open: false, text: 'Cerrado hoy', class: 'closed' };
  return { open: true, text: `Abierto hoy: ${schedule}`, class: 'open' };
}

function addToCart(productId, qty = 1) {
  const existing = STARUP.cart.find(i => i.productId === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    STARUP.cart.push({ productId, qty });
  }
  save();
  updateCartBadge();
  showToast('Producto agregado al carrito');
}

function removeFromCart(productId) {
  STARUP.cart = STARUP.cart.filter(i => i.productId !== productId);
  save();
  updateCartBadge();
  renderCart();
}

function updateCartQty(productId, qty) {
  const item = STARUP.cart.find(i => i.productId === productId);
  if (item) {
    item.qty = Math.max(1, qty);
    save();
    updateCartBadge();
    renderCart();
  }
}

function renderCart() {
  const container = document.getElementById('cartContainer');
  if (!container) return;
  if (STARUP.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-shopping-cart"></i>
        <h3>Tu carrito está vacío</h3>
        <p>Explora la tienda y agrega productos.</p>
        <a href="tienda.html" class="btn btn-primary">Ir a la Tienda</a>
      </div>
    `;
    return;
  }
  let total = 0;
  let items = '';
  STARUP.cart.forEach(item => {
    const p = getProduct(item.productId);
    if (!p) return;
    const sub = p.price * item.qty;
    total += sub;
    const seller = getSeller(p.sellerId);
    items += `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}">
        <div class="cart-item-info">
          <h4>${p.name}</h4>
          <p class="cart-item-seller"><i class="fas fa-store"></i> ${seller ? seller.name : 'Vendedor'}</p>
          <p class="cart-item-price">$${p.price.toFixed(2)} c/u</p>
        </div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button onclick="updateCartQty(${p.id}, ${item.qty - 1})"><i class="fas fa-minus"></i></button>
            <span>${item.qty}</span>
            <button onclick="updateCartQty(${p.id}, ${item.qty + 1})"><i class="fas fa-plus"></i></button>
          </div>
          <span class="cart-item-subtotal">$${sub.toFixed(2)}</span>
          <button class="btn-remove" onclick="removeFromCart(${p.id})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `;
  });
  container.innerHTML = `
    <div class="cart-items">${items}</div>
    <div class="cart-summary">
      <h3>Resumen de Compra</h3>
      <div class="summary-row"><span>Subtotal</span><span>$${total.toFixed(2)}</span></div>
      <div class="summary-row"><span>Envío</span><span>Gratis</span></div>
      <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      <button class="btn btn-primary btn-large" onclick="checkout()">
        <i class="fas fa-credit-card"></i> Proceder al Pago
      </button>
      <a href="tienda.html" class="btn btn-secondary btn-block">Seguir Comprando</a>
    </div>
  `;
}

function checkout() {
  if (STARUP.cart.length === 0) return;
  const order = {
    id: Date.now(),
    items: [...STARUP.cart],
    date: new Date().toISOString(),
    status: 'pendiente',
    buyerId: getUser()?.id || 'guest'
  };
  STARUP.orders.push(order);
  STARUP.cart = [];
  save();
  updateCartBadge();
  renderCart();
  showToast('¡Pedido realizado con éxito!');
}

function renderProductsGrid(containerId, products, showSeller = true) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (products.length === 0) {
    container.innerHTML = `<div class="empty-grid"><p>No hay productos disponibles.</p></div>`;
    return;
  }
  let html = '';
  products.forEach(p => {
    const seller = getSeller(p.sellerId);
    const status = seller ? getSellerTodayStatus(seller) : { open: false, text: '', class: '' };
    html += `
      <div class="product-card" data-id="${p.id}">
        <div class="product-image">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <button class="wishlist-btn" onclick="toggleWishlist(${p.id})"><i class="far fa-heart"></i></button>
          ${status.open ? `<span class="badge-open"><i class="fas fa-door-open"></i> Abierto</span>` : ''}
        </div>
        <div class="product-info">
          <span class="product-category">${getCategoryName(p.category)}</span>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${(p.description || '').substring(0, 60)}...</p>
          ${showSeller && seller ? `
            <div class="product-seller" onclick="showSellerProfile('${p.sellerId}', event)">
              <img src="${seller.image}" alt="${seller.name}" class="seller-mini">
              <div>
                <span class="seller-name">${seller.name}</span>
                <span class="seller-status ${status.class}"><i class="fas fa-clock"></i> ${status.text}</span>
              </div>
            </div>
          ` : ''}
          <div class="product-footer">
            <span class="product-price">$${p.price.toFixed(2)}</span>
            <span class="product-stock"><i class="fas fa-cubes"></i> ${p.stock} disp.</span>
          </div>
          <div class="product-actions">
            <button class="btn btn-outline btn-small" onclick="showProductDetail(${p.id})">
              <i class="fas fa-eye"></i> Ver
            </button>
            <button class="btn btn-primary btn-small" onclick="addToCart(${p.id}, 1)">
              <i class="fas fa-cart-plus"></i> Agregar
            </button>
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

function getCategoryName(id) {
  const cat = CATEGORIES.find(c => c.id === id);
  return cat ? cat.name : id;
}

function showProductDetail(productId) {
  const p = getProduct(productId);
  if (!p) return;
  const seller = getSeller(p.sellerId);
  const status = seller ? getSellerTodayStatus(seller) : { open: false, text: '', class: '' };
  const content = document.getElementById('productDetailContent');
  if (!content) return;
  content.innerHTML = `
    <div class="detail-grid">
      <div class="detail-image">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="detail-info">
        <span class="detail-category">${getCategoryName(p.category)}</span>
        <h2>${p.name}</h2>
        <div class="detail-price-stock">
          <span class="detail-price">$${p.price.toFixed(2)}</span>
          <span class="detail-stock"><i class="fas fa-cubes"></i> ${p.stock} unidades disponibles</span>
        </div>
        <p class="detail-desc">${p.description || ''}</p>
        ${seller ? `
          <div class="detail-seller-card" onclick="showSellerProfile('${p.sellerId}')">
            <img src="${seller.image}" alt="${seller.name}">
            <div>
              <h4><i class="fas fa-store"></i> ${seller.name}</h4>
              <p>Por ${seller.owner}</p>
              <span class="seller-status ${status.class}"><i class="fas fa-clock"></i> ${status.text}</span>
            </div>
            <i class="fas fa-chevron-right"></i>
          </div>
        ` : ''}
        <div class="detail-actions">
          <div class="qty-selector">
            <button onclick="adjustDetailQty(-1)"><i class="fas fa-minus"></i></button>
            <span id="detailQty">1</span>
            <button onclick="adjustDetailQty(1)"><i class="fas fa-plus"></i></button>
          </div>
          <button class="btn btn-primary btn-large" onclick="addToCartFromDetail(${p.id})">
            <i class="fas fa-cart-plus"></i> Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  `;
  openModal('productDetailModal');
}

let detailQty = 1;
function adjustDetailQty(delta) {
  detailQty = Math.max(1, detailQty + delta);
  const el = document.getElementById('detailQty');
  if (el) el.textContent = detailQty;
}
function addToCartFromDetail(pid) {
  addToCart(pid, detailQty);
  detailQty = 1;
  closeModal('productDetailModal');
}

function showSellerProfile(sellerId, event) {
  if (event) event.stopPropagation();
  const seller = getSeller(sellerId);
  if (!seller) return;
  const status = getSellerTodayStatus(seller);
  const products = getProductsBySeller(sellerId);
  const content = document.getElementById('sellerProfileContent');
  if (!content) return;
  content.innerHTML = `
    <div class="seller-profile-header" style="background-image: url('${seller.banner}')">
      <div class="seller-profile-overlay">
        <img src="${seller.image}" alt="${seller.name}" class="seller-profile-avatar">
        <div class="seller-profile-info">
          <h2>${seller.name}</h2>
          <p><i class="fas fa-user"></i> ${seller.owner}</p>
          <div class="seller-rating">
            ${renderStars(seller.rating)}
            <span>${seller.rating} (${seller.reviews} reseñas)</span>
          </div>
          <span class="seller-big-status ${status.class}"><i class="fas fa-clock"></i> ${status.text}</span>
        </div>
        <div class="seller-profile-actions">
          <button class="btn btn-primary" onclick="contactSeller('${seller.phone}')"><i class="fas fa-phone"></i> Llamar</button>
          <button class="btn btn-secondary" onclick="contactSeller('mailto:${seller.email}')"><i class="fas fa-envelope"></i> Mensaje</button>
          <button class="btn btn-outline" onclick="showSellerSchedule('${sellerId}')"><i class="fas fa-calendar-alt"></i> Horarios</button>
        </div>
      </div>
    </div>
    <div class="seller-profile-body">
      <div class="seller-info-grid">
        <div class="info-card"><i class="fas fa-map-marker-alt"></i><div><label>Dirección</label><p>${seller.address}</p></div></div>
        <div class="info-card"><i class="fas fa-phone"></i><div><label>Teléfono</label><p>${seller.phone}</p></div></div>
        <div class="info-card"><i class="fas fa-info-circle"></i><div><label>Sobre el local</label><p>${seller.description}</p></div></div>
      </div>
      <h3><i class="fas fa-boxes"></i> Productos (${products.length})</h3>
      <div class="products-grid" id="sellerProductsGrid"></div>
    </div>
  `;
  openModal('sellerProfileModal');
  setTimeout(() => renderProductsGrid('sellerProductsGrid', products, false), 100);
}

function showSellerSchedule(sellerId) {
  const seller = getSeller(sellerId);
  if (!seller) return;
  const days = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
  const dayNames = { lunes: 'Lunes', martes: 'Martes', miercoles: 'Miércoles', jueves: 'Jueves', viernes: 'Viernes', sabado: 'Sábado', domingo: 'Domingo' };
  const today = days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
  let rows = '';
  days.forEach(d => {
    const isToday = d === today;
    const schedule = seller.scheduleDetails[d];
    rows += `
      <tr class="${isToday ? 'today-row' : ''}">
        <td><strong>${dayNames[d]}</strong> ${isToday ? '<span class="today-badge">Hoy</span>' : ''}</td>
        <td class="${schedule === 'Cerrado' ? 'closed-text' : 'open-text'}">${schedule}</td>
      </tr>
    `;
  });
  const content = document.getElementById('sellerProfileContent');
  if (content) {
    content.innerHTML = `
      <button class="btn-back" onclick="showSellerProfile('${sellerId}')"><i class="fas fa-arrow-left"></i> Volver al perfil</button>
      <h2><i class="fas fa-clock"></i> Horarios de ${seller.name}</h2>
      <table class="schedule-table">
        <thead><tr><th>Día</th><th>Horario</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }
}

function contactSeller(method) {
  if (method.startsWith('mailto:')) {
    window.open(method, '_blank');
  } else {
    showToast(`Contactando: ${method}`, 'info');
  }
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="fas fa-star"></i>';
    else if (i - 0.5 <= rating) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

function filterProducts() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const activeBtn = document.querySelector('.cat-filter.active');
  const cat = activeBtn ? (activeBtn.dataset.cat || '') : '';
  let filtered = STARUP.products;
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search) || (p.description || '').toLowerCase().includes(search));
  if (cat) filtered = filtered.filter(p => p.category === cat);
  renderProductsGrid('productsGrid', filtered);
  const countEl = document.getElementById('resultCount');
  if (countEl) countEl.textContent = `Mostrando ${filtered.length} producto${filtered.length !== 1 ? 's' : ''}`;
}

function setupRoutes() {
  const path = window.location.pathname;
  if (path.includes('tienda.html')) {
    initTienda();
  } else if (path.includes('dashboard.html')) {
    initDashboard();
  } else if (path.includes('cart.html')) {
    renderCart();
  } else if (path.includes('vendedor.html')) {
    initVendedor();
  }
}

function initTienda() {
  const filterContainer = document.getElementById('categoryFilterContainer');
  if (filterContainer) {
    let html = '<button class="cat-filter active" data-cat="" onclick="filterByCategory(\'\')">Todos</button>';
    CATEGORIES.forEach(c => {
      html += `<button class="cat-filter" data-cat="${c.id}" onclick="filterByCategory('${c.id}')" style="--cat-color:${c.color}">
        <i class="fas ${c.icon}"></i> ${c.name}
      </button>`;
    });
    filterContainer.innerHTML = html;
  }
  renderProductsGrid('productsGrid', STARUP.products);
}

function filterByCategory(cat) {
  document.querySelectorAll('.cat-filter').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  let filtered = cat ? STARUP.products.filter(p => p.category === cat) : STARUP.products;
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search) || (p.description || '').toLowerCase().includes(search));
  renderProductsGrid('productsGrid', filtered);
  const countEl = document.getElementById('resultCount');
  if (countEl) countEl.textContent = `Mostrando ${filtered.length} producto${filtered.length !== 1 ? 's' : ''}`;
}

function initDashboard() {
  const user = getUser();
  if (!user) { window.location.href = 'login.html'; return; }
  if (user.role === 'vendedor') { window.location.href = 'vendedor.html'; return; }
  renderOrders();
  const myOrders = STARUP.orders.filter(o => o.buyerId === (getUser()?.id || 'guest'));
  const countEl = document.getElementById('dashOrderCount');
  if (countEl) countEl.textContent = myOrders.length;
}

function renderOrders() {
  const container = document.getElementById('ordersList');
  if (!container) return;
  const myOrders = STARUP.orders.filter(o => o.buyerId === (getUser()?.id || 'guest'));
  if (myOrders.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-clipboard-list"></i><h3>No tienes pedidos aún</h3></div>`;
    return;
  }
  let html = '';
  myOrders.forEach(order => {
    const date = new Date(order.date).toLocaleDateString('es-MX');
    let items = 0;
    let total = 0;
    order.items.forEach(i => {
      const p = getProduct(i.productId);
      if (p) { items += i.qty; total += p.price * i.qty; }
    });
    const statusLabels = { pendiente: 'Pendiente', enviado: 'Enviado', entregado: 'Entregado' };
    const statusIcons = { pendiente: 'fa-clock', enviado: 'fa-truck', entregado: 'fa-check-circle' };
    html += `
      <div class="order-card">
        <div class="order-header">
          <span><i class="fas fa-shopping-bag"></i> Pedido #${order.id}</span>
          <span class="order-status ${order.status}"><i class="fas ${statusIcons[order.status]}"></i> ${statusLabels[order.status]}</span>
        </div>
        <div class="order-body">
          <p><i class="fas fa-calendar"></i> ${date}</p>
          <p><i class="fas fa-box"></i> ${items} productos</p>
          <p class="order-total">Total: $${total.toFixed(2)}</p>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

function initVendedor() {
  const user = getUser();
  if (!user || user.role !== 'vendedor') { window.location.href = 'login.html'; return; }
  const seller = getSeller(user.sellerId);
  if (seller) {
    document.getElementById('userName').textContent = seller.name;
    updateVendedorStats(seller.id);
    renderVendedorProducts(seller.id);
    renderVendedorOrders(seller.id);
  }
}

function updateVendedorStats(sellerId) {
  const products = getProductsBySeller(sellerId);
  const orders = STARUP.orders.filter(o => o.items.some(i => {
    const p = getProduct(i.productId);
    return p && p.sellerId === sellerId;
  }));
  let revenue = 0;
  orders.forEach(o => {
    o.items.forEach(i => {
      const p = getProduct(i.productId);
      if (p && p.sellerId === sellerId) revenue += p.price * i.qty;
    });
  });
  document.getElementById('statProducts').textContent = products.length;
  document.getElementById('statOrders').textContent = orders.length;
  document.getElementById('statRevenue').textContent = '$' + revenue.toFixed(0);
}

function renderVendedorProducts(sellerId) {
  const tbody = document.getElementById('sellerProductsTable');
  if (!tbody) return;
  const products = getProductsBySeller(sellerId);
  if (products.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center">No tienes productos. Agrega uno nuevo.</td></tr>`;
    return;
  }
  let html = '';
  products.forEach(p => {
    html += `
      <tr>
        <td><img src="${p.image}" alt="${p.name}" class="table-thumb"></td>
        <td><strong>${p.name}</strong><br><small>${(p.description || '').substring(0, 40)}...</small></td>
        <td>$${p.price.toFixed(2)}</td>
        <td>${p.stock}</td>
        <td><span class="badge ${p.stock > 0 ? 'success' : 'danger'}">${p.stock > 0 ? 'Activo' : 'Agotado'}</span></td>
        <td>${p.sales || 0}</td>
        <td>
          <button class="btn-icon" onclick="editProduct(${p.id})" title="Editar"><i class="fas fa-edit"></i></button>
          <button class="btn-icon" onclick="viewProductDetail(${p.id})" title="Ver"><i class="fas fa-eye"></i></button>
        </td>
      </tr>
    `;
  });
  tbody.innerHTML = html;
}

function viewProductDetail(pid) {
  showProductDetail(pid);
}

function editProduct(pid) {
  const p = getProduct(pid);
  if (!p) return;
  document.getElementById('editProductId').value = p.id;
  document.getElementById('editProdName').value = p.name;
  document.getElementById('editProdCategory').value = p.category;
  document.getElementById('editProdPrice').value = p.price;
  document.getElementById('editProdStock').value = p.stock;
  document.getElementById('editProdDescription').value = p.description;
  const imgInput = document.getElementById('editProdImage');
  if (imgInput) imgInput.value = p.image;
  const preview = document.getElementById('editImagePreview');
  if (preview) preview.innerHTML = `<img src="${p.image}" alt="${p.name}">`;
  openModal('editProductModal');
}

function renderVendedorOrders(sellerId) {
  const container = document.getElementById('sellerOrdersList');
  if (!container) return;
  const orders = STARUP.orders.filter(o => o.items.some(i => {
    const p = getProduct(i.productId);
    return p && p.sellerId === sellerId;
  }));
  if (orders.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-clipboard-list"></i><h3>No hay pedidos aún</h3></div>`;
    return;
  }
  let html = '';
  orders.forEach(order => {
    const date = new Date(order.date).toLocaleDateString('es-MX');
    let items = 0;
    let total = 0;
    order.items.forEach(i => {
      const p = getProduct(i.productId);
      if (p && p.sellerId === sellerId) { items += i.qty; total += p.price * i.qty; }
    });
    const statusLabels = { pendiente: 'Pendiente', enviado: 'Enviado', entregado: 'Entregado' };
    html += `
      <div class="order-card">
        <div class="order-header">
          <span><i class="fas fa-shopping-bag"></i> Pedido #${order.id}</span>
          <span class="order-status ${order.status}">${statusLabels[order.status]}</span>
        </div>
        <div class="order-body">
          <p><i class="fas fa-calendar"></i> ${date}</p>
          <p><i class="fas fa-box"></i> ${items} productos</p>
          <p class="order-total">Total: $${total.toFixed(2)}</p>
        </div>
        ${order.status === 'pendiente' ? `
          <div class="order-actions">
            <button class="btn btn-small btn-primary" onclick="updateOrderStatus(${order.id}, 'enviado')"><i class="fas fa-truck"></i> Marcar Enviado</button>
          </div>
        ` : ''}
      </div>
    `;
  });
  container.innerHTML = html;
}

function updateOrderStatus(orderId, status) {
  const order = STARUP.orders.find(o => o.id === orderId);
  if (order) { order.status = status; save(); showToast('Estado actualizado'); renderVendedorOrders(getUser().sellerId); }
}

function showSellerSection(section) {
  document.querySelectorAll('.seller-section').forEach(s => s.classList.remove('active'));
  document.getElementById(section + 'Section')?.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.section === section));
}

function toggleWishlist(pid) {
  showToast('Agregado a favoritos', 'info');
}

document.addEventListener('DOMContentLoaded', init);
