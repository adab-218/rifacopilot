# Descrição do Sistema

## Visão Geral
Sistema de rifas digital desenvolvido para gerenciar sorteios de forma eficiente e segura, utilizando Google Apps Script como backend e uma interface web responsiva.

## Funcionalidades

### Gestão de Sorteios
- Cadastro de novos sorteios
- Configuração de prêmios
- Definição de percentuais (prêmio, comissão, departamento, templo)
- Status do sorteio (ativo, em andamento, finalizado)

### Vendas
- Seleção visual de números
- Registro de compradores
- Upload de comprovantes
- Status de pagamento (pendente, aguardando confirmação, confirmado)

### Administração
- Painel de controle
- Gestão de departamentos
- Gestão de revendedores
- Confirmação de pagamentos
- Relatórios de vendas

### Segurança
- Autenticação de usuários
- Níveis de acesso
- Backup automático de dados
- Logs de atividades

## Banco de Dados (Google Sheets)

### Estrutura das Planilhas
1. Configurações
   - Dados gerais do sistema
   - Percentuais padrão

2. Sorteios
   - ID do sorteio
   - Nome
   - Descrição
   - Valor do número
   - Data início/fim
   - Status

3. Vendas
   - ID da venda
   - ID do sorteio
   - Número escolhido
   - Dados do comprador
   - Status do pagamento
   - ID do comprovante

4. Departamentos
   - ID do departamento
   - Nome
   - Percentual
   - Responsável

5. Revendedores
   - ID do revendedor
   - Nome
   - Contato
   - Percentual de comissão

## Regras de Negócio

### Percentuais
- Total deve somar 100%
- Divisão entre: prêmio, comissão, departamento e templo

### Status de Números
1. Disponível
2. Pendente (reservado)
3. Aguardando confirmação
4. Vendido

### Validações
- Verificação de dados na planilha
- Tratamento de erros
- Formatação de dados
