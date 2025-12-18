// Arquivo: teste/js/gamification.js

class GamificationSystem {
  constructor() {
    // Configurações de Recompensa
    this.xpPerModuleCompletion = 100; // XP fixo por completar módulo
    this.levelThreshold = 500;        // XP necessário para subir de nível

    this.loadGamificationData();
  }

  loadGamificationData() {
    const user = JSON.parse(localStorage.getItem("currentUser")) || {};
    this.currentXP = parseInt(user.xp) || 0;
    this.currentPoints = parseInt(user.pontuacao) || 0;
    this.currentLevel = parseInt(user.nivel) || 1;
    // Carrega o progresso para saber o que já foi feito
    this.progresso = user.progresso || {}; 
  }

  // Chamado quando o aluno passa no Quiz do Módulo
  completeModule(moduleId, percentageScore) {
    this.loadGamificationData(); // Garante dados frescos

    // Verifica se já foi concluído antes
    const isAlreadyCompleted = this.progresso[moduleId] && this.progresso[moduleId].concluido;
    
    // Regras de Dinâmica:
    // 1. Pontos = Nota (ex: 90% = 90 pontos)
    // 2. XP = Fixo (ex: 100 XP), mas SÓ NA PRIMEIRA VEZ
    
    let xpGained = 0;
    let pointsGained = percentageScore; // Pontos baseados na nota (0 a 100)

    if (!isAlreadyCompleted) {
        xpGained = this.xpPerModuleCompletion;
    }

    // Atualiza localmente para feedback imediato (O backend é a fonte da verdade)
    this.currentXP += xpGained;
    
    // Nota: A lógica de pontos locais é complexa porque depende do "delta". 
    // Vamos confiar no backend para somar ao total corretamente, 
    // mas aqui somamos para efeito visual imediato se for a primeira vez.
    if (!isAlreadyCompleted) {
        this.currentPoints += pointsGained;
    }

    const leveledUp = this.checkLevelUp();
    
    // Atualiza objeto local
    if (!this.progresso[moduleId]) this.progresso[moduleId] = {};
    this.progresso[moduleId].concluido = true;
    this.progresso[moduleId].pontos = Math.max(this.progresso[moduleId].pontos || 0, pointsGained);

    this.saveToLocalStorage();

    // Sincroniza com o Backend (Envia XP e Pontos para validação)
    this.syncProgress(moduleId, pointsGained, xpGained, true);

    return {
      xpGained,
      pointsGained,
      newLevel: this.currentLevel,
      leveledUp
    };
  }

  // Chamado na Avaliação Final
  completeFinalEvaluation(score) {
    // Avaliação final dá muito XP e Moedas
    const xpGained = score >= 70 ? 200 : 0;
    const pointsGained = score * 2; // Peso 2x para prova final
    
    this.currentXP += xpGained;
    this.currentPoints += pointsGained;
    
    this.checkLevelUp();
    this.saveToLocalStorage();

    // A avaliação tem seu próprio endpoint de salvamento no backend
    this.syncEvaluation(score);

    return { xpGained, pointsGained };
  }

  checkLevelUp() {
    const xpRequiredForNextLevel = this.levelThreshold * this.currentLevel;
    if (this.currentXP >= xpRequiredForNextLevel) {
      this.currentLevel++;
      // Aqui você poderia disparar um modal de "Level Up!"
      // alert(`Parabéns! Você alcançou o nível ${this.currentLevel}!`);
      return true;
    }
    return false;
  }

  saveToLocalStorage() {
    const user = JSON.parse(localStorage.getItem("currentUser")) || {};
    user.xp = this.currentXP;
    user.pontuacao = this.currentPoints;
    user.nivel = this.currentLevel;
    user.progresso = this.progresso;
    localStorage.setItem("currentUser", JSON.stringify(user));
  }

  // --- INTEGRAÇÃO COM BACKEND ---

  // Método auxiliar para garantir que temos o ID do usuário
  getUserId() {
    let userId = sessionStorage.getItem("userId");
    // Se não achou na sessão, tenta pegar do localStorage (backup)
    if (!userId) {
        const user = JSON.parse(localStorage.getItem("currentUser"));
        if (user && user.id) userId = user.id;
    }
    return userId;
  }

  syncProgress(moduloId, pontos, xp, concluido) {
    const userId = this.getUserId();
    
    if (!userId) {
        console.error("Erro Crítico: Não foi possível identificar o usuário para salvar o progresso.");
        return; 
    }

    // Usa BACKEND_URL definido globalmente no main.js
    fetch(`${BACKEND_URL}/salvar-progresso.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: userId,
            modulo: moduloId,
            pontos: pontos,
            xp: xp, 
            concluido: concluido ? 1 : 0
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Progresso sincronizado com o servidor:", data);
        if(!data.success) {
            console.warn("Aviso do servidor:", data.error);
        }
    })
    .catch(err => console.error("Erro de conexão ao salvar progresso:", err));
  }

  syncEvaluation(nota) {
    const userId = this.getUserId();

    if (!userId) {
        console.error("Erro Crítico: Usuário não identificado para salvar avaliação.");
        return;
    }

    const acertos = Math.round((nota / 100) * 50); // Assumindo 50 perguntas

    fetch(`${BACKEND_URL}/salvar-avaliacao.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: userId,
            nota: nota,
            acertos: acertos
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Avaliação salva:", data);
        if (data.aprovado) {
             this.generateCertificate(nota);
        }
    })
    .catch(err => console.error("Erro ao salvar avaliação:", err));
  }
  
  generateCertificate(nota) {
      const userId = this.getUserId();
      if (!userId) return;
      
      fetch(`${BACKEND_URL}/salvar-certificado.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: userId,
            nota: nota
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Certificado gerado com sucesso:", data);
        
        // --- CORREÇÃO IMPORTANTE: Atualiza o localStorage imediatamente ---
        if (data.success && data.certificado) {
            const user = JSON.parse(localStorage.getItem("currentUser")) || {};
            user.certificado_aprovado = true;
            user.certificado = data.certificado;
            localStorage.setItem("currentUser", JSON.stringify(user));
        }
    })
    .catch(err => console.error("Erro ao gerar certificado:", err));
  }
}

// Inicializa o sistema
const gamification = new GamificationSystem();
// Disponibiliza globalmente para acesso via console ou outros scripts
window.gamification = gamification;