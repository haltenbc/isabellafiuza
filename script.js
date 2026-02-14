// Configuração da API (substitua pela URL do seu backend)
const API_URL = 'https://api.exemplo.com'; // ALTERE AQUI para a URL da sua API
const WHATSAPP_NUMBER = '5547999999999'; // ALTERE AQUI para o número do WhatsApp da corretora

// Dados de exemplo (em produção, viriam da API)
const imoveisExemplo = [
    {
        id: 1,
        titulo: 'Apartamento Luxo Frente Mar',
        tipo: 'apartamento',
        finalidade: 'venda',
        bairro: 'Centro',
        cidade: 'Balneário Camboriú',
        valor: 850000,
        quartos: 3,
        banheiros: 2,
        vagas: 2,
        area: 120,
        imagem: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
        destaque: true,
        etiqueta: 'Lançamento'
    },
    {
        id: 2,
        titulo: 'Casa Condomínio Fechado',
        tipo: 'casa',
        finalidade: 'venda',
        bairro: 'Praia Brava',
        cidade: 'Itajaí',
        valor: 1200000,
        quartos: 4,
        banheiros: 3,
        vagas: 3,
        area: 250,
        imagem: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop',
        destaque: true
    },
    {
        id: 3,
        titulo: 'Apartamento Moderno',
        tipo: 'apartamento',
        finalidade: 'locacao',
        bairro: 'Centro',
        cidade: 'Florianópolis',
        valor: 3500,
        quartos: 2,
        banheiros: 1,
        vagas: 1,
        area: 75,
        imagem: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
        destaque: false
    },
    {
        id: 4,
        titulo: 'Cobertura Duplex Vista Mar',
        tipo: 'apartamento',
        finalidade: 'venda',
        bairro: 'Barra Sul',
        cidade: 'Balneário Camboriú',
        valor: 2500000,
        quartos: 4,
        banheiros: 4,
        vagas: 4,
        area: 320,
        imagem: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
        destaque: true,
        etiqueta: 'Exclusivo'
    },
    {
        id: 5,
        titulo: 'Casa Térrea com Piscina',
        tipo: 'casa',
        finalidade: 'venda',
        bairro: 'Praia dos Amores',
        cidade: 'Balneário Camboriú',
        valor: 980000,
        quartos: 3,
        banheiros: 2,
        vagas: 2,
        area: 180,
        imagem: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
        destaque: false
    },
    {
        id: 6,
        titulo: 'Apartamento Studio',
        tipo: 'apartamento',
        finalidade: 'locacao',
        bairro: 'Centro',
        cidade: 'Itajaí',
        valor: 1800,
        quartos: 1,
        banheiros: 1,
        vagas: 1,
        area: 45,
        imagem: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
        destaque: false
    },
    {
        id: 7,
        titulo: 'Terreno Comercial',
        tipo: 'terreno',
        finalidade: 'venda',
        bairro: 'Rodovia',
        cidade: 'Itajaí',
        valor: 450000,
        quartos: 0,
        banheiros: 0,
        vagas: 0,
        area: 500,
        imagem: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop',
        destaque: false
    },
    {
        id: 8,
        titulo: 'Sala Comercial Centro',
        tipo: 'comercial',
        finalidade: 'locacao',
        bairro: 'Centro',
        cidade: 'Balneário Camboriú',
        valor: 2500,
        quartos: 0,
        banheiros: 2,
        vagas: 2,
        area: 80,
        imagem: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
        destaque: false
    }
];

// Estado da aplicação
let imoveisCarregados = [];
let imoveisFiltrados = [];
let paginaAtual = 0;
const IMOVEIS_POR_PAGINA = 6;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    inicializarApp();
});

function inicializarApp() {
    // Carregar imóveis
    carregarImoveis();
    
    // Event listeners
    document.getElementById('searchButton')?.addEventListener('click', buscarImoveis);
    document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') buscarImoveis();
    });
    
    document.getElementById('applyFilters')?.addEventListener('click', aplicarFiltros);
    document.getElementById('loadMoreButton')?.addEventListener('click', carregarMaisImoveis);
    document.getElementById('contactForm')?.addEventListener('submit', enviarFormulario);
    document.getElementById('mobileMenuToggle')?.addEventListener('click', toggleMobileMenu);
    
    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// Carregar imóveis (em produção, viria da API)
async function carregarImoveis() {
    try {
        // Em produção, descomente a linha abaixo e comente a linha seguinte
        // const response = await fetch(`${API_URL}/imoveis`);
        // const data = await response.json();
        
        // Simulando carregamento da API
        await new Promise(resolve => setTimeout(resolve, 500));
        imoveisCarregados = [...imoveisExemplo];
        imoveisFiltrados = [...imoveisCarregados];
        
        renderizarImoveis();
    } catch (error) {
        console.error('Erro ao carregar imóveis:', error);
        document.getElementById('propertiesGrid').innerHTML = 
            '<div class="loading">Erro ao carregar imóveis. Tente novamente mais tarde.</div>';
    }
}

