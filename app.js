"use strict";

/* TitleForge — viral title & hashtag generator for short videos.
   Pure vanilla JS. No network calls: everything runs locally. */

const TEMPLATES = {
  clickbait: [
    "{topic}?! You Won't Believe This! 😱",
    "Nobody Expected THIS in {topic} 🔥",
    "{topic} — The Ending Shocked Everyone!",
    "I Tried {topic} and This Happened...",
    "Stop Scrolling! {topic} Is Insane 🤯",
    "The {topic} Moment Everyone Is Talking About",
    "{topic} Like You've NEVER Seen Before!",
    "Wait For It... {topic} 😳",
    "This {topic} Trick Broke the Internet",
    "POV: {topic} Goes Completely Wrong",
    "{topic} — 99% of People Missed This!",
    "You Have 3 Seconds to Guess {topic} ⏱️",
    "The Truth About {topic} Nobody Tells You",
    "{topic} in 10 Seconds — Mind Blown 💥",
    "Watch Till the End: {topic} 🏆"
  ],
  question: [
    "Have You Ever Seen {topic} Like This?",
    "Is {topic} Really Worth It? 🤔",
    "What Would YOU Do in {topic}?",
    "Can {topic} Get Any Better Than This?",
    "Why Is Everyone Obsessed With {topic}?",
    "Did {topic} Just Change Everything?",
    "How Is {topic} Even Possible?!",
    "Would You Try {topic}? Be Honest 👇",
    "What's Your Score for {topic} out of 10?",
    "Is This the Best {topic} Ever?",
    "Guess What Happens Next in {topic} 👀",
    "Do You Agree With This {topic} Take?",
    "When Did {topic} Become This Good?",
    "Who Else Loves {topic}? 🙋",
    "Ready for {topic}? Let's Go!"
  ],
  list: [
    "5 {topic} Moments You Missed",
    "Top 3 {topic} Highlights 🔥",
    "7 Things Nobody Tells You About {topic}",
    "3 Reasons {topic} Is Blowing Up",
    "10 Seconds, 5 {topic} Surprises",
    "5 {topic} Mistakes Everyone Makes",
    "Top 5 {topic} Clips of the Week",
    "3 {topic} Secrets Pros Don't Share",
    "7 {topic} Facts in 30 Seconds",
    "5 Signs You're Obsessed With {topic}",
    "Top 10 {topic} Moments Ranked",
    "4 {topic} Tips That Actually Work",
    "6 {topic} Details Hidden in Plain Sight",
    "3 Words: {topic} Is Back",
    "5 {topic} Wins Nobody Saw Coming 🏆"
  ],
  clean: [
    "{topic} — Full Highlights",
    "{topic} in 30 Seconds",
    "The Best of {topic}",
    "{topic}: A Quick Look",
    "Enjoying {topic} Today",
    "{topic} Moments Worth Watching",
    "A Short {topic} Story",
    "{topic}, Up Close",
    "Simple Joys: {topic}",
    "{topic} — Daily Dose",
    "Watch: {topic}",
    "{topic} Highlights Reel",
    "One Minute of {topic}",
    "{topic} Done Right",
    "Celebrating {topic} 🎉"
  ]
};

const CATEGORY_TAGS = {
  gaming: ["#Gaming", "#Gamer", "#Gameplay", "#VideoGames", "#GamingCommunity", "#PS5", "#Xbox", "#PCGaming"],
  funny: ["#Funny", "#Comedy", "#LOL", "#FunnyVideos", "#Humor", "#TryNotToLaugh", "#Meme"],
  product: ["#OnlineShopping", "#MustHave", "#ProductReview", "#ShoppingHaul", "#Sale", "#CashOnDelivery", "#ShopNow"],
  food: ["#Foodie", "#FoodLover", "#Yummy", "#FoodTok", "#Delicious", "#StreetFood", "#Recipe"],
  travel: ["#Travel", "#Wanderlust", "#TravelGram", "#Explore", "#Adventure", "#HiddenGems", "#TravelTips"],
  tech: ["#Tech", "#Technology", "#Gadgets", "#TechReview", "#Smartphone", "#Innovation", "#TechTok"],
  fitness: ["#Fitness", "#Workout", "#GymLife", "#HealthyLifestyle", "#FitnessMotivation", "#Training", "#FitTok"],
  general: ["#Trending", "#Viral", "#ExplorePage", "#ForYou", "#DailyDose", "#MustWatch", "#Inspiration"]
};

const PLATFORM_TAGS = {
  shorts: ["#Shorts", "#YouTubeShorts", "#ShortsFeed"],
  tiktok: ["#TikTok", "#FYP", "#ForYouPage", "#ViralVideo"],
  reels: ["#Reels", "#ReelsInstagram", "#InstaReels", "#FacebookReels"]
};

const $ = (id) => document.getElementById(id);

