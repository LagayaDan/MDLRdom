document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.carousel-container');

    carousels.forEach(carousel => {
        const slides = carousel.querySelectorAll('.carousel-slide');
        let currentSlide = 0;

        function showSlide(index) {
            // Check for valid index
            if (index >= slides.length) {
                currentSlide = 0;
            } else if (index < 0) {
                currentSlide = slides.length - 1;
            } else {
                currentSlide = index;
            }

            // Hide all slides
            slides.forEach(slide => {
                slide.style.display = 'none';
            });

            // Show the correct slide
            if (slides[currentSlide]) {
                slides[currentSlide].style.display = 'block';
            }
        }

        function nextSlide() {
            showSlide(currentSlide + 1);
        }

        // Show the initial slide and start the slideshow
        showSlide(currentSlide);
        setInterval(nextSlide, 3000); // Change image every 3 seconds
    });
});
