// Add basic interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add click animation for buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', function() {
            this.style.transform = 'translate(6px, 6px)';
            this.style.boxShadow = '2px 2px 0px var(--black)';
        });
        
        btn.addEventListener('mouseup', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });

    console.log("Snap Convert frontend loaded!");
});
