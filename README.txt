# PADARIA DOCE SABOR - SISTEMA DE PEDIDOS

Este projeto implementa um sistema de pedidos interativo e em tempo real no lado do cliente (navegador), utilizando HTML5, CSS e JavaScript moderno (ES6+) para cumprir os requisitos de uma aplicação de ponto de venda simples.

---

## ESTRUTURA DO PROJETO

* index.html: Interface principal do sistema de pedidos e painéis.
* script.js: Lógica de negócios, variáveis, funções e Event Listeners (inclui funcionalidades avançadas).
* styles.css: Estilização básica para o layout.
* testes.html: Página auxiliar para depuração e testes de unidade.
* testes.js: Script contendo as verificações para a página de testes.

---

## FUNCIONALIDADES PRINCIPAIS

- **Cálculos Dinâmicos:** O sistema recalcula o subtotal, descontos, impostos e troco em tempo real à medida que o usuário interage.
- **Persistência de Dados:** Utilização de 'localStorage' para manter o estado dos produtos favoritos mesmo após o navegador ser fechado.
- **Interatividade:** Uso extensivo do DOM e Eventos ('click', 'input', etc.) para manipular elementos e estados da página.
- **Qualidade de Dados:** Implementação de validação de inputs (nome alfabético) para garantir dados limpos.

---

## DOCUMENTAÇÃO DAS ATIVIDADES (script.js)

### 1. Variáveis e Estruturas de Dados (Atividades 1 & 5)

Os dados complexos são modelados usando Objetos e Arrays para clareza e manutenção.

| Variável/Constante | Tipo | Propósito | Exemplo de Uso |
| :--- | :--- | :--- | :--- |
| PADARIA (const) | Objeto | Dados gerais da loja (nome, taxas, moedas). | PADARIA.moedas.dolar |
| CONFIG_DESCONTOS (const) | Array de Objetos | Regras de desconto por volume. | Lógica de calcularDesconto |
| PRODUTOS_DISPONIVEIS (const) | Array de Objetos | Inventário principal (ranking de vendas e estoque). | PRODUTOS_DISPONIVEIS[0].estoque |
| CLIENTE (const) | Objeto | Dados simulados do cliente default. | Usado em atualizarMensagemBoasVindas |
| carrinho (let) | Array | Armazena os Objetos Pedido dinamicamente. | carrinho.push(itemPedido) |

### 2. Operações Matemáticas e Calculadora (Atividade 2)

Todos os cálculos são feitos usando Arrow Functions e estruturas de controle.

| Funcionalidade | Implementação em JS | Descrição |
| :--- | :--- | :--- |
| **Cálculo de Total** | recalcularTotal() | Função principal que orquestra todos os cálculos. |
| **Descontos por Volume** | calcularDesconto() | Implementa lógica if/else if para aplicar o maior desconto qualificável. |
| **Impostos e Entrega** | Fórmulas em recalcularTotal | Usa PADARIA.imposto_percentual e PADARIA.taxa_entrega_fixa. |
| **Pontos de Fidelidade** | Math.floor(totalPagar) | Calcula pontos com arredondamento para baixo (1 ponto/R$1). |
| **Conversor de Moeda** | converterMoeda() | Divide o valor em Real pela taxa de câmbio definida em PADARIA.moedas. |

### 3. Manipulação de Strings e Interatividade (Atividade 3)

| Funcionalidade | Implementação em JS | Descrição |
| :--- | :--- | :--- |
| **Formatação de Nome** | formatarNome() | Garante a Capitalização Correta. |
| **Formatação de Moeda** | formatarMoeda() | Usa toLocaleString para formatação padrão (R$ 10,50). |
| **Mensagem Dinâmica** | atualizarMensagemBoasVindas | Lê o nome do input em tempo real ou volta para o nome default. |
| **Busca Simples** | buscaSimples() | Adiciona um filtro dinâmico ao dropdown de produtos. |

### 4. Gestão de Listas e Estado (Atividade 4)

| Funcionalidade | Implementação em JS | Descrição |
| :--- | :--- | :--- |
| **Lista de Pedidos** | carrinho (Array) | Adiciona (.push), remove (.splice) e usa forEach para exibição. |
| **Finalização/Limpeza** | finalizarPedido() | Limpa o carrinho e reseta os inputs após o checkout. |
| **Ranking de Vendas** | buscarProdutoMaisVendido() | Usa Array.reduce() para encontrar o produto com maior valor de vendidos (estatística). |
| **Favoritos Persistentes** | toggleFavorito() / localStorage | Usa localStorage para salvar o estado de favorito, mantendo-o entre sessões. |
