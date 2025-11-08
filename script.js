// ===================================
// ARQUIVO: script.js
// LÓGICA DO SISTEMA DE PEDIDOS 
// ===================================

// ===================================
// ARMAZENAMENTO E CONSTANTES
// ===================================

const STORAGE_KEY_FAVORITOS = 'padaria_favoritos';

const PADARIA = {
    nome: "Doce Sabor - A sua padaria do bairro",
    endereco: "Rua do Bairro, 123",
    telefone: "(11) 98765-4321",
    moedas: {
        dolar: 5.25,
        euro: 5.80,
    },
    imposto_percentual: 0.10, 
    taxa_entrega_fixa: 5.00,
};

const CONFIG_DESCONTOS = [
    { min_quantidade: 10, percentual: 0.15 }, 
    { min_quantidade: 5, percentual: 0.10 },  
    { min_quantidade: 3, percentual: 0.03 },  
];

const PRODUTOS_DISPONIVEIS = [
    { id: "pao-frances", codigo: "PAO001", nome: "Pão Francês", preco: 2.50, estoque: 150, vendidos: 40 },
    { id: "bolo-cenoura", codigo: "BOL002", nome: "Bolo de Cenoura (fatia)", preco: 8.00, estoque: 30, vendidos: 12 },
    { id: "sonho", codigo: "DOC003", nome: "Sonho de Doce de Leite", preco: 4.50, estoque: 50, vendidos: 60 },
    { id: "cafe", codigo: "BEB004", nome: "Café Expresso", preco: 5.50, estoque: 999, vendidos: 30 },
];

let carrinho = [];

const CLIENTE = {
    nome: "João Silva",
    telefone: "(11) 91234-5678",
    pontos: 150,
    frequente: true
};

// ===================================
// UTILIDADES E VALIDAÇÃO (Arrow Functions)
// ===================================

