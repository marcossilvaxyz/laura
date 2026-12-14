"use strict"

/* ==================================================
 para laura meu amor
================================================== */

// inicialização
document.addEventListener("DOMContentLoaded", () => {
    initializeWelcomeScreen()
    initializeFallingPetals()
    initializeHeader()
    initializeMobileMenu()
    initializeAboutPhotos()
    initializeNavigation()
    initializeMusic()
    initializeLetters()
    initializeGallery()
    initializeFullGallery()
    initializeLoveCounter()
    initializeDailyQuote()
    initializeScrollAnimations()
    initializeSecretMessage()
})

// utilitários
function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function debounce(callback, delay = 200) {
    let timerId

    return (...argumentsList) => {
        window.clearTimeout(timerId)
        timerId = window.setTimeout(() => callback(...argumentsList), delay)
    }
}

function trapFocus(event, container) {
    if (event.key !== "Tab") return

    const focusableElements = Array.from(
        container.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
    ).filter(element => {
        const style = window.getComputedStyle(element)

        return !element.hidden && style.display !== "none" && style.visibility !== "hidden"
    })

    if (!focusableElements.length) {
        event.preventDefault()
        return
    }

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
        return
    }

    if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
    }
}

function updateBodyLock() {
    const menuIsOpen = document.getElementById("navigation").classList.contains("active")
    const modalIsOpen = document.querySelector(".gallery-modal.open, .full-gallery-modal.open")

    document.body.classList.toggle("menu-open", menuIsOpen)
    document.body.classList.toggle("modal-open", Boolean(modalIsOpen))
}

function scrollToElement(element, block = "start") {
    element.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block
    })
}

// pétalas caindo
function initializeFallingPetals() {
    const decoration = document.querySelector(".background-decoration")
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const colors = [
        "linear-gradient(145deg, #f4dfc1, #d8a58a 52%, #a8664f)",
        "linear-gradient(145deg, #f7e8cf, #d9aa90 55%, #9e5f49)",
        "linear-gradient(145deg, #efd8c1, #c98f78 58%, #8b4e3d)",
        "linear-gradient(145deg, #f5dfca, #d7a083 54%, #a96650)",
        "linear-gradient(145deg, #f9ead8, #dbb092 55%, #aa6b50)"
    ]

    const randomBetween = (minimum, maximum) => {
        return Math.random() * (maximum - minimum) + minimum
    }

    const getPetalAmount = () => {
        if (window.innerWidth <= 460) return 7
        if (window.innerWidth <= 850) return 10
        if (window.innerWidth <= 1200) return 13

        return 16
    }

    const createPetal = (index, total) => {
        const petal = document.createElement("span")
        const basePosition = ((index + 0.5) / total) * 100
        const position = Math.min(98, Math.max(2, basePosition + randomBetween(-4.5, 4.5)))
        const width = randomBetween(10, 17)
        const duration = randomBetween(13, 23)

        petal.className = `floating-leaf generated-petal petal-${index + 1}`
        petal.setAttribute("aria-hidden", "true")
        petal.style.left = `${position}%`
        petal.style.width = `${width.toFixed(1)}px`
        petal.style.height = `${(width * randomBetween(1.45, 1.75)).toFixed(1)}px`
        petal.style.opacity = randomBetween(0.22, 0.42).toFixed(2)
        petal.style.animationDuration = `${duration.toFixed(2)}s`
        petal.style.animationDelay = `${randomBetween(-duration, 0).toFixed(2)}s`
        petal.style.background = colors[index % colors.length]
        petal.style.filter = `blur(${randomBetween(0, 0.3).toFixed(2)}px)`

        const shapes = [
            "85% 15% 75% 25% / 70% 30% 75% 25%",
            "70% 30% 85% 15% / 80% 20% 70% 30%",
            "80% 20% 70% 30% / 65% 35% 80% 20%"
        ]

        petal.style.borderRadius = shapes[index % shapes.length]

        return petal
    }

    const buildPetals = () => {
        decoration.replaceChildren()
        decoration.hidden = motionQuery.matches

        if (motionQuery.matches) return

        const amount = getPetalAmount()
        const fragment = document.createDocumentFragment()

        for (let index = 0; index < amount; index += 1) {
            fragment.appendChild(createPetal(index, amount))
        }

        decoration.appendChild(fragment)
    }

    buildPetals()

    document.addEventListener("visibilitychange", () => {
        decoration.querySelectorAll(".generated-petal").forEach(petal => {
            petal.style.animationPlayState = document.hidden ? "paused" : "running"
        })
    })

    window.addEventListener("resize", debounce(buildPetals, 250), { passive: true })
    motionQuery.addEventListener("change", buildPetals)
}

