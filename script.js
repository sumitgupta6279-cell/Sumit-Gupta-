// ---------- 1. Your data: edit these lists to add or change tools ----------
const categories = [
  { name: "AI Writing", icon: "✍️" },
  { name: "AI Image Generation", icon: "🎨" },
  { name: "AI Video Generation", icon: "🎬" },
  { name: "AI Voice Generation", icon: "🎙️" },
  { name: "AI Coding", icon: "💻" },
  { name: "AI Productivity", icon: "⚡" }
];

const tools = [
  { name: "ChatGPT", category: "AI Writing", url: "https://chatgpt.com",
    description: "Chat assistant that drafts emails, essays, stories and ideas in seconds." },
  { name: "Jasper", category: "AI Writing", url: "https://www.jasper.ai",
    description: "Marketing-focused writing tool for ads, blog posts and brand-voice copy." },
  { name: "Grammarly", category: "AI Writing", url: "https://www.grammarly.com",
    description: "Checks grammar and tone, and rewrites sentences so they read more clearly." },

  { name: "Midjourney", category: "AI Image Generation", url: "https://www.midjourney.com",
    description: "Turns text prompts into detailed, artistic images." },
  { name: "Adobe Firefly", category: "AI Image Generation", url: "https://firefly.adobe.com",
    description: "Generate and edit images with tools built for commercial use." },
  { name: "Leonardo AI", category: "AI Image Generation", url: "https://leonardo.ai",
    description: "Create game assets, concept art and product visuals with fine control." },

  { name: "Runway", category: "AI Video Generation", url: "https://runwayml.com",
    description: "Generate and edit video clips from text or images." },
  { name: "Pika", category: "AI Video Generation", url: "https://pika.art",
    description: "Make short animated clips from a prompt or a still picture." },
  { name: "HeyGen", category: "AI Video Generation", url: "https://www.heygen.com",
    description: "Create talking-avatar videos in many languages without a camera." },

  { name: "ElevenLabs", category: "AI Voice Generation", url: "https://elevenlabs.io",
    description: "Realistic text-to-speech and voice cloning in dozens of languages." },
  { name: "Murf", category: "AI Voice Generation", url: "https://murf.ai",
    description: "Studio-quality voiceovers for videos, ads and presentations." },
  { name: "Descript", category: "AI Voice Generation", url: "https://www.descript.com",
    description: "Edit audio and video by editing text, plus an AI voice for fixes." },

  { name: "GitHub Copilot", category: "AI Coding", url: "https://github.com/features/copilot",
    description: "Suggests code as you type, right inside your editor." },
  { name: "Cursor", category: "AI Coding", url: "https://www.cursor.com",
    description: "Code editor with AI built in to explain, write and fix code." },
  { name: "Replit", category: "AI Coding", url: "https://replit.com",
    description: "Build and run apps in your browser, with an AI helper to guide you." },

  { name: "Notion AI", category: "AI Productivity", url: "https://www.notion.com",
    description: "Summarize notes, write drafts and answer questions in your workspace." },
  { name: "Otter.ai", category: "AI Productivity", url: "https://otter.ai",
    description: "Records meetings, writes the transcript and lists action items." },
  { name: "Gamma", category: "AI Productivity", url: "https://gamma.app",
    description: "Turns an outline into a finished slide deck or web page." }
];

// ---------- 2. Grab the page elements we need ----------
const grid = document.getElementById("grid");
const chips = document.getElementById("chips");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const searchInput = document.getElementById("searchInput");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

let activeCategory = "All"; // remembers which category button is selected

// ---------- 3. Draw the category buttons ----------
function showCategories() {
  const all = [{ name: "All", icon: "🌐" }, ...categories];
  chips.innerHTML = all.map(function (c) {
    const active = c.name === activeCategory ? "active" : "";
    return `<button class="chip ${active}" data-category="${c.name}">${c.icon} ${c.name}</button>`;
  }).join("");
}

// ---------- 4. Draw the tool cards (filtered by search and category) ----------
function showTools() {
  const query = searchInput.value.trim().toLowerCase();

  const results = tools.filter(function (tool) {
    const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
    const text = (tool.name + " " + tool.description + " " + tool.category).toLowerCase();
    return matchesCategory && text.includes(query);
  });

  grid.innerHTML = results.map(function (tool) {
    const icon = categories.find(function (c) { return c.name === tool.category; }).icon;
    return `
      <article class="card">
        <div class="icon">${icon}</div>
        <h3>${tool.name}</h3>
        <span class="tag">${tool.category}</span>
        <p>${tool.description}</p>
        <a class="btn" href="${tool.url}" target="_blank" rel="noopener noreferrer">Visit Website</a>
      </article>`;
  }).join("");

  count.textContent = results.length + (results.length === 1 ? " tool found" : " tools found");
  empty.hidden = results.length > 0;
}

// ---------- 5. React to taps and typing ----------
chips.addEventListener("click", function (event) {
  const button = event.target.closest(".chip");
  if (!button) return;
  activeCategory = button.dataset.category;
  showCategories();
  showTools();
});

searchInput.addEventListener("input", showTools);

// Mobile menu: open and close
menuBtn.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});
navLinks.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// ---------- 6. Show everything when the page first loads ----------
showCategories();
showTools();
