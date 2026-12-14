document.addEventListener('DOMContentLoaded', () => {
  const joinForm = document.getElementById('join-form');
  const successMessage = document.getElementById('success-message');
  const memberCountEl = document.getElementById('member-count');

  // Handle Form Submission
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Hide the form with a fade-out effect
      joinForm.style.display = 'none';
      
      // Show the success message
      successMessage.classList.remove('hidden');
      
      // Increment active member counter dynamically as a fun reward!
      if (memberCountEl) {
        let currentCount = parseInt(memberCountEl.textContent);
        if (!isNaN(currentCount)) {
          memberCountEl.textContent = `${currentCount + 1}+`;
        }
      }
    });
  }
});
