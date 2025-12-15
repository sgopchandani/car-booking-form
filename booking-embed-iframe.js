(function() {
  'use strict';

  const BOOKING_URL = 'https://booker-jai-4.vercel.app/?embed=true';
  let modal = null;
  let iframe = null;

  // Create modal HTML
  function createModal() {
    if (modal) return; // Already exists

    // Modal overlay
    modal = document.createElement('div');
    modal.id = 'booking-modal-overlay';
    modal.style.cssText = `
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      z-index: 999999;
      align-items: center;
      justify-content: center;
    `;

    // Iframe container
    const container = document.createElement('div');
    container.style.cssText = `
      position: relative;
      width: 90%;
      max-width: 1000px;
      height: 90%;
      max-height: 800px;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;

    // Iframe
    iframe = document.createElement('iframe');
    iframe.src = BOOKING_URL;
    iframe.style.cssText = `
      width: 100%;
      height: 100%;
      border: none;
    `;
    iframe.setAttribute('allowtransparency', 'true');

    // Assemble
    container.appendChild(iframe);
    modal.appendChild(container);
    document.body.appendChild(modal);

    // Close on overlay click
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeBooking();
      }
    });
  }

  // Open booking modal
  function openBooking() {
    createModal();
    modal.style.display = 'flex';
    console.log('📱 Booking modal opened (iframe)');
  }

  // Close booking modal
  function closeBooking() {
    if (modal) {
      modal.style.display = 'none';
      console.log('📱 Booking modal closed');
    }
  }

  // Listen for postMessage from iframe
  window.addEventListener('message', function(event) {
    // For production, verify origin
    // if (event.origin !== 'https://booker-jai-4.vercel.app') return;

    if (event.data === 'closeBooking') {
      closeBooking();
      return;
    }

    if (event.data && event.data.action === 'triggerCall' && event.data.phone) {
      window.location.href = 'tel:' + event.data.phone;
      return;
    }

    if (event.data && event.data.source === 'booking_form') {
      if (event.data.event === 'booking_closed') {
        closeBooking();
      }
      if (event.data.event === 'booking_completed') {
        console.log('✅ Booking completed:', event.data.data);
        // Optionally close modal after booking
        setTimeout(closeBooking, 2000);
      }
    }
  });

  // Auto-attach to elements with data-open-booking
  function attachClickHandlers() {
    const triggers = document.querySelectorAll('[data-open-booking]');
    triggers.forEach(function(trigger) {
      if (!trigger.hasAttribute('data-booking-attached')) {
        trigger.setAttribute('data-booking-attached', 'true');
        trigger.addEventListener('click', function(e) {
          e.preventDefault();
          openBooking();
        });
        trigger.style.cursor = 'pointer';
      }
    });
  }

  // Initialize on DOM ready
  function init() {
    attachClickHandlers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-scan for new elements (for dynamic content)
  const observer = new MutationObserver(function() {
    attachClickHandlers();
  });

  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  } else {
    document.addEventListener('DOMContentLoaded', function() {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    });
  }

  // Expose global API
  window.openBooking = openBooking;
  window.closeBooking = closeBooking;

  console.log('📱 Booking embed script loaded (iframe modal)');

})();
