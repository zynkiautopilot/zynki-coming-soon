document.addEventListener('DOMContentLoaded', function() {
    // Mouse movement effect
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const logo = document.querySelector('.logo');
        if (logo) {
            const rotateX = (mouseY - 0.5) * 10;
            const rotateY = (mouseX - 0.5) * 10;
            logo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
    });
    
    // Add some interactive effects to the leaves
    const leaves = document.querySelectorAll('.leaf');
    leaves.forEach((leaf, index) => {
        leaf.addEventListener('mouseenter', function() {
            this.style.transform += ' scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        leaf.addEventListener('mouseleave', function() {
            this.style.transform = this.style.transform.replace(' scale(1.1)', '');
        });
    });
    
    // Add floating animation to background leaves
    const patternLeaves = document.querySelectorAll('.pattern-leaf');
    patternLeaves.forEach((leaf, index) => {
        // Random animation delay
        leaf.style.animationDelay = `${Math.random() * 5}s`;
        
        // Random size variation
        const scale = 0.8 + Math.random() * 0.4;
        leaf.style.transform += ` scale(${scale})`;
    });
    
    // Add a subtle parallax effect
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.background-pattern');
        if (parallax) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Console message for developers
    console.log('🍃 Zynki Autopilot - Coming Soon Page Loaded');
    console.log('Built with love and modern web technologies');
});
