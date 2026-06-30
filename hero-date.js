(function () {
  // Keep in sync with lib/broadcast-date.ts. Recomputes the hero broadcast date
  // on every page view so statically cached / preview-cached HTML never shows a
  // stale date: the label is always "tomorrow" in Moscow time.
  var MONTHS = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ];
  var TIME_LABEL = '10:00 и 19:00 МСК';

  function label() {
    var moscowToday = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Moscow',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
    var parts = moscowToday.split('-');
    var tomorrow = new Date(
      Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10) + 1)
    );
    return tomorrow.getUTCDate() + ' ' + MONTHS[tomorrow.getUTCMonth()] + ' в ' + TIME_LABEL;
  }

  function apply() {
    var text = label();
    ['hero-date', 'hero-date-mobile'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = text;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();
