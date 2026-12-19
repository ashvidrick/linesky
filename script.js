"use strict"
// карусель-карусель
document.addEventListener("DOMContentLoaded", function () {

    // ===== Универсальная загрузка фрагмента =====
    // url — путь к html-файлу
    // selector — какой тег из него вырезать (например, "header" или ".carousel-section")
    // placeholder — куда вставить
    function loadFragment(url, selector, placeholder) {
        return fetch(url)
            .then(response => {
                if (!response.ok) throw new Error("Ошибка сети: " + url);
                return response.text();
            })
            .then(html => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, "text/html");
                const fragment = doc.querySelector(selector);

                if (fragment) {
                    placeholder.appendChild(fragment);
                } else {
                    console.warn(`В ${url} не найден элемент "${selector}"`);
                }
            })
            .catch(err => console.error("Не удалось загрузить фрагмент:", null /* Если фрагмент не загрузился продолжаем далее */));
    }

    // ===== Инициализация меню =====
    function initMenus() {
        const menus = document.querySelectorAll(".menu-wrapper");

        menus.forEach(function (menu) {
            menu.addEventListener("mouseenter", function () {
                menus.forEach(function (other) {
                    if (other !== menu) other.classList.remove("is-open");
                });
                menu.classList.add("is-open");
            });

            menu.addEventListener("mouseleave", function () {
                menu.classList.remove("is-open");
            });
        });
    }

    // карусель-карусель
    // ===== Инициализация карусели =====
    function initCarousel() {
        const carousel = document.getElementById("carousel");
        const track = document.getElementById("carouselTrack");

        if (!carousel || !track) return;

        let isDragging = false;
        let startX = 0;
        let currentTranslate = 0;
        let maxTranslate = 0;
        let maxRightTranslate = 0; // на сколько можно утащить вправо

        function calculateBounds() {
            const visibleWidth = carousel.clientWidth;
            const trackWidth = track.scrollWidth;

            // Влево — сколько нужно, чтобы докрутить до конца ленты (отрицательное число)
            maxTranslate = Math.min(0, visibleWidth - trackWidth);

            // Вправо — разрешаем утащить на половину видимой ширины (или 200px, что меньше)
            maxRightTranslate = Math.min(visibleWidth * 0.5, 200);
        }

        function setTranslate(x) {
            // Ограничение: правее исходной точки можно, но не больше maxRightTranslate
            if (x > maxRightTranslate) x = maxRightTranslate;
            // Левее — до maxTranslate (конец ленты)
            if (x < maxTranslate) x = maxTranslate;

            currentTranslate = x;
            track.style.transform = `translateX(${currentTranslate}px)`;
        }

        function snapBack() {
            currentTranslate = 0;
            track.style.transform = "translateX(0px)";
        }

        carousel.addEventListener("mousedown", function (e) {
            isDragging = true;
            startX = e.clientX;
            carousel.classList.add("dragging");
            calculateBounds();
        });

        window.addEventListener("mousemove", function (e) {
            if (!isDragging) return;
            const delta = e.clientX - startX;
            setTranslate(currentTranslate + delta);
            startX = e.clientX;
        });

        window.addEventListener("mouseup", function () {
            if (!isDragging) return;
            isDragging = false;
            carousel.classList.remove("dragging");
            snapBack();
        });

        window.addEventListener("resize", function () {
            calculateBounds();
            setTranslate(currentTranslate);
        });

        // Тач-устройства
        carousel.addEventListener("touchstart", function (e) {
            startX = e.touches[0].clientX;
            carousel.classList.add("dragging");
            calculateBounds();
        }, { passive: true });

        carousel.addEventListener("touchmove", function (e) {
            const delta = e.touches[0].clientX - startX;
            setTranslate(currentTranslate + delta);
            startX = e.touches[0].clientX;
        }, { passive: true });

        carousel.addEventListener("touchend", function () {
            carousel.classList.remove("dragging");
            snapBack();
        });
    }
    // ===== Сценарии запуска =====

    // ===== Сценарии запуска =====
    const headerPlaceholder = document.getElementById("header-placeholder");
    const partnersPlaceholder = document.getElementById("partners-placeholder");
    const bottomMenuPlaceholder = document.getElementById("bottommenu-placeholder");
    const legalNotesPlaceholder = document.getElementById("legalnotes-placeholder");
    const paymentsPlaceholder = document.getElementById("payments-placeholder");
    const footerPlaceholder = document.getElementById("footer-placeholder");

    if (headerPlaceholder || partnersPlaceholder || bottomMenuPlaceholder || legalNotesPlaceholder || paymentsPlaceholder || footerPlaceholder) {
        const tasks = [];

        if (headerPlaceholder) {
            tasks.push(loadFragment("header.html", "header", headerPlaceholder));
        }
        if (partnersPlaceholder) {
            tasks.push(loadFragment("partners.html", ".partners-section", partnersPlaceholder));
        }
        if (bottomMenuPlaceholder) {
            tasks.push(loadFragment("bottom_menu.html", "bottom-menu", bottomMenuPlaceholder));
        }
        if (legalNotesPlaceholder) {
            tasks.push(loadFragment("legal_note.html", ".legal-note", legalNotesPlaceholder));
        }
        if (paymentsPlaceholder) {
            tasks.push(loadFragment("payment_methods.html", ".payments-section", paymentsPlaceholder));
        }
        if (footerPlaceholder) {
            tasks.push(loadFragment("footer.html", ".footer-section", footerPlaceholder));
        }


        Promise.allSettled(tasks).then(function () {
            initMenus();
            initCarousel();
        });
    } else {
        initMenus();
        initCarousel();
    }
});