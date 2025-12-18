// Arquivo: teste/js/avaliacao.js

class FinalEvaluationSystem {
  constructor() {
    this.currentQuestionIndex = 0
    this.questions = []
    this.answers = []
    this.totalQuestions = 0 // Será definido ao carregar

    this.initializeEvaluation()
    this.initializeEventListeners()
  }

  initializeEvaluation() {
    const questionArea = document.getElementById("avaliacao-question-area")
    if (questionArea) questionArea.innerHTML = '<p style="text-align:center">Carregando avaliação...</p>'

    // Busca 50 perguntas aleatórias do modo 'avaliacao' (misturadas de todos os módulos)
    // Usa a variável global BACKEND_URL definida em main.js
    fetch(`${BACKEND_URL}/perguntas.php?modo=avaliacao`)
        .then(response => response.json())
        .then(data => {
            if (data.success && data.perguntas.length > 0) {
                this.questions = data.perguntas
                this.totalQuestions = this.questions.length
                this.answers = new Array(this.totalQuestions).fill(null)
                this.renderQuestions()
                this.updateProgressBar()
            } else {
                if(questionArea) questionArea.innerHTML = '<p style="text-align:center; color:red">Erro: Nenhuma pergunta encontrada no banco.</p>'
            }
        })
        .catch(error => {
            console.error("Erro ao carregar avaliação:", error)
            if(questionArea) questionArea.innerHTML = '<p style="text-align:center; color:red">Erro de conexão com o servidor.</p>'
        })
  }

  initializeEventListeners() {
    // O controle do botão "Próximo" / "Finalizar" é feito dinamicamente
    // pela função updateProgressBar().
    
    const prevBtn = document.getElementById("avaliacao-prev")
    if (prevBtn) prevBtn.addEventListener("click", () => this.previousQuestion())
  }

  renderQuestions() {
    const questionArea = document.getElementById("avaliacao-question-area")
    if (!questionArea || this.questions.length === 0) return

    const q = this.questions[this.currentQuestionIndex]
    
    questionArea.innerHTML = `
            <div class="question-item active">
                <div class="question-text">${this.currentQuestionIndex + 1}. ${q.pergunta}</div>
                <div class="question-options">
                    <label class="option ${this.answers[this.currentQuestionIndex] === "a" ? "selected" : ""}">
                        <input type="radio" name="question" value="a" ${this.answers[this.currentQuestionIndex] === "a" ? "checked" : ""} onchange="avaliacao.selectAnswer('a')">
                        ${q.alternativa_a}
                    </label>
                    <label class="option ${this.answers[this.currentQuestionIndex] === "b" ? "selected" : ""}">
                        <input type="radio" name="question" value="b" ${this.answers[this.currentQuestionIndex] === "b" ? "checked" : ""} onchange="avaliacao.selectAnswer('b')">
                        ${q.alternativa_b}
                    </label>
                    <label class="option ${this.answers[this.currentQuestionIndex] === "c" ? "selected" : ""}">
                        <input type="radio" name="question" value="c" ${this.answers[this.currentQuestionIndex] === "c" ? "checked" : ""} onchange="avaliacao.selectAnswer('c')">
                        ${q.alternativa_c}
                    </label>
                    <label class="option ${this.answers[this.currentQuestionIndex] === "d" ? "selected" : ""}">
                        <input type="radio" name="question" value="d" ${this.answers[this.currentQuestionIndex] === "d" ? "checked" : ""} onchange="avaliacao.selectAnswer('d')">
                        ${q.alternativa_d}
                    </label>
                </div>
            </div>
        `

    this.updateProgressBar()
  }

  selectAnswer(answer) {
    this.answers[this.currentQuestionIndex] = answer
    // Opcional: Atualizar a visualização imediatamente para mostrar seleção
    this.renderQuestions(); 
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.totalQuestions - 1) {
      this.currentQuestionIndex++
      this.renderQuestions()
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--
      this.renderQuestions()
    }
  }

  updateProgressBar() {
    if(this.totalQuestions === 0) return;

    const progress = Math.round(((this.currentQuestionIndex + 1) / this.totalQuestions) * 100)
    const progressBar = document.getElementById("avaliacao-progress")
    if (progressBar) progressBar.style.width = `${progress}%`

    const counter = document.getElementById("avaliacao-counter")
    if (counter) counter.textContent = `${this.currentQuestionIndex + 1}/${this.totalQuestions}`

    const prevBtn = document.getElementById("avaliacao-prev")
    if (prevBtn) prevBtn.disabled = this.currentQuestionIndex === 0

    // LÓGICA DINÂMICA DO BOTÃO
    const submitBtn = document.getElementById("avaliacao-submit")
    if (submitBtn) {
      // Remove event listeners antigos clonando o nó (maneira rápida de limpar eventos anônimos)
      const newBtn = submitBtn.cloneNode(true);
      submitBtn.parentNode.replaceChild(newBtn, submitBtn);

      if (this.currentQuestionIndex === this.totalQuestions - 1) {
        newBtn.textContent = "Finalizar Avaliação"
        newBtn.addEventListener("click", () => this.submitEvaluation())
      } else {
        newBtn.textContent = "Próximo →"
        newBtn.addEventListener("click", () => this.nextQuestion())
      }
    }
  }

  submitEvaluation() {
    // Verifica se respondeu tudo (opcional, pode permitir enviar incompleto ou alertar)
    /*
    if (this.answers.includes(null)) {
        if(!confirm("Existem perguntas não respondidas. Deseja finalizar mesmo assim?")) return;
    }
    */

    const score = this.calculateScore()
    const percentage = Math.round((score / this.totalQuestions) * 100)

    const modal = document.getElementById("avaliacao-result-modal")
    if (!modal) return

    const resultIcon = document.getElementById("result-icon")
    const resultTitle = document.getElementById("result-title")
    const resultScore = document.getElementById("result-score")
    const resultCorrect = document.getElementById("result-correct")
    const resultMessage = document.getElementById("result-message")
    const resultRetry = document.getElementById("result-retry")

    const approved = percentage >= 70

    resultIcon.textContent = approved ? "🎉" : "😢"
    resultTitle.textContent = approved ? "Parabéns!" : "Tente Novamente"
    resultScore.textContent = percentage
    resultCorrect.textContent = score

    if (approved) {
      resultMessage.innerHTML = `
                <p>Você foi aprovado com sucesso!</p>
                <p>Sua certificação foi gerada e salva no banco de dados.</p>
            `
      resultRetry.style.display = "none"

      // Salvar progresso e certificado via gamification.js
      if (window.gamification) {
          window.gamification.completeFinalEvaluation(percentage);
      }

    } else {
      resultMessage.innerHTML = `
                <p>Você precisa de 70% para ser aprovado.</p>
                <p>Você obteve ${percentage}%. Estude mais e tente novamente!</p>
            `
      resultRetry.style.display = "block"
      resultRetry.onclick = () => {
        location.reload()
      }
    }

    modal.classList.add("active")
    modal.style.display = "flex" // Garante que o display mude para flex
  }

  calculateScore() {
    return this.answers.reduce((correct, answer, index) => {
      // Compara a resposta do usuário com a resposta correta vinda do banco
      // A pergunta do banco tem a propriedade 'correta' (ex: 'a', 'b')
      return correct + (answer === this.questions[index].correta ? 1 : 0)
    }, 0)
  }
}

// Inicializa o sistema
// Verifica se estamos na página correta antes de instanciar
if (document.getElementById("avaliacao-question-area")) {
    window.avaliacao = new FinalEvaluationSystem()
}
