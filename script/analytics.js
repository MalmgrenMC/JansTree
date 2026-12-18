// Google Analytics 4. Replace the ID below with the site's GA4 measurement ID
// (Google Analytics > Admin > Data streams > Web). While it is the placeholder, nothing is sent.
(function () {
  var GA_ID = 'G-YVRN04W7DV';
  if (GA_ID === 'G-XXXXXXXXXX') return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
})();
