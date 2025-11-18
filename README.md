<img width="1198" height="754" alt="image" src="https://github.com/user-attachments/assets/22ca83c1-ee29-4b7b-b134-2e5a82a4f63e" />

Calculadora de IMC (BMI Calculator)
Este é um projeto simples de uma calculadora de Índice de Massa Corporal (IMC), desenvolvida com HTML, CSS e JavaScript puro.

🚀 Funcionalidades
Cálculo de IMC: O usuário insere o peso e a altura e o sistema calcula o IMC.

Validação de Entrada: Verifica se os campos de peso e altura foram preenchidos com valores válidos (números).

Classificação do IMC: Apresenta a categoria do IMC (Ex: Peso normal, Sobrepeso, Obesidade, etc.).

Feedback Visual: O resultado é exibido em uma caixa com cor de fundo verde para resultados válidos e vermelho para entradas inválidas.

📂 Estrutura do Projeto
O projeto é composto pelos seguintes arquivos:

.
├── assets/
│   ├── css/
│   │   └── style.css  # Estilos para a aplicação (CSS)
│   └── js/
│       └── main.js    # Lógica da aplicação (JavaScript)
└── index.html         # Estrutura principal da página (HTML)
🛠️ Tecnologias Utilizadas
HTML5: Para a estrutura e marcação da página.

CSS3: Para a estilização visual (responsividade básica e cores).

JavaScript (ES6+): Para a lógica de cálculo, validação e manipulação do DOM.

💻 Como Executar
Clone ou baixe este repositório.

Abra o arquivo index.html no seu navegador de preferência.

Alternativamente, você pode usar uma extensão de servidor local (como "Live Server" no VS Code) para visualizar o projeto.

🔍 Visão Geral dos Arquivos
index.html
Contém a estrutura da página, o formulário de entrada para peso e altura, e um botão de submissão. Inclui os links para o arquivo de estilo (style.css) e o script principal (main.js).

style.css
Define a aparência da calculadora, incluindo o layout, fontes e as classes de cor (.valid e .invalid) para os resultados.

main.js
Contém toda a lógica da aplicação:

Tratamento de Eventos: Ouve a submissão do formulário.

getImc(weight, height): Calcula o IMC.

getImcCategory(imc): Determina a classificação do IMC (Abaixo do peso, Peso normal, etc.).

setResult(message, isValid): Atualiza a área de resultado no HTML, aplicando a classe CSS correta.

Exemplo de Uso
Insira o Peso (em kg) e a Altura (em metros).

Clique em "Enviar".

O resultado será exibido abaixo do botão.

Exemplo de Entrada:

Peso: 80

Altura: 1.80

Exemplo de Saída (Válida):

Seu IMC é 24.69 (Peso normal). (com fundo verde)

Exemplo de Saída (Inválida):

Peso inválido (com fundo vermelho)

🌟 Próximos Passos (Sugestões de Melhoria)
Unidades: Adicionar a opção de usar unidades imperiais (libras e polegadas).

Tabela de Classificação: Incluir uma tabela visível com os intervalos de IMC e suas categorias.

Validação de Números: Melhorar a validação para aceitar apenas números (incluindo decimais com ponto ou vírgula).
