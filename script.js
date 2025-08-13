/* ========================================
   DOCUMENTAÇÃO DO JAVASCRIPT
   
   Este arquivo contém toda a lógica interativa do site do Dr. Danilo Short.
   
   FUNCIONALIDADES PRINCIPAIS:
   1. Carrossel responsivo (mobile/desktop)
   2. Validação de formulário em tempo real
   3. Sistema de busca de serviços
   4. Modal interativo para detalhes
   5. Toast notifications para feedback
   6. Navegação suave entre seções
   7. Menu mobile responsivo
   8. Animações de scroll
   9. Máscaras de input
   10. Controles de acessibilidade
   
   ESTRUTURA DO CÓDIGO:
   - Variáveis globais
   - Dados estáticos
   - Funções de inicialização
   - Controles do carrossel
   - Validação de formulário
   - Utilitários e helpers
   - Event listeners
   - Responsividade
   
   COMPATIBILIDADE:
   - ES6+ (Arrow functions, const/let, template literals)
   - APIs modernas (IntersectionObserver, addEventListener)
   - Fallbacks para navegadores antigos onde necessário
   
======================================== */

/* ========================================
   1. VARIÁVEIS GLOBAIS
   - Estado do carrossel
   - Controles de responsividade
   - Intervalos de auto-play
======================================== */

// Índices atuais dos carrosseis
let servicesCurrentIndex = 0
let testimonialsCurrentIndex = 0

// Controles de intervalo para auto-play
let servicesCarouselInterval
let testimonialsCarouselInterval

// Estados de responsividade
let isMobile = false
let isCarouselInitialized = false

// Contadores para total de items
let totalServices = 0
let totalTestimonials = 0

/* ========================================
   2. DADOS ESTÁTICOS
   - Informações detalhadas dos serviços
   - Conteúdo dos modais
   - Estruturado para fácil manutenção
======================================== */

const serviceData = {
  legalizacao: {
    title: "Processo de Legalização",
    content: `
            <h4>O que inclui:</h4>
            <ul>
                <li>Análise completa da documentação</li>
                <li>Preparação de todos os formulários</li>
                <li>Acompanhamento junto ao SEF</li>
                <li>Suporte durante todo o processo</li>
            </ul>
            <p><strong>Prazo médio:</strong> 3-6 meses</p>
            <p><strong>Documentos necessários:</strong> Passaporte, certidões, comprovantes</p>
        `,
  },
  visto: {
    title: "Visto de Residência",
    content: `
            <h4>Tipos de visto disponíveis:</h4>
            <ul>
                <li>Visto de trabalho</li>
                <li>Visto de estudo</li>
                <li>Visto de investimento</li>
                <li>Renovação de vistos</li>
            </ul>
            <p><strong>Prazo médio:</strong> 2-4 meses</p>
            <p><strong>Acompanhamento:</strong> Completo até a aprovação</p>
        `,
  },
  nacionalidade: {
    title: "Nacionalidade Portuguesa",
    content: `
            <h4>Caminhos para nacionalidade:</h4>
            <ul>
                <li>Por descendência</li>
                <li>Por naturalização</li>
                <li>Por casamento</li>
                <li>Por tempo de residência</li>
            </ul>
            <p><strong>Prazo médio:</strong> 12-24 meses</p>
            <p><strong>Benefícios:</strong> Cidadania europeia completa</p>
        `,
  },
  reagrupamento: {
    title: "Reagrupamento Familiar",
    content: `
            <h4>Quem pode solicitar:</h4>
            <ul>
                <li>Cônjuge e filhos menores</li>
                <li>Pais dependentes</li>
                <li>Outros familiares em casos especiais</li>
            </ul>
            <p><strong>Prazo médio:</strong> 4-8 meses</p>
            <p><strong>Requisitos:</strong> Comprovação de vínculos e condições</p>
        `,
  },
  trabalho: {
    title: "Autorização de Trabalho",
    content: `
            <h4>Tipos de autorização:</h4>
            <ul>
                <li>Autorização de residência para trabalho</li>
                <li>Visto de trabalho temporário</li>
                <li>Trabalho independente</li>
                <li>Trabalho por conta de outrem</li>
            </ul>
            <p><strong>Prazo médio:</strong> 2-3 meses</p>
            <p><strong>Suporte:</strong> Desde a oferta de trabalho até aprovação</p>
        `,
  },
  recurso: {
    title: "Recurso de Decisões",
    content: `
            <h4>Quando recorrer:</h4>
            <ul>
                <li>Negativa de visto</li>
                <li>Indeferimento de nacionalidade</li>
                <li>Decisões desfavoráveis do SEF</li>
                <li>Problemas com renovações</li>
            </ul>
            <p><strong>Prazo:</strong> Análise caso a caso</p>
            <p><strong>Estratégia:</strong> Personalizada para cada situação</p>
        `,
  },
  consultoria: {
    title: "Consultoria Jurídica",
    content: `
            <h4>Áreas de consultoria:</h4>
            <ul>
                <li>Planejamento migratório</li>
                <li>Análise de documentação</li>
                <li>Orientação sobre direitos</li>
                <li>Estratégias personalizadas</li>
            </ul>
            <p><strong>Modalidade:</strong> Presencial ou online</p>
            <p><strong>Duração:</strong> Conforme necessidade</p>
        `,
  },
  documentacao: {
    title: "Documentação Consular",
    content: `
            <h4>Serviços inclusos:</h4>
            <ul>
                <li>Apostilamento de documentos</li>
                <li>Tradução juramentada</li>
                <li>Legalização consular</li>
                <li>Preparação de dossiês</li>
            </ul>
            <p><strong>Prazo médio:</strong> 1-2 meses</p>
            <p><strong>Garantia:</strong> Documentos aceitos pelos órgãos portugueses</p>
        `,
  },
}

