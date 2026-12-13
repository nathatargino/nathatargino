/*==================== DADOS DOS PROJETOS (MODAL DETALHADO) ====================*/
const projetosData = {
    "nolostmedia": {
        titulo: "No Lost Media",
        categoria: "Web & Desktop (Tauri)",
        imagens: [
            "/images/nolostmedia.svg"
        ],
        tags: ["React", "TypeScript", "Node.js", "Rust (Tauri)", "Cloudflare R2"],
        descricao: "Plataforma web e launcher desktop voltados à preservação digital. A arquitetura combina front-end em React com TypeScript, camada BFF em Node.js e aplicação desktop leve construída em Rust (Tauri) com fluxo de setup automatizado e auto-update distribuído via Cloudflare R2.",
        recursos: [
            "Plataforma web em React + TypeScript integrada a um BFF dedicado em Node.js.",
            "Launcher desktop leve e multiplataforma construído com Rust e Tauri.",
            "Setup automatizado de ambiente local com verificação de integridade dos arquivos.",
            "Pipeline de auto-update e distribuição de pacotes hospedado no Cloudflare R2.",
            "Publicação ativa em produção acessível em nolost.media."
        ],
        stack: [
            { nome: "React & TypeScript", desc: "Interface web e cliente do launcher com tipagem estrita" },
            { nome: "Node.js (BFF)", desc: "Orquestração de metadados, rotas de API e integração de serviços" },
            { nome: "Rust (Tauri)", desc: "Empacotamento desktop nativo, performance e controle de sistema de arquivos" },
            { nome: "Cloudflare R2", desc: "Armazenamento de artefatos e entrega do sistema de auto-update" }
        ],
        linkDemo: "https://nolost.media",
        textoDemo: "Acessar nolost.media",
        iconeDemo: "bx bx-link-external",
        linkGithub: "",
        isPrivate: true
    },
    "concord": {
        titulo: "Concord",
        categoria: "Microsoft Store & Web",
        imagens: [
            "/images/concord.png",
            "/images/concord-chat.png",
            "/images/concord-video.png"
        ],
        tags: ["React", "Electron", "WebRTC", "PostgreSQL", "Cloudflare TURN"],
        descricao: "Plataforma de comunicação por voz e texto em tempo real disponível na Web e como aplicativo Desktop publicado na Microsoft Store. Suporta chamadas de voz de baixa latência via WebRTC com relay Cloudflare TURN, persistência em PostgreSQL, salas dinâmicas e temas customizáveis.",
        recursos: [
            "Aplicativo Desktop empacotado com Electron e publicado oficialmente na Microsoft Store, além da versão Web em React.",
            "Comunicação por voz em tempo real via WebRTC com suporte a Cloudflare TURN para estabilidade em diferentes redes.",
            "Salas dinâmicas de voz e texto com presença instantânea e persistência em PostgreSQL.",
            "Suporte a temas customizáveis e experiência consistente entre navegador e desktop.",
            "Streaming de áudio e vídeo compartilhado entre os participantes da sala."
        ],
        stack: [
            { nome: "React & Electron", desc: "Interface web reativa e distribuição desktop publicada na Microsoft Store" },
            { nome: "WebRTC", desc: "Chamadas de voz e mídia em tempo real com baixa latência" },
            { nome: "PostgreSQL", desc: "Persistência relacional de usuários, salas e configurações" },
            { nome: "Cloudflare TURN", desc: "Travessia de NAT/firewall para conexões estáveis em produção" }
        ],
        linkDemo: "https://concord-olive.vercel.app/",
        linkGithub: "https://github.com/nathatargino/Concord-Repo/",
        isPrivate: false
    },
    "financeai": {
        titulo: "FinanceAI",
        categoria: "Automação Multimodal & IA",
        imagens: [
            "/images/deskjet-bot.png",
            "/images/deskjet-dashboard.png",
            "/images/deskjet-charts.png",
            "/images/deskjet-table.png"
        ],
        tags: ["n8n", "Gemini AI", "Evolution API", "WhatsApp Bot"],
        descricao: "Bot financeiro multimodal para WhatsApp construído com n8n, Evolution API e Google Gemini. Interpreta mensagens de texto, áudios e fotos de comprovantes/notas fiscais, extraindo valores, categorias e datas automaticamente para registro estruturado e acompanhamento em dashboard web.",
        recursos: [
            "Processamento multimodal no WhatsApp: leitura de texto, transcrição de áudio e análise de comprovantes por imagem.",
            "Extração estruturada de valores, datas, estabelecimentos e categorias usando Google Gemini.",
            "Orquestração de webhooks e regras de negócio com workflows no n8n e Evolution API.",
            "Registro automatizado dos lançamentos e acompanhamento visual em dashboard web.",
            "Filtros de consulta, visão consolidada por categoria e auditoria de movimentações."
        ],
        stack: [
            { nome: "n8n", desc: "Orquestração de fluxos, webhooks e automação ponta a ponta" },
            { nome: "Gemini AI", desc: "Interpretação multimodal de texto, áudio e imagens de comprovantes" },
            { nome: "Evolution API", desc: "Integração de mensageria e recebimento de mídia no WhatsApp" },
            { nome: "Dashboard Web", desc: "Visualização consolidada de gastos, gráficos e histórico" }
        ],
        linkDemo: "https://financeai-sigma-six.vercel.app/",
        linkGithub: "",
        isPrivate: true
    },
    "gncertificadora": {
        titulo: "GN Certificadora",
        categoria: "SaaS Multi-Tenant (.NET)",
        imagens: [
            "/images/gncertificadora.svg"
        ],
        tags: ["C# (.NET)", "PostgreSQL", "Cloudflare R2", "Evolution API"],
        descricao: "Plataforma SaaS multi-tenant desenvolvida em C# (.NET) para emissão e gestão de certificados digitais (A1). Centraliza clientes e arquivos com isolamento por tenant em PostgreSQL, armazenamento em nuvem no Cloudflare R2 e disparos automáticos de alertas de vencimento via WhatsApp com Evolution API.",
        recursos: [
            "Arquitetura SaaS multi-tenant em C# (.NET) com isolamento lógico de dados por organização.",
            "Gestão completa do ciclo de vida de certificados digitais A1 e controle de prazos.",
            "Armazenamento seguro em nuvem dos arquivos digitais utilizando Cloudflare R2.",
            "Monitoramento automatizado de vencimentos com envio proativo de alertas via WhatsApp (Evolution API).",
            "Persistência transacional e consultas estruturadas em PostgreSQL."
        ],
        stack: [
            { nome: "C# (.NET)", desc: "Back-end, regras de negócio multi-tenant e rotinas agendadas" },
            { nome: "PostgreSQL", desc: "Banco relacional com isolamento de tenants e auditoria de certificados" },
            { nome: "Cloudflare R2", desc: "Armazenamento em nuvem para certificados A1 e anexos" },
            { nome: "Evolution API", desc: "Envio automatizado de notificações de vencimento no WhatsApp" }
        ],
        linkDemo: null,
        linkGithub: "",
        isPrivate: true
    },
    "servermaster": {
        titulo: "ServerMaster",
        categoria: "Desktop .NET (Avalonia UI)",
        imagens: [
            "/images/servermaster.png",
            "/images/servermaster-console.png",
            "/images/servermaster-wizard.png"
        ],
        tags: ["C# (.NET 8)", "Avalonia UI", "MVVM", "Rx.NET"],
        descricao: "Aplicação desktop multiplataforma em C# (.NET 8) e Avalonia UI para gerenciamento de múltiplas instâncias de servidores de jogos (Minecraft e Hytale). Integra túneis Playit.gg para exposição de rede sem port-forwarding, telemetria em tempo real via Rx.NET, console interativo e rotinas de backup.",
        recursos: [
            "Gerenciamento simultâneo de múltiplas instâncias de servidores Minecraft e Hytale.",
            "Integração com túneis Playit.gg para conectar jogadores sem configuração manual de roteador ou CGNAT.",
            "Telemetria em tempo real (CPU, RAM e uptime) com arquitetura MVVM e fluxos reativos Rx.NET.",
            "Console integrado com leitura assíncrona de logs, filtros e envio direto de comandos.",
            "Assistente guiado para criação de instâncias e rotinas automatizadas de backup."
        ],
        stack: [
            { nome: "C# (.NET 8)", desc: "Controle de processos, I/O assíncrono e gerenciamento de instâncias" },
            { nome: "Avalonia UI", desc: "Interface desktop multiplataforma em XAML moderno" },
            { nome: "MVVM & Rx.NET", desc: "Separação limpa de estado e streams reativos de telemetria" },
            { nome: "Playit.gg", desc: "Túneis de rede gerenciados diretamente pela aplicação" }
        ],
        linkDemo: "https://github.com/nathatargino/ServerMaster/releases/download/v1.0.7-20260903211230/ServerMaster-Setup.exe",
        textoDemo: "Baixar Instalador (.exe)",
        iconeDemo: "bx bx-download",
        linkGithub: "https://github.com/nathatargino/ServerMaster/",
        isPrivate: false
    },
    "aurascale": {
        titulo: "AuraScale",
        categoria: "Web Corporativo (.NET 10)",
        imagens: [
            "/images/aurascale.png",
            "/images/aurascale-dashboard.png"
        ],
        tags: ["ASP.NET Core MVC (.NET 10)", "C#", "Azure SQL", "Google OAuth"],
        descricao: "Sistema web corporativo em ASP.NET Core MVC (.NET 10) para gestão de equipes e escalas de plantão (modelos 5x2 e 6x1). Automatiza distribuição de turnos, folgas e cobertura de equipe com autenticação via Google OAuth e persistência em Azure SQL.",
        recursos: [
            "Gestão de escalas de plantão e rodízios corporativos com controle de folgas e cobertura.",
            "Autenticação integrada com Google OAuth para acesso seguro dos colaboradores e gestores.",
            "Painel consolidado com indicadores de equipe ativa, turnos e escalas programadas.",
            "Camada back-end construída em ASP.NET Core MVC (.NET 10) com C#.",
            "Persistência relacional em Azure SQL e deploy estruturado em nuvem."
        ],
        stack: [
            { nome: "ASP.NET Core MVC (.NET 10)", desc: "Aplicação web corporativa com controllers e regras de escala" },
            { nome: "C#", desc: "Lógica de distribuição de plantões, validações e rodízios" },
            { nome: "Azure SQL", desc: "Modelagem relacional de equipes, jornadas e histórico de escalas" },
            { nome: "Google OAuth", desc: "Autenticação federada e controle de sessão" }
        ],
        linkDemo: null,
        isPaused: true,
        avisoPausado: "AuraScale: A hospedagem online está temporariamente pausada para manutenção técnica. O repositório segue acessível no GitHub!",
        linkGithub: "https://github.com/nathatargino/AuraScale",
        isPrivate: false
    }
};

