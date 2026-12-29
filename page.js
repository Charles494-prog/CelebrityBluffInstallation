const { address = '', version = '', size = '', source = '' } = window.gameDownload ?? {};
const isReady = /^https:\/\/\S+$|^[\w./-]+\.zip$/.test(address);

if (isReady) {
  document.querySelectorAll('[data-download]').forEach((button) => {
    button.href = address;
    button.removeAttribute('aria-disabled');
    button.removeAttribute('role');
    button.textContent = 'Download the game';
  });
  document.querySelectorAll('[data-download-note]').forEach((note) => {
    note.textContent = ['Zip file for Windows and Linux', version && `version ${version}`, size].filter(Boolean).join(', ');
  });
}

if (/^https:\/\/\S+$/.test(source)) {
  document.querySelectorAll('[data-source]').forEach((line) => {
    line.querySelector('a').href = source;
    line.hidden = false;
  });
}

function select(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  getSelection().removeAllRanges();
  getSelection().addRange(range);
}

document.querySelectorAll('[data-copy]').forEach((button) => {
  const source = document.getElementById(button.dataset.copy);
  let timer = 0;
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    let text = 'Copied';
    try {
      await navigator.clipboard.writeText(source.textContent);
    } catch {
      select(source);
      text = 'Selected: press Ctrl + C';
    }
    button.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = 'Copy'; }, 3_000);
  });
});
