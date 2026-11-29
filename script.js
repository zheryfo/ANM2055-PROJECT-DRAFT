/* Feedback is a browser-only demonstration: validate and preview, never send or save. */
const feedbackForm = document.querySelector('.feedback-form');

if (feedbackForm) {
  const thoughtsField = feedbackForm.elements.thoughts;
  feedbackForm.querySelector('[type="submit"]').disabled = false;

  feedbackForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const thoughts = thoughtsField.value.trim();
    thoughtsField.setCustomValidity(
      thoughts.length < 10 ? 'Please share at least 10 characters of feedback.' : ''
    );
    if (!feedbackForm.reportValidity()) return;

    const name = feedbackForm.elements.name.value.trim() || 'A curious visitor';
    const rating = feedbackForm.elements.rating.value;
    const detail = feedbackForm.elements.detail.value;
    const preview = feedbackForm.querySelector('.feedback-preview');

    // Use textContent so visitor text is displayed as text, never interpreted as HTML.
    preview.querySelector('.preview-meta').textContent = name + ' · ' + rating + '/5 · ' + detail;
    preview.querySelector('.preview-message').textContent = thoughts;
    preview.hidden = false;
  });

  thoughtsField.addEventListener('input', function () {
    thoughtsField.setCustomValidity('');
  });
}

/* All artwork controls are ordinary image links without this optional enhancement. */
const artworkDialog = document.getElementById('art-dialog');
const artworkImage = document.getElementById('full-art');
const artworkTitle = document.getElementById('art-title');
const artworkLinks = document.querySelectorAll('[data-view]');
const artworkDescriptions = {
  scene: {
    title: 'Village centre — Homeward',
    alt: 'Charwe standing in the central courtyard of her sunset village.'
  },
  village: {
    title: 'Original village environment',
    alt: 'The complete original rural village environment study by Kelsey Hozheri.'
  },
  character: {
    title: 'Original character development sheet',
    alt: 'Kelsey Hozheri’s original Charwe sheet with line, colour and facial studies.'
  }
};

if (artworkDialog && typeof artworkDialog.showModal === 'function') {
  let lastArtworkLink;

  artworkLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      // Preserve opening an image in a new tab with Ctrl/Cmd/Shift-click.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const artwork = artworkDescriptions[link.dataset.view];
      lastArtworkLink = link;
      artworkImage.src = link.getAttribute('href');
      artworkImage.alt = artwork.alt;
      artworkTitle.textContent = artwork.title;
      artworkDialog.showModal();
      document.body.classList.add('viewer-open');
    });
  });

  artworkDialog.querySelector('[data-close]').addEventListener('click', function () {
    artworkDialog.close();
  });

  artworkDialog.addEventListener('click', function (event) {
    const bounds = artworkDialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (event.target === artworkDialog && outside) artworkDialog.close();
  });

  // The native dialog handles Escape and traps keyboard focus while open.
  artworkDialog.addEventListener('close', function () {
    document.body.classList.remove('viewer-open');
    if (lastArtworkLink) lastArtworkLink.focus();
  });
}