// cabeçalho ao rolar
function initializeHeader() {
    const header = document.getElementById("header")

    const updateHeader = () => {
        header.classList.toggle("scroll", window.scrollY > 70)
    }

    updateHeader()
    window.addEventListener("scroll", updateHeader, { passive: true })
}

// menu mobile
function initializeMobileMenu() {
    const menuButton = document.getElementById("menuButton")
    const navigation = document.getElementById("navigation")
    const navigationLinks = navigation.querySelectorAll(".navigation-link")

    const setMenuState = (isOpen, restoreFocus = false) => {
        menuButton.classList.toggle("active", isOpen)
        navigation.classList.toggle("active", isOpen)
        menuButton.setAttribute("aria-expanded", String(isOpen))
        menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu")

        updateBodyLock()

        if (!isOpen && restoreFocus) {
            menuButton.focus()
        }
    }

    menuButton.addEventListener("click", () => {
        setMenuState(!navigation.classList.contains("active"))
    })

    navigationLinks.forEach(link => {
        link.addEventListener("click", () => setMenuState(false))
    })

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navigation.classList.contains("active")) {
            setMenuState(false, true)
        }
    })

    document.addEventListener("click", event => {
        if (!navigation.classList.contains("active")) return

        const navigationList = navigation.querySelector(".navigation-list")
        const clickedMenu = navigationList.contains(event.target) || menuButton.contains(event.target)

        if (!clickedMenu) {
            setMenuState(false)
        }
    })

    window.addEventListener("resize", debounce(() => {
        if (window.innerWidth > 1050) {
            setMenuState(false)
        }
    }, 150), { passive: true })
}

// fotos sobre ela
function initializeAboutPhotos() {
    const photoArea = document.querySelector(".about-photo-area")
    const photos = Array.from(photoArea.querySelectorAll(".about-main-photo, .about-small-photo"))

    const resetPhotos = () => {
        photoArea.classList.remove("photo-selected")
        photos.forEach(photo => photo.classList.remove("photo-active"))
    }

    photos.forEach(photo => {
        photo.addEventListener("click", event => {
            event.stopPropagation()

            const isActive = photo.classList.contains("photo-active")

            resetPhotos()

            if (!isActive) {
                photoArea.classList.add("photo-selected")
                photo.classList.add("photo-active")
            }
        })
    })

    document.addEventListener("click", event => {
        if (!photoArea.contains(event.target)) {
            resetPhotos()
        }
    })

    window.addEventListener("resize", debounce(() => {
        if (window.innerWidth > 700) {
            resetPhotos()
        }
    }, 150), { passive: true })
}

// navegação e link ativo
function initializeNavigation() {
    const navigationLinks = Array.from(document.querySelectorAll('.navigation-link[href^="#"]'))
    const sections = navigationLinks.map(link => document.querySelector(link.getAttribute("href")))

    const setActiveLink = sectionId => {
        navigationLinks.forEach(link => {
            const isActive = link.getAttribute("href") === `#${sectionId}`

            link.classList.toggle("active", isActive)

            if (isActive) {
                link.setAttribute("aria-current", "page")
            } else {
                link.removeAttribute("aria-current")
            }
        })
    }

    navigationLinks.forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href")
            const target = document.querySelector(targetId)

            event.preventDefault()
            scrollToElement(target)
            history.replaceState(null, "", targetId)
        })
    })

    const visibleSections = new Map()

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                visibleSections.set(entry.target.id, entry.intersectionRatio)
            } else {
                visibleSections.delete(entry.target.id)
            }
        })

        const activeSection = Array.from(visibleSections.entries())
            .sort((first, second) => second[1] - first[1])[0]

        if (activeSection) {
            setActiveLink(activeSection[0])
        }
    }, {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75]
    })

    sections.forEach(section => observer.observe(section))

    if (window.location.hash) {
        const initialSection = document.querySelector(window.location.hash)

        if (initialSection) {
            window.setTimeout(() => scrollToElement(initialSection), 150)
        }
    }
}

