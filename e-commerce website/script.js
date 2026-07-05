const products = [
  {
    id: 1,
    name: 'Aurora Lamp',
    category: 'Home',
    price: 89,
    image:
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80',
    description: 'Soft ambient light for cozy evenings.'
  },
  {
    id: 2,
    name: 'Slate Backpack',
    category: 'Travel',
    price: 74,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    description: 'Minimal design with smart compartments.'
  },
  {
    id: 3,
    name: 'Mesh Headphones',
    category: 'Tech',
    price: 129,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description: 'Immersive sound with all-day comfort.'
  },
  {
    id: 4,
    name: 'Linen Throw',
    category: 'Home',
    price: 54,
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    description: 'Warm texture for living room styling.'
  },
  {
    id: 5,
    name: 'Cedar Bottle',
    category: 'Wellness',
    price: 32,
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    description: 'Keeps drinks chilled on the go.'
  },
  {
    id: 6,
    name: 'Orbit Watch',
    category: 'Accessories',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description: 'Sleek timepiece with a modern finish.'
  }
];

const categories = ['All', ...new Set(products.map((product) => product.category))];
const state = {
  activeCategory: 'All',
  cart: []
};

const productsGrid = document.getElementById('productsGrid');
const filters = document.getElementById('filters');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartPanel = document.getElementById('cartPanel');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');

function renderFilters() {
  filters.innerHTML = categories
    .map(
      (category) => `
        <button class="filter-btn ${state.activeCategory === category ? 'active' : ''}" data-category="${category}">
          ${category}
        </button>
      `
    )
    .join('');
}

function renderProducts() {
  const visibleProducts = products.filter((product) => {
    if (state.activeCategory === 'All') return true;
    return product.category === state.activeCategory;
  });

  productsGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-meta">
            <div>
              <h4>${product.name}</h4>
              <p>${product.description}</p>
            </div>
            <span class="product-price">₹${product.price}</span>
          </div>
          <button class="button primary" data-add="${product.id}">Add to cart</button>
        </article>
      `
    )
    .join('');
}

function renderCart() {
  if (state.cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
    cartCount.textContent = '0';
    cartTotal.textContent = '₹0.00';
    return;
  }

  cartItems.innerHTML = state.cart
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <strong>${item.name}</strong>
            <span>₹${item.price}</span>
            <div class="qty-controls">
              <button data-decrease="${item.id}">-</button>
              <span>${item.quantity}</span>
              <button data-increase="${item.id}">+</button>
            </div>
          </div>
        </div>
      `
    )
    .join('');

  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartTotal.textContent = `₹${total.toFixed(2)}`;
}

function addToCart(id) {
  const product = products.find((item) => item.id === Number(id));
  const existing = state.cart.find((item) => item.id === Number(id));

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

function changeQuantity(id, delta) {
  const item = state.cart.find((entry) => entry.id === Number(id));
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== Number(id));
  }

  renderCart();
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  state.activeCategory = button.dataset.category;
  renderFilters();
  renderProducts();
});

productsGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  addToCart(button.dataset.add);
});

cartItems.addEventListener('click', (event) => {
  const increase = event.target.closest('[data-increase]');
  const decrease = event.target.closest('[data-decrease]');

  if (increase) changeQuantity(increase.dataset.increase, 1);
  if (decrease) changeQuantity(decrease.dataset.decrease, -1);
});

cartToggle.addEventListener('click', () => {
  cartPanel.classList.add('open');
});

closeCart.addEventListener('click', () => {
  cartPanel.classList.remove('open');
});

renderFilters();
renderProducts();
renderCart();
