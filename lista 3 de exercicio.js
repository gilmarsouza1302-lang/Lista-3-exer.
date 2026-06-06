// 1. Crie um objeto representando um produto com as propriedades: nome, preço,
// categoria e quantidade em estoque. Use for...in para percorrer e exibir todas as
// propriedades e seus valores. Em seguida, adicione uma nova propriedade
// desconto ao objeto e exiba o preço final calculado.

// --- RESPOSTA ---

// // 1. Criando o objeto representando o produto
// const produto = {
//     nome: "Notebook Gamer",
//     preco: 4500.00,
//     categoria: "Eletrônicos",
//     quantidadeEstoque: 15
// };

// // 2. Usando for...in para percorrer e exibir todas as propriedades e valores
// console.log("--- Propriedades do Produto ---");
// for (let propriedade in produto) {
//     console.log(`${propriedade}: ${produto[propriedade]}`);
// }

// // 3. Adicionando a nova propriedade 'desconto' (em porcentagem, ex: 10 para 10%)
// produto.desconto = 10; 

// // 4. Calculando e exibindo o preço final com o desconto
// const valorDesconto = (produto.preco * produto.desconto) / 100;
// const precoFinal = produto.preco - valorDesconto;

// console.log("\n--- Resultado com Desconto ---");
// console.log(`Desconto aplicado: ${produto.desconto}%`);
// console.log(`Preço final calculado: R$ ${precoFinal.toFixed(2)}`);




// 2. Crie dois objetos representando personagens de um jogo, cada um com as
// propriedades: nome, vida, ataque e defesa. Use for...in para exibir os atributos de
// cada personagem lado a lado e determine qual deles tem maior poder total
// (soma de vida + ataque + defesa).

// --- RESPOSTA ---

// // 1. Criando os objetos representando os personagens
// const personagem1 = {
//     nome: "Arqueiro Verde",
//     vida: 80,
//     ataque: 45,
//     defesa: 30
// };

// const personagem2 = {
//     nome: "Homem de Ferro",
//     vida: 100,
//     ataque: 60,
//     defesa: 40
// };

// // 2. Calculando o poder total (soma de vida + ataque + defesa)
// // Como o nome é uma string, filtramos apenas os atributos numéricos
// let poderTotal1 = 0;
// let poderTotal2 = 0;

// for (let atributo in personagem1) {
//     if (typeof personagem1[atributo] === "number") {
//         poderTotal1 += personagem1[atributo];
//     }
// }

// for (let atributo in personagem2) {
//     if (typeof personagem2[atributo] === "number") {
//         poderTotal2 += personagem2[atributo];
//     }
// }

// // 3. Exibindo os atributos lado a lado usando for...in
// console.log("--- Comparativo de Atributos ---");
// for (let atributo in personagem1) {
//     // Exibe o nome do atributo e o valor de cada personagem na mesma linha
//     console.log(`${atributo.toUpperCase()}: ${personagem1[atributo]} vs ${personagem2[atributo]}`);
// }

// // Exibindo o poder total calculado no loop
// console.log(`\nPoder Total - ${personagem1.nome}: ${poderTotal1}`);
// console.log(`Poder Total - ${personagem2.nome}: ${poderTotal2}`);

// // 4. Determinando o vencedor
// console.log("\n--- Resultado do Confronto ---");
// if (poderTotal1 > poderTotal2) {
//     console.log(`O vencedor em poder total é: ${personagem1.nome}!`);
// } else if (poderTotal2 > poderTotal1) {
//     console.log(`O vencedor em poder total é: ${personagem2.nome}!`);
// } else {
//     console.log("Houve um empate técnico em poder total!");
// }




// 3. Crie um objeto representando um funcionário com nome, cargo, salário e anos de
// experiência. Use for...in para listar todos os dados. Com base nos anos de
// experiência, calcule e exiba o bônus anual: até 2 anos = 5% do salário, de 3 a 5
// anos = 10%, acima de 5 anos = 15%.

// --- RESPOSTA ---

// // 1. Criando o objeto representando o funcionário
// const funcionario = {
//     nome: "Gilmar Souza",
//     cargo: "Desenvolvedor Full Stack",
//     salario: 6000.00,
//     anosExperiencia: 6
// };