/*==================== CARROSSEL / SCROLL AUTOMÁTICO DE FOTOS ====================*/
let carouselTimer = null;
let currentSlideIndex = 0;
let currentImagesList = [];
let isCarouselPaused = false;

function renderizarCarousel(imagens, titulo) {
    currentImagesList = (imagens && imagens.length > 0) ? imagens : ["/images/favicon.png"];
    currentSlideIndex = 0;

    const track = document.getElementById('modalCarouselTrack');
    const dotsContainer = document.getElementById('modalCarouselDots');
    const btnPrev = document.getElementById('carouselPrev');
    const btnNext = document.getElementById('carouselNext');

    if (!track) return;

    track.innerHTML = currentImagesList.map((imgUrl, i) => `
        <div class="carousel-slide">
            <img src="${imgUrl}" alt="${titulo} - Foto ${i + 1}" loading="lazy">
        </div>
    `).join('');

    track.style.transform = 'translateX(0%)';

    if (currentImagesList.length > 1) {
        if (btnPrev) btnPrev.style.display = "flex";
        if (btnNext) btnNext.style.display = "flex";
        if (dotsContainer) {
            dotsContainer.style.display = "flex";
            dotsContainer.innerHTML = currentImagesList.map((_, i) => `
                <span class="carousel-dot ${i === 0 ? 'active' : ''}" onclick="irParaSlide(${i})" title="Foto ${i + 1}"></span>
            `).join('');
        }
        iniciarAutoScroll();
    } else {
        if (btnPrev) btnPrev.style.display = "none";
        if (btnNext) btnNext.style.display = "none";
        if (dotsContainer) dotsContainer.style.display = "none";
        pararAutoScroll();
    }
}

