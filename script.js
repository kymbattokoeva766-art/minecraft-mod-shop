const products = [
    { id: 1, name: "Hyper-Realistic Shaders", price: 499, tag: "Шейдер", img: "https://images.unsplash.com/photo-1621333164396-0aC75573f57d?auto=format&fit=crop&w=400" },
    { id: 2, name: "Void-Walker Mod", price: 1200, tag: "Мод", img: "https://images.unsplash.com/photo-1587577347202-70dc9579702c?auto=format&fit=crop&w=400" },
    { id: 3, name: "Cosmic Texture Pack", price: 250, tag: "Ресурспак", img: "https://images.unsplash.com/photo-1518709268512-3577C9732732?auto=format&fit=crop&w=400" },
    { id: 4, name: "Industrial Core v4", price: 1500, tag: "Сборка", img: "https://images.unsplash.com/photo-1550745165-9bc173ca83a2?auto=format&fit=crop&w=400" },
    { id: 5, name: "Neon City Skins", price: 100, tag: "Скины", img: "https://images.unsplash.com/photo-1614850523296-d78f2ff3794d?auto=format&fit=crop&w=400" },
    { id: 6, name: "Pure Survival Core", price: 800, tag: "Мод", img: "https://images.unsplash.com/photo-1542751371-adc38448a2ce?auto=format&fit=crop&w=400" },
];

let cart = [];

function init() {
    const grid = document.getElementById('product-grid');
    products.forEach(p => {
        grid.innerHTML += `
            <div class="card">
                <span class="card-tag">${p.tag}</span>
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <span class="price">${p.price} ₽</span>
                <button class="btn-buy" onclick="addToCart(${p.id})">Купить</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartList = document.getElementById('cart-items');
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        cartList.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>${item.price} ₽ <i class="fas fa-trash" style="cursor:pointer; color:red; margin-left:10px" onclick="removeFromCart(${index})"></i></span>
            </div>
        `;
    });
    document.getElementById('total-price').innerText = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function checkout() {
    if(cart.length === 0) return alert('Корзина пуста!');
    alert('Заказ оформлен! С вами свяжутся в Discord.');
    cart = [];
    updateCart();
    toggleCart();
}

document.addEventListener('DOMContentLoaded', init);
