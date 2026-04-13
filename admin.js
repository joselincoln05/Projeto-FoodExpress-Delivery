// Elementos do DOM
const listaPedidosAdmin = document.getElementById('pedidos-admin');

// Função para renderizar pedidos
function renderizarPedidosAdmin() {
    const pedidos = JSON.parse(localStorage.getItem('pedidos') || '[]');
    
    if (pedidos.length === 0) {
        listaPedidosAdmin.innerHTML = "<p>Nenhum pedido recebido ainda.</p>";
        return;
    }

    listaPedidosAdmin.innerHTML = pedidos.map(pedido => `
        <div class="card-pedido">
            <div>
                <strong>ID: ${pedido.id}</strong> - ${pedido.data}<br>
                <span>Status: <b>${pedido.status}</b></span><br>
                <span>Total: R$ ${pedido.total.toFixed(2)}</span>
            </div>
            <div class="acoes-admin">
                <button onclick="mudarStatus('${pedido.id}', 'Preparando')" class="btn-secondary">Preparar</button>
                <button onclick="mudarStatus('${pedido.id}', 'Saiu para Entrega')" class="btn-secondary">Entregar</button>
                <button onclick="mudarStatus('${pedido.id}', 'Entregue')" class="btn-primary">Finalizar</button>
                <button onclick="excluirPedido('${pedido.id}')" style="background:red; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer">X</button>
            </div>
        </div>
    `).join('');
}

// Mudar status do pedido
window.mudarStatus = (id, novoStatus) => {
    let pedidos = JSON.parse(localStorage.getItem('pedidos') || '[]');
    const index = pedidos.findIndex(p => p.id === id);
    
    if (index !== -1) {
        pedidos[index].status = novoStatus;
        localStorage.setItem('pedidos', JSON.stringify(pedidos));
        renderizarPedidosAdmin();
    }
};

// Excluir pedido
window.excluirPedido = (id) => {
    if (confirm("Deseja realmente excluir este pedido?")) {
        let pedidos = JSON.parse(localStorage.getItem('pedidos') || '[]');
        pedidos = pedidos.filter(p => p.id !== id);
        localStorage.setItem('pedidos', JSON.stringify(pedidos));
        renderizarPedidosAdmin();
    }
};

// Inicialização
renderizarPedidosAdmin();

// Atualizar a cada 5 segundos para simular tempo real
setInterval(renderizarPedidosAdmin, 5000);
