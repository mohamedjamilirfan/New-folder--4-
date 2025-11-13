// Utilities
const PHONE = '916374576747'; // international format, no plus sign
const UTM = 'utm_source=website&utm_medium=cta&utm_campaign=landing';
function encode(text) {
  return encodeURIComponent(text);
} // ensure proper wa.me encoding

// WhatsApp click-to-chat with UTM-friendly prefill
function openWhatsApp(prefill) {
  const msg =
    prefill ||
    'Hi, I am interested in your website offer (Static from ₹7,500 / eCommerce from ₹25,000).';
  const url = `https://wa.me/${PHONE}?text=${encode(msg)}&${UTM}`;
  window.open(url, '_blank');
}

// Prefill type and jump to form
function prefillType(type) {
  document.getElementById('type').value = type;
  scrollToId('contact');
  setTimeout(
    () =>
      openWhatsApp(`Hi, I need ${type} website. Please share pricing & demos.`),
    300
  );
}

function callNow() {
  window.location.href = 'tel:+916374576747';
}
function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// Lead form: validate and pass to WhatsApp
document.getElementById('leadForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const business = document.getElementById('business').value.trim();
  const type = document.getElementById('type').value || 'Static';
  if (!name || !phone || !business) {
    alert('Please fill all required fields.');
    return;
  }

  const msg = `Hi, I'm ${name}. Business: ${business}. Website type: ${type}. My phone: ${phone}. Please send a quote.`;
  openWhatsApp(msg);
  this.reset();
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Performance: defer icon images loading when visible
if ('loading' in HTMLImageElement.prototype === false) {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.src = ent.target.getAttribute('src');
            o.unobserve(ent.target);
          }
        });
      },
      { rootMargin: '200px' }
    );
    obs.observe(img);
  });
}

// Smooth scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
}

// Show / Hide Demo Templates
document.addEventListener('DOMContentLoaded', function () {
  const seeAllBtn = document.getElementById('seeAllBtn');
  const hiddenDemos = document.querySelectorAll('.hidden-demo');

  seeAllBtn.addEventListener('click', () => {
    const isHidden =
      hiddenDemos[0].style.display === '' ||
      hiddenDemos[0].style.display === 'none';

    hiddenDemos.forEach((demo) => {
      demo.style.display = isHidden ? 'flex' : 'none';
    });

    // Change button text dynamically
    seeAllBtn.textContent = isHidden ? 'Show Less' : 'See All Demo Templates';

    // Smooth scroll to keep button in view when showing more
    if (isHidden) {
      seeAllBtn.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  });
});
