document.addEventListener("DOMContentLoaded", function () {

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

    // Сценарий 1: открыт index.html — есть placeholder
    const headerPlaceholder = document.getElementById("header-placeholder");
    if (headerPlaceholder) {
        fetch("header.html")
            .then(response => {
                if (!response.ok) throw new Error("Ошибка сети");
                return response.text();
            })
            .then(html => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, "text/html");

                // Забираем только <header>, всё остальное (html, head, body) отбрасываем
                const header = doc.querySelector("header");
                if (header) {
                    headerPlaceholder.appendChild(header);
                } else {
                    console.warn("В header.html не найден тег <header>");
                }

                initMenus();
            })
            .catch(err => console.error("Не удалось загрузить шапку:", err));

        // Сценарий 2: открыт header.html напрямую — меню уже в DOM
    } else if (document.querySelector(".menu-wrapper")) {
        initMenus();
    }
});
