// ===================================
// ARQUIVO: exemplos/testes.js
// VERIFICAÇÃO DE VARIÁVEIS, OBJETOS E FUNÇÕES
// Este arquivo depende do script.js ter sido carregado primeiro.
// ===================================

console.log("--- INICIANDO CONSOLE DE TESTES (exemplos/testes.js) ---");
console.log("Este console verifica a lógica JavaScript sem a interação da interface HTML.");


// ===================================
// ATIVIDADE 1 & 5: TESTE DE VARIÁVEIS E OBJETOS (Simples e Complexos)
// ===================================

console.log("\n--- TESTE 1: VARIÁVEIS E OBJETOS ---");
// Variáveis básicas (Atividade 1)
console.log("Nome da Padaria (const):", PADARIA.nome); 
console.log("Telefone da Padaria (const):", PADARIA.telefone); 
console.log("Estoque do Pão Francês (Objeto - estoque):", PRODUTOS_DISPONIVEIS[0].estoque);

// Objeto Cliente (Atividade 5)
console.log("Pontos de Fidelidade do Cliente (Objeto - pontos):", CLIENTE.pontos);
// Teste de leitura de propriedade de objeto complexo
console.log("Taxa de Câmbio Euro (Objeto - moedas aninhado):", PADARIA.moedas.euro);

// Array de Produtos (Atividade 4 & 5)
console.log("Total de Produtos no Catálogo (Array.length):", PRODUTOS_DISPONIVEIS.length);
console.log("Array carrinho (início deve ser vazio):", carrinho); // Deve ser []


// ===================================
// ATIVIDADE 2: TESTE DA CALCULADORA E OPERAÇÕES
// ===================================

console.log("\n--- TESTE 2: FUNÇÕES DE CÁLCULO ---");

// Teste de Subtotal (Arrow Function)
const preco_teste = 10;
const qtd_teste = 4;
const subtotal_calculado = calcularSubtotal(preco_teste, qtd_teste);
console.log(`Subtotal (R$${preco_teste} x ${qtd_teste}):`, formatarMoeda(subtotal_calculado));

// Teste de Desconto (Estruturas de Controle - If/Else)
// Teste A: Desconto Máximo (15% para Qtd >= 10)
const desc_a = calcularDesconto(100, 12);
console.log(`Desconto de 15% (Qtd 12, Subtotal R$100):`, formatarMoeda(desc_a)); 
// Teste B: Desconto Médio (10% para Qtd >= 5)
const desc_b = calcularDesconto(100, 5);
console.log(`Desconto de 10% (Qtd 5, Subtotal R$100):`, formatarMoeda(desc_b)); 
// Teste C: Sem Desconto
const desc_c = calcularDesconto(100, 2);
console.log(`Desconto de 0% (Qtd 2, Subtotal R$100):`, formatarMoeda(desc_c)); 

// Teste de Conversor de Moeda (Atividade 2)
const valor_real_teste = 50.00;
const valor_dolar_teste = converterMoeda(valor_real_teste, 'dolar');
console.log(`R$${valor_real_teste} para Dólar:`, `US$ ${valor_dolar_teste.toFixed(2)}`);


// ===================================
// ATIVIDADE 3: TESTE DE MANIPULAÇÃO DE STRINGS E VALIDAÇÃO
// ===================================

console.log("\n--- TESTE 3: STRINGS E VALIDAÇÃO ---");

// Teste de Formatação de Nome
console.log("Formatar nome 'maria de souza':", formatarNome("maria de souza"));

// Teste de Validação Alfabética
console.log("Validação 'joao123' (deve ser False):", validarNomeAlfabetico("joao123"));
console.log("Validação 'Maria Silva' (deve ser True):", validarNomeAlfabetico("Maria Silva"));

// Teste de Validação Numérica
console.log("Validação Numérica '10.5' (deve ser True):", validarNumero("10.5"));
console.log("Validação Numérica 'abc' (deve ser False):", validarNumero("abc"));


console.log("\n--- TESTES CONCLUÍDOS ---");