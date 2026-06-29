const wrapper = document.querySelector(".profile-wrapper");

function enableParallax() {

    if (!wrapper) return;

    // Mobile
    if (window.innerWidth <= 768) {

        wrapper.style.transform = "";
        document.onmousemove = null;

        return;

    }

    // Desktop
    document.onmousemove = (e) => {

        const x = (window.innerWidth / 2 - e.clientX) / 40;
        const y = (window.innerHeight / 2 - e.clientY) / 40;

        wrapper.style.transform = `translate(${-x}px, ${-y}px)`;

    };

}

window.addEventListener("resize", enableParallax);

enableParallax();