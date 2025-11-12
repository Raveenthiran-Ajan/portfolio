document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');

    // Function to add/remove a shadow to the header on scroll
    function handleScroll() {
        if (window.scrollY > 50) {
            // Add a class to make the header background darker or add a shadow
            navbar.style.backgroundColor = 'rgba(30, 30, 30, 0.95)'; // Slightly transparent dark
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
        } else {
            // Reset to default style when near the top
            navbar.style.backgroundColor = '#1e1e1e';
            navbar.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)';
        }
    }

    // Attach the function to the scroll event
    window.addEventListener('scroll', handleScroll);

    console.log("Portfolio website script loaded successfully!");
});