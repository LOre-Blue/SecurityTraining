// Arquivo: teste/js/main.js
// ========== GERENCIAMENTO DE USUÁRIOS E SESSION ==========

const USE_BACKEND = true; 
// Se o backend estiver em uma pasta diferente, ajuste aqui

// Detecção dinâmica do caminho base para evitar erros de 404
const path = window.location.pathname;
// Remove o nome do arquivo (ex: dashboard.html) para pegar a pasta
const rootFolder = path.substring(0, path.lastIndexOf('/')); 
// Usamos 'var' para garantir que BACKEND_URL seja acessível globalmente em outros scripts
var BACKEND_URL = `${window.location.origin}${rootFolder}/backend`;


class SecurityTrainingApp {
  constructor() {
    this.currentUser = null;
    this.currentModulo = "modulo1";
    
    this.modulos = [
      { id: "modulo1", titulo: "Fundamentos de Segurança", icon: "🔐", descricao: "Conceitos básicos, pilares e malwares essenciais." },
      { id: "modulo2", titulo: "LGPD e Proteção de Dados", icon: "📋", descricao: "A importância legal e os papéis na proteção da privacidade." },
      { id: "modulo3", titulo: "Engenharia Social", icon: "🎯", descricao: "Como a mente humana é o principal vetor de ataque." },
      { id: "modulo4", titulo: "Plano de Contingência", icon: "⚠️", descricao: "Estratégias para manter a operação em caso de desastre." },
      { id: "modulo5", titulo: "Boas Práticas e Dia a Dia", icon: "✅", descricao: "Checklist de segurança para o trabalho e home office." },
    ];

    this.modulosConteudo = {
      modulo1: {
        titulo: "Fundamentos de Segurança da Informação",
        sections: [
          { titulo: "O que é Segurança da Informação?", tipo: "texto", conteudo: "Segurança da Informação (SI) é o conjunto de práticas, processos e tecnologias focadas em proteger os dados e sistemas contra acesso não autorizado, uso, divulgação, interrupção, modificação ou destruição. Seu objetivo é garantir que as informações estejam seguras em qualquer estado: em repouso (armazenadas), em trânsito (transmitidas) ou em processamento." },
          { titulo: "A Tríade de Ouro: Confidencialidade, Integridade e Disponibilidade (CID)", tipo: "lista", conteudo: [
              "**Confidencialidade (C):** Garantir que a informação seja acessível apenas a entidades autorizadas (evitar vazamentos).", 
              "**Integridade (I):** Garantir que a informação esteja completa, precisa e não tenha sido alterada indevidamente, seja por erro ou má-fé.", 
              "**Disponibilidade (D):** Garantir que os usuários autorizados tenham acesso à informação e aos sistemas quando necessário (evitar interrupções)."
          ] },
          { titulo: "Ameaças Comuns (Malware)", tipo: "texto", conteudo: "Malware é um termo geral para softwares maliciosos. O **Ransomware** é um dos mais perigosos, pois sequestra seus dados ou sistemas e cobra um resgate para liberá-los. O **Vírus** se anexa a programas legítimos para se espalhar. O **Spyware** monitora suas atividades e rouba informações silenciosamente." },
          { titulo: "Diagrama de Ameaças", tipo: "imagem", conteudo: "public/security-threats-diagram.jpg" },
          { titulo: "Ferramentas Essenciais", tipo: "texto", conteudo: "O **Antivírus** protege contra malware. O **Firewall** atua como uma barreira, filtrando o tráfego de rede. A **VPN (Rede Privada Virtual)** cria um túnel seguro para proteger sua comunicação, especialmente em redes Wi-Fi públicas." },
          { titulo: "Vídeo Educativo", tipo: "video", conteudo: "https://www.youtube-nocookie.com/embed/tc1vnk7t9kw" }, // VÍDEO ATUALIZADO (Tríade CID)
        ],
      },
      modulo2: { 
        titulo: "LGPD (Lei Geral de Proteção de Dados) e Privacidade", 
        sections: [
          { titulo: "Introdução à LGPD", tipo: "texto", conteudo: "A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) é a legislação brasileira que estabelece regras sobre como os dados pessoais devem ser coletados, tratados e armazenados. O principal objetivo é proteger os direitos fundamentais de **liberdade** e de **privacidade** de todos os cidadãos." },
          { titulo: "O que são Dados Pessoais?", tipo: "texto", conteudo: "Qualquer informação que possa identificar, direta ou indiretamente, uma pessoa natural (física). Exemplos: Nome, CPF, e-mail, IP do computador.<br>Já os **Dados Sensíveis** (como origem racial ou étnica, opiniões políticas, dados de saúde e biometria) possuem proteção reforçada devido ao alto risco de discriminação." },
          { titulo: "Os Papéis na Proteção de Dados", tipo: "lista", conteudo: [
              "**Titular:** A pessoa física a quem os dados se referem. É o dono dos dados.",
              "**Controlador:** Quem toma as decisões referentes ao tratamento dos dados (a empresa, por exemplo).",
              "**Operador:** Quem realiza o tratamento de dados em nome do Controlador (um fornecedor terceirizado, por exemplo).",
              "**DPO (Encarregado):** O ponto de comunicação entre o Titular, a Autoridade Nacional (ANPD) e o Controlador."
          ] },
          { titulo: "Princípios Básicos: Necessidade e Finalidade", tipo: "texto", conteudo: "Os dados devem ser coletados apenas com uma **Finalidade** específica e legítima (ex: 'enviar newsletter'). O princípio da **Necessidade** exige que você colete apenas o **mínimo de dados** estritamente necessário para alcançar essa finalidade." },
          { titulo: "A Base Legal do Consentimento", tipo: "texto", conteudo: "O tratamento de dados deve ser justificado por uma base legal. A mais conhecida é o **Consentimento**, que deve ser uma manifestação livre, informada e inequívoca do titular. Ele pode ser revogado a qualquer momento." },
          { titulo: "Vídeo Educativo", tipo: "video", conteudo: "https://www.youtube-nocookie.com/embed/So9Lhgbq2sk" }, // VÍDEO ATUALIZADO (LGPD)
        ] 
      },
      modulo3: { 
        titulo: "Engenharia Social: Ameaça Humana", 
        sections: [
          { titulo: "O Elo Mais Fraco", tipo: "texto", conteudo: "A Engenharia Social é a manipulação psicológica de pessoas para que elas executem ações ou divulguem informações confidenciais. Ela não explora falhas de software, mas sim a **confiança** e o **erro humano**. O ser humano é, estatisticamente, o elo mais fraco da segurança." },
          { titulo: "Phishing e suas Variações", tipo: "texto", conteudo: "O **Phishing** é a técnica mais comum: e-mails ou mensagens falsas que induzem o usuário a clicar em links maliciosos ou a fornecer credenciais (senhas).<br>O **Spear Phishing** é direcionado e personalizado (ex: um e-mail falso que menciona o nome do seu chefe).<br>O **Vishing** utiliza chamadas telefônicas, e o **Smishing** utiliza SMS." },
          { titulo: "Técnicas Comuns de Manipulação", tipo: "lista", conteudo: [
              "**Urgência e Medo:** O atacante cria um cenário de crise (ex: 'Sua conta será bloqueada em 5 minutos!') para forçar uma ação rápida e irracional.",
              "**Pretexting:** O atacante cria uma história falsa e plausível (ex: ligar se passando por um técnico de TI ou um gerente de banco).",
              "**Baiting (Isca):** Deixar um pendrive infectado no estacionamento, esperando que alguém o conecte em um computador da empresa."
          ] },
          { titulo: "Ameaças Físicas", tipo: "texto", conteudo: "O **Tailgating** (carona) ocorre quando um invasor segue de perto um funcionário autorizado para entrar em uma área restrita. O **Shoulder Surfing** é simplesmente olhar por cima do ombro de alguém para capturar senhas ou informações confidenciais." },
          { titulo: "Como se Proteger", tipo: "texto", conteudo: "Sempre **verifique a fonte** de e-mails urgentes (não responda, use outro canal). **Nunca forneça senhas** por telefone, chat ou e-mail. Em caso de dúvida, consulte a equipe de TI antes de tomar qualquer atitude." },
          { titulo: "Vídeo Educativo", tipo: "video", conteudo: "https://www.youtube-nocookie.com/embed/RFHvWrrzmOY" }, // VÍDEO ATUALIZADO (Engenharia Social)
        ] 
      },
      modulo4: { 
        titulo: "Plano de Contingência e Recuperação de Desastres", 
        sections: [
          { titulo: "O Que Fazer Quando Tudo Falha", tipo: "texto", conteudo: "Um **Plano de Contingência** é um conjunto de estratégias e procedimentos para garantir que a organização possa responder e se recuperar de um evento destrutivo (desastre, ataque cibernético, falha de energia, etc.), minimizando o impacto no negócio.<br>Isso inclui o **BCP (Plano de Continuidade do Negócio)** e o **DRP (Plano de Recuperação de Desastres)**." },
          { titulo: "BCP vs. DRP", tipo: "lista", conteudo: [
              "**BCP (Continuidade do Negócio):** Foca em manter as operações críticas funcionando (mesmo que em capacidade reduzida) durante e após o desastre.",
              "**DRP (Recuperação de Desastres):** Foca na restauração de sistemas, dados e infraestrutura ao estado normal após o incidente."
          ] },
          { titulo: "Métricas Críticas de Tempo e Dados", tipo: "texto", conteudo: "A eficiência do plano é medida por duas métricas: o **RTO (Recovery Time Objective)**, que é o tempo máximo que o sistema pode ficar fora do ar, e o **RPO (Recovery Point Objective)**, que é a perda máxima de dados aceitável, medido pelo intervalo entre o último backup válido e o momento da falha." },
          { titulo: "A Regra 3-2-1 de Backup", tipo: "texto", conteudo: "A regra de ouro para backups é ter:<br>— **3** cópias dos dados (o original + 2 backups).<br>— Em **2** tipos de mídia diferentes (ex: disco interno e fita/nuvem).<br>— Com **1** cópia fora do local (para proteção contra desastres físicos como incêndios ou inundações)." },
          { titulo: "Resposta a Incidentes", tipo: "texto", conteudo: "O plano deve incluir uma **Árvore de Chamadas (Call Tree)** para comunicação e um processo claro para isolar sistemas afetados (ex: em caso de Ransomware) antes de iniciar a restauração. Testar o plano periodicamente é tão importante quanto criá-lo." },
          { titulo: "Vídeo Educativo", tipo: "video", conteudo: "https://www.youtube-nocookie.com/embed/Pb8WRwDSKjM" }, // VÍDEO ATUALIZADO (DRP)
        ] 
      },
      modulo5: { 
        titulo: "Boas Práticas e Segurança no Dia a Dia", 
        sections: [
          { titulo: "Gestão de Senhas e 2FA", tipo: "texto", conteudo: "Sua senha deve ser **longa**, **única** (não use a mesma em vários lugares) e **complexa** (combinando letras, números e símbolos). O uso da **Autenticação de Dois Fatores (2FA)** é obrigatório: mesmo que sua senha seja roubada, o atacante não terá o código gerado no seu celular." },
          { titulo: "Política de Mesa Limpa e Descarte", tipo: "texto", conteudo: "Nunca deixe documentos confidenciais, crachás, senhas anotadas ou dispositivos móveis expostos em sua mesa ao se afastar. **Documentos impressos** com dados sensíveis devem ser **triturados** antes do descarte. Isso evita a coleta de informações via **Dumpster Diving** (Mergulho no Lixo)." },
          { titulo: "Segurança em Dispositivos (Endpoint)", tipo: "lista", conteudo: [
              "**Bloqueio de Tela:** Use `Win + L` ou `Cmd + Ctrl + Q` sempre que se levantar.",
              "**Atualizações:** Mantenha sistemas operacionais e softwares de segurança (antivírus, navegadores) atualizados para corrigir vulnerabilidades ('Zero-Day Exploit').",
              "**Software Legal:** Nunca instale software pirata ou não homologado pela TI (Shadow IT), pois podem conter backdoors."
          ] },
          { titulo: "Home Office e Redes Públicas", tipo: "texto", conteudo: "Em casa, garanta que seu roteador Wi-Fi tenha uma senha forte. **Evite usar redes Wi-Fi públicas** (aeroportos, cafés) para trabalho ou transações sensíveis; se precisar usar, **conecte-se através de uma VPN** fornecida pela empresa." },
          { titulo: "Denuncie e Comunique", tipo: "texto", conteudo: "A segurança é responsabilidade de todos. Se você receber um e-mail suspeito, notar um pen drive estranho ou suspeitar de vírus, **informe a equipe de TI imediatamente**. Nunca tente resolver um incidente de segurança sozinho." },
          { titulo: "Vídeo Educativo", tipo: "video", conteudo: "https://www.youtube-nocookie.com/embed/eRTsAdQ46Ao" }, // VÍDEO ATUALIZADO (Boas Práticas)
        ]
      }
    }; 
  }

