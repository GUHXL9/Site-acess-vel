document.addEventListener('DOMContentLoaded', function(){
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade')
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade')
 
    botaoDeAcessibilidade.addEventListener('click', function (){
     botaoDeAcessibilidade.classList.toggle('rotacao-botao');
     opcoesDeAcessibilidade.classList.toggle('apresenta-lista')
 
     const botaoSelecionado = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
     botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSelecionado)
   
    })
 
     const aumentaFonteBotao = document.getElementById('aumentar-fonte');
     const diminuiFonteBotao = document.getElementById('diminuir-fonte');
     
     const alternaContraste = document.getElementById('alterna-contraste')
 
     let tamanhoAtualFonte = 1;
 
     aumentaFonteBotao.addEventListener('click', function(){
         tamanhoAtualFonte += 0.1;
         document.body.style.fontSize = `${tamanhoAtualFonte}rem`
 
     })
 
     diminuiFonteBotao.addEventListener('click', function(){
         tamanhoAtualFonte -= 0.1;
         document.body.style.fontSize = `${tamanhoAtualFonte}rem`
 
     })
 
     alternaContraste.addEventListener('click', function(){
         document.body.classList.toggle('alto-contraste')
     })
 
    // Código para a funcionalidade de Flip Card
    const cards = document.querySelectorAll('.flip-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            card.classList.toggle('is-flipped');
        });
    });

    // Código para o formulário de reserva na página de pacotes
    const botoesReservar = document.querySelectorAll('.btn-reservar');
    const campoPacote = document.getElementById('pacoteSelecionado');
    const secaoReserva = document.getElementById('reserva');

    if (botoesReservar.length > 0 && campoPacote && secaoReserva) {
        botoesReservar.forEach(botao => {
            botao.addEventListener('click', function() {
                const nomePacote = botao.getAttribute('data-package-name');
                campoPacote.value = nomePacote;
            });
        });
    }

    // Código para o Cabeçalho Fixo (Sticky Header)
    const header = document.getElementById('main-header');
    const logoLink = document.querySelector('.logo-link');

    if (header) {
        const stickyPoint = 200; 

        window.onscroll = function() {
            if (window.pageYOffset > stickyPoint) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
        };
    }

    if (logoLink) {
        logoLink.addEventListener('click', function(e) {
            if (header && header.classList.contains('sticky')) {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Código para o Tema Dia / Noite
    const themeToggleButton = document.getElementById('theme-toggle');
    const sunIcon = '<i class="bi bi-brightness-high-fill"></i>';
    const moonIcon = '<i class="bi bi-moon-stars-fill"></i>';

    function setTheme(theme) {
        if (theme === 'night') {
            document.body.classList.add('night-mode');
            themeToggleButton.innerHTML = sunIcon;
            localStorage.setItem('theme', 'night');
        } else {
            document.body.classList.remove('night-mode');
            themeToggleButton.innerHTML = moonIcon;
            localStorage.setItem('theme', 'day');
        }
    }

    themeToggleButton.addEventListener('click', () => {
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'night') {
            setTheme('day');
        } else {
            setTheme('night');
        }
    });

    const savedTheme = localStorage.getItem('theme') || 'day';
    setTheme(savedTheme);

 })
 
 // Animações de Revelação ao Rolar (ScrollReveal)
 const sr = ScrollReveal({
    origin: 'top',
    distance: '50px',
    duration: 2000,
    reset: false
 });
 
 sr.reveal('#inicio, #destinos, #contato, #reserva');
 
 sr.reveal('.flip-card', { interval: 200 });
 sr.reveal('.package-card', { interval: 200 });