const filters = document.querySelectorAll('[data-filter]');
const products = document.querySelectorAll('[data-family]');
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button === filter));
    }
    for (const product of products) {
      product.hidden = filter.dataset.filter !== 'all' && product.dataset.family !== filter.dataset.filter;
    }
  });
}

const preview = document.querySelector('dialog');
for (const button of document.querySelectorAll('[data-product]')) {
  button.addEventListener('click', () => {
    const product = button.dataset.product;
    const message = product
      ? `مرحبًا دار أثر، أرغب في طلب «${product}». (رسالة تجريبية من معرض الأعمال)`
      : 'مرحبًا دار أثر، أود الاستفسار عن مجموعة العطور. (رسالة تجريبية من معرض الأعمال)';
    preview.querySelector('blockquote').textContent = message;
    document.querySelector('#whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(message);
    preview.showModal();
  });
}
preview.querySelector('.close').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => {
  if (event.target !== preview) return;
  const box = preview.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) preview.close();
});
