const rssCopyButton = document.querySelector('.status-rss-copy');
const rssFeedback = document.querySelector('.rss-feedback');

if (rssCopyButton && rssFeedback) {
  rssCopyButton.hidden = false;
  rssCopyButton.addEventListener('click', async () => {
    const rssUrl = new URL(rssCopyButton.dataset.rssUrl, document.baseURI).href;
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      rssFeedback.textContent = `${rssCopyButton.dataset.copyFailure} ${rssUrl}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(rssUrl);
      rssFeedback.textContent = rssCopyButton.dataset.copySuccess;
    } catch (error) {
      rssFeedback.textContent = `${rssCopyButton.dataset.copyFailure} ${rssUrl}`;
    }
  });
}
