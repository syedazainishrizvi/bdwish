// A special script crafted for Maham's website!

document.addEventListener('DOMContentLoaded', function() {
    
    // --- Logic for the Mobile Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    // When the hamburger icon is clicked...
    hamburger.addEventListener('click', () => {
        // Toggle the 'nav-active' class to show/hide the menu.
        navLinks.classList.toggle('nav-active');
    });

    // --- Logic for the Countdown Page ---
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        const startDate = new Date('2019-08-05T00:00:00');

        function updateCountdown() {
            const now = new Date();
            const totalSeconds = Math.floor((now - startDate) / 1000);
            
            const years = Math.floor(totalSeconds / 31536000);
            const days = Math.floor((totalSeconds % 31536000) / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            countdownElement.innerHTML = `
                ${years} years <br>
                ${days} days <br>
                ${hours} hours <br>
                ${minutes} minutes <br>
                ${seconds} seconds
            `;
        }

        setInterval(updateCountdown, 1000);
        updateCountdown();
    }
});