/* ========================================
   3. INICIALIZAÇÃO
   - Configuração inicial quando o DOM carrega
   - Setup de todos os event listeners
   - Inicialização de funcionalidades
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 Inicializando site do Dr. Danilo Short...")

  // Configurar todos os event listeners
  setupEventListeners()

  // Configurar animações de scroll
  setupScrollAnimations()

  // Configurar validação do formulário
  setupFormValidation()

  // Configurar máscara de telefone
  setupPhoneMask()

  // Configurar contador de caracteres
  setupCharacterCounter()

  // Contar total de items
  countCarouselItems()

  // Verificar tamanho da tela e inicializar carrossel se necessário
  checkScreenSizeAndInitialize()

  // Listener para mudanças de tamanho da janela
  // Debounce para evitar execução excessiva durante redimensionamento
  window.addEventListener("resize", debounce(checkScreenSizeAndInitialize, 250))

  console.log("✅ Site carregado com sucesso!")
})

/* ========================================
   4. CONTAGEM DE ITEMS
   - Conta quantos cards existem para cada carrossel
   - Usado para cálculos de navegação
======================================== */

function countCarouselItems() {
  const serviceCards = document.querySelectorAll(".servico-card")
  const testimonialCards = document.querySelectorAll(".depoimento")

  totalServices = serviceCards.length
  totalTestimonials = testimonialCards.length

  console.log(`📊 Total de serviços: ${totalServices}`)
  console.log(`📊 Total de depoimentos: ${totalTestimonials}`)
}

/* ========================================
   5. DETECÇÃO DE TELA E INICIALIZAÇÃO
   - Detecta se é mobile ou desktop
   - Inicializa/destrói carrossel conforme necessário
   - Responsivo e performático
======================================== */

/**
 * Verifica o tamanho da tela e inicializa/destrói o carrossel conforme necessário
 * Breakpoint: 768px (mobile vs desktop)
 */
function checkScreenSizeAndInitialize() {
  const wasMobile = isMobile
  isMobile = window.innerWidth <= 768

  console.log(`📱 Tela: ${window.innerWidth}px - Mobile: ${isMobile} - Era mobile: ${wasMobile}`)

  // Se mudou para mobile ou ainda não foi inicializado
  if (isMobile && (!wasMobile || !isCarouselInitialized)) {
    console.log("🎠 Ativando carrossel mobile")
    initializeMobileCarousel()
  }
  // Se mudou para desktop ou carrossel estava ativo
  else if (!isMobile && (wasMobile || isCarouselInitialized)) {
    console.log("🖥️ Desativando carrossel mobile")
    destroyMobileCarousel()
  }

  // Debug adicional
  console.log(`🔍 Estado atual: isMobile=${isMobile}, isCarouselInitialized=${isCarouselInitialized}`)
}

/* ========================================
   6. CONFIGURAÇÃO DE EVENT LISTENERS
   - Centraliza todos os event listeners
   - Organizado por funcionalidade
   - Fácil manutenção e debug
======================================== */

/**
 * Configura todos os event listeners do site
 * Chamado uma vez na inicialização
 */
function setupEventListeners() {
  // Event listener para scroll (throttled para performance)
  window.addEventListener("scroll", throttledHandleScroll)

  // Fechar modal clicando fora dele
  window.addEventListener("click", (e) => {
    const modal = document.getElementById("serviceModal")
    if (e.target === modal) {
      closeModal()
    }
  })

  // Navegação por teclado (acessibilidade)
  document.addEventListener("keydown", handleKeyboardNavigation)

  // Configurar eventos de touch para carrossel mobile
  setupTouchEvents()
}

/* ========================================
   7. INICIALIZAÇÃO DO CARROSSEL MOBILE
   - Ativa carrossel apenas em dispositivos móveis
   - Cria indicadores dinamicamente
   - Inicia auto-play
======================================== */

/**
 * Inicializa o carrossel para dispositivos móveis
 * Só executa se isMobile = true e não estiver já inicializado
 */
function initializeMobileCarousel() {
  // Verificações de segurança
  if (!isMobile || isCarouselInitialized) return

  console.log("🎠 Inicializando carrossel mobile...")

  // Reset dos índices para posição inicial
  servicesCurrentIndex = 0
  testimonialsCurrentIndex = 0

  // Criar indicadores visuais (pontos)
  createServicesIndicators()
  createTestimonialsIndicators()

  // Posicionar carrosseis na posição inicial
  updateServicesCarousel()
  updateTestimonialsCarousel()

  // Iniciar reprodução automática
  startServicesAutoPlay()
  startTestimonialsAutoPlay()

  // Marcar como inicializado
  isCarouselInitialized = true

  console.log("✅ Carrossel mobile inicializado!")
}

