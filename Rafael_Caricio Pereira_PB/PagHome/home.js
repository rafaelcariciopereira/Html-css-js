// banner deslizante do Home

  document.addEventListener("DOMContentLoaded", function() {
      const imgBanner = [
          { img: "img2.jpg" },
          { img: "img2.jpg" },
          { img: "img2.jpg" }
      ];

      const embrulhoDoBanner = document.getElementById("embrulho-do-banner");

      imgBanner.forEach(imagem => {
          const slideDoBanner = document.createElement("div");
          slideDoBanner.classList.add("slide-do-banner");

          const imgElemento = document.createElement("img");
          imgElemento.src = imagem.img;
          imgElemento.alt = "Imagem do Slide";

          slideDoBanner.appendChild(imgElemento);
          embrulhoDoBanner.appendChild(slideDoBanner);
      });

      let slideAtual = 0;

      function proximoSlide() {
          slideAtual = (slideAtual + 1) % embrulhoDoBanner.children.length;
          atualizarSlide();
      }

      function atualizarSlide() {
          const valorDeTranslacao = -slideAtual * 100;
          embrulhoDoBanner.style.transform = `translateX(${valorDeTranslacao}%)`;
      }

      setInterval(proximoSlide, 5000); // Trocar a cada 3 segundos (3000 milissegundos)
  });


// Criar o conteudo do Home

document.addEventListener("DOMContentLoaded", function() {
    const homeSection = document.getElementById("home");

  const homeList = [
    { titulo: "QUEM SOMOS", 
      descricao: 'Bem-vindo à Delicias de carnes, o seu destino premium para os melhores cortes de carne. Com mais de 40 anos de experiência, dedicamo-nos a fornecer produtos de qualidade excepcional e um serviço personalizado para os verdadeiros apreciadores de carne.', 
      historia:'Há quarenta anos comercializando produtos de qualidade \nCortes        Uruguaios e Argentinos Filé de Peixes Haddock EscocêsVieiras Importadadas.Tentáculos.'       },
    { titulo: "Um de nossos Servicos", 
    descricao: 'Além dos cortes tradicionais, apresentamos uma linha de produtos gourmet, incluindo marinadas exclusivas, salsichas artesanais e outros itens especiais que elevam a experiência gastronômica. Descubra novos sabores e opções únicas em nosso açougue.', 
    historia:''       },
    ];



    homeList.forEach(home => {
        const homeDiv = document.createElement("div");
        homeDiv.classList.add("home");

        const tituloHome = document.createElement("h2");
        tituloHome.textContent = home.titulo;

        const descricaoHome = document.createElement("p");
        descricaoHome.textContent = home.descricao;

        const historiaHome = document.createElement("p");
        historiaHome.textContent = home.historia;

        homeDiv.appendChild(tituloHome);
        homeDiv.appendChild(descricaoHome);
        homeDiv.appendChild(historiaHome);

        homeSection.appendChild(homeDiv);
    });
});






