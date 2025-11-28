
document.addEventListener("DOMContentLoaded", function() {
    const produtosSection = document.getElementById("produtos");

  const produtos = [
    { nome: "Carne Wagyu", preco: 19.99, tipo: "bovina", img:'/imagensCarnes/carneWagyu.jpg' },
    { nome: "Carne Angus", preco: 70.80, tipo: "bovina", img:"/imagensCarnes/Carne Angus.png"},
    { nome: "Picanha", preco: 35.50, tipo: "bovina", img:"/imagensCarnes/Picanha.jpeg" },
    { nome: "Costela de Porco", preco: 25.99, tipo: "suína", img:"/imagensCarnes/Costela de Porco.jpg"},
    { nome: "Filé Mignon", preco: 42.75, tipo: "bovina", img:"/imagensCarnes/Filé Mignon.webp" },
    { nome: "Alcatra", preco: 30.00, tipo: "bovina", img:"/imagensCarnes/Alcatra.png"},
    { nome: "Frango Assado", preco: 15.99, tipo: "aves", img:"/imagensCarnes/Frango Assado.jpeg" },
    { nome: "Salsichas Artesanais", preco: 12.50, tipo: "suína", img:"/imagensCarnes/Salsichas Artesanais.jpg" },
    { nome: "Linguiça Toscana", preco: 9.99, tipo: "suína", img:"/imagensCarnes/Linguiça Toscana.png" },
    { nome: "Peito de Peru", preco: 18.20, tipo: "aves", img:"/imagensCarnes/Peito de Peru.webp" },
    { nome: "Cordeiro", preco: 50.00, tipo: "ovina", img:"/imagensCarnes/Cordeiro.jpg" },
    { nome: "tomahawk", preco: 500.00, tipo: "bovina", img:"/imagensCarnes/tomahawk.jpg" },
    { nome: "Filé Mignon", preco: 42.75, tipo: "bovina", img:"/imagensCarnes/Filé Mignon.webp" },
    { nome: "Alcatra", preco: 30.00, tipo: "bovina", img:"/imagensCarnes/Alcatra.png"},
    { nome: "Frango Assado", preco: 15.99, tipo: "aves", img:"/imagensCarnes/Frango Assado.jpeg" },
    { nome: "Salsichas Artesanais", preco: 12.50, tipo: "suína", img:"/imagensCarnes/Salsichas Artesanais.jpg" },
    { nome: "Linguiça Toscana", preco: 9.99, tipo: "suína", img:"/imagensCarnes/Linguiça Toscana.png" },
    { nome: "Peito de Peru", preco: 18.20, tipo: "aves", img:"/imagensCarnes/Peito de Peru.webp" },
    { nome: "Cordeiro", preco: 50.00, tipo: "ovina", img:"/imagensCarnes/Cordeiro.jpg" },
    { nome: "tomahawk", preco: 500.00, tipo: "bovina", img:"/imagensCarnes/tomahawk.jpg" },
    { nome: "Filé Mignon", preco: 42.75, tipo: "bovina", img:"/imagensCarnes/Filé Mignon.webp" },
    { nome: "Alcatra", preco: 30.00, tipo: "bovina", img:"/imagensCarnes/Alcatra.png"},
    { nome: "Frango Assado", preco: 15.99, tipo: "aves", img:"/imagensCarnes/Frango Assado.jpeg" },
    { nome: "Salsichas Artesanais", preco: 12.50, tipo: "suína", img:"/imagensCarnes/Salsichas Artesanais.jpg" },
    { nome: "Linguiça Toscana", preco: 9.99, tipo: "suína", img:"/imagensCarnes/Linguiça Toscana.png" },
    { nome: "Peito de Peru", preco: 18.20, tipo: "aves", img:"/imagensCarnes/Peito de Peru.webp" },
    { nome: "Cordeiro", preco: 50.00, tipo: "ovina", img:"/imagensCarnes/Cordeiro.jpg" },
    { nome: "tomahawk", preco: 500.00, tipo: "bovina", img:"/imagensCarnes/tomahawk.jpg" },

  ];



    produtos.forEach(produto => {
        const produtoDiv = document.createElement("div");
        produtoDiv.classList.add("produto");
      
        const imgProduto = document.createElement("img");
        imgProduto.src = produto.img;

        const nomeProduto = document.createElement("h2");
        nomeProduto.textContent = produto.nome;

        const precoProduto = document.createElement("p");
        precoProduto.textContent = `Preço: $${produto.preco.toFixed(2)}`;

        const tipoProduto = document.createElement("p");
        tipoProduto.textContent = `Tipo: ${produto.tipo}`;

        const botao = document.createElement("button")
        botao.textContent = 'Adicionar ao Carinho'
        botao.addEventListener("click", function() {
            alert("Produto Adicionado!");
        });
        produtoDiv.appendChild(imgProduto);
        produtoDiv.appendChild(nomeProduto);
        produtoDiv.appendChild(precoProduto);
        produtoDiv.appendChild(tipoProduto);
        produtoDiv.appendChild(botao);

        produtosSection.appendChild(produtoDiv);
    });
});