const topicInput = $("topicInput");
const categorySelect = $("categorySelect");
const platformSelect = $("platformSelect");
const styleSelect = $("styleSelect");
const countSelect = $("countSelect");
const generateBtn = $("generateBtn");
const resultsSection = $("resultsSection");
const titleList = $("titleList");
const hashtagBox = $("hashtagBox");
const historyList = $("historyList");
const historyEmpty = $("historyEmpty");
const toast = $("toast");

let lastTitles = [];
let lastTags = "";
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function titleCaseTopic(raw) {
  const t = raw.trim().replace(/\s+/g, " ");
  if (!t) return "";
  // Keep user's own capitalisation if they typed any uppercase letter.
  if (/[A-Z]/.test(t)) return t;
  return t.replace(/\b\w/g, (c) => c.toUpperCase());
}

function topicHashtag(topic) {
  const cleaned = topic.replace(/[^a-zA-Z0-9 ]/g, "").trim();
  if (!cleaned) return "";
  const camel = cleaned
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  return camel ? "#" + camel : "";
}

function generateTitles(topic, style, count) {
  const pool = shuffle(TEMPLATES[style] || TEMPLATES.clickbait);
  const picked = pool.slice(0, Math.min(count, pool.length));
  return picked.map((tpl) => tpl.replaceAll("{topic}", topic));
}

function generateHashtags(topic, category, platform) {
  const tags = [];
  const own = topicHashtag(topic);
  if (own) tags.push(own);
  tags.push(...shuffle(CATEGORY_TAGS[category] || CATEGORY_TAGS.general).slice(0, 6));
  tags.push(...(PLATFORM_TAGS[platform] || []));
  return [...new Set(tags)].join(" ");
}

async function copyText(text, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(successMessage || "Copied! 📋");
  } catch (err) {
    showToast("Copy failed — select and copy manually.");
  }
}

/* ---------- History (localStorage) ---------- */
const HISTORY_KEY = "titleforge-history-v1";
const HISTORY_MAX = 8;

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveHistory(items) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, HISTORY_MAX)));
  } catch (err) { /* storage unavailable (private mode) — ignore */ }
}

function renderHistory() {
  const items = loadHistory();
  historyList.innerHTML = "";
  historyEmpty.classList.toggle("hidden", items.length > 0);
  items.forEach((item) => {
    const li = document.createElement("li");
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "history-chip";
    chip.textContent = "↺ " + item;
    chip.title = "Use this topic again";
    chip.addEventListener("click", () => {
      topicInput.value = item;
      generate();
    });
    li.appendChild(chip);
    historyList.appendChild(li);
  });
}

function rememberTopic(topic) {
  const items = loadHistory().filter((t) => t.toLowerCase() !== topic.toLowerCase());
  items.unshift(topic);
  saveHistory(items);
  renderHistory();
}

/* ---------- Generate ---------- */
function generate() {
  const topic = titleCaseTopic(topicInput.value);
  if (!topic) {
    showToast("Pehle topic likhein ✍️ — type your video topic first.");
    topicInput.focus();
    return;
  }

  const style = styleSelect.value;
  const count = parseInt(countSelect.value, 10) || 10;

  lastTitles = generateTitles(topic, style, count);
  lastTags = generateHashtags(topic, categorySelect.value, platformSelect.value);

  titleList.innerHTML = "";
  lastTitles.forEach((title) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "title-text";
    span.textContent = title;

    const meta = document.createElement("span");
    meta.className = "title-meta";
    meta.textContent = title.length + " characters";
    span.appendChild(meta);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-ghost copy-one";
    btn.textContent = "Copy";
    btn.addEventListener("click", () => copyText(title + "\n\n" + lastTags, "Title + hashtags copied! 📋"));

    li.appendChild(span);
    li.appendChild(btn);
    titleList.appendChild(li);
  });

  hashtagBox.textContent = lastTags;
  resultsSection.classList.remove("hidden");
  rememberTopic(topic);
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Theme ---------- */
const THEME_KEY = "titleforge-theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("themeToggle").textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  try { localStorage.setItem(THEME_KEY, theme); } catch (err) { /* ignore */ }
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (err) { /* ignore */ }
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }
}

/* ---------- Wire up ---------- */
generateBtn.addEventListener("click", generate);
topicInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") generate();
});
$("copyAllBtn").addEventListener("click", () => {
  if (!lastTitles.length) return;
  copyText(lastTitles.join("\n") + "\n\n" + lastTags, "All titles + hashtags copied! 📋");
});
$("copyTagsBtn").addEventListener("click", () => {
  if (lastTags) copyText(lastTags, "Hashtags copied! 📋");
});
$("clearHistoryBtn").addEventListener("click", () => {
  saveHistory([]);
  renderHistory();
  showToast("History cleared.");
});
$("themeToggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

initTheme();
renderHistory();
