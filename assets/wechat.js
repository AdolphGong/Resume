const modal = document.getElementById('wechat-modal');
const openButton = document.getElementById('wechat-open');
const closeButton = document.getElementById('wechat-close');

function showWechat(open) {
  modal.setAttribute('aria-hidden', String(!open));
  for (const section of document.querySelectorAll('header, main, footer')) {
    section.inert = open;
  }
  (open ? closeButton : openButton).focus({ preventScroll: true });
}

openButton.addEventListener('click', () => showWechat(true));
closeButton.addEventListener('click', () => showWechat(false));
modal.addEventListener('click', event => {
  if (event.target === modal) showWechat(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
    showWechat(false);
  }
});
