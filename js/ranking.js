// Arquivo: teste/js/ranking.js

class RankingSystem {
  constructor() {
    this.currentFilter = "pontuacao" 
    this.initializeEventListeners()
    this.loadRanking()
  }

  initializeEventListeners() {
    const filterBtns = document.querySelectorAll(".filter-btn")
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        filterBtns.forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        
        const filter = e.target.getAttribute("data-filter")
        this.currentFilter = filter
        this.loadRanking()
      })
    })
  }

  loadRanking() {
    const rankingTbody = document.getElementById("ranking-tbody")
    if (!rankingTbody) return
    
    rankingTbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Carregando ranking...</td></tr>'

    // Usa a variável BACKEND_URL definida globalmente no main.js
    fetch(`${BACKEND_URL}/listar-ranking.php?filter=${this.currentFilter}`)
          .then(response => response.json())
          .then(data => {
              if (data.success && data.ranking) {
                  this.renderRankingTable(data.ranking, rankingTbody);
              } else {
                  rankingTbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Nenhum registro encontrado.</td></tr>'
              }
          })
          .catch(error => {
              console.error("Erro ao carregar ranking:", error);
              rankingTbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:red">Erro de conexão.</td></tr>'
          });
  }

  renderRankingTable(users, rankingTbody) {
    rankingTbody.innerHTML = users
      .map(
        (user, index) => `
            <tr>
                <td>
                    <span class="ranking-position ${index === 0 ? 'first' : (index === 1 ? 'second' : (index === 2 ? 'third' : ''))}">
                        ${index + 1}º
                    </span>
                </td>
                <td>${user.nome}</td>
                <td><strong>${user.pontuacao}</strong></td>
                <td>${user.xp} XP</td>
                <td>Nível ${user.nivel}</td>
            </tr>
        `,
      )
      .join("")
  }
}

if (document.getElementById("ranking-tbody")) {
  const rankingSystem = new RankingSystem()
}