/**
 * Destrói o carrossel quando não é mais necessário (desktop)
 * Limpa intervalos, reset posições, remove indicadores
 */
function destroyMobileCarousel() {
  console.log("🖥️ Destruindo carrossel mobile...")

  // Parar auto-play
  clearInterval(servicesCarouselInterval)
  clearInterval(testimonialsCarouselInterval)

  // Reset posições dos grids
  const servicesGrid = document.getElementById("servicesGrid")
  const testimonialsGrid = document.getElementById("testimonialsGrid")

  if (servicesGrid) {
    servicesGrid.style.transform = "translateX(0)"
  }
  if (testimonialsGrid) {
    testimonialsGrid.style.transform = "translateX(0)"
  }

  // Limpar indicadores
  const servicesIndicators = document.getElementById("servicesIndicators")
  const testimonialsIndicators = document.getElementById("testimonialsIndicators")

  if (servicesIndicators) servicesIndicators.innerHTML = ""
  if (testimonialsIndicators) testimonialsIndicators.innerHTML = ""

  // Marcar como não inicializado
  isCarouselInitialized = false

  console.log("✅ Carrossel mobile destruído!")
}

/* ========================================
   8. CARROSSEL DE SERVIÇOS
   - Controla navegação dos serviços em mobile
   - Auto-play inteligente
   - Indicadores sincronizados
======================================== */

/**
 * Cria indicadores visuais para o carrossel de serviços
 * Um ponto para cada serviço disponível
 */
function createServicesIndicators() {
  const indicatorsContainer = document.getElementById("servicesIndicators")

  // Verificações de segurança
  if (!indicatorsContainer || !isMobile) return

  // Limpar indicadores existentes
  indicatorsContainer.innerHTML = ""

  // Criar um indicador para cada serviço
  for (let i = 0; i < totalServices; i++) {
    const indicator = document.createElement("div")
    indicator.className = `carousel-indicator ${i === 0 ? "active" : ""}`

    // Event listener para navegação direta
    indicator.addEventListener("click", () => goToServicesSlide(i))

    indicatorsContainer.appendChild(indicator)
  }

  console.log(`📊 Criados ${totalServices} indicadores de serviços`)
}

/**
 * Move o carrossel de serviços na direção especificada
 * @param {number} direction - -1 para anterior, 1 para próximo
 */
function moveServicesCarousel(direction) {
  // Verificações de segurança
  if (!isMobile || !isCarouselInitialized) return

  // Calcular novo índice
  servicesCurrentIndex += direction

  // Loop infinito - volta ao início/fim
  if (servicesCurrentIndex >= totalServices) {
    servicesCurrentIndex = 0
  } else if (servicesCurrentIndex < 0) {
    servicesCurrentIndex = totalServices - 1
  }

  console.log(`🎠 Serviços: movendo para slide ${servicesCurrentIndex}`)

  // Atualizar posição visual e reiniciar auto-play
  updateServicesCarousel()
  resetServicesAutoPlay()
}

/**
 * Vai diretamente para um slide específico de serviços
 * @param {number} index - Índice do slide desejado
 */
function goToServicesSlide(index) {
  if (!isMobile || !isCarouselInitialized) return

  servicesCurrentIndex = index
  console.log(`🎯 Serviços: indo para slide ${index}`)

  updateServicesCarousel()
  resetServicesAutoPlay()
}

/**
 * Atualiza a posição visual do carrossel de serviços
 * Calcula translateX baseado no índice atual
 */
function updateServicesCarousel() {
  if (!isMobile || !isCarouselInitialized) return

  const servicesGrid = document.getElementById("servicesGrid")
  const indicators = document.querySelectorAll("#servicesIndicators .carousel-indicator")

  if (!servicesGrid) {
    console.error("❌ servicesGrid não encontrado")
    return
  }

  // Calcular largura do card baseado na tela
  const screenWidth = window.innerWidth
  const cardWidth = Math.min(320, screenWidth - 120) // Máximo 320px, mínimo tela - 120px
  const gap = 20

  // Calcular offset
  const translateX = -(servicesCurrentIndex * (cardWidth + gap))

  // Aplicar transformação CSS
  servicesGrid.style.transform = `translateX(${translateX}px)`

  // Atualizar indicadores visuais
  indicators.forEach((indicator, index) => {
    indicator.classList.toggle("active", index === servicesCurrentIndex)
  })

  console.log(`🎠 Serviços: translateX(${translateX}px), index: ${servicesCurrentIndex}, cardWidth: ${cardWidth}`)
}

/**
 * Inicia o auto-play do carrossel de serviços
 * Intervalo de 4 segundos entre transições
 */
function startServicesAutoPlay() {
  if (!isMobile || !isCarouselInitialized) return

  // Limpar intervalo anterior se existir
  clearInterval(servicesCarouselInterval)

  // Criar novo intervalo
  servicesCarouselInterval = setInterval(() => {
    moveServicesCarousel(1)
  }, 4000) // 4 segundos

  console.log("▶️ Auto-play de serviços iniciado")
}

