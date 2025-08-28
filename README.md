# Formulário de Cadastro com Validação e Cálculo de IR

Este projeto é um formulário de cadastro completo, feito em HTML, CSS e JavaScript, com validação de campos e cálculo automático do Imposto de Renda (IR) conforme regras brasileiras.

## Funcionalidades

- **Validação de campos**: Nome, CPF, Login, E-mail, Senha, Confirmação de Senha, Salário e Número de Dependentes.
- **Feedback visual**: Inputs válidos recebem borda verde, inválidos borda vermelha e mensagem de erro ao lado do campo.
- **Botão "olhinho"**: Permite mostrar/ocultar senha e confirmação de senha.
- **Formatação de moeda**: O campo salário e o IR calculado são exibidos no formato monetário brasileiro (R$).
- **Cálculo automático do IR**: O IR é calculado ao sair do campo dependentes ou salário, conforme as faixas de tributação.
- **Botão Limpar**: Reseta todos os campos, feedbacks e formatações.
- **UX aprimorada**: Foco automático no primeiro campo inválido ao tentar cadastrar.

## Estrutura de arquivos

```
Formulário de cadastro/
│
├── index.html
├── style.css
└── script/
    └── script.js
```

## Como usar

1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` em seu navegador.
3. Preencha os campos do formulário.
4. O IR será calculado automaticamente após preencher salário e dependentes.
5. Use o botão "Cadastrar" para validar e enviar o formulário.
6. Use o botão "Limpar" para resetar o formulário.

## Regras de validação

- **Nome Completo**: mínimo de 3 caracteres.
- **CPF**: formato `000.000.000-00`.
- **Login**: mínimo de 4 caracteres, letras, números, `.`, `_`, `-`.
- **E-mail**: formato válido.
- **Senha**: mínimo de 8 caracteres, pelo menos 1 letra e 1 dígito.
- **Confirmação de Senha**: igual à senha.
- **Salário**: valor maior que zero.
- **Dependentes**: inteiro maior ou igual a zero.

## Cálculo do IR

- Base de cálculo: `Salário - (R$ 200 × Número de Dependentes)`. Se negativo, usa 0.
- Faixas:
    - Até R$ 2.000: isento
    - R$ 2.000,01 até R$ 3.000: 7,5%
    - R$ 3.000,01 até R$ 4.500: 15%
    - R$ 4.500,01 até R$ 6.000: 22,5%
    - Acima de R$ 6.000: 27,5%

## Observações

- O campo salário aceita apenas números e é formatado como moeda automaticamente.
- O IR calculado é exibido no formato `R$ 0,00` se isento.
- O projeto não envia dados para nenhum backend, é apenas para fins didáticos.

---

**Desenvolvido por Breno