// // 2. Usando for...in para listar todos os dados do funcionário
// console.log("--- Dados do Funcionário ---");
// for (let chave in funcionario) {
//     console.log(`${chave}: ${funcionario[chave]}`);
// }

// // 3. Calculando o percentual do bônus com base nos anos de experiência
// let percentualBonus = 0;

// if (funcionario.anosExperiencia <= 2) {
//     percentualBonus = 5;
// } else if (funcionario.anosExperiencia <= 5) { // De 3 a 5 anos
//     percentualBonus = 10;
// } else { // Acima de 5 anos
//     percentualBonus = 15;
// }

// // 4. Calculando o valor final do bônus e o novo salário
// const valorBonus = (funcionario.salario * percentualBonus) / 100;
// const salarioTotal = funcionario.salario + valorBonus;

// // 5. Exibindo os resultados
// console.log("\n--- Cálculo do Bônus Anual ---");
// console.log(`Percentual de bônus aplicado: ${percentualBonus}%`);
// console.log(`Valor do bônus: R$ ${valorBonus.toFixed(2)}`);
// console.log(`Salário total com bônus: R$ ${salarioTotal.toFixed(2)}`);




// 4. Crie um objeto onde cada chave é o nome de um item e o valor é a quantidade
// no inventário do jogador (ex: { espada: 1, poção: 5, escudo: 2 }). Use for...in para
// listar o inventário completo. Permita que o usuário informe um item para usar:
// reduza a quantidade em 1 ou exiba "item esgotado" se for zero.

// --- RESPOSTA ---

// // 1. Criando o objeto do inventário do jogador
// const inventario = {
//     espada: 1,
//     pocao: 5,
//     escudo: 0 // Exemplo de item já esgotado para teste
// };

// // 2. Usando for...in para listar o inventário completo
// console.log("--- Inventário do Jogador ---");
// for (let item in inventario) {
//     console.log(`- ${item}: ${inventario[item]} unidade(s)`);
// }

// // 3. Simulando a escolha do usuário
// // (Você pode alterar essa variável para "espada", "escudo" ou um item que não existe)
// const itemParaUsar = "pocao"; 

// console.log(`\n--- Tentando usar o item: "${itemParaUsar}" ---`);

// // 4. Verificando a existência do item e atualizando a quantidade
// if (inventario.hasOwnProperty(itemParaUsar)) {
    
//     if (inventario[itemParaUsar] > 0) {
//         inventario[itemParaUsar]--; // Reduz a quantidade em 1
//         console.log(`Você usou 1 ${itemParaUsar}. Quantidade restante: ${inventario[itemParaUsar]}`);
//     } else {
//         console.log(`Aviso: O item "${itemParaUsar}" está esgotado!`);
//     }

// } else {
//     console.log(`Erro: O item "${itemParaUsar}" não foi encontrado no seu inventário.`);
// }




// 5. Crie um objeto representando o orçamento mensal de uma pessoa, com
// categorias como alimentação, transporte, lazer e saúde, cada uma com valor
// planejado e valor gasto. Use for...in para percorrer as categorias e exibir se cada
// uma ficou dentro ou acima do orçamento, e calcule o saldo geral do mês.

// --- RESPOSTA ---

// // 1. Criando o objeto do orçamento mensal com valor planejado e gasto
// const orcamentoMensal = {
//     alimentacao: { planejado: 600, gasto: 550 },
//     transporte: { planejado: 300, gasto: 350 },
//     lazer: { planejado: 200, gasto: 250 },
//     saude: { planejado: 150, gasto: 100 }
// };

// let totalPlanejado = 0;
// let totalGasto = 0;

// console.log("--- Análise por Categoria ---");

// // 2. Usando for...in para percorrer as categorias
// for (let categoria in orcamentoMensal) {
//     const dados = orcamentoMensal[categoria];
    
//     // Acumulando os totais para o saldo geral
//     totalPlanejado += dados.planejado;
//     totalGasto += dados.gasto;
    
//     // Calculando a diferença da categoria atual
//     const diferencaCategoria = dados.planejado - dados.gasto;
    
