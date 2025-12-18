// Arquivo: teste/js/certificate.js

class CertificateSystem {
  constructor() {
    // Garante que o DOM está carregado
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }

  init() {
    // Pequeno delay para garantir que o main.js (que roda antes) já tenha configurado o user
    setTimeout(() => {
        this.loadCertificate();
        this.initializeEventListeners();
    }, 100);
  }

  loadCertificate() {
    // 1. Tenta pegar o usuário logado do LocalStorage
    const userJson = localStorage.getItem("currentUser");
    
    if (!userJson) {
        console.warn("Usuário não logado tentando acessar certificado.");
        return;
    }

    const user = JSON.parse(userJson);

    // 2. Valida se o certificado existe no objeto do usuário
    if (!user.certificado_aprovado && !user.certificado) {
      alert("Certificado ainda não disponível. Certifique-se de ter finalizado a Avaliação Final com nota 70% ou mais.");
      window.location.href = "dashboard.html";
      return;
    }

    // 3. Preenchimento dos dados na tela
    const cert = user.certificado || {};
    
    // Formata a data se ela vier do banco ou usa a atual
    let dataFormatada = new Date().toLocaleDateString('pt-BR');
    if (cert.data_emissao) {
        // Se já vier formatada do PHP (d/m/Y) ou ISO, tenta ajustar
        if (cert.data_emissao.includes('/')) {
            dataFormatada = cert.data_emissao;
        } else {
            dataFormatada = new Date(cert.data_emissao).toLocaleDateString('pt-BR');
        }
    }

    const fields = {
        "cert-name": user.nome || "Nome do Aluno",
        "cert-date": dataFormatada,
        "cert-grade": (cert.nota !== undefined ? cert.nota : "100") + "%",
        "cert-code": cert.codigo || "VALIDADO-SISTEMA"
    };

    // Preenche os campos HTML
    for (const [id, value] of Object.entries(fields)) {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    }
  }

  initializeEventListeners() {
    const downloadBtn = document.getElementById("download-pdf");
    const shareBtn = document.getElementById("compartilhar");

    if (downloadBtn) {
      // Clona e substitui para limpar eventos antigos
      const newBtn = downloadBtn.cloneNode(true);
      downloadBtn.parentNode.replaceChild(newBtn, downloadBtn);
      newBtn.addEventListener("click", () => this.downloadPDF(newBtn));
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", () => this.shareCertificate());
    }
  }

  async downloadPDF(btn) {
    const certificateDisplay = document.getElementById("certificate-display");
    
    // Verifica se as bibliotecas foram carregadas no HTML
    if (!window.html2canvas || !window.jspdf) {
        alert("Bibliotecas de PDF não carregadas. Verifique o arquivo certificado.html.");
        return;
    }

    const originalText = btn.innerText;
    btn.innerText = "⏳ Gerando...";
    btn.disabled = true;

    try {
        const { jsPDF } = window.jspdf;

        // Configurações otimizadas para o html2canvas
        const canvas = await window.html2canvas(certificateDisplay, {
            scale: 2, // Melhora a qualidade (HD)
            useCORS: true,
            logging: false,
            backgroundColor: "#ffffff",
            windowWidth: 1200 
        });

        const imgData = canvas.toDataURL("image/png");
        
        // Configuração do PDF (A4 Paisagem)
        const pdf = new jsPDF("landscape", "mm", "a4");
        const pdfWidth = 297; 
        const pdfHeight = 210;

        const imgProps = pdf.getImageProperties(imgData);
        const ratio = imgProps.width / imgProps.height;
        
        let printWidth = pdfWidth;
        let printHeight = pdfWidth / ratio;

        // Ajusta se a altura estourar a página
        if (printHeight > pdfHeight) {
             printHeight = pdfHeight;
             printWidth = printHeight * ratio;
        }

        const x = (pdfWidth - printWidth) / 2;
        const y = (pdfHeight - printHeight) / 2;

        pdf.addImage(imgData, "PNG", x, y, printWidth, printHeight);
        pdf.save(`Certificado_SecurityTraining.pdf`);

    } catch (err) {
        console.error("Erro ao gerar PDF:", err);
        alert("Erro ao criar o arquivo PDF. Tente novamente.");
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
  }

  shareCertificate() {
    const user = JSON.parse(localStorage.getItem("currentUser")) || {};
    const cert = user.certificado || {};
    const text = `Concluí o treinamento de Segurança da Informação com nota ${cert.nota || 100}%! Código: ${cert.codigo || 'VALIDADO'}`;

    if (navigator.share) {
      navigator.share({
        title: "Certificado SecurityTraining",
        text: text,
        url: window.location.href
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(text).then(() => {
          alert("Texto copiado! Cole nas suas redes sociais.");
      });
    }
  }
}

// Inicializa
new CertificateSystem();