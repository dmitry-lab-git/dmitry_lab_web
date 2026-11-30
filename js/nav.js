document.addEventListener("DOMContentLoaded", () => {
    const dropdowns = Array.from(document.querySelectorAll(".dropdown"));
    const headerInner = document.querySelector(".header-inner");
    const nav = document.querySelector(".site-nav");

    const closeAllDropdowns = (except = null) => {
        dropdowns.forEach((d) => {
            if (d !== except) {
                d.classList.remove("is-open");
                const btn = d.querySelector(".dropdown-trigger");
                if (btn) btn.setAttribute("aria-expanded", "false");
            }
        });
    };

    dropdowns.forEach((d) => {
        const trigger = d.querySelector(".dropdown-trigger");
        if (!trigger) return;
        trigger.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const willOpen = !d.classList.contains("is-open");
            closeAllDropdowns(willOpen ? d : null);
            d.classList.toggle("is-open", willOpen);
            trigger.setAttribute("aria-expanded", String(willOpen));
        });
    });

    if (headerInner && nav && !document.querySelector(".nav-toggle")) {
        if (!nav.id) nav.id = "site-nav";
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "nav-toggle";
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", nav.id);
        toggle.setAttribute("aria-label", "Toggle navigation menu");
        toggle.innerHTML = "<span aria-hidden=\x27true\x27>☰</span><span>Menu</span>";

        toggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(isOpen));
            if (!isOpen) closeAllDropdowns();
        });

        headerInner.appendChild(toggle);
    }

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".dropdown")) closeAllDropdowns();
        if (nav && nav.classList.contains("is-open") && !e.target.closest(".site-header")) {
            nav.classList.remove("is-open");
            const t = document.querySelector(".nav-toggle");
            if (t) t.setAttribute("aria-expanded", "false");
            closeAllDropdowns();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeAllDropdowns();
            if (nav && nav.classList.contains("is-open")) {
                nav.classList.remove("is-open");
                const t = document.querySelector(".nav-toggle");
                if (t) t.setAttribute("aria-expanded", "false");
            }
        }
    });
});
