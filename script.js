let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartList = document.getElementById('cart-list');
const cartCount = document.getElementById('cart-count');
const cartPopup = document.getElementById('cart-popup');
const addToCartModal = document.getElementById('add-to-cart-modal');

// Funções para o pop-up principal do carrinho
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderCart() {
    cartList.innerHTML = '';
    let totalPrice = 0;

    if (cart.length === 0) {
        cartList.innerHTML = '<p>Seu carrinho está vazio.</p>';
    } else {
        cart.forEach(item => {
            const listItem = document.createElement("li");
            listItem.textContent = `${item.productName} - R$ ${item.price.toFixed(2).replace('.', ',')} (Quantidade: ${item.quantity})`;
            
            const removeButton = document.createElement("button");
            removeButton.textContent = "Remover";
            removeButton.onclick = () => removeFromCart(item.productName);
            removeButton.className = "remove-button";
            listItem.appendChild(removeButton);

            cartList.appendChild(listItem);
            totalPrice += item.price * item.quantity;
        });
    }

    const totalPriceItem = document.createElement("li");
    totalPriceItem.textContent = `Total: R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
    cartList.appendChild(totalPriceItem);
}

function showCart() {
    renderCart();
    cartPopup.style.display = 'flex'; // Use 'flex' para centralizar o pop-up
}

function closeCart() {
    cartPopup.style.display = 'none';
}


// Funções para o novo modal de confirmação
function showAddToCartModal(productName, price) {
    document.getElementById('modal-item-name').textContent = productName;
    document.getElementById('modal-item-price').textContent = `R$ ${price.toFixed(2).replace('.', ',')}`;
    addToCartModal.style.display = 'flex';
}

function closeAddToCartModal() {
    addToCartModal.style.display = 'none';
}

function continueShopping() {
    closeAddToCartModal();
}

function goToCart() {
    closeAddToCartModal();
    showCart();
}

// Função para adicionar um item ao carrinho (MODIFICADA)
function addToCart(productName, price) {
    const existingItem = cart.find(item => item.productName === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ productName, price, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Exibe o modal de confirmação
    showAddToCartModal(productName, price);
}

// Função para remover um item do carrinho
function removeFromCart(productName) {
    cart = cart.filter(item => item.productName !== productName);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart(); // Renderiza o carrinho para refletir a remoção
}


// Função para enviar o pedido via WhatsApp
function sendWhatsApp() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio. Adicione produtos antes de enviar a mensagem.");
        return;
    }

    let message = `Olá, gostaria de fazer o seguinte pedido: \n`;
    let totalPrice = 0;

    cart.forEach(item => {
        message += `${item.productName} - R$ ${item.price.toFixed(2).replace('.', ',')} (Quantidade: ${item.quantity})\n`;
        totalPrice += item.price * item.quantity;
    });

    message += `\nTotal: R$ ${totalPrice.toFixed(2).replace('.', ',')}`;

    const whatsappURL = `https://api.whatsapp.com/send?phone=${+5598985352683}&text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Outras funções do seu código original
function menushow() {
    let menuMobile = document.querySelector('.mobile-menu');
    if (menuMobile.classList.contains('open')) {
        menuMobile.classList.remove('open');
        document.querySelector('.icone').src = "./img/menu_white_36dp.svg";
    } else {
        menuMobile.classList.add('open');
        document.querySelector('.icone').src = "./img/close_white_36dp.svg";
    }
}

let count = 1
document.getElementById('slide1').checked = true;

setInterval(function() {
    nextImage()
}, 3000)

function nextImage(){
    count++;
    if(count > 5){
        count = 1
    }

    document.getElementById('slide' + count).checked = true;
}


// Inicializa o carrinho ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});