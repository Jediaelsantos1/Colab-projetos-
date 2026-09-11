const focusPublications = 'https://www.bcb.gov.br/publicacoes/focus';
const knownBulletins = [
  { date: '2026-04-24', pdf: 'https://www.bcb.gov.br/content/focus/focus/R20260424.pdf' },
  { date: '2026-04-17', pdf: 'https://www.bcb.gov.br/content/focus/focus/R20260417.pdf' },
  { date: '2026-04-10', pdf: 'https://www.bcb.gov.br/content/focus/focus/R20260410.pdf' },
  { date: '2026-04-03', pdf: 'https://www.bcb.gov.br/content/focus/focus/R20260403.pdf' }
];

function renderBulletins() {
  const list = document.getElementById('bulletinList');
  list.innerHTML = '';
  knownBulletins.forEach((b) => {
    const li = document.createElement('li');
    const d = new Date(`${b.date}T00:00:00`);
    li.innerHTML = `<strong>${d.toLocaleDateString('pt-BR')}</strong> · <a href="${b.pdf}" target="_blank">PDF</a>`;
    list.appendChild(li);
  });
}

function renderMacro() {
  const macroRows = [
    { indicador: 'IPCA (%)', y1: 4.10, y2: 3.90, trend: '↘ desinflação' },
    { indicador: 'Selic fim período (%)', y1: 11.00, y2: 9.75, trend: '↘ afrouxamento' },
    { indicador: 'PIB (%)', y1: 2.00, y2: 2.10, trend: '→ estável' },
    { indicador: 'Câmbio (R$/US$)', y1: 5.30, y2: 5.35, trend: '↗ leve pressão' }
  ];

  const tbody = document.getElementById('macroTable');
  tbody.innerHTML = macroRows
    .map((r) => `<tr><td>${r.indicador}</td><td>${r.y1.toFixed(2)}</td><td>${r.y2.toFixed(2)}</td><td>${r.trend}</td></tr>`)
    .join('');

  const insights = [
    'Inflação converge gradualmente, permitindo alongar duration de forma seletiva.',
    'Juros em queda favorecem crédito high grade e renda variável doméstica.',
    'PIB estável reduz necessidade de underweight em risco Brasil.',
    'Câmbio ainda pede hedge parcial para ativos offshore.'
  ];
  document.getElementById('insightsList').innerHTML = insights.map((x) => `<li>${x}</li>`).join('');

  const strategic = [
    ['Renda fixa pós', '30%', '35%', 'Proteção em cenário de juros reais ainda altos'],
    ['Renda fixa pré/inflação', '25%', '28%', 'Captura fechamento de curva com disciplina'],
    ['Renda variável BR', '20%', '18%', 'Manter exposição com viés quality'],
    ['Internacional', '15%', '12%', 'Hedge parcial de moeda'],
    ['Alternativos/caixa', '10%', '7%', 'Reserva para oportunidades táticas']
  ];

  document.getElementById('allocationTable').innerHTML = strategic
    .map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`)
    .join('');

  document.getElementById('rebalanceSignal').textContent =
    'Sinal atual: Neutro para risco, com inclinação defensiva leve até confirmação de queda mais forte da inflação implícita.';
}

function setLastUpdate() {
  document.getElementById('lastUpdate').textContent = `Última atualização: ${new Date().toLocaleString('pt-BR')}`;
}

async function refreshData() {
  setLastUpdate();
  renderBulletins();
  renderMacro();
}

document.getElementById('refreshBtn').addEventListener('click', refreshData);
refreshData();

console.info(`Fonte de referência: ${focusPublications}`);