// Renderizar imóveis
function renderizarImoveis(limpar = true) {
    const grid = document.getElementById('propertiesGrid');
    if (!grid) return;
    
    if (limpar) {
        grid.innerHTML = '';
        paginaAtual = 0;
    }
    
    const inicio = paginaAtual * IMOVEIS_POR_PAGINA;
    const fim = inicio + IMOVEIS_POR_PAGINA;
    const imoveisParaMostrar = imoveisFiltrados.slice(inicio, fim);
    
    if (imoveisParaMostrar.length === 0 && inicio === 0) {
        grid.innerHTML = '<div class="loading">Nenhum imóvel encontrado com os filtros selecionados.</div>';
        document.getElementById('loadMoreButton').style.display = 'none';
        return;
    }
    
    imoveisParaMostrar.forEach(imovel => {
        const card = criarCardImovel(imovel);
        grid.appendChild(card);
    });
    
    // Mostrar/ocultar botão "Carregar Mais"
    const loadMoreBtn = document.getElementById('loadMoreButton');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = fim < imoveisFiltrados.length ? 'block' : 'none';
    }
}

// Criar card de imóvel
function criarCardImovel(imovel) {
    const card = document.createElement('div');
    card.className = 'property-card';
    
    const badges = [];
    if (imovel.etiqueta) {
        badges.push(`<span class="property-badge badge-destaque">${imovel.etiqueta}</span>`);
    }
    badges.push(`<span class="property-badge badge-${imovel.finalidade}">${imovel.finalidade === 'venda' ? 'Venda' : 'Locação'}</span>`);
    
    const features = [];
    if (imovel.quartos > 0) {
        features.push(`
            <div class="property-feature">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                </svg>
                ${imovel.quartos} quartos
            </div>
        `);
    }
    if (imovel.vagas > 0) {
        features.push(`
            <div class="property-feature">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"></path>
                    <polygon points="12 15 17 21 7 21 12 15"></polygon>
                </svg>
                ${imovel.vagas} vagas
            </div>
        `);
    }
    if (imovel.area > 0) {
        features.push(`
            <div class="property-feature">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                </svg>
                ${imovel.area}m²
            </div>
        `);
    }
    
    const valorFormatado = imovel.finalidade === 'venda' 
        ? `R$ ${imovel.valor.toLocaleString('pt-BR')}` 
        : `R$ ${imovel.valor.toLocaleString('pt-BR')}/mês`;
    
    card.innerHTML = `
        <img src="${imovel.imagem}" alt="${imovel.titulo}" class="property-image">
        <div class="property-content">
            <div class="property-badges">
                ${badges.join('')}
            </div>
            <h3 class="property-title">${imovel.titulo}</h3>
            <div class="property-location">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
                ${imovel.bairro}, ${imovel.cidade}
            </div>
            <div class="property-features">
                ${features.join('')}
            </div>
            <div class="property-footer">
                <div class="property-price">${valorFormatado}</div>
                <button class="property-whatsapp" onclick="abrirWhatsApp(${imovel.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Buscar imóveis
function buscarImoveis() {
    const termo = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    if (!termo) {
        imoveisFiltrados = [...imoveisCarregados];
    } else {
        imoveisFiltrados = imoveisCarregados.filter(imovel => 
            imovel.titulo.toLowerCase().includes(termo) ||
            imovel.bairro.toLowerCase().includes(termo) ||
            imovel.cidade.toLowerCase().includes(termo) ||
            imovel.tipo.toLowerCase().includes(termo)
        );
    }
    
    renderizarImoveis();
}

// Aplicar filtros
function aplicarFiltros() {
    const tipo = document.getElementById('filterTipo')?.value || '';
    const finalidade = document.getElementById('filterFinalidade')?.value || '';
    const quartos = parseInt(document.getElementById('filterQuartos')?.value) || 0;
    const precoMin = parseFloat(document.getElementById('filterPrecoMin')?.value) || 0;
    const precoMax = parseFloat(document.getElementById('filterPrecoMax')?.value) || Infinity;
    
    imoveisFiltrados = imoveisCarregados.filter(imovel => {
        const matchTipo = !tipo || imovel.tipo === tipo;
        const matchFinalidade = !finalidade || imovel.finalidade === finalidade;
        const matchQuartos = quartos === 0 || imovel.quartos >= quartos;
        const matchPreco = imovel.valor >= precoMin && imovel.valor <= precoMax;
        
        return matchTipo && matchFinalidade && matchQuartos && matchPreco;
    });
    
    renderizarImoveis();
}

// Carregar mais imóveis
function carregarMaisImoveis() {
    paginaAtual++;
    renderizarImoveis(false);
}

// Abrir WhatsApp
function abrirWhatsApp(imovelId) {
    const imovel = imoveisCarregados.find(i => i.id === imovelId);
    if (!imovel) return;
    
    const valorFormatado = imovel.finalidade === 'venda' 
        ? `R$ ${imovel.valor.toLocaleString('pt-BR')}` 
        : `R$ ${imovel.valor.toLocaleString('pt-BR')}/mês`;
    
    const mensagem = encodeURIComponent(
        `Olá! Tenho interesse no imóvel:\n\n` +
        `📍 ${imovel.titulo}\n` +
        `${imovel.bairro}, ${imovel.cidade}\n` +
        `💰 ${valorFormatado}\n\n` +
        `Gostaria de mais informações.`
    );
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${mensagem}`, '_blank');
}

// Enviar formulário de contato
async function enviarFormulario(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome')?.value;
    const email = document.getElementById('email')?.value;
    const telefone = document.getElementById('telefone')?.value;
    const mensagem = document.getElementById('mensagem')?.value;
    
    try {
        // Em produção, descomente a linha abaixo
        // await fetch(`${API_URL}/contato`, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ nome, email, telefone, mensagem })
        // });
        
        // Simulando envio
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        document.getElementById('contactForm')?.reset();
    } catch (error) {
        console.error('Erro ao enviar formulário:', error);
        alert('Erro ao enviar mensagem. Tente novamente mais tarde.');
    }
}

// Toggle menu mobile
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    }
}