function irParaSlide(index) {
    if (!currentImagesList || currentImagesList.length <= 1) return;
    currentSlideIndex = (index + currentImagesList.length) % currentImagesList.length;

    const track = document.getElementById('modalCarouselTrack');
    if (track) {
        track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    }

    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlideIndex);
    });
}

function mudarSlideManual(direcao) {
    irParaSlide(currentSlideIndex + direcao);
    reiniciarAutoScroll();
}

function iniciarAutoScroll() {
    pararAutoScroll();
    if (currentImagesList && currentImagesList.length > 1) {
        carouselTimer = setInterval(() => {
            if (!isCarouselPaused) {
                irParaSlide(currentSlideIndex + 1);
            }
        }, 3500);
    }
}

function pararAutoScroll() {
    if (carouselTimer) {
        clearInterval(carouselTimer);
        carouselTimer = null;
    }
}

function reiniciarAutoScroll() {
    pararAutoScroll();
    iniciarAutoScroll();
}

const bannerWrap = document.getElementById('modalBannerWrap');
if (bannerWrap) {
    bannerWrap.addEventListener('mouseenter', () => {
        isCarouselPaused = true;
    });
    bannerWrap.addEventListener('mouseleave', () => {
        isCarouselPaused = false;
    });
}

/*==================== MODAL DE DETALHES DO PROJETO ====================*/
function abrirModalProjeto(projetoId) {
    const p = projetosData[projetoId];
    if (!p) return;

    const modal = document.getElementById('modalProjeto');
    if (!modal) return;

    const imagens = p.imagens && p.imagens.length > 0 ? p.imagens : ["/images/favicon.png"];
    renderizarCarousel(imagens, p.titulo);

    document.getElementById('modalCategoria').innerText = p.categoria;
    document.getElementById('modalTitulo').innerText = p.titulo;
    document.getElementById('modalDescricao').innerText = p.descricao;

    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = p.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');

    const recursosList = document.getElementById('modalRecursos');
    recursosList.innerHTML = p.recursos.map(r => `<li><i class='bx bx-check-circle'></i> <span>${r}</span></li>`).join('');

    const stackContainer = document.getElementById('modalStack');
    stackContainer.innerHTML = p.stack.map(s => `
        <div class="stack-card">
            <strong>${s.nome}</strong>
            <small>${s.desc}</small>
        </div>
    `).join('');

    const btnDemo = document.getElementById('modalLinkDemo');
    const btnGithub = document.getElementById('modalLinkGithub');
    const avisoPrivado = document.getElementById('modalAvisoPrivado');
    const avisoPausado = document.getElementById('modalAvisoPausado');

    if (p.isPaused) {
        btnDemo.style.display = "none";
        if (avisoPausado) {
            avisoPausado.style.display = "inline-flex";
            avisoPausado.onclick = () => {
                mostrarToastAviso(p.avisoPausado || "Aplicação online temporariamente pausada para manutenção.");
            };
        }
    } else {
        if (avisoPausado) avisoPausado.style.display = "none";
        if (p.linkDemo) {
            btnDemo.href = p.linkDemo;
            btnDemo.style.display = "inline-flex";
            if (p.textoDemo) {
                btnDemo.innerHTML = `<i class='${p.iconeDemo || "bx bx-link-external"}'></i> ${p.textoDemo}`;
            } else {
                btnDemo.innerHTML = `<i class='bx bx-link-external'></i> Acessar Aplicação Online`;
            }
        } else {
            btnDemo.style.display = "none";
        }
    }

    if (p.isPrivate || !p.linkGithub) {
        btnGithub.style.display = "none";
        avisoPrivado.style.display = "inline-flex";
    } else {
        btnGithub.href = p.linkGithub;
        btnGithub.style.display = "inline-flex";
        avisoPrivado.style.display = "none";
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = "hidden";
}

function fecharModalProjeto() {
    const modal = document.getElementById('modalProjeto');
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = "";
    pararAutoScroll();
}

window.addEventListener('click', (e) => {
    const modalProjeto = document.getElementById('modalProjeto');
    if (modalProjeto && e.target === modalProjeto) {
        fecharModalProjeto();
    }
});

window.addEventListener('keydown', (e) => {
    if (e.key === "Escape") {
        fecharModalProjeto();
        fecharModal();
    }
});

/*==================== NAVEGAÇÃO & HEADER FLUTUANTE ====================*/
const menuIcon = document.querySelector('#icone-menu');
const navbar = document.querySelector('.navbar');
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.navbar a');
const sections = document.querySelectorAll('section');

if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navbar && navbar.classList.contains('active')) {
            navbar.classList.remove('active');
            if (menuIcon) menuIcon.classList.remove('bx-x');
        }
    });
});

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (header) {
        header.classList.toggle('sticky', scrollY > 60);
    }

    sections.forEach(sec => {
        const top = scrollY;
        const offset = sec.offsetTop - 180;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

/*==================== SCROLL REVEAL ====================*/
if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        distance: '24px',
        duration: 700,
        delay: 100,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        reset: false
    });

    sr.reveal('.status-badge, .hero-greeting', { delay: 60, origin: 'top' });
    sr.reveal('.hero-title, .hero-role', { delay: 120, origin: 'bottom' });
    sr.reveal('.hero-description, .hero-tech-pills', { delay: 180, origin: 'bottom' });
    sr.reveal('.hero-actions, .social-media', { delay: 220, origin: 'bottom' });

    sr.reveal('.section-header', { delay: 80, origin: 'top' });
    sr.reveal('.bento-card', { interval: 100, origin: 'bottom' });
    sr.reveal('.caixa-de-servicos', { interval: 80, origin: 'bottom' });
    sr.reveal('.caixa-do-portfolio', { interval: 80, origin: 'bottom' });
    sr.reveal('.contato-info-card', { delay: 120, origin: 'left' });
    sr.reveal('.contato-form-card', { delay: 160, origin: 'right' });
}

