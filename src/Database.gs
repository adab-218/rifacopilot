// Database.gs - Gerenciamento do banco de dados

const SPREADSHEET_ID = '1aCohD3unn8YO3Lf29F7FBpzldT-jbFoW6mNFk5H5pAM';
const DRIVE_FOLDER_ID = '17XHiVuwSGxL7Kbzge4HrZezEZnVb_E3y';

// Nomes das planilhas
const SHEETS = {
  CONFIG: 'Configurações',
  SORTEIOS: 'Sorteios',
  VENDAS: 'Vendas',
  DEPARTAMENTOS: 'Departamentos',
  REVENDEDORES: 'Revendedores'
};

/**
 * Inicializa a estrutura do banco de dados
 */
function initializeDatabase() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  
  // Criar planilhas se não existirem
  Object.values(SHEETS).forEach(sheetName => {
    if (!ss.getSheetByName(sheetName)) {
      createSheet(ss, sheetName);
    }
  });
  
  // Força atualização
  SpreadsheetApp.flush();
}

/**
 * Cria uma nova planilha com a estrutura adequada
 */
function createSheet(ss, sheetName) {
  const sheet = ss.insertSheet(sheetName);
  
  switch(sheetName) {
    case SHEETS.CONFIG:
      sheet.getRange('A1:B1').setValues([['Configuração', 'Valor']]);
      break;
      
    case SHEETS.SORTEIOS:
      sheet.getRange('A1:H1').setValues([['ID', 'Nome', 'Descrição', 'Valor', 'Data Início', 'Data Fim', 'Status', 'Pasta Drive']]);
      break;
      
    case SHEETS.VENDAS:
      sheet.getRange('A1:H1').setValues([['ID', 'ID Sorteio', 'Número', 'Nome Comprador', 'WhatsApp', 'Status', 'ID Comprovante', 'Data']]);
      break;
      
    case SHEETS.DEPARTAMENTOS:
      sheet.getRange('A1:D1').setValues([['ID', 'Nome', 'Percentual', 'Responsável']]);
      break;
      
    case SHEETS.REVENDEDORES:
      sheet.getRange('A1:D1').setValues([['ID', 'Nome', 'Contato', 'Percentual']]);
      break;
  }
  
  // Formatar cabeçalho
  sheet.getRange('1:1').setFontWeight('bold');
  sheet.setFrozenRows(1);
}

/**
 * Retorna uma planilha específica
 */
function getSheet(sheetName) {
  return SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(sheetName);
}