/**
 * Reinicia o auto-play (usado após interação manual)
 * Evita conflitos entre auto-play e navegação manual
 */
function resetServicesAutoPlay() {
  if (!isMobile || !isCarouselInitialized) return

  clearInterval(servicesCarouselInterval)
  startServicesAutoPlay()
}

/* ========================================
   9. CARROSSEL DE DEPOIMENTOS
   - Funcionalidade similar aos serviços
   - Intervalo diferente (5 segundos)
   - Lógica independente para flexibilidade
======================================== */

/**
 * Cria indicadores visuais para o carrossel de depoimentos
 */
function createTestimonialsIndicators() {
  const indicatorsContainer = document.getElementById("testimonialsIndicators")

  if (!indicatorsContainer || !isMobile) return

  indicatorsContainer.innerHTML = ""

  for (let i = 0; i < totalTestimonials; i++) {
    const indicator = document.createElement("div")
    indicator.className = `carousel-indicator ${i === 0 ? "active" : ""}`
    indicator.addEventListener("click", () => goToTestimonialsSlide(i))
    indicatorsContainer.appendChild(indicator)
  }

  console.log(`📊 Criados ${totalTestimonials} indicadores de depoimentos`)
}

/**
 * Move o carrossel de depoimentos
 * @param {number} direction - -1 para anterior, 1 para próximo
 */
function moveTestimonialsCarousel(direction) {
  if (!isMobile || !isCarouselInitialized) return

  testimonialsCurrentIndex += direction

  if (testimonialsCurrentIndex >= totalTestimonials) {
    testimonialsCurrentIndex = 0
  } else if (testimonialsCurrentIndex < 0) {
    testimonialsCurrentIndex = totalTestimonials - 1
  }

  console.log(`🎠 Depoimentos: movendo para slide ${testimonialsCurrentIndex}`)

  updateTestimonialsCarousel()
  resetTestimonialsAutoPlay()
}

/**
 * Vai diretamente para um slide específico de depoimentos
 * @param {number} index - Índice do slide desejado
 */
function goToTestimonialsSlide(index) {
  if (!isMobile || !isCarouselInitialized) return

  testimonialsCurrentIndex = index
  console.log(`🎯 Depoimentos: indo para slide ${index}`)

  updateTestimonialsCarousel()
  resetTestimonialsAutoPlay()
}

/**
 * Atualiza a posição visual do carrossel de depoimentos
 */
function updateTestimonialsCarousel() {
  if (!isMobile || !isCarouselInitialized) return

  const testimonialsGrid = document.getElementById("testimonialsGrid")
  const indicators = document.querySelectorAll("#testimonialsIndicators .carousel-indicator")

  if (!testimonialsGrid) {
    console.error("❌ testimonialsGrid não encontrado")
    return
  }

  // Calcular largura do card baseado na tela
  const screenWidth = window.innerWidth
  const cardWidth = Math.min(320, screenWidth - 120)
  const gap = 20

  const translateX = -(testimonialsCurrentIndex * (cardWidth + gap))

  testimonialsGrid.style.transform = `translateX(${translateX}px)`

  indicators.forEach((indicator, index) => {
    indicator.classList.toggle("active", index === testimonialsCurrentIndex)
  })

  console.log(
    `🎠 Depoimentos: translateX(${translateX}px), index: ${testimonialsCurrentIndex}, cardWidth: ${cardWidth}`,
  )
}

/**
 * Inicia auto-play dos depoimentos (5 segundos)
 */
function startTestimonialsAutoPlay() {
  if (!isMobile || !isCarouselInitialized) return

  clearInterval(testimonialsCarouselInterval)
  testimonialsCarouselInterval = setInterval(() => {
    moveTestimonialsCarousel(1)
  }, 5000) // 5 segundos - mais tempo para ler depoimentos

  console.log("▶️ Auto-play de depoimentos iniciado")
}

/**
 * Reinicia auto-play dos depoimentos
 */
function resetTestimonialsAutoPlay() {
  if (!isMobile || !isCarouselInitialized) return

  clearInterval(testimonialsCarouselInterval)
  startTestimonialsAutoPlay()
}

/* ========================================
   10. TOUCH EVENTS
   - Gestos de toque para navegação em mobile
   - Swipe left/right para navegar
   - Detecção inteligente de gestos
======================================== */

/**
 * Configura eventos de toque para navegação por gestos
 * Permite swipe left/right nos carrosseis
 */
