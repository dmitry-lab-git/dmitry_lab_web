(() => {
    const esc = (s = "") => String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");

    async function init() {
        const grid = document.getElementById("projects-list");
        if (!grid) return;
        const res = await fetch("../data/projects.json", { cache: "no-store" });
        const items = await res.json();
        grid.innerHTML = items.map((p) => `
            <article class="panel">
                <div class="stage-code">${esc(p.direction)} · ${esc(p.status)}</div>
                <h3>${esc(p.title)}</h3>
                <p class="muted" style="margin-bottom:0;">${esc(p.summary)}</p>
            </article>`).join("");
    }

    init().catch(console.error);
})();
