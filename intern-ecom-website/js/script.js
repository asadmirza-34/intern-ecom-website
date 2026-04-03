// js/script.js

const productsData = [
  {
    id: 1,
    title: "Blue Denim Backpack",
    priceCurrent: "$15.99",
    priceOld: "$1128.00",
    rating: 4.2,
    ratingNum: "4.2",
    orders: "154 orders",
    desc: "Durable and stylish denim backpack with multiple compartments for daily travel.",
    images: ["assets/Layout/alibaba/Image/cloth/image 26.png"],
    features: { Price: "Fixed", Type: "Bags", Material: "Denim", Design: "Casual" }
  },
  {
    id: 2,
    title: "Professional Blue Blazer",
    priceCurrent: "$18.50",
    priceOld: "$1128.00",
    rating: 4.5,
    ratingNum: "4.5",
    orders: "210 orders",
    desc: "Classic cut blue blazer for office and formal wear, made with high-quality blend.",
    images: ["assets/Layout/alibaba/Image/cloth/image 30.png"],
    features: { Price: "Fixed", Type: "Apparel", Material: "Wool Blend", Design: "Professional" }
  },
  {
    id: 3,
    title: "Winter Parker Jacket",
    priceCurrent: "$85.00",
    priceOld: "$1128.00",
    rating: 4.8,
    ratingNum: "4.8",
    orders: "80 orders",
    desc: "Thick insulated parker jacket with fur-lined hood for extreme cold protection.",
    images: ["assets/Layout/alibaba/Image/cloth/2 1.png"],
    features: { Price: "Fixed", Type: "Outerwear", Material: "Polyester", Design: "Parker" }
  },
  {
    id: 4,
    title: "Genuine Leather Bifold Wallet",
    priceCurrent: "$45.99",
    priceOld: "$1128.00",
    rating: 4.3,
    ratingNum: "4.3",
    orders: "120 orders",
    desc: "Compact leather wallet with multiple card slots and elegant blue finish.",
    images: ["assets/Layout/alibaba/Image/cloth/image 24.png"],
    features: { Price: "Fixed", Type: "Accessory", Material: "Leather", Design: "Bifold" }
  },
  {
    id: 5,
    title: "Formal Wool Long Coat",
    priceCurrent: "$120.00",
    priceOld: "$1128.00",
    rating: 4.9,
    ratingNum: "4.9",
    orders: "45 orders",
    desc: "Elegant long coat made with fine wool, perfect for formal evening events.",
    images: ["assets/Layout/alibaba/Image/cloth/Bitmap (2).png"],
    features: { Price: "Fixed", Type: "Outerwear", Material: "Wool", Design: "Formal" }
  },
  {
    id: 6,
    title: "Multi-purpose Denim Bag",
    priceCurrent: "$65.00",
    priceOld: "$1128.00",
    rating: 4.1,
    ratingNum: "4.1",
    orders: "65 orders",
    desc: "Versatile denim carry bag for casual utility and everyday errands.",
    images: ["assets/Layout/alibaba/Image/cloth/image 26.png"],
    features: { Price: "Fixed", Type: "Bags", Material: "Denim", Design: "Utility" }
  },
  {
    id: 7,
    title: "Gaming Wireless Headset",
    priceCurrent: "$25.00",
    priceOld: "$1128.00",
    rating: 4.6,
    ratingNum: "4.6",
    orders: "340 orders",
    desc: "High-fidelity gaming headset with active noise cancellation and ergonomic fit.",
    images: ["assets/Image/tech/image 29.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Plastic", Design: "Over-ear" }
  },
  {
    id: 8,
    title: "Smart Electric Kettle",
    priceCurrent: "$15.00",
    priceOld: "$1128.00",
    rating: 4.0,
    ratingNum: "4.0",
    orders: "530 orders",
    desc: "Efficient electric kettle with temperature control and rapid boil technology.",
    images: ["assets/Image/tech/image 85.png"],
    features: { Price: "Fixed", Type: "Appliance", Material: "Stainless Steel", Design: "Modern" }
  },
  {
    id: 9,
    title: "Professional Business Laptop",
    priceCurrent: "$35.00",
    priceOld: "$1128.00",
    rating: 4.4,
    ratingNum: "4.4",
    orders: "120 orders",
    desc: "Sleek and powerful laptop designed for corporate professionals and remote work.",
    images: ["assets/Image/tech/image 34.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Alloy", Design: "Slim" }
  },
  {
    id: 10,
    title: "High Performance Gaming Laptop",
    priceCurrent: "$899.00",
    priceOld: "$1128.00",
    rating: 4.7,
    ratingNum: "4.7",
    orders: "80 orders",
    desc: "Equipped with the latest GPU and high-refresh screen for seamless gaming.",
    images: ["assets/Image/tech/image 23.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Alloy", Design: "Gaming" }
  },
  {
    id: 11,
    title: "Action Camera 4K Ultra HD",
    priceCurrent: "$299.00",
    priceOld: "$1128.00",
    rating: 4.5,
    ratingNum: "4.5",
    orders: "1200 orders",
    desc: "Capture your adventures in stunning detail with waterproof and shockproof tech.",
    images: ["assets/Image/tech/image 32.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Polycarbonate", Design: "Compact" }
  },
  {
    id: 12,
    title: "Wireless Noise Cancelling Headphones",
    priceCurrent: "$49.00",
    priceOld: "$1128.00",
    rating: 4.8,
    ratingNum: "4.8",
    orders: "3500 orders",
    desc: "Experience pure sound and silence with long-lasting battery and quick charging.",
    images: ["assets/Image/tech/image 33.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Plastic", Design: "Over-ear" }
  },
  {
    id: 13,
    title: "Modern Ergonomic Office Chair",
    priceCurrent: "$120.00",
    priceOld: "$1128.00",
    rating: 4.9,
    ratingNum: "4.9",
    orders: "420 orders",
    desc: "Comfortable seating with lumbar support and adjustable height for office use.",
    images: ["assets/Image/interior/1.png"],
    features: { Price: "Fixed", Type: "Furniture", Material: "Mesh/Steel", Design: "Ergonomic" }
  },
  {
    id: 14,
    title: "Luxurious Fabric Modular Sofa",
    priceCurrent: "$450.00",
    priceOld: "$1128.00",
    rating: 4.6,
    ratingNum: "4.6",
    orders: "140 orders",
    desc: "Soft cushions and durable fabric, perfect for a modern living room setup.",
    images: ["assets/Image/interior/3.png"],
    features: { Price: "Fixed", Type: "Furniture", Material: "Fabric", Design: "Modular" }
  },
  {
    id: 15,
    title: "Multi-Speed Stand Kitchen Mixer",
    priceCurrent: "$89.00",
    priceOld: "$1128.00",
    rating: 4.4,
    ratingNum: "4.4",
    orders: "210 orders",
    desc: "Professional grade mixer for baking and cooking, with multiple attachments.",
    images: ["assets/Image/interior/6.png"],
    features: { Price: "Fixed", Type: "Appliance", Material: "Stainless Steel", Design: "Modern" }
  },
  {
    id: 16,
    title: "High-Power Pulse Food Blender",
    priceCurrent: "$59.00",
    priceOld: "$1128.00",
    rating: 4.3,
    ratingNum: "4.3",
    orders: "3200 orders",
    desc: "Perfect for smoothies and soups with strong stainless steel blades.",
    images: ["assets/Image/interior/7.png"],
    features: { Price: "Fixed", Type: "Appliance", Material: "Plastic/Glass", Design: "Pulse" }
  },
  {
    id: 17,
    title: "Smart Countertop Microwave Oven",
    priceCurrent: "$199.00",
    priceOld: "$1128.00",
    rating: 4.8,
    ratingNum: "4.8",
    orders: "4500 orders",
    desc: "Quick cooking with preset menus and elegant mirror finish design.",
    images: ["assets/Image/interior/8.png"],
    features: { Price: "Fixed", Type: "Appliance", Material: "Metal", Design: "Smart" }
  },
  {
    id: 18,
    title: "Automatic Espresso Coffee Maker",
    priceCurrent: "$75.00",
    priceOld: "$1128.00",
    rating: 4.5,
    ratingNum: "4.5",
    orders: "2100 orders",
    desc: "Brew barista-quality coffee at home with milk frother and easy controls.",
    images: ["assets/Image/interior/9.png"],
    features: { Price: "Fixed", Type: "Appliance", Material: "Stainless Steel", Design: "Automatic" }
  },
  {
    id: 19,
    title: "Vintage Industrial Desk Lamp",
    priceCurrent: "$35.00",
    priceOld: "$1128.00",
    rating: 4.4,
    ratingNum: "4.4",
    orders: "850 orders",
    desc: "Solid build with warm light, ideal for study and decorative workspace.",
    images: ["assets/Image/interior/image 89.png"],
    features: { Price: "Fixed", Type: "Interior", Material: "Metal/Wood", Design: "Vintage" }
  },
  {
    id: 20,
    title: "Home Security Camera System",
    priceCurrent: "$149.00",
    priceOld: "$1128.00",
    rating: 4.7,
    ratingNum: "4.7",
    orders: "320 orders",
    desc: "360-degree view with night vision and motion alerts for your peace of mind.",
    images: ["assets/Image/interior/image 93.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Plastic", Design: "360 View" }
  },
  {
    id: 21,
    title: "Ceramic Decorative Flower Vase",
    priceCurrent: "$25.00",
    priceOld: "$1128.00",
    rating: 4.5,
    ratingNum: "4.5",
    orders: "85 orders",
    desc: "Elegant handmade vase for table centerpieces and home decoration.",
    images: ["assets/Layout/alibaba/Image/interior/image 90.png"],
    features: { Price: "Fixed", Type: "Interior", Material: "Ceramic", Design: "Handmade" }
  },
  {
    id: 22,
    title: "Flagship Smartphone 5G Ready",
    priceCurrent: "$799.00",
    priceOld: "$1128.00",
    rating: 4.8,
    ratingNum: "4.8",
    orders: "1500 orders",
    desc: "Ultra-fast processor and professional triple camera system for creators.",
    images: ["assets/Layout/alibaba/Image/tech/image 86.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Glass/Metal", Design: "Flagship" }
  },
  {
    id: 23,
    title: "Smart Home Hub & Controller",
    priceCurrent: "$45.00",
    priceOld: "$1128.00",
    rating: 4.2,
    ratingNum: "4.2",
    orders: "5600 orders",
    desc: "Control all your smart devices from one place with voice assistant integration.",
    images: ["assets/Image/tech/6.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Plastic", Design: "Smart" }
  },
  {
    id: 24,
    title: "Fitness Tracker Smart Watch",
    priceCurrent: "$199.00",
    priceOld: "$1128.00",
    rating: 4.6,
    ratingNum: "4.6",
    orders: "420 orders",
    desc: "Track your steps, heart rate and sleep with waterproof durable design.",
    images: ["assets/Image/tech/8.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Silicone", Design: "Sport" }
  },
  {
    id: 25,
    title: "Professional Workstation Laptop",
    priceCurrent: "$1200.00",
    priceOld: "$1128.00",
    rating: 4.9,
    ratingNum: "4.9",
    orders: "1200 orders",
    desc: "Optimized for video editing and 3D rendering with heavy-duty cooling.",
    images: ["assets/Image/tech/image 23.png"],
    features: { Price: "Fixed", Type: "Electronics", Material: "Magnesium", Design: "Workstation" }
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Tabs logic
  const tabs = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content-pane');

  if(tabs.length > 0) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const target = tab.dataset.target;
        if(target && tabContents.length > 0) {
          tabContents.forEach(c => c.style.display = 'none');
          const content = document.getElementById(target);
          if(content) content.style.display = 'block';
        }
      });
    });
  }

  // Dynamic Product Rendering for product-details.html
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  if (productId && document.getElementById('pd-title')) {
    const product = productsData.find(p => p.id == productId);
    if (product) {
      document.getElementById('pd-title').textContent = product.title;
      document.getElementById('pd-price-current').textContent = product.priceCurrent;
      
      const oldPriceElem = document.getElementById('pd-price-old');
      if (oldPriceElem) {
        if (product.priceOld) {
            oldPriceElem.textContent = product.priceOld;
            oldPriceElem.style.display = 'inline-block';
        } else {
            oldPriceElem.style.display = 'none';
        }
      }
      
      const pdRating = document.getElementById('pd-rating');
      if(pdRating) {
        let starsHtml = '';
        const fullStars = Math.floor(product.rating);
        const hasHalfStar = product.rating % 1 !== 0;
        for(let i = 0; i < 5; i++) {
          if(i < fullStars) starsHtml += '<i class="fa-solid fa-star text-warning"></i>';
          else if(i === fullStars && hasHalfStar) starsHtml += '<i class="fa-solid fa-star-half-stroke text-warning"></i>';
          else starsHtml += '<i class="fa-regular fa-star text-warning"></i>';
        }
        pdRating.innerHTML = starsHtml;
      }
        
      const pdRatingNum = document.getElementById('pd-rating-num');
      if(pdRatingNum) pdRatingNum.textContent = product.ratingNum;
        
      const pdOrders = document.getElementById('pd-orders');
      if(pdOrders) pdOrders.textContent = product.orders;
        
      const pdDescText = document.getElementById('pd-desc-text');
      if(pdDescText) pdDescText.textContent = product.desc;
      
      // Features
      const featPrice = document.getElementById('pd-feat-price');
      if(featPrice) featPrice.textContent = product.features.Price;
        
      const featType = document.getElementById('pd-feat-type');
      if(featType) featType.textContent = product.features.Type;
        
      const featMaterial = document.getElementById('pd-feat-material');
      if(featMaterial) featMaterial.textContent = product.features.Material;
        
      const featDesign = document.getElementById('pd-feat-design');
      if(featDesign) featDesign.textContent = product.features.Design;
      
      // Images
      const mainImgContainer = document.getElementById('mainImage');
      if(mainImgContainer) {
          mainImgContainer.innerHTML = `<img src="${product.images[0]}" alt="${product.title}">`;
      }
      
      const thumbsContainer = document.getElementById('gallery-thumbs');
      if(thumbsContainer) {
          thumbsContainer.innerHTML = '';
          product.images.forEach((imgUrl, idx) => {
            const thumb = document.createElement('div');
            thumb.className = `thumb-item ${idx === 0 ? 'active' : ''}`;
            thumb.innerHTML = `<img src="${imgUrl}" alt="Thumbnail">`;
            
            thumb.addEventListener('click', function() {
              document.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
              this.classList.add('active');
              if(mainImgContainer) {
                  mainImgContainer.innerHTML = `<img src="${imgUrl}" alt="${product.title}">`;
              }
            });
            
            thumbsContainer.appendChild(thumb);
          });
      }
      
      // Breadcrumb Dynamic
      const bcProduct = document.getElementById('bc-product-name');
      if (bcProduct) bcProduct.textContent = product.title;

      // Add to Cart Button Listener
      const btnAddCart = document.querySelector('.btn-add-cart');
      if (btnAddCart) {
        btnAddCart.onclick = () => addToCart(product.id);
      }

      // Render Related Products
      renderRelatedProducts(product.features.Type, product.id);
    }
  } else {
    // Fallback for custom gallery standard clicks
    const mainImage = document.getElementById('mainImage');
    const thumbs = document.querySelectorAll('.thumb-item');

    if(mainImage && thumbs.length > 0) {
      thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
          thumbs.forEach(t => t.classList.remove('active'));
          this.classList.add('active');
          
          const img = this.querySelector('img');
          if(img) {
            const mainImg = mainImage.querySelector('img');
            if(mainImg) mainImg.src = img.src;
            else mainImage.innerHTML = `<img src="${img.src}" alt="Main Image">`;
          }
        });
      });
    }
  }

  // Profile Dropdown Toggle
  const profilePopupBtn = document.getElementById('profilePopupBtn');
  const profileDropdown = document.getElementById('profileDropdown');

  if(profilePopupBtn && profileDropdown) {
    profilePopupBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown.style.display = profileDropdown.style.display === 'none' ? 'block' : 'none';
    });

    document.addEventListener('click', (e) => {
      if(!profilePopupBtn.contains(e.target)) {
        profileDropdown.style.display = 'none';
      }
    });
  }

  // Header Shipping Flag Logic
  const shipSelect = document.getElementById('header-ship-select');
  const shipFlag = document.getElementById('header-ship-flag');

  if (shipSelect && shipFlag) {
    shipSelect.addEventListener('change', (e) => {
      const countryCode = e.target.value.toLowerCase();
      shipFlag.src = `https://flagcdn.com/w20/${countryCode}.png`;
      shipFlag.alt = countryCode.toUpperCase();
    });
  }
});

