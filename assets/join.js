// /join?t=<token>: the page people land on when an invitation link isn't opened by the app
// (app not installed, or a messenger's in-app browser). It never shows the family: the token
// is only handed to the app.
(function () {
  const lt = (navigator.language || '').toLowerCase().startsWith('lt');
  const text = lt ? {
    title: 'Jus pakvietė prisijungti prie šeimos',
    lead: 'Kažkas pakvietė jus bendrai naudotis savo šeimos pirkinių sąrašais CartFriend programėlėje.',
    open: 'Atidaryti CartFriend',
    openHint: 'Turite programėlę? Bakstelėkite, kad atidarytumėte kvietimą joje.',
    get: 'Atsisiųsti CartFriend iš Google Play',
    getHint: 'Naujas CartFriend naudotojas? Įdiekite, prisijunkite ir dar kartą bakstelėkite kvietimo nuorodą.',
    expiry: 'Kvietimas galioja vieną kartą ir tik 24 valandas. Jei jis nebeveikia, paprašykite naujo.',
    docTitle: 'Prisijunkite prie šeimos CartFriend programėlėje',
    navHome: 'Pradžia',
    navSupport: 'Pagalba',
    navPrivacy: 'Privatumas',
  } : null;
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
  const store = document.getElementById('get-app').href;
  // An Android intent opens the app even inside in-app browsers that don't follow App Links,
  // and falls back to Google Play when the app isn't installed.
  open.href = 'intent://cartfriendapp.com/join?t=' + token +
      '#Intent;scheme=https;package=com.cartfriend.app;S.browser_fallback_url=' +
      encodeURIComponent(store) + ';end';
})();
