document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.fade-in');

    const reveal = () => {
        elements.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) {
                el.classList.add('fade-in-visible');
            }
        });
    };

    window.addEventListener('scroll', reveal);
    reveal();
});
