(function () {
    const modes = [
        { text: "⚡ training models",     color: "#facc15" },
        { text: "🔬 interpretability",    color: "#60a5fa" },
        { text: "📄 writing papers",      color: "#a78bfa" },
        { text: "☕ caffeinating",         color: "#fb923c" },
        { text: "🧠 FSM thinking",        color: "#34d399" },
        { text: "🛡️ breaking alignment",  color: "#f87171" },
        { text: "🚀 pushing to GitHub",   color: "#38bdf8" },
        { text: "🎯 chasing deadlines",   color: "#e879f9" },
        { text: "💤 resting (briefly)",   color: "#94a3b8" },
        { text: "🔥 ICML Spotlight mode", color: "#fbbf24" },
    ];

    let current = 0;
    const el = document.getElementById('navStatusMode');
    if (!el) return;

    function setMode(index) {
        el.style.opacity = '0';
        setTimeout(function () {
            el.textContent = modes[index].text;
            el.style.color = modes[index].color;
            el.style.opacity = '1';
        }, 400);
    }

    // Pick a random starting mode
    current = Math.floor(Math.random() * modes.length);
    setMode(current);

    // Rotate every 3 seconds
    setInterval(function () {
        current = (current + 1) % modes.length;
        setMode(current);
    }, 3000);
})();