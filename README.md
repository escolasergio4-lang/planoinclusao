# 🎯 Planeja Inclusão
> **Planejamento Educacional Individualizado (PEI) com Base Legal e Neurociência.**

![Status](https://img.shields.io/badge/Status-Funcional-brightgreen) ![Tech](https://img.shields.io/badge/Tech-HTML%20%2B%20JS%20%2B%20Tailwind-blue) ![Legal](https://img.shields.io/badge/Base-Lei%2012.764%20%2F%2014.254-yellow)

O **Planeja Inclusão** é uma ferramenta web (PWA) desenvolvida para auxiliar professores da educação básica a criar adaptações curriculares robustas e planos de ensino individualizados (PEI) para alunos com **TEA, TDAH, Dislexia e Deficiência Intelectual**.

Ao contrário de geradores comuns, este app não "alucina": ele constrói um **Prompt Estruturado (Comando)** blindado juridicamente, que obriga a Inteligência Artificial (ChatGPT, Gemini, Claude) a seguir as leis brasileiras de inclusão.

---

## 🧠 A Lógica "Blindada" (Como funciona?)

Muitos professores usam IA para planejar aulas, mas recebem respostas genéricas. O **Planeja Inclusão** resolve isso através da **Injeção de Contexto**:

1.  **O Professor preenche os dados:** Diagnóstico, idade, nível de leitura e recursos da aula (vídeo, livro, lousa).
2.  **O Algoritmo cruza as informações:**
    * *Se o aluno tem TDAH* → O código injeta a **Lei 14.254** e estratégias de Funções Executivas.
    * *Se o aluno tem 14 anos mas não lê* → O código injeta a regra de **Anti-Infantilização**.
    * *Se a aula é de vídeo* → O código injeta a estratégia de **Legendas e Pausas**.
3.  **Resultado:** O app gera um "Super Prompt". O professor copia esse texto, cola na sua IA preferida, e recebe um plano de aula cirúrgico e adaptado.

---

## ✨ Funcionalidades Principais

* **🛡️ Base Legal Automática:** Cita automaticamente a Lei Berenice Piana (TEA) e a Lei 14.254 (TDAH/Dislexia) para justificar as adaptações pedagógicas.
* **🚫 Trava de Anti-Infantilização:** Detecta se a idade do aluno é incompatível com materiais infantis, garantindo a dignidade do adolescente (mesmo que não alfabetizado).
* **📖 Nível de Leitura Granular:** Adapta a atividade diferentemente para alunos Pré-Silábicos, Silábicos ou Fluentes.
* **🔌 Adaptação de Recurso:** Gera estratégias específicas dependendo se a aula usa Lousa, Livro Didático, Vídeo ou Slides.
* **📱 PWA (Offline):** Pode ser instalado no celular e funciona sem internet (após o primeiro acesso).

---

## 🚀 Como Usar

1.  **Acesse o App:** Abra o arquivo `index.html` no navegador.
2.  **Identificação:** Preencha os dados da escola, turma e disciplina.
3.  **Perfil do Aluno:**
    * Informe a **Idade Real** (crucial para o design da atividade).
    * Selecione o **Nível de Leitura**.
    * Marque os **Diagnósticos** (pode ser mais de um).
4.  **Recursos:** Marque o que você vai usar na aula (ex: "Exposição Oral" e "Lousa").
5.  **Gerar:** Clique em "Gerar PEI Detalhado".
6.  **Copiar e Colar:** Copie o texto gerado e cole no ChatGPT, Gemini ou Claude.

---

## 📚 Bibliografia e Fundamentação Teórica

Este projeto não é apenas código; é pedagogia aplicada. Todo o algoritmo foi construído com base nos seguintes documentos e conceitos:

### ⚖️ Marcos Legais
* **Lei nº 12.764/2012 (Lei Berenice Piana):** Institui a Política Nacional de Proteção dos Direitos da Pessoa com Transtorno do Espectro Autista. Garante a adaptação de material e estratégias como direito inalienável.
* **Lei nº 14.254/2021:** Dispõe sobre o acompanhamento integral para educandos com dislexia ou TDAH ou outro transtorno de aprendizagem.
* **LDB (Lei de Diretrizes e Bases - Lei 9.394/96):** Art. 59, assegura currículos, métodos, técnicas, recursos educativos e organização específica.
* **BNCC (Base Nacional Comum Curricular):** Competências gerais que valorizam a diversidade e a equidade no ensino.

### 🧠 Neurociência e Pedagogia
* **Desenho Universal para Aprendizagem (DUA):** Estrutura que prevê múltiplos meios de representação, ação e engajamento.
* **Funções Executivas (Diamond, A.):** Conceitos de memória de trabalho, controle inibitório e flexibilidade cognitiva aplicados à adaptação para TDAH.
* **Teoria da Coerência Central (Frith, U.):** Entendimento sobre o processamento de detalhes vs. todo no Autismo.
* **Psicogênese da Língua Escrita (Emília Ferreiro):** Classificação dos níveis de leitura (Pré-silábico, Silábico, Alfabético).

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 Semântico:** Estrutura acessível.
* **Tailwind CSS (via CDN):** Design moderno, responsivo e limpo.
* **Vanilla JavaScript:** Lógica leve, sem frameworks pesados, rodando 100% no navegador do usuário (Privacidade Total).
* **FontAwesome:** Ícones intuitivos.

---

## 📥 Instalação (Local)

Para rodar este projeto no seu computador (Linux/Windows/Mac):

1.  Baixe a pasta do projeto.
2.  Certifique-se de que os arquivos `index.html`, `manifest.json` e `sw.js` estão na mesma pasta.
3.  Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Firefox, Brave).

> **Nota:** Para que o botão "Instalar App" funcione no PC, recomenda-se rodar um servidor local simples. No terminal do Linux, navegue até a pasta e digite:
> ```bash
> python3 -m http.server
> ```

---

**Desenvolvido com foco na Educação Pública Brasileira.** 🇧🇷
*Por Sérgio - Professor e Desenvolvedor.*