function setupTouchEvents() {
  const servicesGrid = document.getElementById("servicesGrid")
  const testimonialsGrid = document.getElementById("testimonialsGrid")

  // Variáveis para controle de gestos
  let startX = 0
  let currentX = 0
  let isDragging = false
  let startTime = 0

  // Touch events para serviços
  if (servicesGrid) {
    servicesGrid.addEventListener(
      "touchstart",
      (e) => {
        if (!isMobile || !isCarouselInitialized) return

        startX = e.touches[0].clientX
        startTime = Date.now()
        isDragging = true

        // Pausar auto-play durante interação
        clearInterval(servicesCarouselInterval)

        console.log("👆 Touch start - serviços")
      },
      { passive: true }, // Melhora performance
    )

    servicesGrid.addEventListener(
      "touchmove",
      (e) => {
        if (!isDragging || !isMobile || !isCarouselInitialized) return
        currentX = e.touches[0].clientX
      },
      { passive: true },
    )

    servicesGrid.addEventListener("touchend", () => {
      if (!isDragging || !isMobile || !isCarouselInitialized) return

      const diffX = startX - currentX
      const diffTime = Date.now() - startTime

      console.log(`👆 Touch end - serviços: diffX=${diffX}, diffTime=${diffTime}`)

      // Detectar swipe baseado na distância e velocidade
      if (Math.abs(diffX) > 50 || (Math.abs(diffX) > 20 && diffTime < 300)) {
        if (diffX > 0) {
          moveServicesCarousel(1) // Swipe left = próximo
        } else {
          moveServicesCarousel(-1) // Swipe right = anterior
        }
      } else {
        // Se não foi um swipe válido, retomar auto-play
        startServicesAutoPlay()
      }

      isDragging = false
    })
  }

  // Touch events para depoimentos (lógica similar)
  if (testimonialsGrid) {
    testimonialsGrid.addEventListener(
      "touchstart",
      (e) => {
        if (!isMobile || !isCarouselInitialized) return

        startX = e.touches[0].clientX
        startTime = Date.now()
        isDragging = true
        clearInterval(testimonialsCarouselInterval)

        console.log("👆 Touch start - depoimentos")
      },
      { passive: true },
    )

    testimonialsGrid.addEventListener(
      "touchmove",
      (e) => {
        if (!isDragging || !isMobile || !isCarouselInitialized) return
        currentX = e.touches[0].clientX
      },
      { passive: true },
    )

    testimonialsGrid.addEventListener("touchend", () => {
      if (!isDragging || !isMobile || !isCarouselInitialized) return

      const diffX = startX - currentX
      const diffTime = Date.now() - startTime

      console.log(`👆 Touch end - depoimentos: diffX=${diffX}, diffTime=${diffTime}`)

      if (Math.abs(diffX) > 50 || (Math.abs(diffX) > 20 && diffTime < 300)) {
        if (diffX > 0) {
          moveTestimonialsCarousel(1)
        } else {
          moveTestimonialsCarousel(-1)
        }
      } else {
        startTestimonialsAutoPlay()
      }

      isDragging = false
    })
  }
}

/* ========================================
   11. FUNÇÕES DO MENU
   - Controle do menu mobile
   - Toggle de visibilidade
   - Fechamento automático após navegação
======================================== */

/**
 * Alterna a visibilidade do menu mobile
 * Chamado pelo botão hambúrguer
 */
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu")
  const menuToggle = document.getElementById("menuToggle")

  if (!mobileMenu || !menuToggle) return

  // Toggle da visibilidade
  if (mobileMenu.style.display === "flex") {
    mobileMenu.style.display = "none"
    menuToggle.innerHTML = "☰"
    menuToggle.setAttribute("aria-expanded", "false")
  } else {
    mobileMenu.style.display = "flex"
    menuToggle.innerHTML = "✕"
    menuToggle.setAttribute("aria-expanded", "true")
  }
}

/**
 * Fecha o menu mobile
 * Chamado após navegação ou clique fora
 */
function closeMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu")
  const menuToggle = document.getElementById("menuToggle")

  if (!mobileMenu || !menuToggle) return

  mobileMenu.style.display = "none"
  menuToggle.innerHTML = "☰"
  menuToggle.setAttribute("aria-expanded", "false")
}

/* ========================================
   12. FUNÇÕES DE SCROLL
   - Controle da barra de progresso
   - Botão "voltar ao topo"
   - Animações de revelação
======================================== */

/**
 * Função principal de controle do scroll
 * Chamada a cada evento de scroll (throttled)
 */
function handleScroll() {
  updateProgressBar()
  toggleBackToTopButton()
  revealElements()
}

/**
 * Atualiza a barra de progresso baseada no scroll
 */
function updateProgressBar() {
  const progressBar = document.getElementById("progressBar")
  if (!progressBar) return

  // Calcular porcentagem do scroll
  const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100
  progressBar.style.width = Math.min(scrolled, 100) + "%"
}

/**
 * Controla a visibilidade do botão "voltar ao topo"
 */
function toggleBackToTopButton() {
  const backToTopBtn = document.getElementById("backToTop")
  if (!backToTopBtn) return

  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add("show")
    backToTopBtn.style.display = "block"
  } else {
    backToTopBtn.classList.remove("show")
    backToTopBtn.style.display = "none"
  }
}

/**
 * Scroll suave para o topo da página
 */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
}

/**
 * Navega suavemente para uma seção específica
 * @param {string} sectionId - ID da seção de destino
 */
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId)
  if (element) {
    // Calcular posição considerando altura do header
    const headerHeight = document.querySelector(".header")?.offsetHeight || 0
    const targetPosition = element.offsetTop - headerHeight - 20

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    })
  }

  // Fechar menu mobile após navegação
  closeMobileMenu()
}

