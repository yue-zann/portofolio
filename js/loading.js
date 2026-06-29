const loadingScreen = document.getElementById("loading-screen");
const loadingText = document.querySelector(".loading-text");
const loadingPercent = document.querySelector(".loading-percent");
const progressBar = document.querySelector(".loading-progress");
const heroVideo = document.querySelector(".profile-video");

document.body.classList.add("loading");

let pageLoaded = false;
let videoReady = false;
let progress = 0;
let finished = false;

function updateUI() {
    loadingPercent.textContent = Math.floor(progress) + "%";
    progressBar.style.transform = `scaleX(${progress / 100})`;

    if (progress >= 98 && !finished) {
        loadingText.textContent = "Preparing Workspace...";
    }
}

function loadingLoop() {

    if (finished) return;

    if (progress < 70) {

        progress += 3;

    } else if (progress < 90) {

        progress += 1;

    } else if (progress < 98) {

        progress += 0.3;

    }

    if (progress > 98) progress = 98;

    updateUI();

    if (progress >= 98) {

        if (pageLoaded && videoReady) {

            finishLoading();

            return;

        }

    }

    requestAnimationFrame(loadingLoop);

}

function finishLoading() {

    finished = true;

    progress = 99;

    updateUI();

    setTimeout(() => {

        progress = 100;

        updateUI();

        loadingText.textContent = "Ready.";

        setTimeout(() => {

            loadingScreen.classList.add("finish");
            setTimeout(() => {

    loadingScreen.classList.add("loading-hide");
    setTimeout(()=>{

    loadingScreen.remove();

},700);

    document.body.classList.remove("loading");

    document.body.classList.add("loaded");

}, 450);

            document.body.classList.remove("loading");

        }, 350);

    }, 180);

}

window.addEventListener("load", () => {

    pageLoaded = true;

});

if (heroVideo.readyState >= 3) {

    videoReady = true;

} else {

    heroVideo.addEventListener("canplaythrough", () => {

        videoReady = true;

    });

}

loadingLoop();