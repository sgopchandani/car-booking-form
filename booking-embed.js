(function() {
  'use strict';

  const BOOKING_URL = 'https://booker-jai-4-aa55vsy1n-jai-rams-projects-26879cb5.vercel.app';
  let modalIframe = null;
  let modalOverlay = null;
  let isOpen = false;

  function createModal() {
    if (modalOverlay) return;

    modalOverlay = document.createElement('div');
    modalOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      z-index: 999999;
      display: none;
      align-items: center;
      justify-content: center;
    `;

    modalIframe = document.createElement('iframe');
    modalIframe.src = BOOKING_URL;
    modalIframe.style.cssText = `
      width: 100%;
      height: 100%;
      border: none;
      background: white;
    `;
    modalIframe.setAttribute('allow', 'payment');
    modalIframe.setAttribute('title', 'Booking Form');

    modalOverlay.appendChild(modalIframe);
    document.body.appendChild(modalOverlay);

    modalOverlay.addEventListener('click', function(e) {
      if (e.target === modalOverlay) {
        closeBooking();
      }
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && isOpen) {
        closeBooking();
      }
    });
  }

  function openBooking() {
    createModal();
    modalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    isOpen = true;
  }

  function closeBooking() {
    if (modalOverlay) {
      modalOverlay.style.display = 'none';
      document.body.style.overflow = '';
      isOpen = false;
    }
  }

  window.addEventListener('message', function(event) {
    // For production hardening, uncomment and verify origin:
    // if (event.origin !== 'https://booker-jai-4-nppvmnq4m-jai-rams-projects-26879cb5.vercel.app') return;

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
      }
    }
  });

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

  function createInlineEmbeds() {
    var embeds = document.querySelectorAll('booking-embed');
    embeds.forEach(function(embed) {
      if (embed.hasAttribute('data-booking-rendered')) return;
      embed.setAttribute('data-booking-rendered', 'true');

      var container = document.createElement('div');
      container.style.cssText = `
        width: 100%;
        max-width: 950px;
        height: 650px;
        margin: 0 auto;
        position: relative;
      `;

      var iframe = document.createElement('iframe');
      iframe.src = BOOKING_URL + '?mode=embed';
      iframe.style.cssText = `
        width: 100%;
        height: 100%;
        border: none;
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
      `;
      iframe.setAttribute('allow', 'payment');
      iframe.setAttribute('title', 'Booking Form');

      container.appendChild(iframe);
      embed.appendChild(container);
    });
  }

  function init() {
    attachClickHandlers();
    createInlineEmbeds();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  var observer = new MutationObserver(function() {
    attachClickHandlers();
    createInlineEmbeds();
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

  window.openBooking = openBooking;
  window.closeBooking = closeBooking;

})();
