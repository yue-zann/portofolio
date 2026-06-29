const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const navbar = document.querySelector(".navbar");

if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("active");

        const isOpen = mobileMenu.classList.contains("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", isOpen);

    });

    document.querySelectorAll(".mobile-menu a").forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("active");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded","false");

        });

    });

}

window.addEventListener("scroll",()=>{

    if(!navbar) return;

    navbar.classList.toggle("scrolled",window.scrollY>20);

});