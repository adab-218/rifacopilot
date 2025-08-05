# Sistema de Rifas Digital

Sistema de rifas digital integrado com Google Sheets e Google Drive, desenvolvido com Google Apps Script.

## Características Principais

- Backend em Google Apps Script
- Frontend em HTML responsivo
- Integração com Google Sheets e Google Drive
- Sistema de autenticação
- Gestão de sorteios, prêmios, departamentos e revendedores
- Sistema de pagamento via PIX com upload de comprovantes

## Configuração

### IDs do Projeto
- ID da Planilha: `1aCohD3unn8YO3Lf29F7FBpzldT-jbFoW6mNFk5H5pAM`
- ID do Projeto Apps Script: `1zy1HeFKNpdhlAvKu-9x4FTzhtyikHXvs803sRvWlPiSnIm5yUDiMqB6z`
- ID da Pasta Drive (Comprovantes): `17XHiVuwSGxL7Kbzge4HrZezEZnVb_E3y`

## Instalação

1. Clone este repositório
2. Instale o clasp globalmente: `npm install -g @google/clasp`
3. Faça login no Google: `clasp login`
4. Clone o projeto: `clasp clone "1zy1HeFKNpdhlAvKu-9x4FTzhtyikHXvs803sRvWlPiSnIm5yUDiMqB6z"`
5. Instale as dependências: `npm install`

## Desenvolvimento

- Use `clasp push` para enviar alterações para o Apps Script
- Use `clasp pull` para atualizar o código local com mudanças do Apps Script

## Estrutura do Projeto

```
/
├── src/
│   ├── Database.gs
│   ├── Sorteios.gs
│   ├── Vendas.gs
│   ├── Utils.gs
│   ├── index.html
│   ├── admin.html
│   └── main.css
└── docs/
    ├── VERSOES.md
    └── DESCRICAO.md
```