/* ========================================
   13. ANIMAÇÕES DE SCROLL
   - Intersection Observer para performance
   - Animações de entrada dos elementos
   - Fallback para navegadores antigos
======================================== */

/**
 * Configura animações de entrada baseadas no scroll
 * Usa Intersection Observer para melhor performance
 */
function setupScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal-left, .reveal-right")

  // Verificar suporte ao Intersection Observer
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    revealElements.forEach((element) => {
      observer.observe(element)
    })
  } else {
    // Fallback para navegadores sem suporte
    revealElements.forEach((element) => {
      element.classList.add("revealed")
    })
  }
}

/**
 * Fallback para animações de revelação
 * Usado em navegadores sem Intersection Observer
 */
function revealElements() {
  const reveals = document.querySelectorAll(".reveal-left, .reveal-right")

  reveals.forEach((element) => {
    if (element.classList.contains("revealed")) return

    const elementTop = element.getBoundingClientRect().top
    const elementVisible = 150

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("revealed")
    }
  })
}

/* ========================================
   14. VALIDAÇÃO DO FORMULÁRIO
   - Validação em tempo real
   - Feedback visual imediato
   - Acessibilidade considerada
======================================== */

/**
 * Configura validação em tempo real para o formulário
 */
function setupFormValidation() {
  const contactForm = document.getElementById("contactForm")
  if (!contactForm) return

  const inputs = contactForm.querySelectorAll("input, textarea")

  inputs.forEach((input) => {
    // Validar quando o campo perde o foco
    input.addEventListener("blur", validateField)

    // Limpar erros quando o usuário digita
    input.addEventListener("input", clearFieldError)
  })
}

/**
 * Valida um campo específico
 * @param {Event} e - Evento do campo
 * @returns {boolean} - True se válido, false se inválido
 */
function validateField(e) {
  const field = e.target
  const value = field.value.trim()

  // Limpar erro anterior
  clearFieldError(e)

  // Validação de email
  if (field.type === "email" && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      showFieldError(field, "Email inválido")
      return false
    }
  }

  // Validação de telefone
  if (field.type === "tel" && value) {
    const phoneRegex = /^$$\d{2}$$\s\d{4,5}-\d{4}$/
    if (!phoneRegex.test(value)) {
      showFieldError(field, "Formato: (11) 91234-5678")
      return false
    }
  }

  // Validação de campos obrigatórios
  if (field.required && !value) {
    showFieldError(field, "Este campo é obrigatório")
    return false
  }

  return true
}

/**
 * Exibe erro visual para um campo
 * @param {HTMLElement} field - Campo com erro
 * @param {string} message - Mensagem de erro
 */
function showFieldError(field, message) {
  field.classList.add("error")

  const errorId = field.name + "Error"
  const errorDiv = document.getElementById(errorId)

  if (errorDiv) {
    errorDiv.textContent = message
    errorDiv.classList.add("show")
  }
}

/**
 * Remove erro visual de um campo
 * @param {Event} e - Evento do campo
 */
function clearFieldError(e) {
  const field = e.target
  field.classList.remove("error")

  const errorId = field.name + "Error"
  const errorDiv = document.getElementById(errorId)

  if (errorDiv) {
    errorDiv.classList.remove("show")
  }
}

/* ========================================
   15. MÁSCARA DE TELEFONE
   - Formatação automática durante digitação
   - Padrão brasileiro: (11) 91234-5678
   - Previne caracteres inválidos
======================================== */

/**
 * Configura máscara automática para o campo de telefone
 */
function setupPhoneMask() {
  const phoneInput = document.getElementById("contact")
  if (!phoneInput) return

  // Aplicar máscara durante digitação
  phoneInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "") // Remove não-dígitos

    // Aplicar formatação progressiva
    if (value.length <= 11) {
      value = value.replace(/(\d{2})(\d)/, "($1) $2") // (11)
      value = value.replace(/(\d{4,5})(\d{4})$/, "$1-$2") // 91234-5678
    }

    e.target.value = value
  })

  // Prevenir entrada de caracteres não numéricos
  phoneInput.addEventListener("keypress", (e) => {
    const char = String.fromCharCode(e.which)
    if (!/[0-9]/.test(char) && e.which !== 8 && e.which !== 0) {
      e.preventDefault()
    }
  })
}

/* ========================================
   16. CONTADOR DE CARACTERES
   - Feedback visual para textarea
   - Aviso quando próximo do limite
   - Previne excesso de caracteres
======================================== */

/**
 * Configura contador de caracteres para o campo de mensagem
 */
function setupCharacterCounter() {
  const textarea = document.getElementById("message")
  const counter = document.getElementById("charCounter")
  const maxLength = 500

  if (!textarea || !counter) return

  textarea.addEventListener("input", function () {
    const remaining = maxLength - this.value.length
    counter.textContent = `${remaining} caracteres restantes`

    // Aviso visual quando próximo do limite
    if (remaining < 50) {
      counter.classList.add("warning")
    } else {
      counter.classList.remove("warning")
    }

    // Prevenir excesso (fallback para maxlength)
    if (remaining < 0) {
      this.value = this.value.substring(0, maxLength)
      counter.textContent = "0 caracteres restantes"
    }
  })
}

