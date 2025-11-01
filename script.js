// Seletores principais
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");

let cart = [];

// --- Abrir modal ---
cartBtn.addEventListener("click", () => {
  cartModal.classList.remove("hidden");
  cartModal.classList.add("flex");
  renderCart();
});

// --- Fechar modal ---
closeModalBtn.addEventListener("click", () => {
  cartModal.classList.add("hidden");
  cartModal.classList.remove("flex");
});

// --- Adicionar ao carrinho ---
const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);

    const existing = cart.find((item) => item.name === name);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    updateCartCount();
  });
});

// --- Atualizar contador ---
function updateCartCount() {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartCount.textContent = `(${totalItems})`;
}

// --- Renderizar carrinho ---
function renderCart() {
  const list = cart.map((item, index) => {
    return `
      <div class="flex justify-between items-center border-b py-2">
        <div>
          <p class="font-semibold">${item.name}</p>
          <p class="text-sm text-gray-600">Qtd: ${item.quantity}</p>
        </div>
        <div class="flex items-center gap-2">
          <p>R$ ${(item.price * item.quantity).toFixed(2)}</p>
          <button class="text-red-600 font-bold" onclick="removeItem(${index})">X</button>
        </div>
      </div>
    `;
  }).join("");

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  cartItemsContainer.innerHTML = `
    ${list || '<p class="text-center text-gray-600 mt-4">Carrinho vazio</p>'}

    <p class="font-bold mt-3">Total: R$ <span id="cart-total">${total.toFixed(2)}</span></p>

    <p class="font-bold mt-2">Tipo de pedido</p>
    <select id="order-type" class="w-full border-2 p-1 rounded my-1">
      <option value="">Selecione...</option>
      <option value="entrega">Entrega</option>
      <option value="retirada">Retirada na loja</option>
    </select>
    <p class="text-red-600 hidden" id="warn-order-type">Selecione o tipo de pedido</p>

    <div id="delivery-fields" class="overflow-hidden transition-all duration-500 ease-in-out"></div>

    <div class="flex items-center justify-between mt-5 w-full">
      <button id="close-modal-btn" class="bg-red-700 text-white px-4 py-1 rounded">Fechar</button>
      <button id="checkout-btn" class="bg-green-600 text-white px-4 py-1 rounded">Finalizar pedido</button>
    </div>
  `;

  document.getElementById("close-modal-btn").addEventListener("click", () => {
    cartModal.classList.add("hidden");
    cartModal.classList.remove("flex");
  });
  document.getElementById("checkout-btn").addEventListener("click", checkout);

  const orderTypeSelect = document.getElementById("order-type");
  const deliveryFields = document.getElementById("delivery-fields");

  function toggleFields() {
    const type = orderTypeSelect.value;
    if (type === "retirada") {
      deliveryFields.innerHTML = `
        <p class="font-bold mt-2">Nome completo</p>
        <input type="text" placeholder="Digite seu nome completo" id="client-name" class="w-full border-2 p-1 rounded my-1">
        <p class="text-red-600 hidden" id="warn-name">Digite seu nome completo</p>

        <p class="font-bold mt-2">Número de WhatsApp</p>
        <input type="text" placeholder="(DDD) 9XXXX-XXXX" id="client-whatsapp" class="w-full border-2 p-1 rounded my-1">
        <p class="text-red-600 hidden" id="warn-whatsapp">Digite seu WhatsApp</p>
      `;
      deliveryFields.style.maxHeight = "200px";
    } else if (type === "entrega") {
      deliveryFields.innerHTML = `
        <p class="font-bold mt-2">Nome completo</p>
        <input type="text" placeholder="Digite seu nome completo" id="client-name" class="w-full border-2 p-1 rounded my-1">
        <p class="text-red-600 hidden" id="warn-name">Digite seu nome completo</p>

        <p class="font-bold mt-2">Número de WhatsApp</p>
        <input type="text" placeholder="(DDD) 9XXXX-XXXX" id="client-whatsapp" class="w-full border-2 p-1 rounded my-1">
        <p class="text-red-600 hidden" id="warn-whatsapp">Digite seu WhatsApp</p>

        <p class="font-bold mt-2">Endereço de entrega</p>
        <input type="text" placeholder="Digite seu endereço completo" id="address" class="w-full border-2 p-1 rounded my-1">
        <p class="text-red-600 hidden" id="warn-address">Digite seu endereço</p>

        <p class="font-bold mt-2">Forma de pagamento</p>
        <select id="payment-method" class="w-full border-2 p-1 rounded my-1">
          <option value="">Selecione</option>
          <option value="Pix">Pix</option>
          <option value="Cartão">Cartão</option>
          <option value="Dinheiro">Dinheiro</option>
        </select>
        <p class="text-red-600 hidden" id="warn-payment">Selecione a forma de pagamento</p>

        <p class="text-sm text-gray-700 mt-1">
          💬 Para locais <span class="font-semibold">próximos do restaurante</span>, a taxa é de <span class="font-bold">R$ 5,00</span>.<br>
          Para entregas no <span class="font-semibold">centro</span>, a taxa é de <span class="font-bold">R$ 10,00</span>.
        </p>
      `;
      deliveryFields.style.maxHeight = "600px";
    } else {
      deliveryFields.innerHTML = "";
      deliveryFields.style.maxHeight = "0px";
    }
  }

  orderTypeSelect.addEventListener("change", toggleFields);
  toggleFields(); // inicializa corretamente
}

