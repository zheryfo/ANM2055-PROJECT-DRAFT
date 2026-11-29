/* The page content and navigation work without JavaScript.
   This script adds an optional full-size artwork dialog. */
const artworkDialog = document.getElementById('art-dialog');
const closeButton = document.getElementById('close-artwork');
const artworkLinks = document.querySelectorAll('[data-art]');

// If dialogs are unsupported, each link opens the image normally.
if (artworkDialog && typeof artworkDialog.showModal === 'function') {
  let lastArtworkLink;

  artworkLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      // Keep Ctrl/Cmd-click and other modified clicks working normally.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      lastArtworkLink = link;
      artworkDialog.showModal();
      document.body.classList.add('artwork-open');
    });
  });

  closeButton.addEventListener('click', function () {
    artworkDialog.close();
  });

  // Clicking outside the dialog content closes the viewer.
  artworkDialog.addEventListener('click', function (event) {
    const bounds = artworkDialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;

    if (event.target === artworkDialog && outside) {
      artworkDialog.close();
    }
  });

  // The native dialog also handles Escape and keeps keyboard focus inside.
  artworkDialog.addEventListener('close', function () {
    document.body.classList.remove('artwork-open');
    if (lastArtworkLink) {
      lastArtworkLink.focus();
    }
  });
}