// música
function initializeMusic() {
    const musicButton = document.getElementById("musicButton")
    const backgroundMusic = document.getElementById("backgroundMusic")
    const icon = musicButton.querySelector("i")
    const savedVolume = Number(window.localStorage.getItem("caderno-music-volume"))

    backgroundMusic.muted = false
    backgroundMusic.volume = savedVolume > 0 && savedVolume <= 1 ? savedVolume : 0.35

    const updateMusicButton = () => {
        const isPlaying = !backgroundMusic.paused && !backgroundMusic.ended
        const action = isPlaying ? "Pausar música" : "Tocar música"

        musicButton.classList.toggle("playing", isPlaying)
        musicButton.setAttribute("aria-pressed", String(isPlaying))
        musicButton.setAttribute("aria-label", action)
        musicButton.setAttribute("title", action)
        icon.className = isPlaying ? "fa-solid fa-pause" : "fa-solid fa-music"
    }

    musicButton.addEventListener("click", async () => {
        if (!backgroundMusic.paused) {
            backgroundMusic.pause()
            return
        }

        musicButton.disabled = true

        try {
            await backgroundMusic.play()
        } catch (error) {
            console.error("Não foi possível reproduzir a música:", error)
        } finally {
            musicButton.disabled = false
            updateMusicButton()
        }
    })

    backgroundMusic.addEventListener("play", updateMusicButton)
    backgroundMusic.addEventListener("pause", updateMusicButton)
    backgroundMusic.addEventListener("ended", updateMusicButton)

    backgroundMusic.addEventListener("volumechange", () => {
        window.localStorage.setItem("caderno-music-volume", String(backgroundMusic.volume))
    })

    backgroundMusic.addEventListener("error", () => {
        musicButton.disabled = true
        musicButton.setAttribute("aria-label", "Música indisponível")
        musicButton.setAttribute("title", "Música indisponível")
    })

    updateMusicButton()
}

// cartas
function initializeLetters() {
    const letterButtons = Array.from(document.querySelectorAll("[data-letter]"))
    const letterContents = Array.from(document.querySelectorAll("[data-letter-content]"))
    const letterReader = document.querySelector(".letter-reader")

    const openLetter = (letterId, scrollToReader = false) => {
        letterButtons.forEach(button => {
            const isActive = button.dataset.letter === letterId

            button.classList.toggle("active", isActive)
            button.setAttribute("aria-pressed", String(isActive))
            button.setAttribute("aria-selected", String(isActive))
        })

        letterContents.forEach(letter => {
            const isActive = letter.id === letterId

            letter.hidden = !isActive
            letter.classList.toggle("active", isActive)
            letter.setAttribute("aria-hidden", String(!isActive))
        })

        if (scrollToReader && window.innerWidth <= 1050) {
            window.setTimeout(() => scrollToElement(letterReader), 80)
        }
    }

    letterButtons.forEach(button => {
        button.addEventListener("click", () => {
            openLetter(button.dataset.letter, true)
        })
    })

    const initialButton = letterButtons.find(button => button.classList.contains("active")) || letterButtons[0]

    openLetter(initialButton.dataset.letter)
}

