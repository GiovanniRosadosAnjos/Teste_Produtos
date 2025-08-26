// Elementos da página
const backBtn = document.getElementById('back-btn');
const modal = document.getElementById('product-modal');
const modalTitle = document.getElementById('modal-title');
const modalContent = document.getElementById('modal-content');
const closeModal = document.getElementById('close-modal');

// Base de dados de produtos com informações simplificadas
const productDatabase = {
    'aspirador-po-agua': {
        title: 'Aspirador de pó e água',
        categoria: 'Aspiradores elétricos',
        capacidade: 'Variável',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'aspirador-robo': {
        title: 'Aspirador de pó robô',
        categoria: 'Aspiradores elétricos',
        capacidade: 'Automático',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'aspirador-central': {
        title: 'Aspirador de pó central',
        categoria: 'Aspiradores elétricos',
        capacidade: 'Sistema central',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'aspirador-eletrico': {
        title: 'Aspirador de pó elétrico',
        categoria: 'Aspiradores elétricos',
        capacidade: 'Variável',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'aspirador-animal': {
        title: 'Aspiradores para higiene animal',
        categoria: 'Aspiradores elétricos',
        capacidade: 'Específico para animais',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'cabeca-limpeza': {
        title: 'Cabeça de limpeza motorizada',
        categoria: 'Acessórios para aspiradores',
        capacidade: 'Motorizada',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'limpador-bateria': {
        title: 'Limpador movidos a bateria',
        categoria: 'Aspiradores elétricos',
        capacidade: 'Portátil',
        tensao: 'Bateria',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'mangueira-eletrica': {
        title: 'Mangueira condutora de corrente elétrica',
        categoria: 'Acessórios para aspiradores',
        capacidade: 'Específica para aspirador',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'vassoura-eletrica': {
        title: 'Vassoura elétrica',
        categoria: 'Aspiradores elétricos',
        capacidade: 'Portátil',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-2']
    },
    'ferro-seco': {
        title: 'Ferro elétrico de passar roupa a seco',
        categoria: 'Ferros elétricos',
        capacidade: 'Sem vapor',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-3']
    },
    'ferro-vapor': {
        title: 'Ferro elétrico de passar roupa a vapor',
        categoria: 'Ferros elétricos',
        capacidade: 'Reservatório até 5L',
        tensao: 'Não superior a 250V',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-3']
    },
    'lavadora-louca': {
        title: 'Lavadora de louça de uso doméstico',
        categoria: 'Máquinas de lavar louça',
        capacidade: 'Inferior 1.500 pratos/hora e menor 100 cestos (0,5 m x 0,5 m)',
        tensao: 'Não superior a 250V (monofásico) e 480V (outros)',
        normas: ['NBR IEC 60335-1', 'NBR IEC 60335-2-5']
    }
};

// Função para mostrar informações do produto (modal simplificado)
function showProductInfo(productId) {
    const product = productDatabase[productId];
    
    if (!product) {
        // Produto não encontrado - mostrar informação genérica
        modalTitle.textContent = 'Produto Certificável';
        modalContent.innerHTML = `
            <div class="product-info">
                <div class="info-section">
                    <h4 style="color: #4a5568; margin-bottom: 15px; display: flex; align-items: center;">
                        📋 Informações Técnicas
                    </h4>
                    <div style="margin-left: 20px;">
                        <p style="margin: 8px 0;"><strong style="color: #4299e1;">Portaria:</strong> <span style="color: #7c3aed; margin-left: 10px;">→</span> Portaria Inmetro 148:2022</p>
                        <p style="margin: 8px 0;"><strong style="color: #4299e1;">Categoria:</strong> XXXX</p>
                        <p style="margin: 8px 0;"><strong style="color: #4299e1;">Capacidade:</strong> XXXX</p>
                        <p style="margin: 8px 0;"><strong style="color: #4299e1;">Tensão:</strong> XXXX</p>
                    </div>
                </div>
                
                <div class="normas-aplicaveis" style="margin-top: 25px;">
                    <h4 style="color: #4a5568; margin-bottom: 15px; display: flex; align-items: center;">
                        📖 Normas Aplicáveis <span style="color: #7c3aed; margin-left: 10px;">→</span>
                    </h4>
                    <div style="margin-left: 20px;">
                        <p style="margin: 5px 0; color: #2d3748;">XXXX</p>
                        <p style="margin: 5px 0; color: #2d3748;">XXXX</p>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Produto encontrado - mostrar informações específicas
        modalTitle.textContent = product.title;
        modalContent.innerHTML = `
            <div class="product-info">
                <div class="info-section">
                    <h4 style="color: #4a5568; margin-bottom: 15px; display: flex; align-items: center;">
                        📋 Informações Técnicas
                    </h4>
                    <div style="margin-left: 20px;">
                        <p style="margin: 8px 0;"><strong style="color: #4299e1;">Portaria:</strong> <span style="color: #7c3aed; margin-left: 10px;">→</span> Portaria Inmetro 148:2022</p>
                        <p style="margin: 8px 0;"><strong style="color: #4299e1;">Categoria:</strong> ${product.categoria}</p>
                        <p style="margin: 8px 0;"><strong style="color: #4299e1;">Capacidade:</strong> ${product.capacidade}</p>
                        <p style="margin: 8px 0;"><strong style="color: #4299e1;">Tensão:</strong> ${product.tensao}</p>
                    </div>
                </div>
                
                <div class="normas-aplicaveis" style="margin-top: 25px;">
                    <h4 style="color: #4a5568; margin-bottom: 15px; display: flex; align-items: center;">
                        📖 Normas Aplicáveis <span style="color: #7c3aed; margin-left: 10px;">→</span>
                    </h4>
                    <div style="margin-left: 20px;">
                        ${product.normas.map(norma => `<p style="margin: 5px 0; color: #2d3748;">${norma}</p>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Função para fechar modal
function closeProductModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Event listeners
backBtn.addEventListener('click', () => {
    window.history.back();
});

closeModal.addEventListener('click', closeProductModal);

// Fechar modal clicando fora
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeProductModal();
    }
});

// Fechar modal com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeProductModal();
    }
});

// Destacar texto pesquisado
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'f') {
        const searchInfo = document.querySelector('.search-info');
        if (searchInfo) {
            searchInfo.style.background = '#fff3cd';
            searchInfo.style.borderColor = '#ffc107';
            
            setTimeout(() => {
                searchInfo.style.background = '#e6f3ff';
                searchInfo.style.borderColor = '#4299e1';
            }, 2000);
        }
    }
});

// Função para destacar produtos encontrados
function highlightSearchResults() {
    const produtos = document.querySelectorAll('.produto-item');
    produtos.forEach(produto => {
        produto.addEventListener('mouseenter', () => {
            produto.style.fontWeight = '600';
        });
        
        produto.addEventListener('mouseleave', () => {
            produto.style.fontWeight = 'normal';
        });
    });
}

// Inicializar funcionalidades
document.addEventListener('DOMContentLoaded', () => {
    highlightSearchResults();
    
    // Adicionar efeito de carregamento suave
    const tables = document.querySelectorAll('.table-section');
    tables.forEach((table, index) => {
        table.style.opacity = '0';
        table.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            table.style.transition = 'all 0.6s ease';
            table.style.opacity = '1';
            table.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Log para desenvolvimento
console.log('🚀 Página de Produtos carregada - Portaria Inmetro 148:2022');
console.log('💡 Use Ctrl+F para buscar produtos específicos');
console.log('🔍 Clique nos produtos para ver informações de certificação');

