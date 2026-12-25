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
