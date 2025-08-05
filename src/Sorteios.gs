// Sorteios.gs - Gerenciamento de sorteios

/**
 * Cria um novo sorteio
 */
function criarSorteio(nome, descricao, valor, dataInicio, dataFim) {
  const sheet = getSheet(SHEETS.SORTEIOS);
  const id = Utilities.getUuid();
  
  // Criar pasta no Drive para os comprovantes
  const pastaComprovantes = criarPastaSorteio(nome);
  
  // Adicionar sorteio
  sheet.appendRow([
    id,
    nome,
    descricao,
    valor,
    dataInicio,
    dataFim,
    'ATIVO',
    pastaComprovantes.getId()
  ]);
  
  SpreadsheetApp.flush();
  return id;
}

/**
 * Cria uma pasta no Drive para os comprovantes do sorteio
 */
function criarPastaSorteio(nomeSorteio) {
  const pastaPrincipal = DriveApp.getFolderById(DRIVE_FOLDER_ID);
  return pastaPrincipal.createFolder(`Sorteio - ${nomeSorteio}`);
}

/**
 * Lista todos os sorteios ativos
 */
function listarSorteiosAtivos() {
  const sheet = getSheet(SHEETS.SORTEIOS);
  const data = sheet.getDataRange().getValues();
  
  // Remove cabeçalho e filtra sorteios ativos
  return data
    .slice(1)
    .filter(row => row[6] === 'ATIVO')
    .map(row => ({
      id: row[0],
      nome: row[1],
      descricao: row[2],
      valor: row[3],
      dataInicio: row[4],
      dataFim: row[5],
      status: row[6]
    }));
}

/**
 * Atualiza o status de um sorteio
 */
function atualizarStatusSorteio(id, novoStatus) {
  const sheet = getSheet(SHEETS.SORTEIOS);
  const data = sheet.getDataRange().getValues();
  
  // Encontra a linha do sorteio
  const rowIndex = data.findIndex(row => row[0] === id);
  if (rowIndex === -1) return false;
  
  // Atualiza o status
  sheet.getRange(rowIndex + 1, 7).setValue(novoStatus);
  SpreadsheetApp.flush();
  
  return true;
}
