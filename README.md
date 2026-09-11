# Focus Macro Dashboard

Dashboard inicial para acompanhar os boletins semanais do Focus e transformar os dados em sinais de decisão macro e alocação.

## Estrutura entregue

- Histórico do Boletim Focus (com links para PDFs semanais).
- Leitura macro com tabela de consenso e insights automáticos.
- Motor inicial de asset allocation estilo endowment.
- Regras de tactical rebalancing.
- Framework de decisão para uso recorrente em comitê.

## Como rodar

Basta abrir `index.html` no navegador.

## Próximos passos recomendados

1. Automatizar coleta da página oficial: https://www.bcb.gov.br/publicacoes/focus
2. Adicionar pipeline de extração do PDF (OCR/tabelas) para séries históricas.
3. Persistir histórico em banco (SQLite/Postgres) e criar API.
4. Evoluir o motor de alocação para um modelo parametrizado com backtesting.