// --- Remover item ---
function removeItem(index) {
  cart.splice(index, 1);
  updateCartCount();
  renderCart();
}

// --- Finalizar pedido ---
function checkout() {
  const orderType = document.getElementById("order-type").value;
  const name = document.getElementById("client-name") ? document.getElementById("client-name").value.trim() : "";
  const whatsapp = document.getElementById("client-whatsapp") ? document.getElementById("client-whatsapp").value.trim() : "";
  const address = document.getElementById("address") ? document.getElementById("address").value.trim() : "";
  const payment = document.getElementById("payment-method") ? document.getElementById("payment-method").value : "";
  
  const isOpen = checkRestaurantOpen();
  if(!isOpen){
  Toastify({
  text: "Ops! O restaurante está fechado!",
  duration: 3000,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "right", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "#ef4444",
  },
  onClick: function(){} // Callback after click
}).showToast();
  return;
  }
 
  
  // esconder todas as mensagens antes
  ["warn-order-type","warn-name", "warn-whatsapp", "warn-address", "warn-payment"].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.classList.add("hidden");
  });

  let valid = true;

  if (!orderType) {
    document.getElementById("warn-order-type").classList.remove("hidden");
    valid = false;
  }
  if (!name) {
    document.getElementById("warn-name").classList.remove("hidden");
    valid = false;
  }
  if (!whatsapp) {
    document.getElementById("warn-whatsapp").classList.remove("hidden");
    valid = false;
  }

  if (orderType === "entrega") {
    if (!address) {
      document.getElementById("warn-address").classList.remove("hidden");
      valid = false;
    }
    if (!payment) {
      document.getElementById("warn-payment").classList.remove("hidden");
      valid = false;
    }
  }

  if (!valid) return;

  const message = cart.map(
    (item) => `${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}`
  ).join("\n");

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  let text = `🛒 *Novo Pedido* 🛒\n\n${message}\n\n💰 *Total:* R$ ${total.toFixed(2)}\n\n👤 *Nome:* ${name}\n📞 *WhatsApp:* ${whatsapp}`;

  if (orderType === "entrega") {
    text += `\n🏠 *Endereço:* ${address}\n💳 *Forma de pagamento:* ${payment}\n\n🚚 *Taxa de entrega:* R$ 5,00 (próximos) ou R$ 10,00 (centro)`;
  } else {
    text += `\n📍 Retirada na loja`;
  }

  const phone = "+5521998352696"; // número do WhatsApp
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");

  cart = [];
  updateCartCount();
  renderCart();
  cartModal.classList.add("hidden");
  cartModal.classList.remove("flex");
}

// === Função dos botões P, M, G ===
const sizeButtonsGroups = document.querySelectorAll(".flex.gap-2");

sizeButtonsGroups.forEach((group) => {
    const buttons = group.querySelectorAll("button");
    
    const itemContainer = group.closest('.flex.flex-col.md\\:flex-row');

    if (!itemContainer) return;

    const priceDisplay = itemContainer.querySelector(".flex.items-center.justify-between p.text-lg.font-semibold");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // remover destaque dos outros
      buttons.forEach((b) =>
        b.classList.remove("bg-gray-300", "font-bold", "border-2", "border-black")
      );

      // aplicar destaque ao clicado
      btn.classList.add("bg-gray-300", "font-bold", "border-2", "border-black");

      // atualizar preço
      const priceText = btn.dataset.price.replace("R$", "").replace(",", ".");
      const price = parseFloat(priceText);
      priceDisplay.textContent = `R$ ${price.toFixed(2)}`;

      // atualizar o botão de adicionar para refletir o preço atual
      const addBtn = group
        .closest(".flex.flex-col")
        .querySelector(".add-to-cart-btn");

      addBtn.dataset.price = price.toFixed(2);
      addBtn.dataset.name =
        group.closest(".flex.flex-col").querySelector(".font-bold").textContent +
        ` (${btn.textContent})`;
    });
  });
});

//verificar hora e manipular o card horario
function checkRestaurantOpen(){
    const data = new Date();
    const hora = data.getHours();
    return hora >= 7 && hora < 15; 
}

const spanItem = document.getElementById("date-span");
const isOpen = checkRestaurantOpen();

if(isOpen){
    spanItem.style.backgroundColor = 'rgb(34 197 94)';
    spanItem.classList.remove("bg-red-600");
    spanItem.classList.add("bg-green-500");
} else {
    spanItem.style.backgroundColor = 'rgb(185 28 28)';
    spanItem.classList.remove("bg-green-500");
    spanItem.classList.add("bg-red-600");
}