/* ========================================
   17. ENVIO DO FORMULÁRIO
   - Validação completa antes do envio
   - Feedback visual durante processamento
   - Simulação de envio (substituir por integração real)
======================================== */

/**
 * Processa o envio do formulário de contato
 * @param {Event} e - Evento de submit
 */
function handleFormSubmit(e) {
  e.preventDefault()

  console.log("📧 Processando envio do formulário...")

  const contactForm = document.getElementById("contactForm")

  // Validar todos os campos obrigatórios
  const inputs = contactForm.querySelectorAll("input[required], textarea[required]")
  let isValid = true

  inputs.forEach((input) => {
    if (!validateField({ target: input })) {
      isValid = false
    }
  })

  // Se há erros, mostrar toast e parar
  if (!isValid) {
    createToast("Por favor, corrija os erros no formulário", "error")
    return
  }

  // Mostrar estado de loading
  const submitBtn = document.getElementById("submitBtn")
  const btnText = submitBtn.querySelector(".btn-text")
  const btnLoading = submitBtn.querySelector(".btn-loading")

  if (submitBtn && btnText && btnLoading) {
    submitBtn.disabled = true
    btnText.style.display = "none"
    btnLoading.style.display = "inline-flex"
  }

  // Simular envio (substituir por integração real com backend)
  setTimeout(() => {
    // Restaurar botão
    if (submitBtn && btnText && btnLoading) {
      submitBtn.disabled = false
      btnText.style.display = "inline"
      btnLoading.style.display = "none"
    }

    // Limpar formulário
    contactForm.reset()

    // Reset contador de caracteres
    const counter = document.getElementById("charCounter")
    if (counter) {
      counter.textContent = "500 caracteres restantes"
      counter.classList.remove("warning")
    }

    // Feedback de sucesso
    createToast("Mensagem enviada com sucesso! Entraremos em contato em breve.", "success")

    console.log("✅ Formulário enviado com sucesso!")
  }, 2000) // 2 segundos de simulação
}

/* ========================================
   18. FUNÇÃO DE BUSCA
   - Filtragem em tempo real dos serviços
   - Busca por título e descrição
   - Feedback quando não há resultados
======================================== */

/**
 * Filtra serviços baseado no termo de busca
 * Chamado a cada digitação no campo de busca
 */
function filterServices() {
  const searchInput = document.getElementById("searchInput")
  const serviceCards = document.querySelectorAll(".servico-card")

  if (!searchInput) return

  const searchTerm = searchInput.value.toLowerCase()

  // Filtrar cada card
  serviceCards.forEach((card) => {
    const title = card.querySelector(".servico-titulo").textContent.toLowerCase()
    const description = card.querySelector(".servico-descricao").textContent.toLowerCase()

    // Verificar se o termo está no título ou descrição
    if (title.includes(searchTerm) || description.includes(searchTerm)) {
      card.style.display = "block"
      card.style.animation = "fadeIn 0.3s ease"
    } else {
      card.style.display = "none"
    }
  })

  // Mostrar mensagem se não há resultados
  const visibleCards = Array.from(serviceCards).filter((card) => card.style.display !== "none")
  const servicesGrid = document.querySelector(".servicos-grid")

  let noResultsMsg = document.querySelector(".no-results")

  if (visibleCards.length === 0 && searchTerm) {
    // Criar mensagem se não existe
    if (!noResultsMsg) {
      noResultsMsg = document.createElement("div")
      noResultsMsg.className = "no-results"
      noResultsMsg.innerHTML =
        '<p style="text-align: center; color: #9ca3af; grid-column: 1/-1;">Nenhum serviço encontrado para sua busca.</p>'
      servicesGrid.appendChild(noResultsMsg)
    }
  } else if (noResultsMsg) {
    // Remover mensagem se há resultados
    noResultsMsg.remove()
  }
}

/* ========================================
   19. FUNÇÕES DO MODAL
   - Exibição de detalhes dos serviços
   - Controle de abertura/fechamento
   - Acessibilidade e navegação por teclado
======================================== */

/**
 * Abre modal com detalhes de um serviço específico
 * @param {string} serviceKey - Chave do serviço no objeto serviceData
 */
function openServiceModal(serviceKey) {
  const modal = document.getElementById("serviceModal")
  const modalBody = document.getElementById("modalBody")
  const service = serviceData[serviceKey]

  if (service && modal && modalBody) {
    // Preencher conteúdo do modal
    modalBody.innerHTML = `
            <h3 id="modalTitle">${service.title}</h3>
            ${service.content}
            <div style="margin-top: 2rem; text-align: center;">
                <button class="cta-button" onclick="scrollToSection('contato'); closeModal();">
                    Solicitar Orçamento
                </button>
            </div>
        `

    // Mostrar modal
    modal.style.display = "block"
    document.body.style.overflow = "hidden" // Prevenir scroll do body

    // Foco para acessibilidade
    modal.focus()

    // Animação de entrada
    setTimeout(() => {
      modal.classList.add("show")
    }, 10)
  }
}

/**
 * Fecha o modal de serviços
 */
