
/* =========================================
   n'KOSOVË - FUNKSIONALITETET KRYESORE
========================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       1. MENUJA RESPONSIVE
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
            });
        });

    }


    /* =====================================
       2. SLIDESHOW - ÇDO 15 SEKONDA
    ===================================== */

    const slides = document.querySelectorAll(".slide");
    const nextButton = document.getElementById("nextSlide");
    const prevButton = document.getElementById("prevSlide");
    const dotsContainer = document.getElementById("slideDots");

    if (slides.length > 0) {

        let currentSlide = 0;
        let slideshowTimer;

        // Krijimi i pikave poshtë fotografive

        if (dotsContainer) {

            slides.forEach((slide, index) => {

                const dot = document.createElement("button");

                dot.className = "slide-dot";
                dot.setAttribute("aria-label", "Hap fotografinë " + (index + 1));

                dot.addEventListener("click", function () {
                    showSlide(index);
                    restartSlideshow();
                });

                dotsContainer.appendChild(dot);

            });

        }

        function showSlide(index) {

            currentSlide = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === currentSlide);
            });

            if (dotsContainer) {

                const dots = dotsContainer.querySelectorAll(".slide-dot");

                dots.forEach((dot, i) => {
                    dot.classList.toggle("active", i === currentSlide);
                });

            }

        }

        function nextSlide() {
            showSlide(currentSlide + 1);
        }

        function previousSlide() {
            showSlide(currentSlide - 1);
        }

        function restartSlideshow() {
            clearInterval(slideshowTimer);
            slideshowTimer = setInterval(nextSlide, 15000);
        }

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                nextSlide();
                restartSlideshow();
            });
        }

        if (prevButton) {
            prevButton.addEventListener("click", function () {
                previousSlide();
                restartSlideshow();
            });
        }

        showSlide(0);
        restartSlideshow();

    }


    /* =====================================
       3. KËRKIMI I DESTINACIONEVE
    ===================================== */

    const searchInput = document.getElementById("destinationSearch");
    const cards = document.querySelectorAll(".destination-card");
    const searchMessage = document.getElementById("searchMessage");

    if (searchInput && cards.length > 0) {

        searchInput.addEventListener("input", function () {

            const searchValue = searchInput.value
                .toLowerCase()
                .trim();

            let visibleCount = 0;

            cards.forEach(card => {

                const name = card.dataset.name.toLowerCase();
                const text = card.textContent.toLowerCase();

                const matches =
                    name.includes(searchValue) ||
                    text.includes(searchValue);

                card.style.display = matches ? "" : "none";

                if (matches) {
                    visibleCount++;
                }

            });

            if (searchMessage) {

                searchMessage.textContent = visibleCount === 0
                    ? "Nuk u gjet asnjë destinacion me këtë emër."
                    : "U gjetën " + visibleCount + " destinacione.";

            }

        });

    }


    /* =====================================
       4. DESTINACIONET E PREFERUARA
    ===================================== */

    const favoriteButtons = document.querySelectorAll("[data-favorite]");
    const favoritesButton = document.getElementById("showAllFavorites");

    function getFavorites() {

        try {
            return JSON.parse(localStorage.getItem("kosovoFavorites")) || [];
        } catch (error) {
            return [];
        }

    }

    function saveFavorites(favorites) {
        localStorage.setItem("kosovoFavorites", JSON.stringify(favorites));
    }

    function updateFavoriteButtons() {

        const favorites = getFavorites();

        favoriteButtons.forEach(button => {

            const id = button.dataset.favorite;
            const isFavorite = favorites.includes(id);

            button.classList.toggle("selected", isFavorite);
            button.textContent = isFavorite ? "♥" : "♡";

        });

    }

    favoriteButtons.forEach(button => {

        button.addEventListener("click", function () {

            const id = button.dataset.favorite;
            let favorites = getFavorites();

            if (favorites.includes(id)) {

                favorites = favorites.filter(item => item !== id);

            } else {

                favorites.push(id);

            }

            saveFavorites(favorites);
            updateFavoriteButtons();

        });

    });

    updateFavoriteButtons();

    if (favoritesButton) {

        favoritesButton.addEventListener("click", function () {

            const favorites = getFavorites();

            cards.forEach(card => {

                const id = card.dataset.name;

                card.style.display = favorites.includes(id) ? "" : "none";

            });

            if (searchInput) {
                searchInput.value = "";
            }

            if (searchMessage) {

                searchMessage.textContent = favorites.length > 0
                    ? "Po shfaqen " + favorites.length + " destinacione të preferuara."
                    : "Nuk keni ruajtur ende destinacione të preferuara.";

            }

            favoritesButton.textContent = "Shfaq të gjitha destinacionet";

            favoritesButton.onclick = function () {

                cards.forEach(card => {
                    card.style.display = "";
                });

                if (searchMessage) {
                    searchMessage.textContent = "";
                }

                favoritesButton.textContent = "Të preferuarat ♡";

                favoritesButton.onclick = null;

            };

        });

    }


    /* =====================================
       5. FORMULARI I KONTAKTIT
    ===================================== */

    const contactForm = document.getElementById("contactForm");
    const contactFeedback = document.getElementById("contactFeedback");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const name = document.getElementById("contactName").value.trim();

            contactFeedback.textContent =
                "Faleminderit, " + name +
                "! Mesazhi juaj u regjistrua me sukses në këtë demonstrim.";

            contactFeedback.className = "form-message success";

            contactForm.reset();

        });

    }


    /* =====================================
       6. DATA MINIMALE E UDHËTIMIT
    ===================================== */

    const tripDate = document.getElementById("tripDate");

    if (tripDate) {

        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        tripDate.min = `${year}-${month}-${day}`;

    }


    /* =====================================
       7. FORMULARI I PLANIFIKIMIT
    ===================================== */

    const plannerForm = document.getElementById("plannerForm");
    const plannerResult = document.getElementById("plannerResult");

    if (plannerForm) {

        plannerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!plannerForm.checkValidity()) {
                plannerForm.reportValidity();
                return;
            }

            const name = document.getElementById("travelerName").value.trim();
            const email = document.getElementById("travelerEmail").value.trim();
            const destination = document.getElementById("tripDestination").value;
            const date = document.getElementById("tripDate").value;
            const people = document.getElementById("peopleCount").value;
            const transport = document.getElementById("transport").value;
            const notes = document.getElementById("tripNotes").value.trim();

            if (Number(people) < 1 || Number(people) > 50) {
                alert("Numri i personave duhet të jetë nga 1 deri në 50.");
                return;
            }

            const formattedDate = new Date(date + "T12:00:00")
                .toLocaleDateString("sq-AL");

            plannerResult.replaceChildren();

            const heading = document.createElement("h3");
            heading.textContent = "✓ Plani juaj i udhëtimit";

            const details = [
                "Emri: " + name,
                "Email: " + email,
                "Destinacioni: " + destination,
                "Data: " + formattedDate,
                "Numri i personave: " + people,
                "Transporti: " + transport,
                "Shënime: " + (notes || "Nuk ka shënime shtesë.")
            ];

            plannerResult.appendChild(heading);

            details.forEach(item => {

                const paragraph = document.createElement("p");
                paragraph.textContent = item;

                plannerResult.appendChild(paragraph);

            });

            plannerResult.hidden = false;

            plannerResult.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    }

});