// visualizador das fotos
function initializeGallery() {
    const featuredItems = Array.from(document.querySelectorAll("[data-gallery-item]"))
    const fullGalleryItems = Array.from(document.querySelectorAll("[data-full-gallery-item]"))
    const modal = document.getElementById("galleryModal")
    const modalImage = document.getElementById("galleryModalImage")
    const modalCaption = document.getElementById("galleryModalCaption")
    const closeButton = document.getElementById("galleryModalClose")
    const previousButton = document.getElementById("galleryPrevious")
    const nextButton = document.getElementById("galleryNext")

    let activeItems = []
    let currentImageIndex = 0
    let lastFocusedElement = null
    let touchStartX = 0
    let touchStartY = 0

    const getGalleryData = (item, index) => {
        const image = item.querySelector("img")
        const caption = item.querySelector("figcaption, [data-caption]")

        return {
            source: image.currentSrc || image.src,
            alt: image.alt || "Fotografia da galeria",
            caption: caption?.textContent.trim() || `Fotografia ${index + 1} de ${activeItems.length}`
        }
    }

    const preloadImage = index => {
        const normalizedIndex = (index + activeItems.length) % activeItems.length
        const image = activeItems[normalizedIndex].querySelector("img")
        const preload = new Image()

        preload.src = image.currentSrc || image.src
    }

    const updateModalContent = () => {
        const imageData = getGalleryData(activeItems[currentImageIndex], currentImageIndex)
        const hasMultipleImages = activeItems.length > 1

        modalImage.classList.add("loading")
        modalImage.src = imageData.source
        modalImage.alt = imageData.alt
        modalCaption.textContent = imageData.caption

        modal.setAttribute("aria-label", `Fotografia ${currentImageIndex + 1} de ${activeItems.length}`)
        previousButton.setAttribute("aria-label", `Fotografia anterior. Atual: ${currentImageIndex + 1} de ${activeItems.length}`)
        nextButton.setAttribute("aria-label", `Próxima fotografia. Atual: ${currentImageIndex + 1} de ${activeItems.length}`)

        previousButton.hidden = !hasMultipleImages
        previousButton.disabled = !hasMultipleImages
        nextButton.hidden = !hasMultipleImages
        nextButton.disabled = !hasMultipleImages

        preloadImage(currentImageIndex - 1)
        preloadImage(currentImageIndex + 1)
    }

    const openModal = (items, index, triggerElement) => {
        activeItems = items
        currentImageIndex = index
        lastFocusedElement = triggerElement

        updateModalContent()
        modal.classList.add("open")
        modal.setAttribute("aria-hidden", "false")
        document.body.classList.add("photo-modal-open")

        updateBodyLock()
        window.requestAnimationFrame(() => closeButton.focus())
    }

    const closeModal = () => {
        modal.classList.remove("open")
        modal.setAttribute("aria-hidden", "true")
        modalImage.removeAttribute("src")
        modalImage.alt = ""
        modalCaption.textContent = ""
        document.body.classList.remove("photo-modal-open")

        updateBodyLock()
        lastFocusedElement?.focus({ preventScroll: true })
    }

    const showImage = index => {
        currentImageIndex = (index + activeItems.length) % activeItems.length
        updateModalContent()
    }

    const showPreviousImage = () => showImage(currentImageIndex - 1)
    const showNextImage = () => showImage(currentImageIndex + 1)

    const bindGalleryItems = (items, buttonSelector) => {
        items.forEach((item, index) => {
            const openButton = item.querySelector(buttonSelector)

            openButton.addEventListener("click", () => {
                openModal(items, index, openButton)
            })
        })
    }

    bindGalleryItems(featuredItems, ".gallery-open-button")
    bindGalleryItems(fullGalleryItems, ".full-gallery-photo")

    closeButton.addEventListener("click", closeModal)
    previousButton.addEventListener("click", showPreviousImage)
    nextButton.addEventListener("click", showNextImage)

    modalImage.addEventListener("load", () => {
        modalImage.classList.remove("loading")
    })

    modalImage.addEventListener("error", () => {
        modalImage.classList.remove("loading")
        modalCaption.textContent = "Não foi possível carregar esta fotografia."
    })

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal()
        }
    })

    document.addEventListener("keydown", event => {
        if (!modal.classList.contains("open")) return

        trapFocus(event, modal)

        const actions = {
            Escape: closeModal,
            ArrowLeft: showPreviousImage,
            ArrowRight: showNextImage,
            Home: () => showImage(0),
            End: () => showImage(activeItems.length - 1)
        }

        const action = actions[event.key]

        if (action) {
            event.preventDefault()
            action()
        }
    })

    modal.addEventListener("touchstart", event => {
        const touch = event.changedTouches[0]

        touchStartX = touch.clientX
        touchStartY = touch.clientY
    }, { passive: true })

    modal.addEventListener("touchend", event => {
        const touch = event.changedTouches[0]
        const distanceX = touch.clientX - touchStartX
        const distanceY = touch.clientY - touchStartY

        if (Math.abs(distanceX) < 50 || Math.abs(distanceX) < Math.abs(distanceY)) return

        distanceX > 0 ? showPreviousImage() : showNextImage()
    }, { passive: true })
}

