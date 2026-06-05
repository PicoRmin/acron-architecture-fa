/* ===================================
   ARCON ARCHITECTURE WEBSITE
   MAIN JAVASCRIPT
=================================== */

/* ===================================
   DOM READY
=================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===================================
       AOS
    =================================== */

    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }

    /* ===================================
       LOADER
    =================================== */

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        document.body.style.opacity = "1";

        if (loader) {

            loader.style.transition =
                "opacity 0.7s ease";

            loader.style.opacity = "0";

            setTimeout(() => {
                loader.remove();
            }, 700);
        }

    });

    /* ===================================
       HEADER SCROLL
    =================================== */

    const header =
        document.querySelector(".header");

    if (header) {

        window.addEventListener(
            "scroll",
            () => {

                if (window.scrollY > 80) {
                    header.classList.add(
                        "scrolled"
                    );
                } else {
                    header.classList.remove(
                        "scrolled"
                    );
                }

            }
        );

    }

    /* ===================================
       SCROLL PROGRESS BAR
    =================================== */

    const progressBar =
        document.querySelector(
            ".scroll-progress"
        );

    if (progressBar) {

        window.addEventListener(
            "scroll",
            () => {

                const totalHeight =
                    document.documentElement
                        .scrollHeight -
                    window.innerHeight;

                const progress =
                    (window.scrollY /
                        totalHeight) *
                    100;

                progressBar.style.width =
                    progress + "%";

            }
        );

    }

    /* ===================================
       COUNTER ANIMATION
    =================================== */

    const counters =
        document.querySelectorAll(
            ".counter"
        );

    if (counters.length > 0) {

        const counterObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(
                        (entry) => {

                            if (
                                !entry.isIntersecting
                            )
                                return;

                            const counter =
                                entry.target;

                            const target =
                                Number(
                                    counter.dataset
                                        .target
                                );

                            let current = 0;

                            const increment =
                                target / 100;

                            const update =
                                () => {

                                    current +=
                                        increment;

                                    if (
                                        current <
                                        target
                                    ) {

                                        counter.innerText =
                                            Math.floor(
                                                current
                                            ).toLocaleString();

                                        requestAnimationFrame(
                                            update
                                        );
                                    } else {

                                        counter.innerText =
                                            target.toLocaleString() +
                                            "+";
                                    }
                                };

                            update();

                            counterObserver.unobserve(
                                counter
                            );
                        }
                    );
                },
                {
                    threshold: 0.4
                }
            );

        counters.forEach(
            (counter) =>
                counterObserver.observe(
                    counter
                )
        );
    }

    /* ===================================
       PROJECT FILTERS
    =================================== */

    const filterButtons =
        document.querySelectorAll(
            ".filter-btn"
        );

    const projectCards =
        document.querySelectorAll(
            ".project-card"
        );

    if (
        filterButtons.length &&
        projectCards.length
    ) {

        filterButtons.forEach(
            (button) => {

                button.addEventListener(
                    "click",
                    () => {

                        filterButtons.forEach(
                            (btn) =>
                                btn.classList.remove(
                                    "active"
                                )
                        );

                        button.classList.add(
                            "active"
                        );

                        const filter =
                            button.dataset
                                .filter;

                        projectCards.forEach(
                            (card) => {

                                if (
                                    filter ===
                                        "all" ||
                                    card.classList.contains(
                                        filter
                                    )
                                ) {

                                    card.style.display =
                                        "block";

                                    card.style.opacity =
                                        "1";

                                    card.style.transform =
                                        "scale(1)";
                                } else {

                                    card.style.opacity =
                                        "0";

                                    card.style.transform =
                                        "scale(.9)";

                                    setTimeout(
                                        () => {

                                            card.style.display =
                                                "none";
                                        },
                                        250
                                    );
                                }
                            }
                        );
                    }
                );
            }
        );
    }

    /* ===================================
       TESTIMONIAL SLIDER
    =================================== */

    const testimonials =
        document.querySelectorAll(
            ".testimonial-card"
        );

    if (
        testimonials.length > 1
    ) {

        let current = 0;

        const showSlide =
            (index) => {

                testimonials.forEach(
                    (item) =>
                        item.classList.remove(
                            "active"
                        )
                );

                testimonials[
                    index
                ].classList.add(
                    "active"
                );
            };

        showSlide(0);

        setInterval(() => {

            current++;

            if (
                current >=
                testimonials.length
            ) {
                current = 0;
            }

            showSlide(current);

        }, 5000);

    }

    /* ===================================
       MOBILE MENU
    =================================== */

    const hamburger =
        document.querySelector(
            ".hamburger"
        );

    const navLinks =
        document.querySelector(
            ".nav-links"
        );

    if (
        hamburger &&
        navLinks
    ) {

        hamburger.addEventListener(
            "click",
            () => {

                hamburger.classList.toggle(
                    "open"
                );

                navLinks.classList.toggle(
                    "mobile-active"
                );
            }
        );

        document
            .querySelectorAll(
                ".nav-links a"
            )
            .forEach((link) => {

                link.addEventListener(
                    "click",
                    () => {

                        navLinks.classList.remove(
                            "mobile-active"
                        );

                        hamburger.classList.remove(
                            "open"
                        );
                    }
                );
            });
    }

    /* ===================================
       SMOOTH SCROLL
    =================================== */

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach((anchor) => {

            anchor.addEventListener(
                "click",
                function (e) {

                    const target =
                        document.querySelector(
                            this.getAttribute(
                                "href"
                            )
                        );

                    if (!target) return;

                    e.preventDefault();

                    target.scrollIntoView({
                        behavior:
                            "smooth"
                    });
                }
            );
        });

    /* ===================================
       ACTIVE NAVIGATION
    =================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navItems =
        document.querySelectorAll(
            ".nav-links a"
        );

    if (
        sections.length &&
        navItems.length
    ) {

        window.addEventListener(
            "scroll",
            () => {

                let current =
                    "";

                sections.forEach(
                    (section) => {

                        const top =
                            section.offsetTop -
                            150;

                        const height =
                            section.offsetHeight;

                        if (
                            window.scrollY >=
                                top &&
                            window.scrollY <
                                top +
                                    height
                        ) {

                            current =
                                section.id;
                        }
                    }
                );

                navItems.forEach(
                    (item) => {

                        item.classList.remove(
                            "active-link"
                        );

                        if (
                            item.getAttribute(
                                "href"
                            ) ===
                            "#" + current
                        ) {

                            item.classList.add(
                                "active-link"
                            );
                        }
                    }
                );
            }
        );
    }

    /* ===================================
       HERO PARALLAX
    =================================== */

    const hero =
        document.querySelector(
            ".hero"
        );

    if (hero) {

        window.addEventListener(
            "scroll",
            () => {

                hero.style.backgroundPositionY =
                    window.scrollY *
                        0.4 +
                    "px";
            }
        );

    }

    /* ===================================
       CUSTOM CURSOR
    =================================== */

    const cursor =
        document.querySelector(
            ".cursor"
        );

    if (
        cursor &&
        window.innerWidth > 768
    ) {

        window.addEventListener(
            "mousemove",
            (e) => {

                cursor.style.left =
                    e.clientX +
                    "px";

                cursor.style.top =
                    e.clientY +
                    "px";
            }
        );

    }

    /* ===================================
       MOBILE BOTTOM NAV
    =================================== */

    const mobileLinks =
        document.querySelectorAll(
            ".mobile-bottom-nav a"
        );

    if (
        mobileLinks.length
    ) {

        mobileLinks.forEach(
            (link) => {

                link.addEventListener(
                    "click",
                    () => {

                        mobileLinks.forEach(
                            (item) =>
                                item.classList.remove(
                                    "active"
                                )
                        );

                        link.classList.add(
                            "active"
                        );
                    }
                );
            }
        );
    }

    /* ===================================
       IMAGE LAZY LOAD
    =================================== */

    const images =
        document.querySelectorAll(
            "img"
        );

    if (images.length) {

        const imageObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(
                        (entry) => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "img-loaded"
                                );

                                imageObserver.unobserve(
                                    entry.target
                                );
                            }
                        }
                    );
                }
            );

        images.forEach(
            (img) =>
                imageObserver.observe(
                    img
                )
        );
    }

    /* ===================================
       CONTACT FORM
    =================================== */

    const contactForm =
        document.querySelector(
            ".contact-form"
        );

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            (e) => {

                e.preventDefault();

                alert(
                    "Consultation request submitted successfully."
                );
            }
        );

    }

    console.log(
        "%cARCON Architecture Studio Loaded",
        "color:#c9a86a;font-size:14px;font-weight:bold;"
    );

});