// --- Shopping Cart Logic ---

// Initialize Cart
let cart = JSON.parse(localStorage.getItem('ecommerce_cart')) || [];

function saveCart() {
  localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  badges.forEach(badge => {
    if (cart.length > 0) {
      badge.textContent = cart.length;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  });

  const cartLinkText = document.querySelector('a[href="cart.html"] .cart-text');
  if (cartLinkText) {
    cartLinkText.textContent = `My cart`;
  }
}

function addToCart(productId) {
  const product = productsData.find(p => p.id == productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id == productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: parseFloat(product.priceCurrent.replace('$', '')),
      image: product.images[0],
      category: product.features.Type || "Category",
      quantity: 1
    });
  }
  saveCart();
  alert(`${product.title} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id != productId);
  saveCart();
  renderCart();
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id == productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    saveCart();
    renderCart();
  }
}

function renderCart() {
  const cartContent = document.getElementById('cart-content');
  if (!cartContent) return;

  if (cart.length === 0) {
    cartContent.innerHTML = `
      <div class="cart-empty-wrap">
        <div class="empty-cart-icon">
          <i class="fa-solid fa-cart-shopping"></i>
        </div>
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added anything yet — explore delicious items and fill your cart!</p>
        <a href="products.html" class="btn btn-start-order">Start Ordering</a>
      </div>
    `;
    document.getElementById('saved-later').style.display = 'none';
    return;
  }

  // Calculate Totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05; // 5% Tax
  const discount = subtotal > 100 ? 10 : 0; // Simple $10 discount if > $100
  const total = subtotal + tax - discount;

  let itemsHtml = cart.map(item => `
    <div class="cart-item-row">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="cart-item-info">
        <a href="product-details.html?id=${item.id}" class="cart-item-name">${item.title}</a>
        <p class="cart-item-cat">Category: ${item.category}</p>
        <div class="cart-item-actions">
          <button class="btn-cart-action btn-remove" onclick="removeFromCart('${item.id}')">Remove</button>
          <button class="btn-cart-action btn-save-later" onclick="saveForLater('${item.id}')">Save for later</button>
        </div>
      </div>
      <div class="cart-item-price-qty">
        <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
        <div class="qty-control">
          <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
          <div class="qty-val">${item.quantity}</div>
          <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');

  cartContent.innerHTML = `
    <h1 class="cart-title-main">My cart (${cart.length})</h1>
    <div class="cart-layout">
      <div class="cart-main">
        <div class="cart-items-list">
          ${itemsHtml}
          <div class="cart-actions-bottom">
            <a href="products.html" class="btn-back-shop"><i class="fa-solid fa-arrow-left"></i> Back to shop</a>
            <button class="btn-remove-all" onclick="clearCart()">Remove all</button>
          </div>
        </div>
      </div>
      <aside class="checkout-aside">
        <div class="coupon-card">
          <p>Have a coupon?</p>
          <div class="coupon-input-group">
            <input type="text" placeholder="Add coupon">
            <button>Apply</button>
          </div>
        </div>
        <div class="summary-card">
          <div class="summary-line">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
          </div>
          <div class="summary-line discount">
            <span>Discount:</span>
            <span>-$${discount.toFixed(2)}</span>
          </div>
          <div class="summary-line tax">
            <span>Tax:</span>
            <span>+$${tax.toFixed(2)}</span>
          </div>
          <div class="summary-total">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
          </div>
          <button class="btn-checkout" onclick="checkout()">Checkout</button>
        </div>
      </aside>
    </div>
  `;
  document.getElementById('saved-later').style.display = 'block';
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  
  cart.forEach(item => {
    ordersArray.unshift({
      id: Math.floor(Math.random() * 9000) + 1000,
      title: item.title,
      price: item.price * item.quantity,
      image: item.image || 'assets/Layout/alibaba/Image/cloth/image 26.png',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Delivered'
    });
  });
  
  saveOrders();
  cart = [];
  saveCart();
  renderCart();
  
  if (typeof updateOrdersTable === 'function') {
    updateOrdersTable();
  }
  
  alert("your products submit successfully");
}