// galeria completa
function initializeFullGallery() {
    const openButton = document.getElementById("openFullGallery")
    const modal = document.getElementById("fullGalleryModal")
    const closeButton = document.getElementById("fullGalleryClose")
    const photoModal = document.getElementById("galleryModal")

    let lastFocusedElement = null

    const openGallery = () => {
        lastFocusedElement = document.activeElement
        modal.classList.add("open")
        modal.setAttribute("aria-hidden", "false")
        openButton.setAttribute("aria-expanded", "true")
        modal.scrollTop = 0

        updateBodyLock()
        window.requestAnimationFrame(() => closeButton.focus())
    }

    const closeGallery = () => {
        if (photoModal.classList.contains("open")) return

        modal.classList.remove("open")
        modal.setAttribute("aria-hidden", "true")
        openButton.setAttribute("aria-expanded", "false")

        updateBodyLock()
        lastFocusedElement?.focus({ preventScroll: true })
    }

    openButton.addEventListener("click", openGallery)
    closeButton.addEventListener("click", closeGallery)

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeGallery()
        }
    })

    document.addEventListener("keydown", event => {
        if (!modal.classList.contains("open") || photoModal.classList.contains("open")) return

        trapFocus(event, modal)

        if (event.key === "Escape") {
            event.preventDefault()
            closeGallery()
        }
    })
}

// contador
function initializeLoveCounter() {
    const counter = document.getElementById("loveCounter")
    const startDate = new Date(counter.dataset.startDate)
    const elements = {
        years: document.getElementById("years"),
        months: document.getElementById("months"),
        days: document.getElementById("days"),
        hours: document.getElementById("hours"),
        minutes: document.getElementById("minutes"),
        seconds: document.getElementById("seconds")
    }

    const formatNumber = number => {
        return String(Math.max(0, number)).padStart(2, "0")
    }

    const getDaysInMonth = (year, month) => {
        return new Date(year, month + 1, 0).getDate()
    }

    const addCalendarYears = (date, years) => {
        const result = new Date(date)
        const targetYear = date.getFullYear() + years
        const targetMonth = date.getMonth()
        const targetDay = Math.min(date.getDate(), getDaysInMonth(targetYear, targetMonth))

        result.setFullYear(targetYear, targetMonth, targetDay)

        return result
    }

    const addCalendarMonths = (date, months) => {
        const result = new Date(date)
        const totalMonths = date.getFullYear() * 12 + date.getMonth() + months
        const targetYear = Math.floor(totalMonths / 12)
        const targetMonth = ((totalMonths % 12) + 12) % 12
        const targetDay = Math.min(date.getDate(), getDaysInMonth(targetYear, targetMonth))

        result.setFullYear(targetYear, targetMonth, targetDay)

        return result
    }

    const calculateDifference = () => {
        const now = new Date()

        if (now < startDate) {
            return {
                years: 0,
                months: 0,
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0
            }
        }

        let years = now.getFullYear() - startDate.getFullYear()
        let cursor = addCalendarYears(startDate, years)

        if (cursor > now) {
            years -= 1
            cursor = addCalendarYears(startDate, years)
        }

        let months = (now.getFullYear() - cursor.getFullYear()) * 12 + now.getMonth() - cursor.getMonth()
        let monthCursor = addCalendarMonths(cursor, months)

        if (monthCursor > now) {
            months -= 1
            monthCursor = addCalendarMonths(cursor, months)
        }

        const totalSeconds = Math.floor((now.getTime() - monthCursor.getTime()) / 1000)

        return {
            years,
            months,
            days: Math.floor(totalSeconds / 86400),
            hours: Math.floor((totalSeconds % 86400) / 3600),
            minutes: Math.floor((totalSeconds % 3600) / 60),
            seconds: totalSeconds % 60
        }
    }

    const updateCounter = () => {
        const difference = calculateDifference()

        Object.entries(difference).forEach(([unit, value]) => {
            const formattedValue = formatNumber(value)

            if (elements[unit].textContent !== formattedValue) {
                elements[unit].textContent = formattedValue
            }
        })
    }

    let intervalId

    const startCounter = () => {
        window.clearInterval(intervalId)
        updateCounter()
        intervalId = window.setInterval(updateCounter, 1000)
    }

    startCounter()

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            window.clearInterval(intervalId)
        } else {
            startCounter()
        }
    })
}

