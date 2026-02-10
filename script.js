// 1. Simulação de dados (O seu "Banco de Dados")
const dadosCampanhas = [
    { nome: "Black Friday 2024", cliques: 1250, custo: 500.00, status: "Ativa" },
    { nome: "Promoção de Verão", cliques: 850, custo: 320.00, status: "Pausada" },
    { nome: "Lançamento Produto X", cliques: 2100, custo: 1200.00, status: "Ativa" },
    { nome: "Instagram Stories Ads", cliques: 450, custo: 150.00, status: "Pausada" },
    { nome: "Google Search - Institucional", cliques: 3200, custo: 2500.00, status: "Ativa" }
];

// 2. Seleção de Elementos do HTML
const tabela = document.getElementById('tabela-corpo');
const displayCliques = document.getElementById('total-cliques');
const displayCusto = document.getElementById('total-investido');
const displayCTR = document.getElementById('ctr-medio');

// 3. Função para renderizar (desenhar) a tabela e os cálculos
function atualizarDashboard(filtro = 'Todas') {
    // Limpar a tabela antes de começar
    tabela.innerHTML = "";
    
    let somaCliques = 0;
    let somaCusto = 0;

    // Filtrar os dados conforme a escolha do usuário
    const campanhasFiltradas = dadosCampanhas.filter(camp => 
        filtro === 'Todas' ? true : camp.status === filtro
    );

    // Percorrer os dados filtrados
    campanhasFiltradas.forEach(campanha => {
        // Acumular valores para os cards (apenas das campanhas visíveis)
        somaCliques += campanha.cliques;
        somaCusto += campanha.custo;

        // Criar a linha da tabela com cores dinâmicas no Status
        const corStatus = campanha.status === 'Ativa' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700';
        
        const linha = `
            <tr class="border-b hover:bg-gray-50 transition">
                <td class="p-4 font-medium text-gray-800">${campanha.nome}</td>
                <td class="p-4 text-gray-600">${campanha.cliques.toLocaleString()}</td>
                <td class="p-4 text-gray-600">R$ ${campanha.custo.toFixed(2).replace('.', ',')}</td>
                <td class="p-4">
                    <span class="px-3 py-1 rounded-full text-xs font-bold ${corStatus}">
                        ${campanha.status}
                    </span>
                </td>
            </tr>
        `;
        tabela.innerHTML += linha;
    });

    // 4. Atualizar os Cards de Métricas no Topo
    displayCliques.innerText = somaCliques.toLocaleString();
    displayCusto.innerText = `R$ ${somaCusto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    
    // Cálculo extra: CTR Simulado (Cliques / 1000 impressões fictícias)
    const ctrFake = (somaCliques / 1000).toFixed(2);
    displayCTR.innerText = `${ctrFake}%`;
}

// 5. Função de Filtro que os botões do HTML chamam
function filtrar(status) {
    atualizarDashboard(status);
}

// Inicializar o Dashboard ao carregar a página
atualizarDashboard();