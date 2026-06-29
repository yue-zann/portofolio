// ======================================
// YUE ZANN THEME ENGINE V4
// ======================================

const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");

// ======================================
// THEMES
// ======================================

const themes = {

    crimson: {
        icon: "🔴",
        primary: "#DC143C",
        primaryHover: "#C11236",
        gradient: "linear-gradient(135deg,#DC143C,#B01030)",

        glow: "0 0 20px rgba(220,20,60,.30)",
        glowStrong: "0 0 35px rgba(220,20,60,.45)",

        aurora1: "rgba(220,20,60,.18)",
        aurora2: "rgba(176,16,48,.15)",
        aurora3: "rgba(255,255,255,.05)"
    },

    ocean: {
        icon: "🔵",
        primary: "#3B82F6",
        primaryHover: "#2563EB",
        gradient: "linear-gradient(135deg,#3B82F6,#60A5FA)",

        glow: "0 0 20px rgba(59,130,246,.30)",
        glowStrong: "0 0 35px rgba(59,130,246,.45)",

        aurora1: "rgba(59,130,246,.18)",
        aurora2: "rgba(14,165,233,.15)",
        aurora3: "rgba(255,255,255,.05)"
    },

    purple: {
        icon: "🟣",
        primary: "#A855F7",
        primaryHover: "#9333EA",
        gradient: "linear-gradient(135deg,#A855F7,#C084FC)",

        glow: "0 0 20px rgba(168,85,247,.30)",
        glowStrong: "0 0 35px rgba(168,85,247,.45)",

        aurora1: "rgba(168,85,247,.18)",
        aurora2: "rgba(139,92,246,.15)",
        aurora3: "rgba(255,255,255,.05)"
    },

    gray: {
        icon: "⚫",
        primary: "#9CA3AF",
        primaryHover: "#6B7280",
        gradient: "linear-gradient(135deg,#9CA3AF,#D1D5DB)",

        glow: "0 0 20px rgba(156,163,175,.30)",
        glowStrong: "0 0 35px rgba(156,163,175,.45)",

        aurora1: "rgba(156,163,175,.18)",
        aurora2: "rgba(107,114,128,.15)",
        aurora3: "rgba(255,255,255,.05)"
    }

};

// ======================================
// ORDER
// ======================================

const order = [
    "crimson",
    "ocean",
    "purple",
    "gray"
];

let currentTheme =
    localStorage.getItem("theme") || "crimson";

// ======================================
// APPLY THEME
// ======================================

function applyTheme(name){

    const theme = themes[name];

    if(!theme) return;

    root.style.setProperty("--color-primary", theme.primary);
    root.style.setProperty("--color-primary-hover", theme.primaryHover);

    root.style.setProperty("--gradient-primary", theme.gradient);

    root.style.setProperty("--glow-primary", theme.glow);
    root.style.setProperty("--glow-primary-strong", theme.glowStrong);

    root.style.setProperty("--aurora-1", theme.aurora1);
    root.style.setProperty("--aurora-2", theme.aurora2);
    root.style.setProperty("--aurora-3", theme.aurora3);

    themeButton.textContent = theme.icon;

    currentTheme = name;

    localStorage.setItem("theme", name);

    if(typeof loadParticles === "function"){
        loadParticles();
    }

}

// ======================================
// NEXT THEME
// ======================================

function nextTheme(){

    let index = order.indexOf(currentTheme);

    index++;

    if(index >= order.length){
        index = 0;
    }

    applyTheme(order[index]);

}

// ======================================
// EVENTS
// ======================================

themeButton.addEventListener("click", nextTheme);

// ======================================
// START
// ======================================

applyTheme(currentTheme);