  // ========== EVENTOS ==========
  initializeEventListeners() {
    const authForm = document.getElementById("authForm");
    const handleSubmit = (e) => { e.preventDefault(); this.handleAuth(e); };

    if (authForm) {
      authForm.removeEventListener("submit", handleSubmit);
      authForm.addEventListener("submit", handleSubmit);
    }

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) logoutBtn.addEventListener("click", () => this.logout());

    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const section = item.getAttribute("data-section");
        this.switchSection(section);
        navItems.forEach((n) => n.classList.remove("active"));
        item.classList.add("active");
      });
    });

    const voltarDash = document.getElementById("voltar-dashboard");
    if (voltarDash) voltarDash.addEventListener("click", () => window.location.href = "dashboard.html");
  } 

  // ========== LÓGICA DE LOGIN ==========
  handleAuth(e) {
    if(e) e.preventDefault(); 
    
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const userNameInput = document.getElementById("userName"); 
    const isNewUserInput = document.getElementById("isNewUser");
    const messageDiv = document.getElementById("auth-message");

    const email = emailInput ? emailInput.value : "";
    const password = passwordInput ? passwordInput.value : "";
    const userName = userNameInput ? userNameInput.value : "";
    const isNewUser = isNewUserInput ? isNewUserInput.checked : false;

    if (!email || !password) {
      this.showMessage(messageDiv, "Por favor, preencha todos os campos", "error");
      return;
    }

    this.showMessage(messageDiv, "Conectando ao servidor...", "info");

    fetch(`${BACKEND_URL}/auth.php`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        email: email,
        password: password,
        newUserName: userName, 
        isNewUser: isNewUser ? "1" : "0"
      })
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          this.showMessage(messageDiv, data.error, "error");
        } else {
          // Os dados iniciais vêm aqui. Os dados completos virão do perfil.php
          this.currentUser = { ...data.user, xp: 0, pontuacao: 0, nivel: 1, moedas: 0, progresso: {} };
          
          localStorage.setItem("currentUser", JSON.stringify(this.currentUser));
          sessionStorage.setItem("userId", data.user.id);

          this.showMessage(messageDiv, "Sucesso! Redirecionando...", "success");
          setTimeout(() => { window.location.href = "dashboard.html"; }, 1500);
        }
      })
      .catch((error) => {
        console.error("Erro no Login:", error);
        this.showMessage(messageDiv, "Erro de conexão com o servidor.", "error");
      });
  }

  // ========== CARREGAMENTO DE DADOS ==========
  loadUserFromStorage() {
    const userJson = localStorage.getItem("currentUser");
    let userId = sessionStorage.getItem("userId");

    // Tenta recuperar ID do cache local se a sessão foi perdida
    if (!userId && userJson) {
        try {
            const user = JSON.parse(userJson);
            if (user && user.id) {
                userId = user.id;
                sessionStorage.setItem("userId", userId);
            }
        } catch (e) { console.error("Erro ao ler storage", e); }
    }

    if (USE_BACKEND && userId) {
      this.fetchUserProfile(userId);
    } else if (userJson) {
      this.currentUser = JSON.parse(userJson);
      this.updateUIWithUser();
    } else {
      // Redireciona para login se não estiver na index ou cadastro
      if (!window.location.pathname.endsWith("index.html") && window.location.pathname !== "/" && !window.location.pathname.endsWith("/")) {
         window.location.href = "index.html";
      }
    }
  }

  // --- FUNÇÃO DE BUSCA DE PERFIL (CORRIGIDA) ---
  fetchUserProfile(userId) {
    console.log("Tentando buscar perfil para ID:", userId);
    
    // BACKEND_URL agora é uma variável global
    fetch(`${BACKEND_URL}/perfil.php?id=${userId}`)
      .then(async (res) => {
        // Lemos como texto primeiro para poder ver o erro se não for JSON
        const text = await res.text();
        
        try {
            const data = JSON.parse(text);
            
            if (res.status === 401) { 
                console.warn("Sessão expirada (401).");
                this.logout(); 
                return Promise.reject("Sessão expirada"); 
            }
            if (!res.ok) {
                throw new Error(data.error || res.statusText);
            }
            return data;
        } catch (e) {
            // Se cair aqui, o PHP retornou HTML (Erro) em vez de JSON
            console.error("ERRO CRÍTICO NO BACKEND:", text);
            // Remove tags HTML para exibir o erro limpo no alerta
            const errorMsg = text.replace(/<[^>]*>?/gm, '').substring(0, 300);
            // alert(`Erro no servidor PHP:\n${errorMsg}\n\nVerifique o console (F12) para detalhes.`);
            throw new Error("Resposta inválida do servidor: " + errorMsg);
        }
      })
      .then((data) => {
        console.log("Dados recebidos:", data);
        if (data && data.success && data.user) {
          this.currentUser = data.user;
          localStorage.setItem("currentUser", JSON.stringify(this.currentUser));
          this.updateUIWithUser();
        } else {
            console.error("Backend respondeu mas sem dados:", data);
        }
      })
      .catch((error) => {
          console.error("Falha no fetchUserProfile:", error);
      });
  }

  refreshUserData() {
      const userJson = localStorage.getItem("currentUser");
      if (userJson) {
          this.currentUser = JSON.parse(userJson);
          this.updateUIWithUser();
      }
  }

  updateUIWithUser() {
    if (!this.currentUser) return;

    // Atualiza nome e stats na sidebar
    const nameEls = document.querySelectorAll("#user-name, #sidebar-user-name");
    nameEls.forEach(el => el.textContent = this.currentUser.nome);

    if(document.getElementById("nivel-display")) document.getElementById("nivel-display").textContent = this.currentUser.nivel;
    if(document.getElementById("xp-display")) document.getElementById("xp-display").textContent = this.currentUser.xp;
    if(document.getElementById("total-points")) document.getElementById("total-points").textContent = this.currentUser.pontuacao;
    if(document.getElementById("moedas-virtuais")) document.getElementById("moedas-virtuais").textContent = this.currentUser.moedas;

    this.updateDashboard();
  }

  updateDashboard() {
    if (!this.currentUser) return;
    
    // Calcula progresso geral
    const modulosCompletos = Object.values(this.currentUser.progresso || {}).filter((p) => p.concluido).length;
    const totalModulos = this.modulos.length;
    const percentual = totalModulos > 0 ? Math.round((modulosCompletos / totalModulos) * 100) : 0;

    // Atualiza elementos do dashboard se existirem
    if(document.getElementById("modulos-completos")) document.getElementById("modulos-completos").textContent = `${modulosCompletos}/${totalModulos}`;
    if(document.getElementById("taxa-progresso")) document.getElementById("taxa-progresso").textContent = `${percentual}%`;
    if(document.getElementById("progress-fill")) document.getElementById("progress-fill").style.width = `${percentual}%`;
    if(document.getElementById("progress-text")) document.getElementById("progress-text").textContent = `${percentual}%`;

    this.renderModulesPreview();
    this.renderModulesList();
    this.renderCertificatesList();
  }

  // ========== RENDERIZAÇÃO DE LISTAS ==========
  renderModulesPreview() {
    const grid = document.getElementById("modules-grid");
    if (!grid) return;
    grid.innerHTML = this.modulos.map(m => {
        const prog = this.currentUser.progresso?.[m.id] || { concluido: false };
        return `
            <a href="modulo.html?id=${m.id}" class="module-card ${prog.concluido ? "completed" : ""}">
                <div class="module-icon">${m.icon}</div>
                <h4>${m.titulo}</h4>
                <p>${prog.concluido ? "✓ Completo" : "Em andamento"}</p>
            </a>
        `;
    }).join("");
  }

  renderModulesList() {
    const list = document.getElementById("modules-list");
    if (!list) return;
    list.innerHTML = this.modulos.map(m => {
        const prog = this.currentUser.progresso?.[m.id] || { concluido: false, pontos: 0 };
        return `
            <div class="module-item" onclick="window.location.href='modulo.html?id=${m.id}'">
                <div class="module-header">
                    <div class="module-title"><span>${m.icon}</span><h3>${m.titulo}</h3></div>
                    <span class="module-status ${prog.concluido ? "completed" : "pending"}">${prog.concluido ? "✓ Completo" : "Pendente"}</span>
                </div>
                <p class="module-description">${m.descricao}</p>
            </div>
        `;
    }).join("");
  }

  renderCertificatesList() {
    const list = document.getElementById("certificados-list");
    if (!list) return;
    if (this.currentUser.certificado_aprovado && this.currentUser.certificado) {
        list.innerHTML = `<div class="module-item"><h3>Certificado Disponível</h3><a href="certificado.html" class="btn-secondary">Ver Certificado</a></div>`;
    } else {
        // Verifica se todos os módulos foram completados para liberar a avaliação final
        const modulosCompletos = Object.values(this.currentUser.progresso || {}).filter(p => p.concluido).length;
        const todosCompletos = modulosCompletos === this.modulos.length;

        if (todosCompletos) {
             list.innerHTML = `<div class="module-item"><h3>Avaliação Final Liberada</h3><a href="avaliacao-final.html" class="btn-primary">Fazer Avaliação</a></div>`;
        } else {
            list.innerHTML = `<p class="module-description">Complete todos os módulos para liberar a Avaliação Final e obter seu certificado.</p>`;
        }
    }
  }

  // ========== NAVEGAÇÃO ENTRE MÓDULOS ==========
  switchSection(section) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    const active = document.getElementById(`${section}-section`);
    if (active) active.classList.add("active");
  }

  nextModule() {
    const currentIndex = this.modulos.findIndex((m) => m.id === this.currentModulo);
    this.refreshUserData();

    if (currentIndex < this.modulos.length - 1) {
      this.currentModulo = this.modulos[currentIndex + 1].id;
      const newUrl = new URL(window.location);
      newUrl.searchParams.set('id', this.currentModulo);
      window.history.pushState({}, '', newUrl);

      this.renderModule();
      window.scrollTo(0, 0);
    } else {
      // Se for o último módulo, redireciona para a avaliação final
      window.location.href = "avaliacao-final.html";
    }
  }

  // ========== RENDERIZAÇÃO DO CONTEÚDO E QUIZ ==========
  renderModule() {
    const contentDiv = document.getElementById("modulo-content");
    if (!contentDiv) return;
    
    const modulo = this.modulosConteudo[this.currentModulo] || { titulo: "Em Breve", sections: [] };

    let html = `<div class="modulo-content-section"><h2>${modulo.titulo}</h2>`;
    
    modulo.sections.forEach(s => {
      if (s.tipo === "texto") html += `<div class="modulo-content-section"><h3>${s.titulo}</h3><p class="modulo-text">${s.conteudo}</p></div>`;
      else if (s.tipo === "lista") html += `<div class="modulo-content-section"><h3>${s.titulo}</h3><ul class="modulo-list">${s.conteudo.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
      else if (s.tipo === "video") html += `<div class="modulo-content-section"><h3>${s.titulo}</h3><iframe src="${s.conteudo}" class="modulo-video" allowfullscreen></iframe></div>`;
      else if (s.tipo === "imagem") html += `<div class="modulo-content-section modulo-content-image"><h3>${s.titulo}</h3><img src="${s.conteudo}" class="modulo-image" /></div>`;
    });

    // Adiciona o container do Quiz de Fixação no final do módulo
    html += `
        <div class="modulo-content-section" style="margin-top: 50px; border-top: 2px solid #eee; padding-top: 20px;">
            <h2>📝 Quiz de Fixação</h2>
            <div id="quiz-container-wrapper" class="quiz-container">
                <div class="quiz-header">
                    <div class="quiz-progress"><div class="progress-bar"><div class="progress-fill" id="quiz-progress" style="width:0%"></div></div><span id="quiz-counter">...</span></div>
                </div>
                <div id="quiz-question-area" style="margin: 20px 0;"></div>
                <div class="quiz-footer">
                    <button id="quiz-prev" class="btn-secondary" disabled>← Anterior</button>
                    <button id="quiz-next" class="btn-primary">Próximo →</button>
                </div>
            </div>
        </div>
    `;

    contentDiv.innerHTML = html + "</div>";

    this.renderModulesIndex();
    this.updateModuleProgress();

    // Inicializa o QuizSystem (se o script quiz.js foi carregado)
    if (typeof QuizSystem !== "undefined") {
        setTimeout(() => window.quizSystem = new QuizSystem(this.currentModulo, BACKEND_URL), 100);
    }
  }

  renderModulesIndex() {
    const list = document.getElementById("modulos-index-list");
    if (!list) return;
    list.innerHTML = this.modulos.map(m => `
        <li><a href="#" class="modulo-index-link ${m.id === this.currentModulo ? 'active' : ''}" data-modulo="${m.id}">${m.icon} ${m.titulo}</a></li>
    `).join("");
    
    document.querySelectorAll(".modulo-index-link").forEach(l => {
        l.addEventListener("click", (e) => {
            e.preventDefault();
            this.currentModulo = l.getAttribute("data-modulo");
            // Atualiza a URL e renderiza o novo módulo
            const newUrl = new URL(window.location);
            newUrl.searchParams.set('id', this.currentModulo);
            window.history.pushState({}, '', newUrl);
            this.renderModule();
        });
    });
  }

  updateModuleProgress() {
    const idx = this.modulos.findIndex(m => m.id === this.currentModulo);
    const pct = Math.round(((idx + 1) / this.modulos.length) * 100);
    if(document.getElementById("modulo-progress-fill")) document.getElementById("modulo-progress-fill").style.width = `${pct}%`;
    if(document.getElementById("modulo-progress-text")) document.getElementById("modulo-progress-text").textContent = `${pct}%`;
  }

  showMessage(el, msg, type) {
    if (!el) return;
    el.textContent = msg;
    el.className = `auth-message ${type}`;
    if (type !== "info") setTimeout(() => el.className = "auth-message", 4000);
  }

  logout() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "index.html";
  }
}

// Inicialização Global
const app = new SecurityTrainingApp();
window.app = app;

document.addEventListener("DOMContentLoaded", () => {
    app.initializeEventListeners(); 
    if (document.getElementById("modulo-content")) {
        const params = new URLSearchParams(window.location.search);
        app.currentModulo = params.get("id") || "modulo1";
        app.renderModule();
    }
    app.loadUserFromStorage();
});