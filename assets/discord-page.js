(() => {
  const button = document.getElementById('nsfw-open');
  const dialog = document.getElementById('discord-age-gate');
  const checkbox = document.getElementById('discord-age-check');
  const proceed = document.getElementById('discord-age-continue');
  const cancel = document.getElementById('discord-age-cancel');
  if (!button || !dialog || !checkbox || !proceed || !cancel) return;
  button.addEventListener('click', () => {
    checkbox.checked = false;
    proceed.disabled = true;
    dialog.showModal();
  });
  checkbox.addEventListener('change', () => { proceed.disabled = !checkbox.checked; });
  proceed.addEventListener('click', () => {
    if (!checkbox.checked) return;
    window.location.assign('nsfw-access-request.html');
  });
  cancel.addEventListener('click', () => {
    dialog.close();
    button.focus();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
      button.focus();
    }
  });
})();

