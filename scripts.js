document.addEventListener('DOMContentLoaded', () => {
  const listingCards = Array.from(document.querySelectorAll('[data-item]'));
  const keywordInput = document.querySelector('#keyword');
  const locationSelect = document.querySelector('#location');
  const categorySelect = document.querySelector('#category');
  const emptyState = document.querySelector('.listings__empty');
  const resultsCount = document.querySelector('[data-results-count]');
  const listingGrid = document.querySelector('[data-listing-grid]');
  const form = document.querySelector('#search-form');

  if (!listingCards.length) {
    return;
  }

  const filterListings = () => {
    const keywordValue = keywordInput?.value.trim().toLowerCase() ?? '';
    const locationValue = locationSelect?.value ?? 'all';
    const categoryValue = categorySelect?.value ?? 'all';

    let visibleCount = 0;

    listingCards.forEach(card => {
      const cardText = card.textContent?.toLowerCase() ?? '';
      const matchesKeyword = !keywordValue || cardText.includes(keywordValue);
      const matchesLocation = locationValue === 'all' || card.dataset.location === locationValue;
      const matchesCategory = categoryValue === 'all' || card.dataset.category === categoryValue;

      const isVisible = matchesKeyword && matchesLocation && matchesCategory;
      card.hidden = !isVisible;
      card.setAttribute('tabindex', isVisible ? '0' : '-1');

      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (resultsCount) {
      resultsCount.textContent = String(visibleCount);
    }

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
    }

    if (listingGrid) {
      listingGrid.dataset.visibleCount = String(visibleCount);
    }
  };

  const attachListener = (element) => {
    if (!element) return;
    const eventType = element.tagName === 'SELECT' ? 'change' : 'input';
    element.addEventListener(eventType, filterListings);
  };

  attachListener(keywordInput);
  attachListener(locationSelect);
  attachListener(categorySelect);

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      filterListings();
      const submitButton = form.querySelector('button[type="submit"]');
      submitButton?.focus();
    });
  }

  const navLinks = document.querySelectorAll('.primary-nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href')?.slice(1);
      if (!targetId) return;
      const targetSection = document.getElementById(targetId);
      if (!targetSection) return;

      event.preventDefault();
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      targetSection.setAttribute('data-highlight', 'true');
      window.setTimeout(() => {
        targetSection.removeAttribute('data-highlight');
      }, 1300);
    });
  });

  filterListings();
});
