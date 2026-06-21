
const cartItemsList = document.getElementById('cart-items-list');
const totalPriceElement = document.getElementById('total-price');
let cart = []
const addButtons = document.querySelectorAll('.add-to-cart-btn');

addButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const productCard = event.target.closest('.product-card');
        const id = productCard.getAttribute('data-id');
        const name = productCard.getAttribute('data-name');
        const price = parseFloat(productCard.getAttribute('data-price'));
        addToCart(id, name, price);
    });
});
function addToCart(id , name , price) {
    const existingItem = cart.find(item => item.id === id);
   if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    updateCartUI();
}
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        totalPriceElement.textContent = '0';
        return;
    }

    let runningTotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        runningTotal += itemTotal;
        const li = document.createElement('li');
        li.innerHTML = 
            ~<span>${item.name} (x${item.quantity}) - $${itemTotal}</span>
            <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
        ~;
        
     cartItemsList.appendChild(li);
    });

    totalPriceElement.textContent = runningTotal;
}