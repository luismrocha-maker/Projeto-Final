# Projeto-Final

# Nilson Bank - Controle Financeiro Pessoal

Aplicação web front-end desenvolvida como projeto da disciplina de Desenvolvimento Web. O objetivo é ajudar no controle de finanças pessoais do dia a dia, permitindo registrar entradas e saídas e acompanhar o saldo disponível em tempo real.

## Problema e Solução

- **Problema:** Muitas pessoas perdem o controle dos gastos mensais por anotarem em papéis soltos ou dependerem apenas da memória, não sabendo ao certo quanto ainda têm disponível.
- **Solução:** Uma interface simples e responsiva onde o usuário cadastra suas receitas e despesas, visualiza os totais atualizados na hora e filtra o histórico de movimentações. Os dados ficam salvos no próprio navegador, sem precisar de cadastro ou banco de dados externo.

## Funcionalidades

- Cadastro de movimentações financeiras (descrição, valor e tipo: entrada ou saída).
- Validação de formulário para impedir campos vazios ou valores inválidos.
- Cálculo automático de total de entradas, total de saídas e saldo atual (com destaque em vermelho caso fique negativo).
- Filtro no histórico para exibir todas as movimentações, apenas entradas ou apenas saídas.
- Exclusão de registros individuais.
- Armazenamento local utilizando `localStorage` para manter os dados salvos ao recarregar ou fechar a página.
- Layout responsivo adaptado para computador e celular.

- Obrigado por ler Professor.