function closeModal() {
  const modal = document.getElementById("serviceModal")
  if (modal) {
    modal.classList.remove("show")

    // Aguardar animação antes de ocultar
    setTimeout(() => {
      modal.style.display = "none"
      document.body.style.overflow = "auto" // Restaurar scroll do body
    }, 300)
  }
}

/* ========================================
   20. TOAST NOTIFICATIONS
   - Sistema de notificações temporárias
   - Diferentes tipos (sucesso, erro, info, aviso)
   - Auto-dismiss e dismiss manual
======================================== */

/**
 * Cria uma notificação toast
 * @param {string} message - Mensagem a ser exibida
 * @param {string} type - Tipo: 'success', 'error', 'info', 'warning'
 */
function createToast(message, type = "info") {
  const toastContainer = document.getElementById("toastContainer")
  if (!toastContainer) return

  // Criar elemento toast
  const toast = document.createElement("div")
  toast.className = `toast ${type}`
  toast.textContent = message

  // Adicionar ao container
  toastContainer.appendChild(toast)

  // Auto-dismiss após 4 segundos
  setTimeout(() => {
    toast.style.animation = "slideOutRight 0.3s ease"
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove()
      }
    }, 300)
  }, 4000)

  // Permitir dismiss manual clicando no toast
  toast.addEventListener("click", () => {
    toast.style.animation = "slideOutRight 0.3s ease"
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove()
      }
    }, 300)
  })
}

/* ========================================
   21. NAVEGAÇÃO POR TECLADO
   - Acessibilidade via teclado
   - Atalhos úteis para navegação
   - Controle do modal e carrossel
======================================== */

/**
 * Gerencia navegação e atalhos de teclado
 * @param {KeyboardEvent} e - Evento de teclado
 */
function handleKeyboardNavigation(e) {
  // Fechar modal com Escape
  if (e.key === "Escape") {
    closeModal()
  }

  // Navegar carrossel com setas em mobile
  if (isMobile && isCarouselInitialized) {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      moveServicesCarousel(-1)
      moveTestimonialsCarousel(-1)
    }
    if (e.key === "ArrowRight") {
      e.preventDefault()
      moveServicesCarousel(1)
      moveTestimonialsCarousel(1)
    }
  }

  // Voltar ao topo com Ctrl + Seta para cima
  if (e.key === "ArrowUp" && e.ctrlKey) {
    e.preventDefault()
    scrollToTop()
  }

  // Ir para contato com Ctrl + Enter
  if (e.key === "Enter" && e.ctrlKey) {
    e.preventDefault()
    scrollToSection("contato")
  }
}

/* ========================================
   22. FUNÇÕES UTILITÁRIAS
   - Helpers para otimização de performance
   - Debounce e throttle para eventos
   - Reutilizáveis em todo o projeto
======================================== */

/**
 * Debounce - Atrasa execução de função até que pare de ser chamada
 * Útil para eventos como resize, input, etc.
 * @param {Function} func - Função a ser executada
 * @param {number} wait - Tempo de espera em ms
 * @returns {Function} - Função debounced
 */
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle - Limita execução de função a um intervalo específico
 * Útil para eventos de scroll, mousemove, etc.
 * @param {Function} func - Função a ser executada
 * @param {number} limit - Intervalo mínimo entre execuções em ms
 * @returns {Function} - Função throttled
 */
function throttle(func, limit) {
  let inThrottle
  return function () {
    const args = arguments

    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Throttle scroll events para melhor performance (~60fps)
const throttledHandleScroll = throttle(handleScroll, 16)

/* ========================================
   23. DEBUG E DESENVOLVIMENTO
   - Funções para debug durante desenvolvimento
   - Logs informativos
   - Remover em produção
======================================== */

/**
 * Função para debug do carrossel
 * Útil durante desenvolvimento - remover em produção
 */
function debugCarousel() {
  console.log("🔍 Debug do Carrossel:")
  console.log(`- isMobile: ${isMobile}`)
  console.log(`- isCarouselInitialized: ${isCarouselInitialized}`)
  console.log(`- servicesCurrentIndex: ${servicesCurrentIndex}`)
  console.log(`- testimonialsCurrentIndex: ${testimonialsCurrentIndex}`)
  console.log(`- totalServices: ${totalServices}`)
  console.log(`- totalTestimonials: ${totalTestimonials}`)
  console.log(`- Window width: ${window.innerWidth}px`)

  // Informações adicionais sobre elementos
  const servicesGrid = document.getElementById("servicesGrid")
  const testimonialsGrid = document.getElementById("testimonialsGrid")

  if (servicesGrid) {
    console.log(`- Services transform: ${servicesGrid.style.transform}`)
  }
  if (testimonialsGrid) {
    console.log(`- Testimonials transform: ${testimonialsGrid.style.transform}`)
  }
}

// Expor função de debug globalmente (remover em produção)
window.debugCarousel = debugCarousel

// Logs finais de inicialização
console.log("🚀 Site do Dr. Danilo Short carregado com sucesso!")
console.log("📱 Carrossel responsivo ativo!")
console.log("✨ Todas as funcionalidades inicializadas!")
console.log("🔍 Use debugCarousel() no console para debug")