//     // Verificando se ficou dentro ou acima do orçamento
//     if (diferencaCategoria >= 0) {
//         console.log(`- ${categoria.toUpperCase()}: Dentro do orçamento (Sobrou R$ ${diferencaCategoria})`);
//     } else {
//         console.log(`- ${categoria.toUpperCase()}: ACIMA do orçamento (Estourou R$ ${Math.abs(diferencaCategoria)})`);
//     }
// }

// // 3. Calculando o saldo geral do mês
// const saldoGeral = totalPlanejado - totalGasto;

// console.log("\n--- Resumo Geral do Mês ---");
// console.log(`Total Planejado: R$ ${totalPlanejado}`);
// console.log(`Total Gasto: R$ ${totalGasto}`);

// if (saldoGeral >= 0) {
//     console.log(`Saldo Geral: R$ ${saldoGeral} (Parabéns! Você fechou o mês no azul).`);
// } else {
//     console.log(`Saldo Geral: R$ ${saldoGeral} (Atenção! Você fechou o mês no vermelho).`);
// }




// 6. Crie um array de objetos representando músicas, cada uma com título, artista e
// duração em segundos. Use for...of para exibir cada música no formato "Artista —
// Título (mm:ss)". Ao final, use forEach para somar a duração total e exiba-a no
// mesmo formato.

// --- RESPOSTA ---

// // 1. Criando o array de objetos representando as músicas
// const playlist = [
//     { titulo: "Bohemian Rhapsody", artista: "Queen", duracao: 355 },
//     { titulo: "Stayin' Alive", artista: "Bee Gees", duracao: 284 },
//     { titulo: "Hotel California", artista: "Eagles", duracao: 390 },
//     { titulo: "Blinding Lights", artista: "The Weeknd", duracao: 200 }
// ];

// // Função auxiliar para formatar segundos no padrão (mm:ss)
// function formatarTempo(segundosTotais) {
//     const minutos = Math.floor(segundosTotais / 60);
//     const segundosRestantes = segundosTotais % 60;
    
//     // O método padStart garante que os segundos sempre tenham 2 dígitos (ex: :05 em vez de :5)
//     const segundosFormatados = String(segundosRestantes).padStart(2, '0');
    
//     return `${minutos}:${segundosFormatados}`;
// }

// // 2. Usando for...of para exibir cada música formatada
// console.log("--- Lista de Músicas ---");
// for (const musica of playlist) {
//     const tempoFormatado = formatarTempo(musica.duracao);
//     console.log(`${musica.artista} — ${musica.titulo} (${tempoFormatado})`);
// }

// // 3. Usando forEach para somar a duração total
// let duracaoTotalSegundos = 0;

// playlist.forEach(musica => {
//     duracaoTotalSegundos += musica.duracao;
// });

// // 4. Exibindo a duração total formatada
// console.log("\n--- Resumo da Playlist ---");
// console.log(`Duração Total: ${formatarTempo(duracaoTotalSegundos)}`);




// 7. Crie um array de objetos com nome e nota de 6 alunos. Use for...of para classificar
// cada aluno (Aprovado, Recuperação ou Reprovado) e exibir o resultado. Use
// forEach para calcular e exibir separadamente a média dos aprovados e a média
// dos reprovados.

// --- RESPOSTA ---

// // 1. Criação do array de objetos com 6 alunos
// const alunos = [
//   { nome: "Gilmar", nota: 8.5 },
//   { nome: "Bruno", nota: 4.5 },
//   { nome: "Carlos", nota: 6.0 },
//   { nome: "Daniela", nota: 3.0 },
//   { nome: "Eduardo", nota: 7.2 },
//   { nome: "Fernanda", nota: 5.5 }
// ];

// console.log("--- Classificação dos Alunos ---");

// // Critérios adotados:
// // Nota >= 7: Aprovado
// // Nota entre 5 e 6.9: Recuperação
// // Nota < 5: Reprovado

// // 2. Uso do for...of para classificar cada aluno
// for (const aluno of listagemAlunos(alunos)) {
//   let status = "";
  
//   if (aluno.nota >= 7) {
//     status = "Aprovado(a)";
//   } else if (aluno.nota >= 5) {
//     status = "Recuperação";
//   } else {
//     status = "Reprovado(a)";
//   }
  
