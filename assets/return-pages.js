(() => {
  const params = new URLSearchParams(location.search);
  const provider = params.get('provider');
  const providerNode = document.getElementById('provider-name');
  if (providerNode && provider) providerNode.textContent = `Returned from ${provider}. This page is not a payment receipt.`;
  const status = params.get('status');
  const newsletter = document.getElementById('newsletter-status');
  if (newsletter && status === 'confirmation') newsletter.textContent = 'Almost there — check your inbox for Substack’s confirmation email.';
  else if (newsletter && status === 'subscribed') newsletter.textContent = 'Substack accepted the signup request. Check your inbox for a receipt or follow-up.';
})();

