document.addEventListener("DOMContentLoaded", function () {
    let section = document.querySelector("#home_principal");
    let numbers = document.querySelectorAll(".numero");
    let started = false;

    function animateCounter(element, start, end, duration) {
        let startTime = null;
        
        function step(currentTime) {
            if (!startTime) startTime = currentTime;
            let progress = Math.min((currentTime - startTime) / duration, 1);
            element.innerText = `+${Math.floor(progress * (end - start) + start)}`;
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }
        requestAnimationFrame(step);
    }

    function checkScroll() {
        let sectionPosition = section.getBoundingClientRect().top;
        let screenPosition = window.innerHeight / 1.2;
        
        if (sectionPosition < screenPosition && !started) {
            started = true;
            numbers.forEach(num => {
                let endValue = parseInt(num.innerText.replace("+", ""), 10);
                animateCounter(num, 0, endValue, 1500);
            });
        }
    }

    window.addEventListener("scroll", checkScroll);
});


