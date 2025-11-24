const productContainer = document.querySelector(".product-list");
const isProductDetailPage = document.querySelector(".product-detail");
if (productContainer){
    displayProducts();
}else if(isProductDetailPage){
    displayProductDetail();
}
function displayProducts(){
    products.forEach(product =>{
        const productCard = document.createElement("div");
        productCard.classList.add("product-card");
        productCard.innerHTML = `
        <div class ="img-box">
        <img src="${product.colors[0].mainImage}">
        </div>
        <h2 class="title">${product.title}</h2>
        <span class="price">${product.price}</span>
        `;
         productContainer.appendChild(productCard); 
       
         const imgBox = productCard.querySelector(".img-box");
         imgBox.addEventListener("click", ()=>{
            sessionStorage.setItem("selectedProduct", JSON.stringify(product));
            window.location.href = "product-detail.html";
    });
     
    });
    }
    function displayProductDetail() {
  const productData = JSON.parse(sessionStorage.getItem("selectedProduct"));
   if (!productData || !productData.colors || productData.colors.length === 0) {
    console.error("Product data is missing or malformed.");
    return;
  }

  const titleEl = document.querySelector(".title");
  const priceEl = document.querySelector(".price");
  const descriptionEl = document.querySelector(".description");
  const mainImageContainer = document.querySelector(".main-img");
  const thumbnailContainer = document.querySelector(".thumbnail-list");
  const colorContainer = document.querySelector(".color-options");
  const sizeContainer = document.querySelector(".size-options");
  const addToCartBtn = document.querySelector("#add-cart-btn");

  let selectedColor = productData.colors[0];
  let selectedSize = productData.colors[0].sizes[0];


  function updateProductDisplay(colorData) {
    // Ensure size exists in the selected color
    if (!colorData.sizes.includes(selectedSize)) {
      selectedSize = colorData.sizes[0];
    }

    // Update main image
    mainImageContainer.innerHTML = `<img src="${colorData.mainImage}">`;

    // Thumbnails
    thumbnailContainer.innerHTML = "";
    const allThumbnails = [colorData.mainImage, ...colorData.thumbnails.slice(0, 3)];

    allThumbnails.forEach(thumb => {
      const img = document.createElement("img");
      img.src = thumb;
      img.addEventListener("click", () => {
        mainImageContainer.innerHTML = `<img src="${thumb}">`;
      });
      thumbnailContainer.appendChild(img);
    });

    // Colors
    colorContainer.innerHTML = "";
    productData.colors.forEach(color => {
      const img = document.createElement("img");
      img.src = color.mainImage;
      if (color.name === colorData.name) img.classList.add("selected");
      img.addEventListener("click", () => {
        selectedColor = color;
        updateProductDisplay(color);
      });
      colorContainer.appendChild(img);
    });

    // Sizes
    sizeContainer.innerHTML = "";
    colorData.sizes.forEach(size => {
      const btn = document.createElement("button");
      btn.textContent = size;
      if (size === selectedSize) btn.classList.add("selected");
      btn.addEventListener("click", () => {
        document.querySelectorAll(".size-options button").forEach(el => el.classList.remove("selected"));
        btn.classList.add("selected");
        selectedSize = size;
      });
      sizeContainer.appendChild(btn);
    });

    // Text content
    titleEl.textContent = productData.title;
    priceEl.textContent = productData.price;
    descriptionEl.textContent = productData.description;
  }

  // Initialize display
  updateProductDisplay(selectedColor);

  // Add to cart
  addToCartBtn.addEventListener("click", () => {
    addToCart(productData, selectedColor, selectedSize);
  });

  const sizeButtons = document.querySelectorAll(".size-options button");
sizeButtons.forEach(button => {
  button.addEventListener("click", () => {
    sizeButtons.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
  });
});// ---------------- CART SYSTEM ---------------- //

// Update cart count badge
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const countEl = document.querySelector(".cart-item-count");

  // Calculate total number of items
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (countEl) {
    countEl.textContent = totalItems > 0 ? totalItems : "";
  }
}

// Add to cart
function addToCart(product, color, size) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingIndex = cart.findIndex(
    item => item.id === product.id && item.color.name === color.name && item.size === size
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      color,
      size,
      image: color.mainImage,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // 🔥 Instantly update the badge on the cart icon
  updateCartCount();
}

// Update badge when page loads
document.addEventListener("DOMContentLoaded", updateCartCount);


// --- Cart Count Updater (adapted from your previous project) --- //
function updateCartCountAndTotal() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  let totalCount = 0;

  cart.forEach(item => {
    totalCount += item.quantity || 0;
  });

  // Update your cart badge (same as your #cart-count before)
  const cartBadge = document.querySelector('.cart-item-count');
  if (cartBadge) {
    cartBadge.textContent = totalCount > 0 ? totalCount : "";
  }
}


// Update count when page loads
document.addEventListener("DOMContentLoaded", updateCartCount);




    }

     

     const menuToggle = document.getElementById("menu-toggle");
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      const icon = menuToggle.querySelector("i");
      icon.classList.toggle("ri-menu-line");
      icon.classList.toggle("ri-close-line");
    });



     document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        if (navLinks.classList.contains("active")) {
          navLinks.classList.remove("active");
          icon.classList.add("ri-menu-line");
          icon.classList.remove("ri-close-line");
        }
      });
    });















const sidebar = document.getElementById('sidebar');
const toggle = document.getElementById('menu-toggle');
const closeSidebar = document.getElementById('close-sidebar');

toggle.addEventListener('click', () => {
    sidebar.classList.add('active');
});

closeSidebar.addEventListener('click', () => {
    sidebar.classList.remove('active');
});

// Optional: close sidebar when clicking outside
window.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
        sidebar.classList.remove('active');
    }
});


document.addEventListener("DOMContentLoaded", () => {
  const countElement = document.querySelector('.cart-item-count');
  if (!countElement) return; // if the element isn't present on this page, stop

  // Get the cart from localStorage
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Update the badge count
  if (cart.length > 0) {
    countElement.textContent = cart.length;
    countElement.style.display = "inline-block";
  } else {
    countElement.style.display = "none";
  }
});

