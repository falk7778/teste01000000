document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      // Check if this item is already active
      const isActive = item.classList.contains('active');
      
      // Close all other items (optional, but good for accordion)
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      // If it wasn't active, open it
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
});
