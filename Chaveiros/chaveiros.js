let cartItems = [];

function updateCartIcon() {
    const cartCount = document.getElementById("cart-count");
    cartCount.textContent = cartItems.length;
}


if (localStorage.getItem('cartItems')) {
    cartItems = JSON.parse(localStorage.getItem('cartItems'));
    updateCartIcon();
    updateCart();
}

function addToCart(productName, price) {
    let existingItem = cartItems.find(item => item.productName === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({ productName, price, quantity: 1 });
    }

    // Salve os itens do carrinho no localStorage
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    updateCartIcon();
    updateCart();
}

function removeFromCart(productName) {
    cartItems = cartItems.filter(item => item.productName !== productName);

    // Atualize o localStorage após a remoção
    localStorage.setItem('cartItems', JSON.stringify(cartItems));

    updateCart();
}

function showCart() {
    const cartPopup = document.getElementById("cart-popup");
    cartPopup.style.display = "block";
}

// Função para fechar o carrinho
function closeCart() {
    const cartPopup = document.getElementById("cart-popup");
    cartPopup.style.display = "none";
}

function updateCart() {
    const cartList = document.getElementById("cart-list");
    cartList.innerHTML = "";
    let totalPrice = 0;

    cartItems.forEach(item => {
        const listItem = document.createElement("li");
        listItem.textContent = `${item.productName} - R$ ${item.price} (Quantidade: ${item.quantity})`;
        listItem.className = "descrition"

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remover";
        removeButton.onclick = () => removeFromCart(item.productName);
        removeButton.className = "remove-button";
        listItem.appendChild(removeButton);

        cartList.appendChild(listItem);
        totalPrice += item.price * item.quantity;
    });

    const totalPriceItem = document.createElement("li");
    totalPriceItem.textContent = `Total: R$ ${totalPrice.toFixed(2)}`;
    cartList.appendChild(totalPriceItem);

    

    
}

function sendWhatsApp() {
    if (cartItems.length === 0) {
        alert("Seu carrinho está vazio. Adicione produtos antes de enviar a mensagem.");
        return;
    }

    const phoneNumber = '+5598984987413'; // Substitua pelo número de WhatsApp do dono da loja
    let message = `Olá, tenho interesse nos seguintes produtos: \n`;
    
    cartItems.forEach(item => {
        message += `${item.productName} - R$ ${item.price} (Quantidade: ${item.quantity}) \n`;
    });

    const whatsappURL = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    
    window.open(whatsappURL, '_blank');
}

const carouselContainer = document.querySelector('.carousel-container');
const images = carouselContainer.querySelectorAll('img');
const interval = 3000; // Intervalo de tempo entre as transições (em milissegundos)

let currentIndex = 0;

function nextImage() {
    images[currentIndex].style.transform = 'translateY(-100%)';
    currentIndex = (currentIndex + 1) % images.length;
    images[currentIndex].style.transform = 'translateY(0)';
}

function randomizeImages() {
    for (let i = images.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [images[i], images[j]] = [images[j], images[i]]; // Troca as posições das imagens aleatoriamente
    }
    currentIndex = 0;
    images.forEach((img, index) => {
        img.style.transform = index === 0 ? 'translateY(0)' : 'translateY(100%)';
    });
}

randomizeImages(); // Inicializa o carrossel com imagens aleatórias
setInterval(nextImage, interval); // Avança para a próxima imagem a cada intervalo

