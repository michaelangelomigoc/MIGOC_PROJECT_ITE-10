// Hero image 3D follow mouse
const heroImg = document.querySelector('#hero img');
document.addEventListener('mousemove', e => {
    const x = (window.innerWidth / 2 - e.pageX) / 25;
    const y = (window.innerHeight / 2 - e.pageY) / 25;
    heroImg.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

// Floating shapes parallax
const shapes = document.querySelectorAll('.floating-shape');
document.addEventListener('mousemove', e => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    shapes.forEach((shape, i) => {
        const speed = (i + 1) * 0.02;
        const moveX = (e.pageX - centerX) * speed;
        const moveY = (e.pageY - centerY) * speed;
        shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});
