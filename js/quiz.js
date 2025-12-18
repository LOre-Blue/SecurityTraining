// Arquivo: teste/js/quiz.js

class QuizSystem {
  constructor(manualModuleId, backendUrl) {
    this.currentQuestionIndex = 0
    this.questions = []
    this.answers = []
    
    // Configurações e Logs
    this.moduleId = manualModuleId || "modulo1";
    
    // Remove barra final se existir para padronizar
    this.backendUrl = (backendUrl || "backend").replace(/\/$/, ""); 

    console.log(`[QuizSystem] Iniciado. Módulo: ${this.moduleId}, Backend: ${this.backendUrl}`);

    this.initializeQuiz()
    this.initializeEventListeners()
  }

  initializeQuiz() {
    const questionArea = document.getElementById("quiz-question-area")
    const counter = document.getElementById("quiz-counter")
    
    if (!questionArea) {
        console.warn("[QuizSystem] Área de perguntas não encontrada no DOM.");
        return; 
    }

    questionArea.innerHTML = '<div class="loading-spinner"></div><p style="text-align:center;">Carregando perguntas...</p>'

    // Adiciona timestamp para evitar cache do navegador
    const endpoint = `${this.backendUrl}/perguntas.php?modulo=${this.moduleId}&_t=${new Date().getTime()}`;
    
    console.log(`[QuizSystem] Buscando perguntas em: ${endpoint}`);

    fetch(endpoint)
        .then(response => {
            if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
            return response.text(); // Pega como texto primeiro para debug
        })
        .then(text => {
            try {
                return JSON.parse(text);
            } catch (e) {
                console.error("[QuizSystem] Erro ao analisar JSON:", text);
                throw new Error("Resposta inválida do servidor (não é JSON).");
            }
        })
        .then(data => {
            if (data.success && data.perguntas && data.perguntas.length > 0) {
                console.log(`[QuizSystem] ${data.perguntas.length} perguntas carregadas.`);
                this.questions = data.perguntas
                this.answers = new Array(this.questions.length).fill(null)
                this.renderQuestions()
                this.updateProgressBar()
            } else {
                console.warn("[QuizSystem] Retorno vazio ou erro:", data);
                questionArea.innerHTML = `<p style="text-align:center; padding: 20px;">
                    ⚠️ Nenhuma pergunta encontrada para <strong>${this.moduleId}</strong>.<br>
                    <small>Erro: ${data.error || "Retorno vazio do banco de dados."}</small>
                </p>`
                if(counter) counter.textContent = "0/0";
            }
        })
        .catch(error => {
            console.error("[QuizSystem] Falha crítica:", error)
            questionArea.innerHTML = `<p style="text-align:center; color:red; padding: 20px;">
                ❌ Erro de conexão com o Quiz.<br>
                <small>${error.message}</small>
            </p>`
        })
  }

  // ... (Mantenha o restante dos métodos: initializeEventListeners, renderQuestions, renderOption, etc. inalterados) ...
  
  initializeEventListeners() {
    const prevBtn = document.getElementById("quiz-prev");
    if (prevBtn) {
        const newPrev = prevBtn.cloneNode(true);
        prevBtn.parentNode.replaceChild(newPrev, prevBtn);
        newPrev.addEventListener("click", () => this.previousQuestion());
        newPrev.disabled = true; 
    }
  }

  renderQuestions() {
    const questionArea = document.getElementById("quiz-question-area")
    if (!questionArea) return

    if (!this.questions[this.currentQuestionIndex]) return;

    questionArea.innerHTML = this.questions
      .map((q, index) => `
            <div class="question-item" style="display: ${index === this.currentQuestionIndex ? 'block' : 'none'}">
                <div class="question-text" style="font-size: 1.1em; margin-bottom: 15px; font-weight: 600;">${index + 1}. ${q.pergunta}</div>
                <div class="question-options">
                    ${this.renderOption(index, 'a', q.alternativa_a)}
                    ${this.renderOption(index, 'b', q.alternativa_b)}
                    ${this.renderOption(index, 'c', q.alternativa_c)}
                    ${this.renderOption(index, 'd', q.alternativa_d)}
                </div>
            </div>
        `).join("")
  }

