# SCP - Sistema de Cadastro de Produtos

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

## 📋 Sobre o Projeto

O **SCP (Sistema de Cadastro de Produtos)** é uma aplicação de linha de comando (CLI) desenvolvida em JavaScript para gerenciar um estoque de produtos. Ele permite cadastrar, listar, buscar, editar e remover itens, tornando o controle de estoque simples e eficiente.

## ✨ Funcionalidades

- **Cadastro de Produto**: Adicione novos itens com nome, preço e quantidade. O sistema valida os dados e impede a duplicação de produtos pelo nome.
- **Listagem de Produtos**: Visualize todos os produtos em estoque, incluindo nome, preço, quantidade, subtotal por item e o valor total do estoque.
- **Busca por Nome**: Encontre produtos rapidamente, com busca que não diferencia maiúsculas de minúsculas.
- **Edição de Produto**: Atualize o nome, preço ou quantidade de um produto existente. As validações garantem que os novos dados sejam válidos.
- **Remoção de Produto**: Exclua itens do estoque de forma segura.

## 🚀 Como Executar

Para rodar o projeto em sua máquina, siga os passos abaixo:

1.  Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
2.  Clone este repositório para o seu computador:
    ```bash
    git clone [https://github.com/FabianaSanves/sistema-de-cadastro-de-produtos.git]
    ```
3.  Navegue até o diretório do projeto no terminal:
    ```bash
    cd nome-do-projeto
    ```
4.  Instale a dependência `prompt-sync`:
    ```bash
    npm install prompt-sync
    ```
5.  Execute o sistema com o seguinte comando:
    ```bash
    node nome-do-seu-arquivo.js
    ```

## 💻 Tecnologias Utilizadas

- **JavaScript**: A linguagem principal utilizada.
- **Node.js**: Ambiente de execução para o JavaScript.
- **prompt-sync**: Biblioteca para receber entradas do usuário no console.