// frase diária
function initializeDailyQuote() {
    const dailyQuote = document.getElementById("dailyQuote")
    const updateHour = 7
    const quotes = [
        "“Que você nunca se esqueça de mim...”",
        "“Algumas pessoas parecem lar.”",
        "“Você sempre será a minha página favorita.”",
        "“Seu sorriso deixa qualquer estação mais bonita.”",
        "“Existem pessoas que transformam presença em poesia.”",
        "“Você faz os dias comuns serem especiais.”",
        "“Meu lugar favorito é perto de você.”",
        "“Sempre lembro de você quando vejo lírios.”",
        "“O mundo parece mais bonito através dos seus olhos.”",
        "“Você tem todas as cores bonitas do outono.”",
        "“Há sentimentos que merecem ser escritos à mão.”",
        "“O mar ficou mais bonito depois que lembrou você.”",
        "“Em cada página minha, existe um pouco de você.”",
        "“Você é a parte bonita dos meus pensamentos.”",
        "“Até os dias silenciosos ficam melhores com você.”",
        "“Alguns encontros parecem escritos pelo destino.”"
    ]

    const updateQuote = () => {
        const quoteDate = new Date()

        if (quoteDate.getHours() < updateHour) {
            quoteDate.setDate(quoteDate.getDate() - 1)
        }

        const dayNumber = Math.floor(
            Date.UTC(quoteDate.getFullYear(), quoteDate.getMonth(), quoteDate.getDate()) / 86400000
        )

        dailyQuote.textContent = quotes[dayNumber % quotes.length]
    }

    const scheduleNextQuote = () => {
        const now = new Date()
        const nextUpdate = new Date(now)

        nextUpdate.setHours(updateHour, 0, 0, 0)

        if (nextUpdate <= now) {
            nextUpdate.setDate(nextUpdate.getDate() + 1)
        }

        window.setTimeout(() => {
            updateQuote()
            scheduleNextQuote()
        }, nextUpdate.getTime() - now.getTime())
    }

    dailyQuote.setAttribute("aria-live", "polite")
    updateQuote()
    scheduleNextQuote()

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            updateQuote()
        }
    })
}

// animações ao rolar
function initializeScrollAnimations() {
    const animatedElements = Array.from(
        document.querySelectorAll([
            ".section-header",
            ".section-description",
            ".about-photo-area",
            ".about-content",
            ".gallery-item",
            ".letter-envelope",
            ".letter-reader",
            ".time-content",
            ".memories-summary",
            ".small-thing"
        ].join(","))
    )

    if (prefersReducedMotion()) {
        animatedElements.forEach(element => element.classList.add("visible"))
        return
    }

    animatedElements.forEach((element, index) => {
        element.classList.add("reveal")
        element.style.setProperty("--reveal-order", String(index))
    })

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return

            entry.target.classList.add("visible")
            currentObserver.unobserve(entry.target)
        })
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -45px 0px"
    })

    animatedElements.forEach(element => observer.observe(element))
}

