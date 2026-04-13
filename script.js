// Dados Mockados do Cardápio
const cardapio = [
    { id: 1, nome: "Hambúrguer Clássico", preco: 25.90, img: "🍔" },
    { id: 2, nome: "Pizza de Calabresa", preco: 45.00, img: "🍕" },
    { id: 3, nome: "Batata Frita", preco: 15.00, img: "🍟" },
    { id: 4, nome: "Refrigerante 350ml", preco: 6.00, img: "🥤" },
    { id: 5, nome: "Suco Natural", preco: 8.50, img: "🍹" }
];

let carrinho = [];

// Elementos do DOM
const listaCardapio = document.getElementById('lista-cardapio');
const divCarrinho = document.getElementById('carrinho');
const itensCarrinho = document.getElementById('itens-carrinho');
const totalCarrinho = document.getElementById('total-carrinho');
const btnFinalizar = document.getElementById('btn-finalizar');
const btnFecharCarrinho = document.getElementById('btn-fechar-carrinho');
const btnRastrear = document.getElementById('btn-rastrear');
const idPedidoRastreio = document.getElementById('id-pedido-rastreio');
const statusPedidoDiv = document.getElementById('status-pedido');
const textoStatus = document.getElementById('texto-status');
const progressoDiv = document.getElementById('progresso');

// Inicializar Cardápio
function renderizarCardapio() {
    listaCardapio.innerHTML = cardapio.map(item => `
        <div class="card-item">
            <div style="font-size: 3rem">${item.img}</div>
            <h3>${item.nome}</h3>
            <p>R$ ${item.preco.toFixed(2)}</p>
            <button class="btn-primary" onclick="adicionarAoCarrinho(${item.id})">Adicionar</button>
        </div>
    `).join('');
}

// Lógica do Carrinho
window.adicionarAoCarrinho = (id) => {
    const item = cardapio.find(p => p.id === id);
    carrinho.push(item);
    atualizarCarrinho();
    divCarrinho.classList.remove('hidden');
};

function atualizarCarrinho() {
    itensCarrinho.innerHTML = carrinho.map((item, index) => `
        <li>${item.nome} - R$ ${item.preco.toFixed(2)}</li>
    `).join('');
    
    const total = carrinho.reduce((sum, item) => sum + item.preco, 0);
    totalCarrinho.innerText = total.toFixed(2);
}

btnFecharCarrinho.addEventListener('click', () => {
    divCarrinho.classList.add('hidden');
});

// Finalizar Pedido
btnFinalizar.addEventListener('click', () => {
    if (carrinho.length === 0) return alert("Carrinho vazio!");

    const novoPedido = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        itens: [...carrinho],
        total: carrinho.reduce((sum, item) => sum + item.preco, 0),
        status: "Pendente",
        data: new Date().toLocaleString()
    };

    // Salvar no LocalStorage para simular banco de dados
    const pedidos = JSON.parse(localStorage.getItem('pedidos') || '[]');
    pedidos.push(novoPedido);
    localStorage.setItem('pedidos', JSON.stringify(pedidos));

    alert(`Pedido realizado com sucesso!\nID: ${novoPedido.id}\nAnote este ID para rastrear seu pedido.`);
    
    carrinho = [];
    atualizarCarrinho();
    divCarrinho.classList.add('hidden');
});

// Rastreamento
btnRastrear.addEventListener('click', () => {
    const id = idPedidoRastreio.value.trim().toUpperCase();
    const pedidos = JSON.parse(localStorage.getItem('pedidos') || '[]');
    const pedido = pedidos.find(p => p.id === id);

    if (pedido) {
        statusPedidoDiv.classList.remove('hidden');
        textoStatus.innerText = pedido.status;
        
        let width = "0%";
        if (pedido.status === "Preparando") width = "33%";
        if (pedido.status === "Saiu para Entrega") width = "66%";
        if (pedido.status === "Entregue") width = "100%";
        
        progressoDiv.style.width = width;
    } else {
        alert("Pedido não encontrado!");
        statusPedidoDiv.classList.add('hidden');
    }
});

// Inicialização
renderizarCardapio();