function clearCart() {
  if (confirm('Are you sure you want to remove all items?')) {
    cart = [];
    saveCart();
    renderCart();
  }
}

// Initial badge update
updateCartBadge();

function renderRelatedProducts(category, currentId) {
  const grid = document.getElementById('related-products-grid');
  if (!grid) return;

  const related = productsData
    .filter(p => p.features.Type === category && p.id != currentId)
    .slice(0, 5);

  if (related.length === 0) {
    // If no related products in same category, show any other 5
    related.push(...productsData.filter(p => p.id != currentId).slice(0, 5));
  }

  grid.innerHTML = related.map(p => `
    <a href="product-details.html?id=${p.id}" class="rec-card">
      <div class="rec-img-wrapper">
        <img src="${p.images[0]}" alt="${p.title}">
      </div>
      <div class="rec-price">${p.priceCurrent}</div>
      <div class="rec-desc">${p.title}</div>
    </a>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  // --- Sidebar Filter & Pagination & View Toggle Logic for products.html ---
  const productsList = document.querySelector('.products-list');
  const productCards = document.querySelectorAll('.product-card-grid');
  const pageBtns = document.querySelectorAll('.pagination .page-btn');
  const viewBtns = document.querySelectorAll('.view-btn');
  const showSelect = document.querySelector('.show-select');
  
  if (productsList && productCards.length > 0) {
    let currentPage = 1;
    let itemsPerPage = 9;
    let activeCards = Array.from(productCards);
    
    // Sidebar expand/collapse logic
    const filterTitles = document.querySelectorAll('.filter-title');
    filterTitles.forEach(title => {
      title.addEventListener('click', () => {
        const parent = title.parentElement;
        const icon = title.querySelector('i');
        if (parent.classList.contains('collapsed')) {
          parent.classList.remove('collapsed');
          if (icon) { icon.classList.remove('fa-chevron-down'); icon.classList.add('fa-chevron-up'); }
        } else {
          parent.classList.add('collapsed');
          if (icon) { icon.classList.remove('fa-chevron-up'); icon.classList.add('fa-chevron-down'); }
        }
      });
    });

    // Render Page based on activeCards
    function renderPage(page) {
      if (page < 1) page = 1;
      
      const totalPages = Math.ceil(activeCards.length / itemsPerPage);
      if (page > totalPages && totalPages > 0) page = totalPages;
      if (totalPages === 0) page = 1;
      
      currentPage = page;

      const start = (currentPage - 1) * itemsPerPage;
      const end = start + itemsPerPage;

      // Hide all initially
      productCards.forEach(card => card.style.display = 'none');

      // Show only current slice of activeCards
      activeCards.forEach((card, index) => {
        if (index >= start && index < end) {
          card.style.display = ''; 
        }
      });

      // Update Pagination Buttons (Disable if no pages)
      pageBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.trim() == currentPage.toString()) {
          btn.classList.add('active');
        }
        if (totalPages === 0) {
           btn.style.opacity = '0.5';
           btn.style.pointerEvents = 'none';
        } else {
           btn.style.opacity = '1';
           btn.style.pointerEvents = 'auto';
        }
      });
    }

    // Apply Filters Logic
    function applyFilters() {
      const selectedCategories = Array.from(document.querySelectorAll('input[id^="cat-"]:checked')).map(cb => cb.nextElementSibling.textContent.trim().toLowerCase());
      const selectedRatings = Array.from(document.querySelectorAll('.rating-filter-item input:checked')).map(cb => {
          const text = cb.parentElement.querySelector('.rating-score').textContent.trim();
          return parseFloat(text.replace('+', ''));
      });
      const selectedBrands = Array.from(document.querySelectorAll('input[id^="brand-"]:checked')).map(cb => cb.nextElementSibling.textContent.trim().toLowerCase());
      const selectedConds = Array.from(document.querySelectorAll('input[id^="cond-"]:checked')).map(cb => cb.nextElementSibling.textContent.trim().toLowerCase());
      const priceInputs = document.querySelectorAll('.price-input-box');
      
      const minPrice = priceInputs.length >= 2 ? (parseFloat(priceInputs[0].value) || 0) : 0;
      const maxPrice = priceInputs.length >= 2 ? (parseFloat(priceInputs[1].value) || 999999) : 999999;

      activeCards = Array.from(productCards).filter(card => {
         let show = true;

         // Price check
         const priceNode = card.querySelector('.product-card-price').childNodes[0];
         if(priceNode) {
            const price = parseFloat(priceNode.nodeValue.trim().replace('$', ''));
            if (price < minPrice || price > maxPrice) show = false;
         }

         // Rating check
         if (selectedRatings.length > 0) {
             const ratingNode = card.querySelector('.rating-num');
             if(ratingNode) {
                 const rating = parseFloat(ratingNode.textContent);
                 let passedRating = false;
                 selectedRatings.forEach(r => {
                     // 4.0+ means 4.0 to 4.9. 5.0 means 5.0. 
                     if(rating >= r && rating < (r === 5 ? 6 : r + 1)) passedRating = true;
                 });
                 if (!passedRating) show = false;
             }
         }
         
         // Text check (Categories, Brands, Conditions)
         const titleText = card.querySelector('.product-card-title').textContent.toLowerCase();
         const descText = card.querySelector('.product-desc').textContent.toLowerCase();
         const fullText = titleText + " " + descText;

         if (selectedCategories.length > 0) {
             let catMatch = false;
             selectedCategories.forEach(cat => {
                 // Naive text matching as products are hardcoded
                 if (fullText.includes(cat) || (cat.includes('apparel') && fullText.includes('blazer')) || (cat.includes('apparel') && fullText.includes('polo'))) catMatch = true;
                 if (fullText.includes('laptop') && cat.includes('electronic')) catMatch = true;
                 if (fullText.includes('phone') && cat.includes('smart phone')) catMatch = true;
                 if (fullText.includes('headphone') && cat.includes('electronic')) catMatch = true;
             });
             if (!catMatch) show = false;
         }

         if (selectedBrands.length > 0) {
             let brandMatch = false;
             selectedBrands.forEach(b => {
                 if (fullText.includes(b)) brandMatch = true;
             });
             if (!brandMatch) show = false;
         }

         // Demo logic for Condition since we lack explicit data
         if (selectedConds.length > 0 && show) {
              // Just randomly hide some if condition is selected as a demo
              if (card.querySelector('.product-card-title').textContent.length % 2 !== 0 && selectedConds.includes('used')) {
                  // arbitrarily match
              } else if (!selectedConds.includes('new')) {
                  show = false; // assumes all are new by default
              }
         }

         return show;
      });

      renderPage(1);
    }

    // Attach Filter Event Listeners
    const applyBtn = document.querySelector('.filter-apply-btn');
    if(applyBtn) applyBtn.addEventListener('click', applyFilters);
    
    const filterCheckboxes = document.querySelectorAll('.sidebar-filter input[type="checkbox"]');
    filterCheckboxes.forEach(cb => cb.addEventListener('change', applyFilters));

    if (showSelect) {
      showSelect.addEventListener('change', (e) => {
        itemsPerPage = parseInt(e.target.value) || 9;
        renderPage(1);
      });
    }

    if (pageBtns.length > 0) {
      pageBtns.forEach(btn => {
         btn.addEventListener('click', function() {
            const text = this.textContent.trim();
            if(!text) {
               if(this.querySelector('.fa-chevron-left')) {
                   renderPage(currentPage - 1);
               } else if (this.querySelector('.fa-chevron-right')) {
                   renderPage(currentPage + 1);
               }
            } else {
               renderPage(parseInt(text));
            }
         });
      });
    }

    // View Toggles
    if (viewBtns.length >= 2) {
      viewBtns[0].addEventListener('click', () => {
        viewBtns.forEach(b => b.classList.remove('active'));
        viewBtns[0].classList.add('active');
        productsList.classList.remove('list-view');
        productsList.classList.add('grid-view');
      });
      viewBtns[1].addEventListener('click', () => {
        viewBtns.forEach(b => b.classList.remove('active'));
        viewBtns[1].classList.add('active');
        productsList.classList.remove('grid-view');
        productsList.classList.add('list-view');
      });
    }

    // Initial render
    renderPage(1);
  }
});

// --- Orders & Favorites Logic ---
let ordersArray = JSON.parse(localStorage.getItem('ecommerce_orders'));

if (!ordersArray || ordersArray.length === 0) {
  ordersArray = [];
  for(let i=0; i<6; i++) {
    ordersArray.push({ id: 5520 + i, title: 'Sample Product ' + (i+1), price: 150 + i*10, date: 'Mar 15, 2026', status: 'Delivered' });
  }
  for(let i=0; i<2; i++) {
    ordersArray.push({ id: 6620 + i, title: 'Sample Pending ' + (i+1), price: 99.99, date: 'Mar 16, 2026', status: 'Pending' });
  }
  for(let i=0; i<8; i++) {
    ordersArray.push({ id: 7720 + i, title: 'Wishlist Item ' + (i+1), price: 45.00, date: 'Mar 17, 2026', status: 'Wishlist' });
  }
  saveOrders();
}

function saveOrders() {
  localStorage.setItem('ecommerce_orders', JSON.stringify(ordersArray));
}

function addCustomToCart(title, price, image) {
  const existingItem = cart.find(item => item.title === title);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: 'custom-' + Date.now(),
      title: title,
      price: price,
      image: image,
      category: 'Recommended',
      quantity: 1
    });
  }
  saveCart();
  alert(`${title} added to cart!`);
}

function addToOrders(title, price, image) {
  ordersArray.unshift({
    id: Math.floor(Math.random() * 9000) + 1000,
    title: title,
    price: price,
    image: image || 'assets/Layout/alibaba/Image/cloth/image 26.png',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: 'Wishlist'
  });
  saveOrders();
  alert(`${title} has been added!`);
  updateOrdersTable(); 
}

function updateOrdersTable() {
  const tbody = document.querySelector('.orders-table tbody');
  
  // Accurate dynamic Stats Update
  const totalEl = document.querySelector('.stat-blue .stat-value');
  const pendingEl = document.querySelector('.stat-orange .stat-value');
  const wishlistEl = document.querySelector('.stat-red .stat-value');

  if(totalEl) totalEl.textContent = ordersArray.length.toString();
  if(pendingEl) pendingEl.textContent = ordersArray.filter(o => ['Pending', 'Processing'].includes(o.status)).length.toString().padStart(2, '0');
  if(wishlistEl) wishlistEl.textContent = ordersArray.filter(o => o.status === 'Wishlist').length.toString().padStart(2, '0');
  
  renderFavorites(); // Update favorites UI anytime orders update

  if (!tbody) return;
  
  tbody.innerHTML = ordersArray.map((o, idx) => {
    let badgeColor = '#e3f2fd'; let textColor = '#0d6efd';
    if(o.status === 'Delivered') { badgeColor = '#e0f2f1'; textColor = '#009688'; }
    else if(o.status === 'Pending' || o.status === 'Processing') { badgeColor = '#fff3e0'; textColor = '#f57c00'; }
    else if(o.status === 'Wishlist') { badgeColor = '#ffebee'; textColor = '#d32f2f'; }

    return `
    <tr>
        <td><span class="order-id" style="font-size:13px;" title="${o.title}">#ORD-${o.id}</span></td>
        <td>${o.date}</td>
        <td><span class="status-badge" style="background:${badgeColor}; color:${textColor}; padding: 4px 8px; border-radius: 4px; font-size: 13px;">${o.status.substring(0, 15)}</span></td>
        <td><strong>$${parseFloat(o.price).toFixed(2)}</strong></td>
        <td style="text-align:right;">
            <button onclick="editOrder(${idx})" title="Edit Order Status" style="background:none; border:none; cursor:pointer; color:#6b7280; font-size:15px; margin-right:12px;"><i class="fa-solid fa-pen"></i></button>
            <button onclick="removeOrder(${idx})" title="Remove Order" style="background:none; border:none; cursor:pointer; color:#ef4444; font-size:15px;"><i class="fa-solid fa-trash"></i></button>
        </td>
    </tr>
    `;
  }).join('');
}

function removeOrder(idx) {
    if(confirm('Are you sure you want to remove this item?')) {
        ordersArray.splice(idx, 1);
        saveOrders();
        updateOrdersTable();
    }
}

function renderFavorites() {
    const container = document.querySelector('.favorites-grid');
    if(!container) return; // Only exists on profile.html

    const wishlistItems = ordersArray.filter(o => o.status === 'Wishlist');
    
    if(wishlistItems.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 40px; color: #888;">Your wishlist is empty.</p>';
        return;
    }

    container.innerHTML = wishlistItems.map(item => `
        <div class="product-card-grid" style="border: 1px solid #e3e8ee; border-radius: 6px; overflow: hidden; display: flex; flex-direction: column;">
            <div class="product-card-img" style="height: 180px; padding: 15px; display: flex; align-items: center; justify-content: center; background: #fff;">
                <img src="${item.image || 'assets/Layout/alibaba/Image/cloth/image 26.png'}" alt="Product" style="max-height: 100%; max-width: 100%; object-fit: contain;">
            </div>
            <div class="product-card-info" style="padding: 15px; flex: 1; display: flex; flex-direction: column;">
                <div class="price-wishlist" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <div class="product-card-price" style="font-weight: 600; font-size: 16px;">$${parseFloat(item.price).toFixed(2)}</div>
                    <button onclick="removeFavorite('${item.id}')" title="Remove" style="background:none; border:none; cursor:pointer; color:#ef4444;"><i class="fa-solid fa-trash"></i></button>
                </div>
                <div class="product-card-title" style="font-size: 14px; color: #1c1c1c; margin-bottom: 15px; line-height: 1.4; flex: 1;">${item.title.substring(0,60)}</div>
                <button class="btn btn-outline" style="width: 100%; padding: 8px; font-size: 14px; border: 1px solid #e3e8ee; background: white; border-radius: 6px; cursor: pointer; color: #0d6efd;" onclick="moveToCart('${item.id}')"><i class="fa-solid fa-cart-shopping"></i> Move to cart</button>
            </div>
        </div>
    `).join('');
}

function moveToCart(id) {
    const item = ordersArray.find(o => String(o.id) === String(id));
    if (item) {
        addCustomToCart(item.title, item.price, item.image);
    }
}

function removeFavorite(id) {
    if(confirm('Remove this item from Favorites?')) {
        ordersArray = ordersArray.filter(o => String(o.id) !== String(id));
        saveOrders();
        updateOrdersTable();
    }
}

function editOrder(idx) {
    const newStatus = prompt('Enter new status (Delivered, Pending, Processing, Wishlist):', ordersArray[idx].status);
    if(newStatus && ['Delivered', 'Pending', 'Processing', 'Wishlist'].includes(newStatus)) {
        ordersArray[idx].status = newStatus;
        saveOrders();
        updateOrdersTable();
    } else if (newStatus !== null) {
        alert('Status must be Delivered, Pending, Processing, or Wishlist.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
  initCountdown(); // Start Deals and Offers countdown
  updateOrdersTable(); // Call on load if we're on profile.html
  
  const recCards = document.querySelectorAll('.recommended .rec-card');
  recCards.forEach((card) => {
      const cartBtn = card.querySelectorAll('.btn-outline')[0];
      const wishBtn = card.querySelectorAll('.btn-outline')[1];
      
      const titleElem = card.querySelector('.rec-desc');
      const priceElem = card.querySelector('.rec-price');
      const imgElem = card.querySelector('img');
      
      if (!titleElem || !priceElem || !imgElem) return;

      const title = titleElem.textContent.trim();
      const price = parseFloat(priceElem.textContent.replace('$', ''));
      const img = imgElem.src;

      if(cartBtn) {
          cartBtn.addEventListener('click', (e) => {
              e.preventDefault();
              addCustomToCart(title, price, img);
          });
      }
      if(wishBtn) {
          wishBtn.addEventListener('click', (e) => {
              e.preventDefault();
              addToOrders(title, price, img);
          });
      }
  });
});

// --- Favorites & Save logic ---
function saveForLater(id) {
  const itemIndex = cart.findIndex(i => String(i.id) === String(id));
  if (itemIndex > -1) {
    const item = cart[itemIndex];
    cart.splice(itemIndex, 1);
    saveCart();
    addToOrders(item.title, item.price, item.image);
    renderCart();
  }
}

// Global hook for 'Heart / Wishlist' buttons on products.html / product-details.html
document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-wishlist') || e.target.closest('.user-actions .btn-outline');
        if (btn && btn.querySelector('.fa-heart')) {
            e.preventDefault();
            e.stopPropagation();

            const card = e.target.closest('.product-card-grid') || e.target.closest('.product-card-lg');
            if (card) {
                const titleNode = card.querySelector('.product-card-title') || card.querySelector('.product-title');
                const priceNode = card.querySelector('.product-card-price') || card.querySelector('.product-price');
                const imgNode = card.querySelector('.product-card-img img') || card.querySelector('.main-image img');
                
                if (titleNode && priceNode && imgNode) {
                    const priceText = priceNode.childNodes[0].nodeValue || priceNode.textContent;
                    addToOrders(titleNode.textContent.trim(), parseFloat(priceText.trim().replace('$', '')), imgNode.src);
                }
            } else {
               const titleNode = document.querySelector('.product-title');
               const priceNode = document.querySelector('.product-price');
               const imgNode = document.querySelector('.main-image img');
               if (titleNode && priceNode && imgNode) {
                   const priceText = priceNode.childNodes[0].nodeValue || priceNode.textContent;
                   addToOrders(titleNode.textContent.trim(), parseFloat(priceText.trim().replace('$', '')), imgNode.src);
               }
            }
        }
    });
});

// --- Deals and Offers Countdown ---
function initCountdown() {
    const timerNumbers = document.querySelectorAll('.countdown .timer-num');
    if (timerNumbers.length !== 4) return; 

    let days = parseInt(timerNumbers[0].textContent) || 0;
    let hours = parseInt(timerNumbers[1].textContent) || 0;
    let mins = parseInt(timerNumbers[2].textContent) || 0;
    let secs = parseInt(timerNumbers[3].textContent) || 0;

    let totalSeconds = (days * 24 * 3600) + (hours * 3600) + (mins * 60) + secs;

    setInterval(() => {
        if (totalSeconds <= 0) return;
        totalSeconds--;

        let d = Math.floor(totalSeconds / (24 * 3600));
        let h = Math.floor((totalSeconds % (24 * 3600)) / 3600);
        let m = Math.floor((totalSeconds % 3600) / 60);
        let s = totalSeconds % 60;

        timerNumbers[0].textContent = d.toString().padStart(2, '0');
        timerNumbers[1].textContent = h.toString().padStart(2, '0');
        timerNumbers[2].textContent = m.toString().padStart(2, '0');
        timerNumbers[3].textContent = s.toString().padStart(2, '0');
    }, 1000);
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
  // --- Hamburger Menu Toggle ---
  const menuToggle = document.getElementById('menu-toggle');
  const closeMenu = document.getElementById('close-menu');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeMenu && mobileMenu) {
    closeMenu.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }

  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }
});