//   console.log(`${aluno.nome}: Nota ${aluno.nota} - ${status}`);
// }

// console.log("\n--- Médias Separadas ---");

// // Variáveis para controle das médias
// let somaAprovados = 0;
// let qtdAprovados = 0;

// let somaReprovados = 0;
// let qtdReprovados = 0;

// // 3. Uso do forEach para calcular as médias de aprovados e reprovados
// // (Alunos em recuperação não entram nesses dois grupos específicos)
// alunos.forEach(aluno => {
//   if (aluno.nota >= 7) {
//     somaAprovados += aluno.nota;
//     qtdAprovados++;
//   } else if (aluno.nota < 5) {
//     somaReprovados += aluno.nota;
//     qtdReprovados++;
//   }
// });

// // Cálculo e exibição dos resultados
// const mediaAprovados = qtdAprovados > 0 ? (somaAprovados / qtdAprovados).toFixed(2) : 0;
// const mediaReprovados = qtdReprovados > 0 ? (somaReprovados / qtdReprovados).toFixed(2) : 0;

// console.log(`Média dos alunos Aprovados: ${mediaAprovados}`);
// console.log(`Média dos alunos Reprovados: ${mediaReprovados}`);

// // Função auxiliar apenas para o escopo do loop
// function listagemAlunos(arr) { return arr; }




// 8. Crie um array de objetos representando produtos com nome, preço e quantidade.
// Use forEach para calcular o valor total em estoque de cada produto (preço ×
// quantidade) e exibir um relatório. Ao final, exiba o valor total geral de todo o
// estoque.

//--- RESPOSTA ---

// // 1. Criação do array de objetos representando os produtos
// const produtos = [
//     { nome: "Notebook", preco: 3500.00, quantidade: 4 },
//     { nome: "Smartphone", preco: 1800.00, quantidade: 10 },
//     { nome: "Teclado Mecânico", preco: 250.00, quantidade: 15 },
//     { nome: "Mouse Gamer", preco: 150.00, quantidade: 20 },
//     { nome: "Monitor 24'", preco: 900.00, quantidade: 6 }
// ];

// // Variável para acumular o valor total do estoque
// let valorTotalGeral = 0;

// console.log("=== RELATÓRIO DE ESTOQUE ===");

// // Percorrendo os produtos
// produtos.forEach(produto => {

//     // Valor total do produto
//     const valorTotalProduto =
//         produto.preco * produto.quantidade;

//     // Soma ao total geral
//     valorTotalGeral += valorTotalProduto;

//     // Exibe o produto
//     console.log(
//         `Produto: ${produto.nome} | Preço: R$ ${produto.preco.toFixed(2)}
//          | Quantidade: ${produto.quantidade} 
//          | Total: R$ ${valorTotalProduto.toFixed(2)}`
//     );

// });

// // Exibe o valor total do estoque
// console.log("\n=== TOTAL GERAL DO ESTOQUE ===");

// console.log(
//     `R$ ${valorTotalGeral.toFixed(2)}`
// );




// 9. Crie um array de objetos onde cada objeto representa um contato com nome,
// telefone e e-mail. Use forEach para listar todos os contatos formatados. Permita
// buscar um contato pelo nome usando for...of e exiba os dados encontrados ou
// uma mensagem de "não encontrado".

//--- RESPOSTA ---

// // 1. Criação do array de objetos (lista de contatos)
// const contatos = [
//   { nome: "Gilmar Souza", telefone: "(11) 98888-1111", email: "gilmar.souza@email.com" },
//   { nome: "Bruno Costa", telefone: "(21) 97777-2222", email: "bruno.c@email.com" },
//   { nome: "Carla Souza", telefone: "(31) 96666-3333", email: "carla.souza@email.com" },
//   { nome: "Diego Lima", telefone: "(41) 95555-4444", email: "diego.lima@email.com" }
// ];

// console.log("=== LISTA DE CONTATOS ===");

// // 2. Uso do forEach para listar todos os contatos formatados
// contatos.forEach(contato => {
//   console.log(`Nome: ${contato.nome}`);
//   console.log(`Telefone: ${contato.telefone}`);
//   console.log(`E-mail: ${contato.email}`);
//   console.log("-----------------------");
// });


