(() => {
    const dropdowns = Array.from(document.querySelectorAll(".dropdown"));
    if (!dropdowns.length) return;

    function closeAll(except = null) {
        dropdowns.forEach((dd) => {
            if (dd !== except) {
                dd.classList.remove("is-open");
                const btn = dd.querySelector(".dropdown-trigger");
                if (btn) btn.setAttribute("aria-expanded", "false");
            }
        });
    }

    dropdowns.forEach((dd) => {
        const trigger = dd.querySelector(".dropdown-trigger");
        if (!trigger) return;
        trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            const willOpen = !dd.classList.contains("is-open");
            closeAll(dd);
            dd.classList.toggle("is-open", willOpen);
            trigger.setAttribute("aria-expanded", String(willOpen));
        });
    });

    document.addEventListener("click", () => closeAll());
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
})();