// abertura
function initializeWelcomeScreen() {
    const welcomeScreen = document.getElementById("welcomeScreen")
    const welcomeButton = document.getElementById("welcomeButton")
    const silentButton = document.getElementById("welcomeSilentButton")
    const backgroundMusic = document.getElementById("backgroundMusic")
    const firstHeroButton = document.querySelector(".hero .button")

    let isClosing = false

    const finishClosing = () => {
        welcomeScreen.classList.remove("open", "closing")
        welcomeScreen.hidden = true
        isClosing = false
        firstHeroButton.focus({ preventScroll: true })
    }

    const closeWelcome = playMusic => {
        if (isClosing) return

        isClosing = true
        welcomeButton.disabled = true
        silentButton.disabled = true

        if (playMusic) {
            backgroundMusic.play().catch(error => {
                console.warn("A música não pôde ser iniciada:", error)
            })
        }

        welcomeScreen.classList.add("closing")
        welcomeScreen.setAttribute("aria-hidden", "true")
        document.body.classList.remove("welcome-open")

        if (prefersReducedMotion()) {
            finishClosing()
        } else {
            window.setTimeout(finishClosing, 560)
        }
    }

    welcomeScreen.hidden = false
    welcomeScreen.setAttribute("aria-hidden", "false")
    document.body.classList.add("welcome-open")

    window.requestAnimationFrame(() => {
        welcomeScreen.classList.add("open")
        window.requestAnimationFrame(() => welcomeButton.focus())
    })

    welcomeButton.addEventListener("click", () => closeWelcome(true))
    silentButton.addEventListener("click", () => closeWelcome(false))

    welcomeScreen.addEventListener("keydown", event => {
        if (!welcomeScreen.classList.contains("open")) return

        trapFocus(event, welcomeScreen)

        if (event.key === "Escape") {
            event.preventDefault()
            closeWelcome(false)
        }
    })
}

// msg secreta
function initializeSecretMessage() {
    const revealButton = document.getElementById("secretReveal")
    const secretMessage = document.getElementById("secretMessage")
    const revealLabel = document.getElementById("secretRevealLabel")
    const messageContainer = document.querySelector(".secret-message")

    let hideTimer

    const createFloatingHearts = () => {
        if (prefersReducedMotion()) return

        for (let index = 0; index < 12; index += 1) {
            const heart = document.createElement("span")

            heart.className = "secret-floating-heart"
            heart.textContent = "♥"
            heart.setAttribute("aria-hidden", "true")
            heart.style.setProperty("--heart-x", `${(Math.random() * 180 - 90).toFixed(1)}px`)
            heart.style.setProperty("--heart-rotation", `${(Math.random() * 70 - 35).toFixed(1)}deg`)
            heart.style.setProperty("--heart-size", `${(Math.random() * 0.7 + 0.65).toFixed(2)}rem`)
            heart.style.setProperty("--heart-delay", `${index * 35}ms`)

            messageContainer.appendChild(heart)
            heart.addEventListener("animationend", () => heart.remove(), { once: true })
        }
    }

    const showMessage = () => {
        window.clearTimeout(hideTimer)
        secretMessage.hidden = false
        revealButton.setAttribute("aria-expanded", "true")
        revealLabel.textContent = "Guardar a mensagem"

        window.requestAnimationFrame(() => {
            secretMessage.classList.add("visible")
        })

        createFloatingHearts()
    }

    const hideMessage = () => {
        secretMessage.classList.remove("visible")
        revealButton.setAttribute("aria-expanded", "false")
        revealLabel.textContent = "Revelar uma última mensagem"

        if (prefersReducedMotion()) {
            secretMessage.hidden = true
            return
        }

        hideTimer = window.setTimeout(() => {
            secretMessage.hidden = true
        }, 430)
    }

    revealButton.addEventListener("click", () => {
        const isOpen = revealButton.getAttribute("aria-expanded") === "true"

        isOpen ? hideMessage() : showMessage()
    })
}