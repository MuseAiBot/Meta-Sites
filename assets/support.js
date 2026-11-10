(() => {
  const gate = document.getElementById('age-gate');
  const content = document.getElementById('support-content');
  const confirm = document.getElementById('age-confirm');
  if (!gate || !content || !confirm) return;
  const key = 'meta-sites-age-self-attested-v1';
  let providersLoaded = false;

  const showSupport = () => {
    gate.hidden = true;
    content.hidden = false;
    content.setAttribute('aria-hidden', 'false');
    if (!providersLoaded) {
      providersLoaded = true;
      loadProviderEmbeds();
    }
  };

  confirm.addEventListener('click', () => {
    try { sessionStorage.setItem(key, 'yes'); } catch (_) { /* Session storage is optional. */ }
    showSupport();
    content.querySelector('a, button, input')?.focus({ preventScroll: true });
  });

  try {
    if (sessionStorage.getItem(key) === 'yes') showSupport();
  } catch (_) { /* Keep the gate visible until the user confirms. */ }

  function addScript(src, onload, onerror) {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = onload || (() => {});
    script.onerror = onerror || (() => {});
    document.head.appendChild(script);
    return script;
  }

  function loadProviderEmbeds() {
    document.querySelectorAll('[data-src]').forEach((element) => {
      element.src = element.dataset.src;
      element.removeAttribute('data-src');
    });

    const paypalStatus = document.getElementById('paypal-status');
    const paypalClient = 'BAA_ndqaWMyQwTnDZ0LXwLQ22jdJo9uxkeXYqmBbF-hD41HMiZ83mvOcx1Kti0b6ZfXfje7Q1ievNaS8Ok';
    const paypalPlan = 'P-4FD24238VX4902214NK2XP2Y';
    const paypalUrl = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(paypalClient)}&vault=true&intent=subscription`;
    addScript(paypalUrl, () => {
      if (!window.paypal) {
        paypalStatus.textContent = 'PayPal did not load. Use the card option or try again later.';
        return;
      }
      window.paypal.Buttons({
        style: { shape: 'rect', color: 'gold', layout: 'vertical', label: 'subscribe' },
        createSubscription(data, actions) {
          return actions.subscription.create({ plan_id: paypalPlan, quantity: 1 });
        },
        onApprove() {
          window.location.assign('subscription-return.html?provider=paypal');
        },
        onError() {
          paypalStatus.textContent = 'PayPal could not start the subscription. Check the provider checkout or try again later.';
        }
      }).render('#paypal-button-container-P-4FD24238VX4902214NK2XP2Y');
      paypalStatus.textContent = 'PayPal subscription button is ready. Review the amount and renewal terms at checkout.';
    }, () => { paypalStatus.textContent = 'PayPal checkout could not load. Please retry later.'; });

    const stripeButton = document.querySelector('stripe-buy-button');
    if (stripeButton) {
      // Stripe's Buy Button does not expose a return-url HTML attribute. Configure its
      // post-payment redirect in the matching Payment Link's Dashboard settings.
      addScript('https://js.stripe.com/v3/buy-button.js');
    }

  }

  const form = document.getElementById('substack-form');
  if (form) {
    const input = document.getElementById('subscriber-email');
    const submit = document.getElementById('substack-submit');
    const message = document.getElementById('substack-message');
    const endpoint = 'https://gitfed.substack.com/api/v1/free?nojs=true';
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      message.textContent = '';
      const email = input.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = 'Enter a valid email address.';
        input.focus();
        return;
      }
      submit.disabled = true;
      const original = submit.innerHTML;
      submit.textContent = 'Subscribing…';
      try {
        const body = new URLSearchParams({ email, source: 'embed' });
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString()
        });
        let data = {};
        try { data = await response.json(); } catch (_) {}
        if (!response.ok) throw new Error(data.error || data.message || 'Substack could not complete signup.');
        const status = data.requires_confirmation ? 'confirmation' : 'subscribed';
        window.location.assign(`newsletter-return.html?status=${status}`);
      } catch (error) {
        if (error instanceof TypeError) {
          const fallback = new URL('https://gitfed.substack.com/subscribe');
          fallback.searchParams.set('email', email);
          window.location.assign(fallback.toString());
          return;
        }
        message.textContent = error.message || 'Signup did not complete. Please try again.';
      } finally {
        submit.disabled = false;
        submit.innerHTML = original;
      }
    });
  }
})();

