const STORE_EMAIL = 'zulfali1010@gmail.com';
const WHATSAPP_NUMBER = '923123477418'; // country code + number, no + sign

const form = document.getElementById('orderForm');
const emailBtn = document.getElementById('emailBtn');
const whatsappBtn = document.getElementById('whatsappBtn');

function getOrderMessage() {
  const formData = new FormData(form);
  const name = formData.get('name')?.toString().trim();
  const phone = formData.get('phone')?.toString().trim();
  const address = formData.get('address')?.toString().trim();
  const size = formData.get('size')?.toString().trim();
  const quantity = formData.get('quantity')?.toString().trim();

  if (!name || !phone || !address || !size || !quantity) {
    alert('Please fill all order details first.');
    return null;
  }

  return [
    'New Order Request',
    'Product: Slim N Fit Body Shaper Vest Shirt - White',
    `Size: ${size}`,
    `Quantity: ${quantity}`,
    'Price per item: PKR 1350',
    `Customer Name: ${name}`,
    `Phone: ${phone}`,
    `Address: ${address}`,
  ].join('\n');
}

emailBtn.addEventListener('click', () => {
  const message = getOrderMessage();
  if (!message) return;

  const subject = encodeURIComponent('New Order - Slim N Fit Body Shaper Vest Shirt');
  const body = encodeURIComponent(message);
  window.location.href = `mailto:${STORE_EMAIL}?subject=${subject}&body=${body}`;
});

whatsappBtn.addEventListener('click', () => {
  const message = getOrderMessage();
  if (!message) return;

  const text = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
});
