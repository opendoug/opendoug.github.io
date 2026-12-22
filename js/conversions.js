// Google Ads click conversions for the AppFolio to Sheets Connector pages.
// Loaded only on the app, pricing, and support pages.
document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link) return;

    if (link.id === 'subscribe-btn') {
        // "Subscribe Click": leaving for checkout.
        gtag('event', 'conversion', {
            'send_to': 'AW-871447587/zx6eCJ_RxdIdEKP4xJ8D'
        });
    } else if (link.getAttribute('href').indexOf('mailto:') === 0) {
        // "Contact Clicks": any email link.
        gtag('event', 'conversion', {
            'send_to': 'AW-871447587/XplYCOyiy3AQo_jEnwM',
            'value': 5.0,
            'currency': 'USD'
        });
    }
});
