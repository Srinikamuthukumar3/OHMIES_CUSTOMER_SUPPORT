document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        
        questionBtn.addEventListener('click', () => {
            // Check if the current item is already active
            const isActive = item.classList.contains('active');

            // Close all other items for a clean accordion effect
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // If it wasn't active, activate it. Otherwise, leaving it removed collapses it.
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Form Submission Visual Feedback (Native FormSubmit.co is handling the actual POST)
    const form = document.getElementById('supportForm');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', (e) => {
        // Change button state to give visual feedback before redirecting
        submitBtn.innerHTML = `
            <span>Submitting...</span>
            <ion-icon name="sync-outline" class="spin-icon"></ion-icon>
        `;
        
        // Disable button to prevent double clicks
        submitBtn.style.opacity = '0.7';
        submitBtn.style.pointerEvents = 'none';

        // Add CSS for spinning icon dynamically
        const style = document.createElement('style');
        style.innerHTML = `
            .spin-icon {
                animation: spin 1s linear infinite;
                font-size: 1.4rem;
            }
            @keyframes spin { 100% { transform: rotate(360deg); } }
        `;
        document.head.appendChild(style);
        
        // Native browser submission continues after this sync execution
    });
});
