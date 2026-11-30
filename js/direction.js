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
        const dir = items.find((d) => d.slug === slug);
        if (!dir) {
            document.getElementById("dir-title").textContent = "Direction Not Found";
            document.getElementById("dir-summary").textContent = `Unknown slug: ${slug}`;
            return;
        }

        document.title = `${dir.title} — Dmitry Lab`;
        document.getElementById("dir-code").textContent = dir.code;
        document.getElementById("dir-title").textContent = dir.title;
        document.getElementById("dir-summary").textContent = dir.summary;

        const evoSec = document.getElementById("ledger-evolution");
        const stagesEl = document.getElementById("ledger-stages-grid");
        if (Array.isArray(dir.ledgerStages) && dir.ledgerStages.length && evoSec && stagesEl) {
            evoSec.style.display = "";
            document.getElementById("ledger-title").textContent = dir.ledgerTitle || "Ledger Evolution";
            document.getElementById("ledger-subtitle").textContent = dir.ledgerSubtitle || "";
            stagesEl.innerHTML = dir.ledgerStages.map((st) => `
                <article class="panel">
                    <div class="stage-code">${esc(st.stage)}</div>
                    <h3>${esc(st.title)}</h3>
                    <p class="muted" style="margin-bottom:0;">${esc(st.text)}</p>
                </article>`).join("");
        } else if (evoSec) {
            evoSec.style.display = "none";
        }

        const topicsEl = document.getElementById("dir-topics");
        if (topicsEl) {
            topicsEl.innerHTML = (dir.topics || []).map((t) => `<div class="panel"><h3>${esc(t)}</h3></div>`).join("");
        }

        const linksEl = document.getElementById("dir-links");
        if (linksEl) {
            linksEl.innerHTML = (dir.links || []).map((target) => {
                const found = items.find((x) => x.slug === target);
                return found ? `
                    <a class="dir-card" href="direction.html?slug=${esc(found.slug)}">
                        <span class="mono">${esc(found.code)}</span>
                        <h3>${esc(found.title)}</h3>
                        <p>${esc(found.summary)}</p>
                    </a>` : "";
            }).join("");
        }
    }

    init().catch(console.error);
})();
