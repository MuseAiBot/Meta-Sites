(() => {
  const country = document.getElementById('eligible-country');
  const age = document.getElementById('private-age-confirm');
  const check = document.getElementById('private-eligibility-check');
  const message = document.getElementById('private-eligibility-message');
  const result = document.getElementById('private-matrix-result');
  const link = document.getElementById('private-matrix-link');
  if (!country || !age || !check || !message || !result || !link) return;
  const eligible = new Set(['CA', 'CH', 'RU', 'IR', 'SO', 'TM']);
  const sync = () => { check.disabled = !country.value || !age.checked; result.hidden = true; message.textContent = ''; };
  country.addEventListener('change', sync);
  age.addEventListener('change', sync);
  check.addEventListener('click', () => {
    result.hidden = true;
    if (!age.checked) { message.textContent = 'Confirm that you are at least 18 years old.'; return; }
    if (!eligible.has(country.value)) { message.textContent = 'The selected country is not eligible for this private room.'; return; }
    link.href = 'https://matrix.to/#/#fed-os:matrix.org';
    message.textContent = '';
    result.hidden = false;
  });
})();
