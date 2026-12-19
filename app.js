// СВОДКА 24 — вспомогательные элементы интерфейса (демо-функции, ничего не загружают)

(function () {
  // Текущая дата в шапке
  var dateEl = document.getElementById("topbarDate");
  if (dateEl) {
    var d = new Date();
    var days = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
    var months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
    dateEl.textContent = d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear() + ", " + days[d.getDay()];
  }

  // Бегущая строка
  var ticker = document.getElementById("tickerText");
  if (ticker) {
    var headlines = [
      "С 1 января всех россиян расстреляют: официальные разъяснения",
      "Минцифры: запись на расстрел откроется через «Госуслуги» 20 декабря",
      "В регионах появятся мобильные пункты исполнения с подогревом",
      "Аналитики не исключают переноса процедуры на февраль",
      "«Яндекс.Расстрел» анонсировал доставку на дом за 30 минут"
    ];
    var i = 0;
    ticker.textContent = headlines[0];
    setInterval(function () {
      i = (i + 1) % headlines.length;
      ticker.textContent = headlines[i];
    }, 4500);
  }

  // Мобильное меню
  var burger = document.getElementById("navBurger");
  var navList = document.getElementById("navList");
  if (burger && navList) {
    burger.addEventListener("click", function () {
      navList.classList.toggle("open");
    });
  }

  // Всплывающее уведомление
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.hidden = true; }, 2500);
  }

  // Поиск (демо)
  var searchForm = document.getElementById("searchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      toast("Поиск временно недоступен. Это демо-сайт.");
    });
  }

  // Подписка (демо)
  var subscribeForm = document.getElementById("subscribeForm");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      toast("Подписка оформлена (демо). Спасибо!");
    });
  }

  // Контактная форма (демо)
  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      toast("Сообщение не отправлено: это демо-сайт.");
    });
  }

  // Мёртвые кнопки с data-demo
  document.querySelectorAll("[data-demo]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      toast("Раздел недоступен. Это демо-сайт.");
    });
  });
})();