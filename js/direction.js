(() => {
    const esc = (s = "") => String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");

    async function init() {
        const params = new URLSearchParams(window.location.search);
        const slug = params.get("slug") || "digital-systems";
        const res = await fetch("data/directions.json", { cache: "no-store" });
        const items = await res.json();
        const dir = items.find((d) => d.slug === slug) || items[0];
        if (!dir) return;

        document.title = `${dir.title} — Dmitry Lab`;
        document.getElementById("dir-code").textContent = dir.code;
        document.getElementById("dir-title").textContent = dir.title;
        document.getElementById("dir-summary").textContent = dir.summary;

        if (dir.ledgerTitle) {
            document.getElementById("ledger-title").textContent = dir.ledgerTitle;
            document.getElementById("ledger-subtitle").textContent = dir.ledgerSubtitle || "";
        }

        const stagesEl = document.getElementById("ledger-stages-grid");
        if (stagesEl && Array.isArray(dir.ledgerStages)) {
            stagesEl.innerHTML = dir.ledgerStages.map((st) => `
                <article class="panel">
                    <div class="stage-code">${esc(st.stage)}</div>
                    <h3>${esc(st.title)}</h3>
                    <p class="muted" style="margin-bottom:0;">${esc(st.text)}</p>
                </article>`).join("");
        }

        const topicsEl = document.getElementById("dir-topics");
        if (topicsEl) {
            topicsEl.innerHTML = (dir.topics || []).map((t) => `<div class="panel"><h3>${esc(t)}</h3></div>`).join("");
        }

        const linksEl = document.getElementById("dir-links");
        if (linksEl) {
            linksEl.innerHTML = (dir.links || []).map((target) => `
                <a class="dir-card" href="direction.html?slug=${esc(target)}">
                    <span class="mono">DIRECTION</span>
                    <h3>${esc(target.replace("-", " "))}</h3>
                    <p>Open related direction page.</p>
                </a>`).join("");
        }
    }

    init().catch(console.error);
})();
