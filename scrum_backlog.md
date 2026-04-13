# Product Backlog - FoodExpress Delivery

Este documento serve como base para as cerimônias de **Sprint Planning** e organização do time.

## User Stories (Histórias de Usuário)

| ID | Usuário | Necessidade | Valor de Negócio | Prioridade |
|:---|:---|:---|:---|:---|
| US01 | Cliente | Visualizar o cardápio digital | Escolher itens para o pedido com clareza. | Alta |
| US02 | Cliente | Adicionar itens ao carrinho | Organizar o pedido antes de finalizar. | Alta |
| US03 | Cliente | Acompanhar o status do pedido | Reduzir a ansiedade e falta de comunicação. | Alta |
| US04 | Administrador | Ver lista de pedidos recebidos | Organizar a produção e evitar pedidos incorretos. | Média |
| US05 | Administrador | Atualizar status do pedido (Pendente, Preparando, Saiu para Entrega, Entregue) | Manter o cliente informado em tempo real. | Alta |

## Escopo do MVP (Mínimo Produto Viável)

Para o GitHub Pages (estático), simularemos o backend usando o `localStorage` do navegador.

1. **Página de Cliente:**
   - Cardápio simples com fotos (placeholder) e preços.
   - Carrinho de compras.
   - Botão "Finalizar Pedido" que gera um ID único.
   - Aba "Acompanhar Pedido" via ID.

2. **Página de Administração (Simulada):**
   - Lista de pedidos ativos.
   - Botões para alterar o status do pedido.
   - Visualização dos itens de cada pedido.

3. **Mecanismo de Comunicação:**
   - Notificações visuais de mudança de status na tela de rastreio.
