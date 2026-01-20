document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.fade-in');

    const reveal = () => {
        elements.forEach(el => {
            const position = el.getBoundingClientRect().top;
            if (position < window.innerHeight - 100) {
                el.classList.add('fade-in-visible');
            }
        });
    };

    window.addEventListener('scroll', reveal);
    reveal();
});
