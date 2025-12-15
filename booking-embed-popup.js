/**
 * ⚠️ DEPRECATED - Use booking-embed-iframe.js instead
 *
 * This script opens a popup window (window.open).
 * The new iframe modal approach is preferred for better UX.
 *
 * Use: booking-embed-iframe.js
 */
(function() {
  'use strict';

  console.warn('⚠️ DEPRECATED: booking-embed-popup.js - Use booking-embed-iframe.js instead');

  const BOOKING_URL = 'https://booker-jai-4.vercel.app';
  let bookingWindow = null;
  let checkInterval = null;

  function openBooking() {
    console.log('Opening booking in popup window...');

    // Calculate center position
    const width = 1000;
    const height = 800;
    const left = (window.screen.width - width) / 2;
    const top = (window.screen.height - height) / 2;

    // Open popup window
    bookingWindow = window.open(
      BOOKING_URL,
      'BookingForm',
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,status=yes`
    );

    if (bookingWindow) {
      bookingWindow.focus();

      // Monitor when window closes
      checkInterval = setInterval(function() {
        if (bookingWindow && bookingWindow.closed) {
          clearInterval(checkInterval);
          console.log('Booking window closed');
          bookingWindow = null;
        }
      }, 500);
    } else {
      alert('Please allow popups for this website to open the booking form.');
    }
  }

  function closeBooking() {
    if (bookingWindow && !bookingWindow.closed) {
      bookingWindow.close();
      bookingWindow = null;
    }
    if (checkInterval) {
      clearInterval(checkInterval);
    }
  }

  // Listen for postMessage from booking window
  window.addEventListener('message', function(event) {
    // For production hardening, uncomment and verify origin:
    // if (event.origin !== 'https://booker-jai-4-qrkbir8y2-jai-rams-projects-26879cb5.vercel.app') return;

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
        console.log('Booking completed:', event.data.data);
        // Optionally close the popup after successful booking
        setTimeout(closeBooking, 2000);
      }
    }
  });

  // Auto-attach to elements with data-open-booking
  function attachClickHandlers() {
    var triggers = document.querySelectorAll('[data-open-booking]');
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
  var observer = new MutationObserver(function() {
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

  console.log('Booking embed script (popup version) loaded');

})();
