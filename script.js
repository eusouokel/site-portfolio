// =============================================
// TEMA CLARO / ESCURO
// =============================================

const btnTema = document.getElementById('btn-tema');
const body = document.body;

const temaSalvo = localStorage.getItem('tema');
if (temaSalvo === 'claro') {
    body.classList.add('tema-claro');
    btnTema.textContent = '🌙';
}

btnTema.addEventListener('click', () => {
    body.classList.toggle('tema-claro');
    const temaNovo = body.classList.contains('tema-claro') ? 'claro' : 'escuro';
    localStorage.setItem('tema', temaNovo);
    btnTema.textContent = temaNovo === 'claro' ? '🌙' : '☀️';
});


// =============================================
// MENU HAMBÚRGUER (MOBILE)
// =============================================

const btnMenu = document.getElementById('btn-menu');
const navMenu = document.getElementById('nav-menu');

btnMenu.addEventListener('click', () => {
    navMenu.classList.toggle('aberto');
    btnMenu.classList.toggle('ativo');
    btnMenu.setAttribute('aria-expanded', navMenu.classList.contains('aberto'));
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('aberto');
        btnMenu.classList.remove('ativo');
        btnMenu.setAttribute('aria-expanded', false);
    });
});


// =============================================
// VALIDAÇÃO E ENVIO DO FORMULÁRIO
// =============================================

const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if (!nome || !email || !mensagem) {
        exibirModal('erro', 'Por favor, preencha todos os campos.');
        return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        exibirModal('erro', 'Por favor, informe um e-mail válido.\nExemplo: usuario@dominio.com');
        return;
    }

    formulario.reset();
    exibirModal('sucesso', 'Mensagem enviada com sucesso!\nEntrarei em contato em breve.');
});


// =============================================
// MODAL DE FEEDBACK
// =============================================

function exibirModal(tipo, mensagem) {
    const modalExistente = document.getElementById('modal-feedback');
    if (modalExistente) modalExistente.remove();

    const overlay = document.createElement('div');
    overlay.id = 'modal-feedback';
    overlay.className = 'modal-overlay';

    const caixa = document.createElement('div');
    caixa.className = `modal-caixa modal-${tipo}`;

    const icone = document.createElement('div');
    icone.className = 'modal-icone';
    icone.textContent = tipo === 'sucesso' ? '✅' : '⚠️';

    const titulo = document.createElement('h3');
    titulo.textContent = tipo === 'sucesso' ? 'Sucesso!' : 'Atenção';

    const texto = document.createElement('p');
    texto.innerHTML = mensagem.replace(/\n/g, '<br>');

    const btnFechar = document.createElement('button');
    btnFechar.className = 'modal-btn';
    btnFechar.textContent = 'OK';
    btnFechar.addEventListener('click', fecharModal);

    caixa.appendChild(icone);
    caixa.appendChild(titulo);
    caixa.appendChild(texto);
    caixa.appendChild(btnFechar);
    overlay.appendChild(caixa);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) fecharModal();
    });

    document.addEventListener('keydown', fecharComEsc);
    requestAnimationFrame(() => overlay.classList.add('visivel'));
    btnFechar.focus();
}

function fecharModal() {
    const overlay = document.getElementById('modal-feedback');
    if (!overlay) return;
    overlay.classList.remove('visivel');
    overlay.addEventListener('transitionend', () => overlay.remove());
    document.removeEventListener('keydown', fecharComEsc);
}

function fecharComEsc(e) {
    if (e.key === 'Escape') fecharModal();
}


// =============================================
// ANIMAÇÃO DAS SEÇÕES AO ROLAR
// =============================================

const secoes = document.querySelectorAll('.bloco');

const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visivel');
        }
    });
}, {
    threshold: 0,
    rootMargin: '0px 0px -40px 0px'
});

secoes.forEach(secao => {
    // Se a seção já está visível ao carregar, mostra imediatamente
    const rect = secao.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        secao.classList.add('visivel');
    } else {
        observador.observe(secao);
    }
});


// =============================================
// BOTÃO VOLTAR AO TOPO
// =============================================

const btnTopo = document.querySelector('.topo');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        btnTopo.classList.add('mostrar');
    } else {
        btnTopo.classList.remove('mostrar');
    }
});