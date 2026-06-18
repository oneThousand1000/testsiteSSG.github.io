(function () {
    const modes = [
		// Research identity
		{ text: "⚡ Training models at 3am.",              color: "#facc15" },
		{ text: "🔬 Dissecting LLM thoughts.",              color: "#60a5fa" },
		{ text: "🛡️ Breaking alignment (safely).",          color: "#f87171" },
		{ text: "📐 Computing reward matrices.",             color: "#a78bfa" },
		{ text: "🎯 Injecting activation vectors.",         color: "#e879f9" },
		{ text: "🕵️ Auditing CoT traces.",                  color: "#38bdf8" },
		{ text: "🤖 Teaching LLMs to think better.",        color: "#4ade80" },
		{ text: "📡 Orthogonal activation: injected.",      color: "#fb923c" },
		{ text: "🔀 Stood in front of mirror: retrying!",  color: "#f87171" },
		{ text: "🧬 Latent variable z = unsafe: abort!",  color: "#e879f9" },
		{ text: "🎭 Hallucinating facts!",                  color: "#fbbf24" },
		{ text: "🕳️ Found a blind spot in the judge LLM.", color: "#4ade80" },
		{ text: "📉 Loss = 0.0003. Suspicious.",           color: "#facc15" },
		{ text: "🔍 Attention head 7 is lying again :)",     color: "#38bdf8" },
		{ text: "💣 Adversarial prompt: crafted ;)",         color: "#f87171" },

		// PhD life
		{ text: "☕ Caffeinating before standup.",           color: "#fb923c" },
		{ text: "📄 Writing → deleting → writing.",         color: "#a78bfa" },
		{ text: "🚀 Pushing to GitHub @ midnight.",         color: "#38bdf8" },
		{ text: "🎯 Deadline: T-minus 12hrs.",              color: "#e879f9" },
		{ text: "💤 Resting (citation pending).",            color: "#94a3b8" },
		{ text: "🍕 Fueled by pizza & papers.",              color: "#fb923c" },
		{ text: "📧 Ignoring emails creatively.",            color: "#60a5fa" },
		{ text: "🌀 Stuck in reviewer loop :(",               color: "#f87171" },
		{ text: "📑 Reading paper #47 today.",               color: "#a78bfa" },
		{ text: "🧪 Running experiment #304.",               color: "#34d399" },

		// Seattle / life
		{ text: "🌧️ It's raining. Coding anyway.",          color: "#94a3b8" },
		{ text: "🏔️ Dreaming of hiking Rainier.",           color: "#4ade80" },
		{ text: "🎵 Lo-fi beats → focus mode.",              color: "#60a5fa" },
		{ text: "🛸 Imposter by day.",                       color: "#facc15" },
		{ text: "🔭 Researcher by night.",                   color: "#a78bfa" },

		// Fun / meta
		{ text: "👀 Yes, this badge is dynamic.",            color: "#e879f9" },
		{ text: "💡 Idea just hit. brb.",                   color: "#fbbf24" },
		{ text: "🐛 It's not a bug, it's a feature.",        color: "#f87171" },
		{ text: "✨ Manifesting NeurIPS accept :(",             color: "#4ade80" },
		{ text: "🧩 Kowalski! Status Report!",             color: "#4ade80" },
		{ text: "💣 Kapoot! Blammo! Busted! Never to fly again.",             color: "#4ade80" },
		
		// ── Funny / unhinged ──
		{ text: "🫠 Model collapsed. Sending thoughts.",     color: "#f87171" },
		{ text: "😤 Reviewer 2 can fight me.",               color: "#f87171" },
		{ text: "🙃 'it converges trust me'",               color: "#facc15" },
		{ text: "😭 Loss went up. Crying in pytorch.",       color: "#94a3b8" },
		{ text: "🤡 Forgot to set random seed. Again.",     color: "#fb923c" },
		{ text: "💀 GPU out of memory. RIP.",               color: "#f87171" },
		{ text: "🧅 Added more layers. Fixed nothing.",      color: "#a78bfa" },
		{ text: "🫡 'Just one more experiment'  (lie).",     color: "#60a5fa" },
		{ text: "📉 Accuracy: 11%. Calling it baseline.",    color: "#94a3b8" },
		{ text: "🐒 Infinite monkeys > my model right now :)",        color: "#fb923c" },
		{ text: "🔮 Hyperparams chosen by vibes :3",           color: "#e879f9" },
		{ text: "😴 Abstract written. Paper: 0 pages.",      color: "#94a3b8" },
		{ text: "🤓 Technically it's not overfitting.",      color: "#38bdf8" },
		{ text: "🧻 My code: works on my machine.",         color: "#facc15" },
		{ text: "🏃 Running from my own baseline :D",          color: "#4ade80" },

		// ── Existential PhD ──
		{ text: "🪞 Am I the alignment problem ??",           color: "#a78bfa" },
		{ text: "🕰️ PhD year 3. Time is a flat circle.",    color: "#94a3b8" },
		{ text: "📬 Waiting for reviews since forever.",     color: "#60a5fa" },
		{ text: "🫥 My research gap found me first :)",        color: "#e879f9" },
		{ text: "🧘 Pretending variance is uncertainty.",    color: "#34d399" },
		{ text: "🤷 It's 'future work' now. Goodbye.",      color: "#94a3b8" },
		{ text: "😇 Ablation study: removed everything.",    color: "#f87171" },
		{ text: "🥲 p=0.051. so close. so far.",            color: "#facc15" },
		{ text: "🫣 Peeking at test set. Just once.",       color: "#f87171" },
		{ text: "🧃 Surviving on caffeine and citations.",   color: "#fb923c" },

		// ── LLM jokes ──
		{ text: "🤥 GPT said my work already exists.",       color: "#f87171" },
		{ text: "💬 Asked Claude to write my rebuttal.",     color: "#38bdf8" },
		{ text: "🤖 The LLM has opinions now. Great.",      color: "#e879f9" },
		{ text: "👁️ The model is watching this badge.",      color: "#4ade80" },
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

    // Rotate every 10 seconds
    setInterval(function () {
        current = (current + 1) % modes.length;
        setMode(current);
    }, 10000);
})();