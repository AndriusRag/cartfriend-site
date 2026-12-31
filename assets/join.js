// /join?t=<token>: the page people land on when an invitation link isn't opened by the app
// (app not installed, or a messenger's in-app browser). It never shows the family: the token
// is only handed to the app.
(function () {
  // The App Store listing (numeric Apple ID from App Store Connect). Empty until the app is
  // public: iPhone users then get the TestFlight hint instead of a store button.
  // CartFriend's Apple ID is 6854105943: set it here once the app is live on the App Store.
  const APP_STORE_ID = '';
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const lt = (navigator.language || '').toLowerCase().startsWith('lt');
  const text = lt ? {
    title: 'Jus pakvietė prisijungti prie šeimos',
    lead: 'Kažkas pakvietė jus bendrai naudotis savo šeimos pirkinių sąrašais CartFriend programėlėje.',
    open: 'Atidaryti CartFriend',
    openHint: 'Turite programėlę? Bakstelėkite, kad atidarytumėte kvietimą joje.',
    get: 'Atsisiųsti CartFriend iš Google Play',
    getIos: 'Atsisiųsti CartFriend iš App Store',
    getHintTestFlight: 'Naujas CartFriend naudotojas? Kol programėlė testuojama, ją įdiegsite per TestFlight pagal gautą kvietimą. Tada prisijunkite ir dar kartą bakstelėkite kvietimo nuorodą.',
    getHint: 'Naujas CartFriend naudotojas? Įdiekite, prisijunkite ir dar kartą bakstelėkite kvietimo nuorodą.',
    expiry: 'Kvietimas galioja vieną kartą ir tik 24 valandas. Jei jis nebeveikia, paprašykite naujo.',
    docTitle: 'Prisijunkite prie šeimos CartFriend programėlėje',
    navHome: 'Pradžia',
    navSupport: 'Pagalba',
    navPrivacy: 'Privatumas',
  } : null;
  const en = {
    getIos: 'Get CartFriend on the App Store',
    getHintTestFlight: 'New to CartFriend? While the app is in testing, install it from your TestFlight invitation, sign in, then tap the invitation link again.',
  };
  const t = function (key) { return (text && text[key]) || en[key]; };
  if (text) {
    document.documentElement.lang = 'lt';
    document.title = text.docTitle;
    document.querySelectorAll('[data-t]').forEach(function (el) {
      const value = text[el.getAttribute('data-t')];
      if (value) el.textContent = value;
    });
    document.querySelectorAll('[data-lt-href]').forEach(function (el) {
      el.href = el.getAttribute('data-lt-href');
    });
  }

  // Only a token-shaped value is passed on (base64url, 22 characters).
  const token = new URLSearchParams(location.search).get('t') || '';
  const valid = /^[A-Za-z0-9_-]{22}$/.test(token);
  const open = document.getElementById('open-app');
  if (!valid) {
    open.style.display = 'none';
    open.nextElementSibling.style.display = 'none';
    return;
  }
  const get = document.getElementById('get-app');
  if (ios) {
    // On iPhone the app registers cartfriend://; a cartfriendapp.com link tapped here would
    // just reload this page (Universal Links don't fire within the same site).
    open.href = 'cartfriend://join?t=' + token;
    if (APP_STORE_ID) {
      get.href = 'https://apps.apple.com/app/id' + APP_STORE_ID;
      get.textContent = t('getIos');
    } else {
      get.style.display = 'none';
      get.nextElementSibling.textContent = t('getHintTestFlight');
    }
    return;
  }
  // An Android intent opens the app even inside in-app browsers that don't follow App Links,
  // and falls back to Google Play when the app isn't installed.
  open.href = 'intent://cartfriendapp.com/join?t=' + token +
      '#Intent;scheme=https;package=com.cartfriend.app;S.browser_fallback_url=' +
      encodeURIComponent(get.href) + ';end';
})();
