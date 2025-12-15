(function() {
  'use strict';

  const BOOKING_URL = 'https://booker-jai-4-3jirzhfmi-jai-rams-projects-26879cb5.vercel.app';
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
        setTimeout(closeBooking, 2000);
      }
    }
  });

  // Expose global API
  window.openBooking = openBooking;
  window.closeBooking = closeBooking;

  // AUTO-OPEN on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', openBooking);
  } else {
    openBooking();
  }

  console.log('Booking auto-open script loaded');

})();