const formatarNome = (nome) => {
    return nome.toLowerCase().split(' ').map(word => {
        if (!word) return "";
        const regex = /^[a-zA-ZÀ-ÿ\s]+$/; 
        if (!regex.test(word)) {
            console.warn(`Atenção: Caractere não-alfabético em '${nome}' ignorado para formatação.`);
        }
        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
};

const formatarMoeda = (valor) => 
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const validarNomeAlfabetico = (nome) => {
    // Permite letras, espaços, e caracteres acentuados
    const regex = /^[a-zA-ZÀ-ÿ\s]+$/; 
    return regex.test(nome);
};

const validarNumero = (valor) => {
    const numero = parseFloat(valor);
    return !isNaN(numero) && numero > 0;
};

// ===================================
// LÓGICA DE FAVORITOS (localStorage)
// ===================================

const carregarFavoritos = () => {
    try {
        const favoritosJSON = localStorage.getItem(STORAGE_KEY_FAVORITOS);
        return favoritosJSON ? JSON.parse(favoritosJSON) : []; 
    } catch (error) {
        console.error("Erro ao carregar favoritos do localStorage:", error);
        return [];
    }
};

const salvarFavoritos = (favoritos) => {
    try {
        localStorage.setItem(STORAGE_KEY_FAVORITOS, JSON.stringify(favoritos)); 
    } catch (error) {
        console.error("Erro ao salvar favoritos no localStorage:", error);
    }
};

const toggleFavorito = (e) => {
    const produtoId = e.target.getAttribute('data-id');
    let favoritos = carregarFavoritos();
    
    const index = favoritos.indexOf(produtoId);

    if (index > -1) {
        favoritos.splice(index, 1);
        e.target.classList.remove('favoritado');
        console.log(`Produto ${produtoId} removido dos favoritos.`);
    } else {
        favoritos.push(produtoId);
        e.target.classList.add('favoritado');
        console.log(`Produto ${produtoId} adicionado aos favoritos!`);
    }

    salvarFavoritos(favoritos);
};

// ===================================
// CÁLCULO E REAÇÃO (Event Handlers)
// ===================================

const calcularSubtotal = (preco, quantidade) => preco * quantidade;

const calcularDesconto = (subtotal, quantidade) => {
    let desconto = 0;
    
    for (const config of CONFIG_DESCONTOS) { 
        if (quantidade >= config.min_quantidade) { 
            desconto = subtotal * config.percentual;
            break; 
        }
    }
    return desconto;
};

const converterMoeda = (valorReal, moeda) => {
    const taxa = PADARIA.moedas[moeda] || 1; 
    return valorReal / taxa;
};

const recalcularTotal = () => {
    let subtotalItens = 0;
    let totalItens = 0;
    
    carrinho.forEach(item => { 
        subtotalItens += item.subtotal;
        totalItens += item.quantidade;
    });

    const valorDesconto = calcularDesconto(subtotalItens, totalItens);
    const subtotalLiquido = subtotalItens - valorDesconto;
    
    const valorImposto = subtotalLiquido * PADARIA.imposto_percentual;
    const taxaEntrega = PADARIA.taxa_entrega_fixa;
    const totalPagar = subtotalLiquido + valorImposto + taxaEntrega;
    
    const pontosFidelidade = Math.floor(totalPagar);

    const valorPago = parseFloat(document.getElementById('input-pago').value) || 0;
    let troco = valorPago - totalPagar;
    
    if (troco < 0) troco = 0; 

    document.getElementById('subtotal').textContent = formatarMoeda(subtotalItens);
    document.getElementById('desconto').textContent = formatarMoeda(valorDesconto);
    document.getElementById('taxa-entrega').textContent = formatarMoeda(taxaEntrega);
    document.getElementById('total-pagar').textContent = formatarMoeda(totalPagar);
    document.getElementById('troco').textContent = formatarMoeda(troco);
    document.getElementById('pontos-fidelidade').textContent = pontosFidelidade;
    
    buscarProdutoMaisVendido();
};

const finalizarPedido = () => {
    const nomeInput = document.getElementById('input-nome');
    
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio. Adicione itens antes de finalizar.");
        return;
    }
    
    recalcularTotal(); 

    const totalPagar = document.getElementById('total-pagar').textContent;
    const pontos = document.getElementById('pontos-fidelidade').textContent;
    
    const nomeClientePedido = formatarNome(nomeInput.value.trim());

    let resumoItens = "";
    let totalDeItens = 0;
    carrinho.forEach(item => {
        resumoItens += `- ${item.nome} (${item.quantidade}x) \n`;
        totalDeItens += item.quantidade;
    });

    const mensagem = `
    ✅ PEDIDO FINALIZADO COM SUCESSO! ✅
    
    Cliente: ${nomeClientePedido}
    Total de itens: ${totalDeItens}
    
    --- RESUMO DO PEDIDO ---
    ${resumoItens}
    Total a Pagar: ${totalPagar}
    
    🎁 Você acumulou ${pontos} pontos de fidelidade!
    `;

    alert(mensagem);

    carrinho = [];
    atualizarListaCarrinho();
    recalcularTotal();
    
    nomeInput.value = '';
    document.getElementById('input-quantidade').value = '1';
    atualizarMensagemBoasVindas(); 
};

const adicionarAoCarrinho = () => {
    const nomeInput = document.getElementById('input-nome');
    const produtoSelect = document.getElementById('select-produto');
    const quantidadeInput = document.getElementById('input-quantidade');

    const nomeValor = nomeInput.value.trim();

    if (!nomeValor) {
        alert("O nome não pode estar vazio.");
        return;
    }
    
    if (!validarNomeAlfabetico(nomeValor)) {
        alert("Por favor, digite um nome válido (apenas letras e espaços).");
        return; 
    }

    if (!validarNumero(quantidadeInput.value)) {
        alert("Quantidade inválida. Deve ser um número positivo.");
        return;
    }
    
    const produtoId = produtoSelect.value;
    const quantidade = parseInt(quantidadeInput.value);
    
    const produto = PRODUTOS_DISPONIVEIS.find(p => p.id === produtoId);
    
    if (produto && produto.estoque >= quantidade) {
        const subtotal = calcularSubtotal(produto.preco, quantidade);

        const itemPedido = {
            id: produto.id,
            nome: produto.nome,
            quantidade: quantidade,
            preco_unitario: produto.preco,
            subtotal: subtotal,
            status: "Adicionado"
        };
        
        carrinho.push(itemPedido);
        
        atualizarListaCarrinho();
        recalcularTotal();

        // Limpeza dos campos
        nomeInput.value = ''; 
        quantidadeInput.value = '1';
        atualizarMensagemBoasVindas();
        
        console.log(`🔔 ${produto.nome} adicionado ao carrinho!`);
    } else if (produto) {
        alert(`Estoque insuficiente para ${produto.nome}. Disponível: ${produto.estoque}`);
    } else {
        alert("Selecione um produto válido.");
    }
};

const atualizarListaCarrinho = () => {
    const lista = document.getElementById('lista-carrinho');
    lista.innerHTML = ''; 
    
    const favoritos = carregarFavoritos(); 

    carrinho.forEach((item, index) => {
        const li = document.createElement('li');
        
        const isFavorito = favoritos.includes(item.id) ? 'favoritado' : '';
        
        li.innerHTML = `${item.nome} x ${item.quantidade} - ${formatarMoeda(item.subtotal)} 
                        <button class="btn-remover" data-index="${index}">Remover</button>
                        <button class="btn-favorito ${isFavorito}" data-id="${item.id}">⭐</button>`;
        lista.appendChild(li);
    });

    document.querySelectorAll('.btn-remover').forEach(button => {
        button.addEventListener('click', removerDoCarrinho);
    });

    document.querySelectorAll('.btn-favorito').forEach(button => {
        button.addEventListener('click', toggleFavorito);
    });
};

const removerDoCarrinho = (e) => {
    const index = parseInt(e.target.getAttribute('data-index'));
    carrinho.splice(index, 1);
    atualizarListaCarrinho();
    recalcularTotal();
};

const buscarProdutoMaisVendido = () => {
    const maisVendido = PRODUTOS_DISPONIVEIS.reduce((prev, current) => {
        return (prev.vendidos > current.vendidos) ? prev : current; 
    });
    document.getElementById('admin-mais-vendido').textContent = maisVendido.nome;
};

const buscaSimples = (e) => {
    const termo = e.target.value.toLowerCase();
    const select = document.getElementById('select-produto');
    const opcoes = select.options;

    for (let i = 0; i < opcoes.length; i++) {
        const produto = PRODUTOS_DISPONIVEIS.find(p => p.id === opcoes[i].value);
        const nomeProduto = produto ? produto.nome.toLowerCase() : '';
        
        if (nomeProduto.includes(termo) || termo === '') {
            opcoes[i].style.display = '';
        } else {
            opcoes[i].style.display = 'none';
        }
    }
    if(select.selectedIndex === -1 || select.options[select.selectedIndex].style.display === 'none') {
        for(let i = 0; i < select.options.length; i++) {
            if(select.options[i].style.display !== 'none') {
                select.selectedIndex = i;
                break;
            }
        }
    }
};

const atualizarMensagemBoasVindas = () => {
    const dataAtual = new Date();
    const dataFormatada = dataAtual.toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' });
    const nomeInput = document.getElementById('input-nome');
    
    const nomeParaMostrar = nomeInput.value.trim() !== '' 
        ? nomeInput.value 
        : CLIENTE.nome;
    
    const nomeFormatado = formatarNome(nomeParaMostrar);

    document.getElementById('msg-boas-vindas').textContent = 
        `👋 Olá, ${nomeFormatado}! Seja bem-vindo(a) à ${PADARIA.nome}. Acesso em: ${dataFormatada}`;
};


/**
 * Funções de inicialização e configuração de Event Listeners.
 */
const inicializar = () => {
    console.log("Sistema de Pedidos Padaria Doce Sabor iniciado.");
    
    // Inicialização do nome e mensagem
    document.getElementById('input-nome').value = formatarNome(CLIENTE.nome);
    atualizarMensagemBoasVindas(); 

    const paoFrances = PRODUTOS_DISPONIVEIS.find(p => p.id === 'pao-frances');
    document.getElementById('admin-estoque-pao').textContent = paoFrances ? paoFrances.estoque : '0';

    const selectProduto = document.getElementById('select-produto');
    
    // Preenchimento do dropdown com tratamento de erro
    try {
        PRODUTOS_DISPONIVEIS.forEach(p => {
            const option = document.createElement('option');
            option.value = p.id;
            option.textContent = `${p.nome} - ${formatarMoeda(p.preco)} (${p.codigo})`;
            selectProduto.appendChild(option);
        });
    } catch(error) {
        console.error("ERRO GRAVE: Falha ao carregar lista de produtos no dropdown.", error);
        selectProduto.innerHTML = '<option value="">Erro ao carregar produtos!</option>';
    }

    // ===================================
    // Configurações de Event Listeners (DOM + Eventos)
    // ===================================
    document.getElementById('btn-adicionar').addEventListener('click', adicionarAoCarrinho);
    document.getElementById('btn-finalizar').addEventListener('click', finalizarPedido);
    document.getElementById('btn-limpar').addEventListener('click', () => { 
        carrinho = []; 
        atualizarListaCarrinho();
        recalcularTotal(); 
    });
    
    document.getElementById('input-nome').addEventListener('input', atualizarMensagemBoasVindas);
    document.getElementById('input-quantidade').addEventListener('input', recalcularTotal);
    document.getElementById('input-pago').addEventListener('input', recalcularTotal);
    document.getElementById('input-busca').addEventListener('input', buscaSimples);

    document.getElementById('input-real').addEventListener('input', (e) => {
        const valorReal = parseFloat(e.target.value) || 0;
        const valorDolar = converterMoeda(valorReal, 'dolar');
        const valorEuro = converterMoeda(valorReal, 'euro');
        
        document.getElementById('valor-dolar').textContent = `US$ ${valorDolar.toFixed(2)}`;
        document.getElementById('valor-euro').textContent = `€ ${valorEuro.toFixed(2)}`;
    });

    recalcularTotal();
};

document.addEventListener('DOMContentLoaded', inicializar);