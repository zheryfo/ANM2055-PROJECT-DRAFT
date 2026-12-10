/* Feedback is a browser-only demonstration: validate and preview, never send or save. */
const feedbackForm = document.querySelector('.feedback-form');

if (feedbackForm) {
  const thoughtsField = feedbackForm.elements.thoughts;
  const detailField = feedbackForm.elements.detail;
  const explanationField = feedbackForm.elements.detailExplanation;
  const followUpGroup = document.getElementById('centre-follow-up');
  const followUpQuestion = document.getElementById('centre-follow-up-question');
  const questionStatus = document.getElementById('centre-question-status');
  const preview = feedbackForm.querySelector('.feedback-preview');
  const followUpQuestions = {
    'character-design': 'Which detail in Charwe’s appearance caught your eye, and why?',
    'village-placement': 'How does Charwe’s position in the village affect the scene?',
    'village-environment': 'Which part of the village would you like to explore, and why?',
    'colours-atmosphere': 'What mood do the colours and lighting create for you?'
  };

  // Keep each draft with its own question while the visitor stays on this page.
  const explanationDrafts = {};
  let previousDetail = detailField.value;

  function updateFollowUp() {
    const question = followUpQuestions[detailField.value];
    followUpGroup.hidden = !question;
    explanationField.disabled = !question;
    explanationField.value = question ? explanationDrafts[detailField.value] || '' : '';
    followUpQuestion.textContent = question ? question + ' (optional)' : 'Tell us more about your choice (optional)';
    explanationField.placeholder = question ? 'Share a little more about what stood out to you.' : '';
  }

  updateFollowUp();
  detailField.addEventListener('change', function () {
    if (previousDetail) explanationDrafts[previousDetail] = explanationField.value;
    updateFollowUp();
    previousDetail = detailField.value;
    questionStatus.textContent = followUpQuestions[detailField.value]
      ? 'Follow-up question: ' + followUpQuestions[detailField.value] + ' Answering is optional.'
      : 'The follow-up question is hidden. Choose a detail to see it.';
    preview.hidden = true;
  });

  explanationField.addEventListener('input', function () {
    preview.hidden = true;
  });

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
    const detail = detailField.selectedOptions[0].textContent.trim();
    const explanation = explanationField.disabled ? '' : explanationField.value.trim();
    const previewDetail = preview.querySelector('.preview-detail');

    // Use textContent so visitor text is displayed as text, never interpreted as HTML.
    preview.querySelector('.preview-meta').textContent = name + ' · ' + rating + '/5 · ' + detail;
    previewDetail.querySelector('.preview-detail-question').textContent = explanation ? followUpQuestions[detailField.value] : '';
    previewDetail.querySelector('.preview-detail-answer').textContent = explanation;
    previewDetail.hidden = !explanation;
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
