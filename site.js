(() => {
  const button = document.getElementById('language');
  button.addEventListener('click', () => {
    const language = document.documentElement.lang === 'en' ? 'ko' : 'en';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en][data-ko]').forEach(node => {
      node.textContent = node.dataset[language];
    });
    button.innerHTML = language === 'en' ? '한국어 <span aria-hidden="true">↔</span>' : 'EN <span aria-hidden="true">↔</span>';
    button.setAttribute('aria-label', language === 'en' ? '한국어로 보기' : 'View in English');
  });
})();
