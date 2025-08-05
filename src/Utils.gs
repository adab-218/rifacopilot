// Utils.gs - Funções utilitárias

/**
 * Valida se o total de percentuais soma 100%
 */
function validarPercentuais(premio, comissao, departamento, templo) {
  const total = premio + comissao + departamento + templo;
  return Math.abs(total - 100) < 0.01; // Considera pequenas diferenças de arredondamento
}

/**
 * Formata um número como moeda (R$)
 */
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

/**
 * Formata uma data para exibição
 */
function formatarData(data) {
  return Utilities.formatDate(data, 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss');
}

/**
 * Gera um array de números disponíveis para um sorteio
 */
function listarNumerosDisponiveis(idSorteio, total) {
  const sheet = getSheet(SHEETS.VENDAS);
  const data = sheet.getDataRange().getValues();
  
  // Pega números já vendidos ou reservados
  const numerosOcupados = data
    .slice(1)
    .filter(row => 
      row[1] === idSorteio && 
      ['PENDENTE', 'AGUARDANDO_CONFIRMACAO', 'VENDIDO'].includes(row[5])
    )
    .map(row => row[2]);
  
  // Gera array com números disponíveis
  const disponiveis = [];
  for (let i = 1; i <= total; i++) {
    if (!numerosOcupados.includes(i)) {
      disponiveis.push(i);
    }
  }
  
  return disponiveis;
}

/**
 * Verifica se uma string está vazia ou é undefined/null
 */
function isEmpty(str) {
  return !str || str.toString().trim().length === 0;
}

/**
 * Sanitiza uma string para evitar injeção de código
 */
function sanitizeString(str) {
  if (isEmpty(str)) return '';
  return str.toString()
    .replace(/[<>]/g, '') // Remove tags HTML
    .trim();
}
