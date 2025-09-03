//Desafio integrador

const prompt = require('prompt-sync')({ sigint: true });

const produtos = []; // array vazio para armazenar produtos

function adicionarItem(item, preco, quantidade) { // Valida do nome do produto
    if (typeof item !== 'string' || item.trim() === '') {
        console.log('O nome do produto é inválido.');
        return;
    }

    if (typeof preco !== 'number' || isNaN(preco) || preco <= 0) { // Valida o preço
        console.log('O preço do produto deve ser um número maior que zero.');
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade < 0) { // Valida a quantidade
        console.log('A quantidade deve ser maior ou igual a zero.');
        return;
    }
    const nomeTrim = item.trim().toLowerCase(); // Verifica duplicidade de produtos 
    const existe = produtos.some(produto => produto.nome.trim().toLowerCase() === nomeTrim);
    if (existe) {
        console.log(`"${item.trim()}" produto já cadastrado!`);
        return;
    }

    produtos.push({ nome: item.trim(), preco: preco, quantidade: quantidade });
    console.log(`${item.trim()} adicionado à lista.`);
}

function listarItens() { //lista os produtos adicionados
    if (produtos.length === 0) {
        console.log("A lista de produtos está vazia.");
    } else {
        console.log(" ----Aqui está seu estoque completo:----- ");
        produtos.forEach((produto, index) => {
            const subtotal = produto.preco * produto.quantidade;
            console.log(`- ${index + 1}. ${produto.nome} - R$ ${produto.preco.toFixed(2)} - Quantidade: ${produto.quantidade}  Subtotal: R$ ${subtotal.toFixed(2)}`);

        });

        let total = 0; // Calcula o valor total
        produtos.forEach((produto) => {
            total += produto.preco * produto.quantidade;
        });
        console.log(`Valor total da lista: R$ ${total.toFixed(2)}`);
    }
}

function buscarItensPorNome(buscarItem) { //busca os produtos adicionados pelo nome
    const resultado = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(buscarItem.toLowerCase())
    );
    if (resultado.length === 0) {
        console.log('Nenhum produto com esse nome foi encontrado!');
    } else {
        resultado.forEach((produto, index) => {
            const subtotal = produto.preco * produto.quantidade;
            console.log(`- ${index + 1}. ${produto.nome} - R$ ${produto.preco.toFixed(2)} - Quantidade: ${produto.quantidade}  Subtotal: R$ ${subtotal.toFixed(2)}`);
        });
    }

}

function editarItem(editar) { //edita um produto existente, buscando pelo nome, valida o preço e quantidade para concluir a edição
    const index = produtos.findIndex(produto => produto.nome.trim().toLowerCase() === editar.trim().toLowerCase());
    if (index === -1) {
        console.log('Produto não encontrado para edição.');
        return;
    }
    const novoNome = prompt('Insira o novo nome do produto ou deixe vazio para manter: ').trim();
    const novoPreco = prompt('Insira o novo preço do produto ou deixe vazio para manter: ');
    const novaQuantidade = prompt('Insira a nova quantidade do produto ou deixe vazio para manter: ');

    if (novoNome !== '') {
        const existe = produtos.some((produto, i) => produto.nome.trim().toLowerCase() === novoNome.toLowerCase() && i !== index);
        if (existe) {
            console.log('Já existe outro produto com esse nome.');
            return;
        }
        produtos[index].nome = novoNome.trim();
    }
    if (novoPreco !== '') {
        const precoNum = parseFloat(novoPreco);
        if (typeof precoNum !== 'number' || isNaN(precoNum) || precoNum <= 0) {
            console.log('Não foi possível realizar esta edição pois o preço inserido é inválido.');
            return;
        }
        produtos[index].preco = precoNum;
    }
    if (novaQuantidade !== '') {
        const quantidadeNum = parseInt(novaQuantidade, 10);
        if (!Number.isInteger(quantidadeNum) || quantidadeNum < 0) {
            console.log('Não foi possível realizar esta edição pois a quantidade inserida é inválida.');
            return;
        }
        produtos[index].quantidade = quantidadeNum;
    }
    console.log('Produto foi editado com sucesso!');
}

function removerItens(remover) { // remove itens e valida se o produto existe
    const index = produtos.findIndex(produto => produto.nome.trim().toLowerCase() === remover.trim().toLowerCase());
    if (index === -1) {
        console.log('Produto não removido. \n Motivo: Não localizado.');
        return;
    }
    produtos.splice(index, 1);
    console.log('Produto foi removido com sucesso!');
}

console.log('SCP - Sistema de Cadastro de Produtos, seja Bem vindo(a)!');

function menuPrincipal() { // Exibe o menu principal
    while (true) {
        console.log('\n------- MENU DE OPÇÕES -------');
        console.log('[1] Cadastrar produto: ');
        console.log('[2] Listar produtos');
        console.log('[3] Buscar produto pelo nome');
        console.log('[4] Editar produto');
        console.log('[5] Remover produto');
        console.log('[0] Sair');
        console.log('--------------------------------');

        let opcao = prompt('Escolha uma opção: ');

        if (opcao === '1') {
            let itemAdicionar = prompt('Qual item deseja adicionar? ');
            const preco = parseFloat(prompt('Digite o preço do produto: '));
            let precoString = preco.toString().replace(',', '.');
            const quantidade = parseInt(prompt('Digite a quantidade do produto: '), 10);
            adicionarItem(itemAdicionar, preco, quantidade);

        } else if (opcao === '2') {
            listarItens();

        } else if (opcao === '3') {
            const nomeItem = prompt('Para localizar o item, digite o nome do produto: ');
            buscarItensPorNome(nomeItem);

        } else if (opcao === '4') {
            const nomeItem = prompt('Digite o nome do produto que deseja editar: ');
            editarItem(nomeItem);

        } else if (opcao === '5') {
            const nomeItem = prompt('Digite o nome do produto que deseja remover: ');
            removerItens(nomeItem);

        } else if (opcao === '0') {
            console.log('Finalizado. Até mais!');
            return;

        } else {
            console.log('Opção inválida. Por favor, escolha de 0 a 5.');
        }
    }
}

menuPrincipal(); // Inicia o menu principal