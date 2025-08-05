// Vendas.gs - Gerenciamento de vendas e pagamentos

/**
 * Reserva um número para compra
 */
function reservarNumero(idSorteio, numero, nomeComprador, whatsapp) {
  const sheet = getSheet(SHEETS.VENDAS);
  const id = Utilities.getUuid();
  
  // Verificar se número já está vendido
  if (verificarNumeroVendido(idSorteio, numero)) {
    throw new Error('Número já está vendido ou reservado');
  }
  
  // Adicionar venda
  sheet.appendRow([
    id,
    idSorteio,
    numero,
    nomeComprador,
    whatsapp,
    'PENDENTE',
    '',
    new Date()
  ]);
  
  SpreadsheetApp.flush();
  return id;
}

/**
 * Verifica se um número já está vendido
 */
function verificarNumeroVendido(idSorteio, numero) {
  const sheet = getSheet(SHEETS.VENDAS);
  const data = sheet.getDataRange().getValues();
  
  return data
    .slice(1)
    .some(row => 
      row[1] === idSorteio && 
      row[2] === numero && 
      ['PENDENTE', 'AGUARDANDO_CONFIRMACAO', 'VENDIDO'].includes(row[5])
    );
}

/**
 * Registra um comprovante de pagamento
 */
function registrarComprovante(idVenda, arquivo) {
  const sheet = getSheet(SHEETS.VENDAS);
  const data = sheet.getDataRange().getValues();
  
  // Encontra a venda
  const rowIndex = data.findIndex(row => row[0] === idVenda);
  if (rowIndex === -1) return false;
  
  const idSorteio = data[rowIndex][1];
  const sorteio = buscarSorteio(idSorteio);
  if (!sorteio) return false;
  
  // Salva o comprovante no Drive
  const pasta = DriveApp.getFolderById(sorteio.pastaComprovantes);
  const comprovante = pasta.createFile(arquivo);
  
  // Atualiza status da venda
  sheet.getRange(rowIndex + 1, 6).setValue('AGUARDANDO_CONFIRMACAO');
  sheet.getRange(rowIndex + 1, 7).setValue(comprovante.getId());
  SpreadsheetApp.flush();
  
  return true;
}

/**
 * Busca dados de um sorteio
 */
function buscarSorteio(id) {
  const sheet = getSheet(SHEETS.SORTEIOS);
  const data = sheet.getDataRange().getValues();
  
  const row = data.find(row => row[0] === id);
  if (!row) return null;
  
  return {
    id: row[0],
    nome: row[1],
    descricao: row[2],
    valor: row[3],
    dataInicio: row[4],
    dataFim: row[5],
    status: row[6],
    pastaComprovantes: row[7]
  };
}

/**
 * Confirma um pagamento
 */
function confirmarPagamento(idVenda) {
  const sheet = getSheet(SHEETS.VENDAS);
  const data = sheet.getDataRange().getValues();
  
  // Encontra a venda
  const rowIndex = data.findIndex(row => row[0] === idVenda);
  if (rowIndex === -1) return false;
  
  // Atualiza status
  sheet.getRange(rowIndex + 1, 6).setValue('VENDIDO');
  SpreadsheetApp.flush();
  
  return true;
}

/**
 * Rejeita um pagamento
 */
function rejeitarPagamento(idVenda) {
  const sheet = getSheet(SHEETS.VENDAS);
  const data = sheet.getDataRange().getValues();
  
  // Encontra a venda
  const rowIndex = data.findIndex(row => row[0] === idVenda);
  if (rowIndex === -1) return false;
  
  // Atualiza status
  sheet.getRange(rowIndex + 1, 6).setValue('REJEITADO');
  SpreadsheetApp.flush();
  
  return true;
}