// // 3. Função de busca utilizando for...of
// function buscarContato(nomeBuscado) {
//   console.log(`\n=== BUSCANDO POR: "${nomeBuscado}" ===`);
  
//   let contatoEncontrado = null;

//   // O loop for...of percorre os contatos para verificar o nome
//   for (const contato of contatos) {
//     if(contato.nome.toLowerCase() ===
// nomeBuscado.toLowerCase()
// ){
//     contatoEncontrado = contato;
//     break;
// }
// }
// if (contatoEncontrado) {

//     console.log("Contato encontrado");
//     console.log(`Nome: ${contatoEncontrado.nome}`);
//     console.log(`Telefone: ${contatoEncontrado.telefone}`);
//     console.log(`E-mail: ${contatoEncontrado.email}`);

// } else {
//     console.log("Contato não encontrado");
// }
// }

// // Teste 
// buscarContato("Gilmar Souza")




// 10. Implemente uma pilha usando um array para simular o histórico de um
// navegador. Crie as funções visitar(pagina) (push), voltar() (pop) e paginaAtual()
// (peek). Simule uma sessão: visite 4 páginas, volte 2 vezes e exiba a página atual a
// cada operação.

// --- RESPOSTA ---

// // Inicialização da pilha que representará o histórico do navegador
// let historico = [];

// // --- FUNÇÕES DA PILHA ---

// // Push
// function visitar(pagina) {
//     historico.push(pagina);
//     console.log(`Visitando: ${pagina}`);
// }

// // Pop
// function voltar() {
//     if (historico.length === 0) {
//         console.log("Não há páginas no histórico para voltar.");
//         return null;
//     }

//     let paginaRemovida = historico.pop();
//     console.log(`Voltando de: ${paginaRemovida}`);
//     return paginaRemovida;
// }

// // Peek
// function paginaAtual() {
//     if (historico.length === 0) {
//         return "Nenhuma página aberta";
//     }

//     return historico[historico.length - 1];
// }

// // --- SIMULAÇÃO DA SESSÃO ---

// console.log("--- INICIANDO SESSÃO DE NAVEGAÇÃO ---");

// // Visitar 4 páginas
// visitar("google.com");
// console.log(`Página atual: ${paginaAtual()}\n`);

// visitar("github.com");
// console.log(`Página atual: ${paginaAtual()}\n`);

// visitar("linkedin.com");
// console.log(`Página atual: ${paginaAtual()}\n`);

// visitar("youtube.com");
// console.log(`Página atual: ${paginaAtual()}\n`);

// // Voltar 2 vezes
// voltar();
// console.log(`Página atual: ${paginaAtual()}\n`);

// voltar();
// console.log(`Página atual: ${paginaAtual()}\n`);

// console.log("--- FIM DA SESSÃO ---");




// 11. Implemente uma fila usando um array para simular o atendimento de uma
// clínica. Crie as funções chegarPaciente(nome) (enqueue), chamarProximo()
// (dequeue) e exibirFila(). Simule a chegada de 5 pacientes e o atendimento de 3,
// exibindo o estado da fila a cada operação.

// --- RESPOSTA ---

// // Inicialização da fila de pacientes
// let fila = [];

// // Enqueue
// function chegarPaciente(nome) {
//     fila.push(nome);
//     console.log(`${nome} chegou à clínica.`);
// }

// // Dequeue
// function chamarProximo() {
//     if (fila.length === 0) {
//         console.log("Não há pacientes na fila.");
//         return null;
//     }

//     let paciente = fila.shift();
//     console.log(`Chamando: ${paciente}`);
//     return paciente;
// }

// // Exibir fila
// function exibirFila() {
//     if (fila.length === 0) {
//         console.log("Fila vazia.");
//     } else {
//         console.log("Fila atual:", fila.join(" -> "));
//     }
// }

// // --- SIMULAÇÃO ---

// console.log("--- INÍCIO DO ATENDIMENTO ---");

// // Chegada de 5 pacientes

// chegarPaciente("Ana");
// exibirFila();

