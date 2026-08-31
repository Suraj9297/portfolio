/**
 * Interactive Expandable Work Experience Accordion Deck
 * Replicates the fluid proportional flex card expansion from arkarchanmyae.vercel.app
 */

document.addEventListener('DOMContentLoaded', () => {
  const expItems = document.querySelectorAll('.exp-option-item');
  const inactivePills = document.querySelectorAll('.exp-inactive-option');

  if (!expItems.length) return;

  function setActiveCard(index) {
    expItems.forEach((item, i) => {
      if (i === index) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    if (inactivePills.length) {
      inactivePills.forEach((pill, i) => {
        if (i === index) {
          pill.style.borderColor = 'var(--primary)';
          pill.style.transform = 'scale(1.15)';
        } else {
          pill.style.borderColor = 'var(--card-border)';
          pill.style.transform = 'scale(1)';
        }
      });
    }
  }

  // Click & Hover listeners for Desktop Accordion Cards
  expItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      setActiveCard(index);
    });

    item.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 1024) {
        setActiveCard(index);
      }
    });
  });

  // Mobile / Tablet circular pills click listener
  inactivePills.forEach((pill, index) => {
    pill.addEventListener('click', () => {
      setActiveCard(index);
    });
  });
});