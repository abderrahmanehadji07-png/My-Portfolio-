gsap.registerPlugin();

const transition = document.querySelector(".transition");

gsap.fromTo(
    transition,
    { scaleY: 1, transformOrigin: "top" },
    {
        scaleY: 0,
        duration: 0.3,
        ease: "power4.inOut"
    }
);

document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", (e) => {

        const url = link.getAttribute("href");

        if (!url || url.startsWith("#") || link.target === "_blank") return;

        e.preventDefault();

        gsap.to(transition, {
            scaleY: 0.5,
            transformOrigin: "top",
            duration: 0.3,
            ease: "power4.inOut",
            onComplete: () => {
                window.location.href = url;
            }
        });

    });

});