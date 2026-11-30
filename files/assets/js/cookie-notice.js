(function() {
  var storageKey = 'devopsfury-cookie-notice-dismissed';
  var dismissed = false;

  try {
    dismissed = localStorage.getItem(storageKey) === 'true';
  } catch (error) {
    console.warn('Unable to read the cookie notice preference.', error);
  }

  if (dismissed) {
    return;
  }

  var isPolish = document.documentElement.lang.toLowerCase().startsWith('pl');
  var notice = document.createElement('aside');
  notice.className = 'cookie-notice';
  notice.setAttribute('role', 'region');
  notice.setAttribute('aria-label', isPolish ? 'Informacja o plikach cookie' : 'Cookie notice');

  var content = document.createElement('div');
  content.className = 'cookie-notice-content';

  var message = document.createElement('p');
  message.textContent = isPolish
    ? 'Ta strona używa plików cookie Google Analytics, aby analizować sposób korzystania z witryny.'
    : 'This site uses Google Analytics cookies to understand how visitors use the website.';

  var dismissButton = document.createElement('button');
  dismissButton.type = 'button';
  dismissButton.textContent = isPolish ? 'Rozumiem' : 'Got it';
  dismissButton.addEventListener('click', function() {
    notice.remove();
    try {
      localStorage.setItem(storageKey, 'true');
    } catch (error) {
      console.warn('Unable to save the cookie notice preference.', error);
    }
  });

  content.appendChild(message);
  content.appendChild(dismissButton);
  notice.appendChild(content);
  document.body.appendChild(notice);
})();
