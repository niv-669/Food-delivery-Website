// <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />

var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },
});


const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const hamBurger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const bars = document.querySelector('.fa-bars');

if (cartIcon && cartTab) {
    cartIcon.addEventListener('click', (e) => {
        cartTab.classList.add('cart-tab-active');
        e.preventDefault();
    });
}
if (closeBtn && cartTab) {
    closeBtn.addEventListener('click', (e) => {
        cartTab.classList.remove('cart-tab-active');
        e.preventDefault();
    });
}
if (hamBurger && mobileMenu) {
    hamBurger.addEventListener('click', (e) => {
        mobileMenu.classList.toggle('mobile-menu-active')
        e.preventDefault();
    });
}
if (hamBurger && bars) {
    hamBurger.addEventListener('click', () => bars.classList.toggle('fa-xmark'));
}

// Hide mobile menu on navlink click
if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('mobile-menu-active');
            if (bars) bars.classList.remove('fa-xmark');
        });
    });
}

let productList = [];
let cartProduct = [];

const updateTotal = () => {

    let totalPrice = 0;
    let totalquantity = 0;

    document.querySelectorAll('.item').forEach(item => {

        const quantity = parseInt(item.querySelector('.quantity-value').textContent)
        const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
        totalPrice += price;
        totalquantity += quantity;
    });

    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    cartValue.textContent = totalquantity;
};

const showCards = () => {
    // Clear previous cards to avoid duplicates
    cardList.innerHTML = '';

    productList.forEach(product => {

        const orderCard = document.createElement('div');
        orderCard.classList.add('order-card')

        orderCard.innerHTML = `
               <div class="card-image">
                <img src="${product.image}" alt="">
                </div>
                <h4>${product.name}</h4>
                <h4 class="price">${product.price}</h4>
                <a href="#" class="btn card-btn">Add To Cart</a>`;

        cardList.appendChild(orderCard);

        const cardBtn = orderCard.querySelector('.card-btn');
        cardBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addToCart(product);
        });
    });
};
const addToCart = (product) => {

    const existingProduct = cartProduct.find(item => item.id === product.id);
    if (existingProduct) {
        alert('Item Already in Your Cart!');
        return;
    }

    cartProduct.push(product);

    let quantity = 1;
    let price = parseFloat(product.price.replace('$', ''));

    const cartItem = document.createElement('div');
    cartItem.classList.add('item');

    cartItem.innerHTML = `
    <div class="item-image">
        <img src="${product.image}" alt="">
    </div>
    <div class="detail">
        <h4>${product.name}</h4>
            <h4 class="item-total">${product.price}</h4>
    </div>
    <div class="flex">
        <a href="#" class="quantity-btn minus">
            <i class="fa-solid fa-minus"></i>
        </a>
        <h4 class="quantity-value">${quantity}</h4>
        <a href="#" class="quantity-btn plus">
            <i class="fa-solid fa-plus"></i>
        </a>
    </div>`;

    cartList.appendChild(cartItem);
    updateTotal();

    const plusBtn = cartItem.querySelector('.plus');
    const quantityValue = cartItem.querySelector('.quantity-value');
    const itemTotal = cartItem.querySelector('.item-total');
    const minusBtn = cartItem.querySelector('.minus');

    if (plusBtn && quantityValue && itemTotal && minusBtn) {
        plusBtn.addEventListener('click', (e) => {
            e.preventDefault();
            quantity++;
            quantityValue.textContent = quantity;
            itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
            updateTotal();
        });

        minusBtn.addEventListener('click', (e) => {
            e.preventDefault();

            if (quantity > 1) {
                quantity--;
                quantityValue.textContent = quantity;
                itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
                updateTotal();
            }
            else {
                cartItem.classList.add('slide-out');

                setTimeout(() => {
                    cartItem.remove();
                    cartProduct = cartProduct.filter(item => item.id !== product.id);
                    updateTotal();
                }, 300);
            }
        });
    }
}
const initApp = () => {

    fetch('product.json')
        .then(response => response.json())
        .then(data => {
            productList = data;
            showCards();
        });
}

initApp();