/*==================== MÁSCARA TELEFONE ====================*/
const inputTelefone = document.getElementById('phone');
if (inputTelefone) {
    inputTelefone.addEventListener('input', function (e) {
        let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
        e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
    });
}

/*==================== ENVIO DE CONTATO AJAX ====================*/
const formContato = document.getElementById('formContato');
const modalSucesso = document.getElementById('modalSucesso');

if (formContato) {
    formContato.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = document.querySelector('#btn-enviar');
        const btnText = btn.querySelector('.btn-text');
        const spinner = btn.querySelector('#spinner');

        btn.disabled = true;
        if (btnText) btnText.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Enviando...";
        if (spinner) spinner.style.display = "inline-block";

        const formData = new FormData(formContato);
        const actionUrl = formContato.getAttribute('action') || '/Home/EnviarContato';

        try {
            const response = await fetch(actionUrl, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                if (modalSucesso) modalSucesso.classList.add('active');
                formContato.reset();
            } else {
                const errorMsg = await response.text();
                alert("Não foi possível enviar a mensagem no momento: " + errorMsg);
            }
        } catch (error) {
            console.error("Erro no envio:", error);
            alert("Erro de conexão ao enviar mensagem. Tente novamente.");
        } finally {
            btn.disabled = false;
            if (btnText) btnText.innerHTML = "<i class='bx bx-send'></i> Enviar Mensagem";
            if (spinner) spinner.style.display = "none";
        }
    });
}

function fecharModal() {
    if (modalSucesso) {
        modalSucesso.classList.remove('active');
    }
}

/*==================== NOTIFICAÇÃO TOAST FLUTUANTE ====================*/
function mostrarToastAviso(mensagem) {
    let toast = document.getElementById('toastGlobalAviso');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toastGlobalAviso';
        toast.className = 'toast-global-aviso';
        document.body.appendChild(toast);
    }

    toast.innerHTML = `<i class='bx bx-time-five'></i> <span>${mensagem}</span>`;
    toast.classList.add('visible');

    if (window.toastAvisoTimer) clearTimeout(window.toastAvisoTimer);
    window.toastAvisoTimer = setTimeout(() => {
        toast.classList.remove('visible');
    }, 4200);
}
