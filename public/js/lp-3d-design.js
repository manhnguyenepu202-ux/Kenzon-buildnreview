(function () {
  const ADS_ID = 'AW-17948545545';
  const ADS_LABEL = 'rRzqCOmOkMkdEImkxO5C';
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ADS_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ADS_ID);
  document.addEventListener('click', function (e) {
    if (e.target.closest('a[rel~="sponsored"]')) {
      window.gtag('event', 'conversion', { send_to: ADS_ID + '/' + ADS_LABEL, value: 1.0, currency: 'VND' });
    }
  });
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  const signup = new URLSearchParams(location.search).get('signup');
  const err = document.getElementById('signupError');
  if (signup && err) {
    err.textContent = signup === 'slow' ? 'Too many tries. Please wait a few minutes.' : 'Please enter a valid email address.';
    err.hidden = false;
  }
})();
