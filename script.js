/***Client Rvious************ */

document.addEventListener("DOMContentLoaded", function () {
    const wrapper = document.querySelector('.ClientRevious-wrapper');
    const reviews = document.querySelectorAll('.ClientRevious');
    const prevButton = document.getElementById('prevBtnTeam');
    const nextButton = document.getElementById('nextBtnTeam');
    const indicatorsContainer = document.getElementById('TeamCarouselIndicators');
    const totalItems = reviews.length;
    let itemsToShow = window.innerWidth <= 768 ? 1 : 2; // Show 1 on mobile, 2 on larger screens
    let currentIndex = 0;

    // Function to update the carousel display
    function updateCarousel() {
        const translateX = -(currentIndex * (100 / itemsToShow));
        wrapper.style.transform = translateX(${translateX}%);
        updateIndicators();
    }

    // Function to create navigation dots
    function createIndicators() {
        indicatorsContainer.innerHTML = ''; // Clear existing indicators
        const numberOfIndicators = Math.ceil(totalItems / itemsToShow);
        for (let i = 0; i < numberOfIndicators; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active'); // Make the first dot active
            dot.setAttribute('data-index', i);
            indicatorsContainer.appendChild(dot);
        }
    }

    // Function to update active dot
    function updateIndicators() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach(dot => dot.classList.remove('active'));
        const activeIndex = Math.floor(currentIndex / itemsToShow);
        dots[activeIndex].classList.add('active');
    }

    // Adjust carousel for screen size
    function checkScreenSize() {
        const previousItemsToShow = itemsToShow;
        itemsToShow = window.innerWidth <= 768 ? 1 : 2;
        if (previousItemsToShow !== itemsToShow) {
            currentIndex = 0; // Reset index on screen size change
            createIndicators(); // Recreate indicators for new layout
            updateCarousel(); // Update carousel display
        }
    }

    // Event listeners for buttons
    nextButton.addEventListener('click', function () {
        if (currentIndex < totalItems - itemsToShow) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateCarousel();
    });

    prevButton.addEventListener('click', function () {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = totalItems - itemsToShow;
        }
        updateCarousel();
    });

    // Event listener for dot navigation
    indicatorsContainer.addEventListener('click', function (e) {
        if (e.target.classList.contains('dot')) {
            currentIndex = Number(e.target.getAttribute('data-index')) * itemsToShow;
            updateCarousel();
        }
    });

    // Event listener to adjust carousel on window resize
    window.addEventListener('resize', checkScreenSize);

    // Initialize carousel
    createIndicators();
    updateCarousel();
});