  renderOption(index, value, text) {
      const isSelected = this.answers[index] === value;
      return `
        <label class="option ${isSelected ? "selected" : ""}" style="display: flex; align-items: center; padding: 10px; margin-bottom: 8px; border: 1px solid #ddd; border-radius: 6px; cursor: pointer; transition: all 0.2s;">
            <input type="radio" name="question-${index}" value="${value}" ${isSelected ? "checked" : ""} 
                onchange="window.quizSystem.selectAnswer(${index}, '${value}')" 
                style="margin-right: 10px;">
            ${text}
        </label>
      `;
  }

  selectAnswer(questionIndex, answer) {
    this.answers[questionIndex] = answer
    this.renderQuestions()
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++
      this.renderQuestions()
      this.updateProgressBar()
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--
      this.renderQuestions()
      this.updateProgressBar()
    }
  }

  updateProgressBar() {
    if (this.questions.length === 0) return;

    const progress = Math.round(((this.currentQuestionIndex + 1) / this.questions.length) * 100)
    const progressBar = document.getElementById("quiz-progress")
    if (progressBar) progressBar.style.width = `${progress}%`

    const counter = document.getElementById("quiz-counter")
    if (counter) counter.textContent = `${this.currentQuestionIndex + 1}/${this.questions.length}`

    const prevBtn = document.getElementById("quiz-prev")
    if (prevBtn) prevBtn.disabled = this.currentQuestionIndex === 0

    const nextBtn = document.getElementById("quiz-next")
    if (nextBtn) {
      nextBtn.onclick = null;

      if (this.currentQuestionIndex === this.questions.length - 1) {
        nextBtn.textContent = "Finalizar Quiz"
        nextBtn.onclick = () => this.submitQuiz()
      } else {
        nextBtn.textContent = "Próximo →"
        nextBtn.onclick = () => this.nextQuestion()
      }
    }
  }

  submitQuiz() {
    const score = this.calculateScore()
    const modal = document.getElementById("quiz-result-modal")
    const resultInfo = document.getElementById("quiz-result-info")

    if (resultInfo && modal) {
      const percentage = Math.round((score / this.questions.length) * 100)
      const approved = percentage >= 70;
      
      let htmlContent = `
            <h3 style="margin-bottom: 15px;">${approved ? '🎉 Parabéns!' : '😕 Tente Novamente'}</h3>
            <p>Você acertou <strong>${score}</strong> de ${this.questions.length} perguntas.</p>
            <p style="font-size: 1.2em; margin: 10px 0;">Sua nota: <strong>${percentage}%</strong></p>
      `;

      if (approved) {
          htmlContent += `
            <p style="color: var(--success); margin-bottom:20px">Módulo concluído com sucesso!</p>
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <button onclick="window.location.href='dashboard.html'" class="btn-secondary" style="flex: 1;">Dashboard</button>
                <button onclick="const m=document.getElementById('quiz-result-modal'); m.classList.remove('active'); m.style.display='none'; window.app.nextModule();" class="btn-primary" style="flex: 1;">Continuar ➔</button>
            </div>
          `;
          
          if (window.gamification) {
            window.gamification.completeModule(this.moduleId, percentage);
          }

      } else {
          htmlContent += `
            <p style="color: var(--error); margin-bottom:20px">Você precisa de 70% para ser aprovado.</p>
            <button onclick="location.reload()" class="btn-secondary" style="width: 100%;">Tentar Novamente</button>
          `;
      }

      resultInfo.innerHTML = htmlContent;
      modal.classList.add("active") 
      modal.style.display = "flex"; 
    }
  }

  calculateScore() {
    return this.answers.reduce((correct, answer, index) => {
      const resUser = (answer || "").toLowerCase();
      const resCorreta = (this.questions[index].correta || "").toLowerCase();
      return correct + (resUser === resCorreta ? 1 : 0)
    }, 0)
  }
}