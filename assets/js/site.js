document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
const form = document.getElementById('inquiry-form');
if (form) {
  form.addEventListener('submit', event => event.preventDefault());
  const product = document.getElementById('product');
  const details = document.getElementById('details');
  const email = document.getElementById('email-inquiry');
  const requested = new URLSearchParams(location.search).get('product');
  if ([...product.options].some(option => option.value === requested)) product.value = requested;
  const refresh = () => {
    const subject = 'MT Mug inquiry: ' + product.value;
    const body = 'Hi MT Mug,\n\nI’m interested in: ' + product.value + '\n\n' +
      (details.value.trim() || 'Could you share pricing, availability and delivery/pickup options?') + '\n\nThank you!';
    email.href = 'mailto:hello@mtmug.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  };
  product.addEventListener('change', refresh);
  details.addEventListener('input', refresh);
  refresh();
}
