const cards = document.querySelectorAll(".nav-card");

const isTouchDevice =
    window.matchMedia("(pointer: coarse)").matches;

if (!isTouchDevice) {

    cards.forEach((card) => {

        card.addEventListener("mousemove", (event) => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -1.5;

            const rotateY =
                ((x - centerX) / centerX) * 1.5;

            card.style.transform =
                `translateY(-6px)
                 perspective(700px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)`;
        });


        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });
}


/* --------------------------------
   Page exit transition
---------------------------------- */

document.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", (event) => {

        const href = link.getAttribute("href");

        if (
            !href ||
            href.startsWith("mailto:") ||
            href.startsWith("#")
        ) {
            return;
        }

        document.body.classList.add("leaving");

    });

});
