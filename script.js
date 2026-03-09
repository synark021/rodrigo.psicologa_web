document.addEventListener('DOMContentLoaded', function() {

    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (toggle && nav) {
        toggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }

});

document.addEventListener('DOMContentLoaded', function () {

    const elements = document.querySelectorAll(
        '.hero, .sobre-resumo, .servicos-resumo, .especialidades, .como-funciona, .depoimentos, .card, .passo'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }  else {
                entry.target.classList.remove('show');
            }
        });
    }, {
        threshold: 0.20
    });

    elements.forEach(el => {
        el.classList.add('hidden');
        observer.observe(el);
    });

});