// chegarPaciente("Bruno");
// exibirFila();

// chegarPaciente("Carlos");
// exibirFila();

// chegarPaciente("Daniela");
// exibirFila();

// chegarPaciente("Eduardo");
// exibirFila();

// // Atendimento de 3 pacientes
// chamarProximo();
// exibirFila();

// chamarProximo();
// exibirFila();

// chamarProximo();
// exibirFila();

// console.log("--- FIM DO ATENDIMENTO ---");




// 12. Implemente uma lista ligada simples usando nós ({ valor, proximo }). Crie as
// funções adicionar(tarefa), remover(tarefa) e exibir() que percorre todos os nós.
// Simule um gerenciador de tarefas: adicione 4 tarefas, remova uma pelo nome e
// exiba a lista antes e depois.

//--- RESPOSTA ---


// Classe que representa cada nó da lista
class No {
    constructor(valor) {
        this.valor = valor;     // Armazena o nome da tarefa
        this.proximo = null;    // Ponteiro para o próximo nó (inicialmente null)
    }
}

// Classe que gerencia a lista ligada
class ListaLigada {
    constructor() {
        this.cabeca = null; // Primeiro nó da lista
    }

    /**
     * Adiciona uma nova tarefa ao final da lista
     * @param {string} tarefa 
     */
    adicionar(tarefa) {
        const novoNo = new No(tarefa);

        // Se a lista estiver vazia, o novo nó se torna a cabeça
        if (this.cabeca === null) {
            this.cabeca = novoNo;
        } else {
            // Caso contrário, percorre a lista até encontrar o último nó
            let atual = this.cabeca;
            while (atual.proximo !== null) {
                atual = atual.proximo;
            }
            // Conecta o último nó ao novo nó
            atual.proximo = novoNo;
        }
        console.log(`Tarefa adicionada: "${tarefa}"`);
    }

    /**
     * Remove uma tarefa da lista pelo nome (valor)
     * @param {string} tarefa 
     */
    remover(tarefa) {
        if (this.cabeca === null) {
            console.log("A lista está vazia. Nenhuma tarefa para remover.");
            return;
        }

        // Caso especial: a tarefa a ser removida está na cabeça (primeiro nó)
        if (this.cabeca.valor === tarefa) {
            this.cabeca = this.cabeca.proximo;
            console.log(`\nTarefa removida: "${tarefa}"`);
            return;
        }

        // Caso geral: buscar a tarefa no restante da lista
        let atual = this.cabeca;
        let anterior = null;

        while (atual !== null && atual.valor !== tarefa) {
            anterior = atual;
            atual = atual.proximo;
        }

        // Se encontrou a tarefa, ajusta os ponteiros para "pular" o nó atual
        if (atual !== null) {
            anterior.proximo = atual.proximo;
            console.log(`\nTarefa removida: "${tarefa}"`);
        } else {
            console.log(`\nTarefa "${tarefa}" não foi encontrada.`);
        }
    }

    /**
     * Percorre e exibe todos os nós da lista
     */
    exibir() {
        if (this.cabeca === null) {
            console.log("Lista de Tarefas: [ Vazia ]");
            return;
        }

        let atual = this.cabeca;
        let resultado = "";
        
        while (atual !== null) {
            resultado += `[${atual.valor}] -> `;
            atual = atual.proximo;
        }
        resultado += "null";
        console.log("Lista de Tarefas Atual:", resultado);
    }
}


// --- SIMULAÇÃO DO GERENCIADOR DE TAREFAS ---

const gerenciador = new ListaLigada();

console.log("--- CRIANDO TAREFAS ---");
// 1. Adicionar 4 tarefas
gerenciador.adicionar("Estudar JavaScript");
gerenciador.adicionar("Fazer exercícios");
gerenciador.adicionar("Lavar a louça");
gerenciador.adicionar("Comprar café");

console.log("\n--- EXIBINDO LISTA ANTES DA REMOÇÃO ---");
gerenciador.exibir();

// 2. Remover uma tarefa pelo nome
gerenciador.remover("Lavar a louça");

console.log("\n--- EXIBINDO LISTA DEPOIS DA REMOÇÃO ---");
gerenciador.exibir();

// --- FIM ---