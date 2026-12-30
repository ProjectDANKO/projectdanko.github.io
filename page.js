{
// Файл для Windows больше, чем GitHub разрешает хранить одним куском, поэтому он лежит частями и собирается в браузере.
// Если вписать сюда адрес целого файла, кнопка станет обычной ссылкой.
const WINDOWS_URL = '';
const EXE = { name: 'ProjectDANKO-Windows.exe', parts: 6, size: 124665670 };
// Анкета для отзывов (Google Форма) и её поле «устройство», которое страница заполняет сама.
const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSd70vr7cHJUnyQc2d9vln-42wtXWmgw5L7Wos021tJg1cc8rQ/viewform', DEVICE_FIELD = 'entry.1443044205';

// Имя аккаунта GoatCounter для подсчёта посещений (без cookie). Пусто — счётчик выключен.
const STATS = 'projectdanko';

const T = {
  ru: {
    title: 'Собери ракету и лети в космос',
    lead: 'Project DANKO — бесплатный симулятор космических полётов. Собираешь ракету из деталей, выходишь на орбиту и садишься на другие миры.',
    play: 'Играть в браузере', get: 'Скачать игру', facts: 'Без рекламы и без аккаунта. На польском, русском и английском.',
    gameH: 'Что делать в игре',
    s1h: 'Собирать ракету', s1: 'Перетаскиваешь баки, двигатели и крылья прямо на ракету.',
    s2h: 'Стыковаться', s2: 'Целишься в узел другого корабля и медленно подлетаешь.',
    s3h: 'Строить станцию', s3: 'Модули остаются на орбите и ждут следующего полёта.',
    s4h: 'Ездить на луноходе', s4: 'Собираешь образцы на Селене, луне этого мира.',
    w1h: 'Впервые? Есть обучение', w1: 'Оно показывает полёт шаг за шагом. Потом карьера даёт задания и открывает новые детали.',
    w2h: 'Целая система планет', w2: 'Орбиты и топливо считаются по-настоящему, поэтому путь планируешь на карте.',
    holeH: 'Долети до чёрной дыры', hole: 'Найди червоточину, пролети сквозь неё и выйди на орбиту Бездны. Ближе горизонта пути назад уже нет.',
    getH: 'Скачать игру',
    inapp: 'Страница открыта внутри другого приложения, и скачивание здесь может не работать. Откройте меню приложения и выберите «Открыть в браузере» или скопируйте адрес.',
    copy: 'Скопировать адрес', copied: 'Скопировано',
    aSize: 'Файл APK, 14 МБ, Android 7 или новее', a1: 'Скачайте файл и откройте его.', a2: 'Телефон попросит разрешить установку из браузера. Потом разрешение можно выключить.', a3: 'Android может предупредить, что не знает разработчика: игры нет в Google Play.', aBtn: 'Скачать для Android',
    wSize: 'Файл EXE, 125 МБ, 64-битный, без установки', p1: 'Скачайте файл и запустите его. Игра откроется не сразу.', p2: 'Windows может показать синее окно: у файла нет платной подписи.', p3: 'Чтобы играть, нажмите «Подробнее», затем «Выполнить в любом случае».', wBtn: 'Скачать для Windows', load: 'Скачивается', fail: 'Не получилось, нажмите ещё раз',
    iSize: 'Без файла, через Safari', i1: 'Откройте игру в Safari.', i2: 'Нажмите «Поделиться», затем «На экран „Домой“».', i3: 'У игры появится значок, и она откроется на весь экран.', iBtn: 'Открыть игру',
    addI: 'Поставить на iPhone',
    note: 'После первого запуска игра работает без интернета. Прогресс хранится отдельно в браузере и в каждом приложении.',
    fH: 'Что-то не работает?', f1: 'Напишите, что случилось и на каком устройстве. Идеи тоже пригодятся.', f2: 'Без аккаунта. Ответы видит только автор игры.', fBtn: 'Сообщить об ошибке или идее',
    stat: 'Сайт считает посещения без cookie и имён (GoatCounter)',
    by: 'Автор игры: Daniil Shutsko', ver: 'Версия 1.49.6'
  },
  pl: {
    title: 'Zbuduj rakietę i poleć w kosmos',
    lead: 'Project DANKO to darmowy symulator lotów kosmicznych. Składasz rakietę z części, wchodzisz na orbitę i lądujesz na innych światach.',
    play: 'Graj w przeglądarce',
    get: 'Pobierz grę',
    facts: 'Bez reklam i bez konta. Po polsku, rosyjsku i angielsku.',
    gameH: 'Co robisz w grze',
    s1h: 'Budujesz rakietę',
    s1: 'Przeciągasz zbiorniki, silniki i skrzydła prosto na rakietę.',
    s2h: 'Cumujesz',
    s2: 'Celujesz w węzeł drugiego statku i podlatujesz powoli.',
    s3h: 'Składasz stację',
    s3: 'Moduły zostają na orbicie i czekają na następny lot.',
    s4h: 'Jeździsz łazikiem',
    s4: 'Zbierasz próbki na Selenie, księżycu tego świata.',
    w1h: 'Pierwszy raz? Jest samouczek',
    w1: 'Pokazuje lot krok po kroku. Potem kariera daje zadania i odblokowuje nowe części.',
    w2h: 'Cały układ planet',
    w2: 'Orbity i paliwo liczą się naprawdę, więc trasę planujesz na mapie.',
    holeH: 'Doleć do czarnej dziury',
    hole: 'Znajdź tunel czasoprzestrzenny, przeleć przez niego i wejdź na orbitę Otchłani. Bliżej horyzontu nie ma już powrotu.',
    getH: 'Pobierz grę',
    inapp: 'Ta strona jest otwarta wewnątrz innej aplikacji i pobieranie może tu nie działać. Otwórz menu aplikacji i wybierz otwarcie w przeglądarce albo skopiuj adres.',
    copy: 'Skopiuj adres',
    copied: 'Skopiowano',
    aSize: 'Plik APK, 14 MB, Android 7 lub nowszy',
    a1: 'Pobierz plik i otwórz go.',
    a2: 'Telefon poprosi o zgodę na instalację z przeglądarki. Zgodę możesz potem wyłączyć.',
    a3: 'Android może ostrzec, że nie zna twórcy, bo gry nie ma w Google Play.',
    aBtn: 'Pobierz na Androida',
    wSize: 'Plik EXE, 125 MB, 64-bitowy, bez instalacji',
    p1: 'Pobierz plik i uruchom go. Gra otworzy się po chwili.',
    p2: 'Windows może pokazać niebieskie okno, bo plik nie ma płatnego podpisu.',
    p3: 'Aby zagrać, wybierz „Więcej informacji”, a potem „Uruchom mimo to”.',
    wBtn: 'Pobierz na Windows',
    load: 'Pobieranie',
    fail: 'Nie udało się, naciśnij ponownie',
    iSize: 'Bez pliku, przez Safari',
    i1: 'Otwórz grę w Safari.',
    i2: 'Dotknij „Udostępnij”, a potem „Do ekranu początkowego”.',
    i3: 'Gra dostanie ikonę i otworzy się na cały ekran.',
    iBtn: 'Otwórz grę',
    addI: 'Dodaj do iPhone’a',
    note: 'Po pierwszym uruchomieniu gra działa bez internetu. Postęp zapisuje się osobno w przeglądarce i w każdej aplikacji.',
    fH: 'Coś nie działa?',
    f1: 'Napisz, co się stało i na jakim urządzeniu. Pomysły też się przydadzą.',
    f2: 'Bez konta. Odpowiedzi widzi tylko autor gry.',
    fBtn: 'Zgłoś błąd lub pomysł',
    stat: 'Strona liczy odwiedziny bez ciasteczek i nazwisk (GoatCounter)',
    by: 'Autor gry: Daniil Shutsko',
    ver: 'Wersja 1.49.6'
  },
  en: { copied: 'Copied', load: 'Downloading', fail: 'That did not work, press again', addI: 'Add to iPhone' } // остальное — из самой страницы
};
const all = s => [...document.querySelectorAll(s)], $ = id => document.getElementById(id);
for (const e of all('[data-t]')) T.en[e.dataset.t] ??= e.textContent;

const ua = navigator.userAgent;
const os = /android/i.test(ua) ? 'android' : /iphone|ipad|ipod/i.test(ua) || (/mac/i.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /windows/i.test(ua) ? 'windows' : '';

let lang = 'en', winText = null; // winText — что показывает кнопка Windows во время скачивания
const stored = () => { try { return localStorage.getItem('danko-page-lang'); } catch { return null; } };
function show(l, keep) {
  lang = l; const t = T[l]; document.documentElement.lang = l;
  for (const e of all('[data-t]')) e.textContent = t[e.dataset.t];
  for (const e of all('[data-shot]')) { const s = `img/${e.dataset.shot}-${l}.jpg`; if (e.getAttribute('src') !== s) e.src = s; }
  for (const b of all('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === l);
  $('mine').textContent = os === 'android' ? t.aBtn : os === 'windows' ? t.wBtn : os === 'ios' ? t.addI : t.get;
  // Анкета открывается на языке страницы, устройство и версия уже вписаны, их можно исправить.
  const device = [{ android: 'Android', ios: 'iOS', windows: 'Windows' }[os], `${screen.width}×${screen.height}`, t.ver].filter(Boolean).join(', ');
  $('say').href = `${FEEDBACK_URL}?${new URLSearchParams({ usp: 'pp_url', hl: l, [DEVICE_FIELD]: device })}`;
  if (winText) $('win').textContent = winText();
  if (keep) try { localStorage.setItem('danko-page-lang', l); } catch { /* хранилище закрыто */ }
}
// Сначала английский для всех; другой язык — только если посетитель сам его выбрал.
show(T[stored()] ? stored() : 'en');
for (const b of all('[data-lang]')) b.onclick = () => show(b.dataset.lang, true);
// Игра читает язык из имени окна, если игрок ещё не выбрал его в настройках.
for (const a of all('[data-play]')) a.addEventListener('click', () => { window.name = 'lang:' + lang; });

// Карточка для устройства посетителя — первая и светлая.
const mine = document.querySelector(`[data-os="${os}"]`);
if (mine) { mine.classList.add('you'); $('cards').prepend(mine); }

// Встроенные браузеры приложений часто не умеют скачивать файлы.
if (/musical_ly|bytedance|tiktok|trill|instagram|FBA[NV]|telegram/i.test(ua)) $('inapp').hidden = false;
$('copy').onclick = async () => {
  const url = location.href.split('#')[0];
  try { await navigator.clipboard.writeText(url); $('copy').textContent = T[lang].copied; } catch { $('copy').textContent = url; }
};

const say = f => { winText = f; $('win').textContent = f ? f() : T[lang].wBtn; };
let busy = false;
async function getExe() {
  if (busy) return;
  busy = true; $('win').setAttribute('aria-busy', 'true');
  let got = 0;
  const progress = () => `${T[lang].load} ${Math.floor(got / EXE.size * 100)}%`;
  say(progress);
  try {
    const data = [];
    for (let i = 1; i <= EXE.parts; i++) {
      const r = await fetch(`files/win/${i}.bin?size=${EXE.size}`);
      if (!r.ok) throw new Error(r.status);
      for (const s = r.body.getReader(); ;) {
        const { done, value } = await s.read();
        if (done) break;
        data.push(value); got += value.length; say(progress);
      }
    }
    if (got !== EXE.size) throw new Error('size');
    const url = URL.createObjectURL(new Blob(data, { type: 'application/octet-stream' }));
    Object.assign(document.createElement('a'), { href: url, download: EXE.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    say(null);
  } catch { say(() => T[lang].fail); }
  busy = false; $('win').removeAttribute('aria-busy');
}
if (WINDOWS_URL) $('win').href = WINDOWS_URL;
else { $('win').setAttribute('role', 'button'); $('win').onclick = e => { e.preventDefault(); getExe(); }; }

// Посещения и нажатия на главные кнопки. Метка в ссылке (?ref=tiktok) показывает, откуда пришёл человек.
if (STATS) {
  $('stat').hidden = false;
  const from = new URLSearchParams(location.search).get('ref');
  window.goatcounter = { endpoint: `https://${STATS}.goatcounter.com/count`, path: '/', title: 'Project DANKO', no_events: true, ...(from && { referrer: from }) };
  const hit = name => window.goatcounter.count?.({ path: name, title: name, event: true });
  for (const a of all('[data-play]')) a.addEventListener('click', () => hit('play'));
  document.querySelector('[data-os=android] .btn').addEventListener('click', () => hit('android'));
  $('win').addEventListener('click', () => { if (!busy) hit('windows'); }, true);
  $('say').addEventListener('click', () => hit('feedback'));
  document.head.append(Object.assign(document.createElement('script'), { src: 'count.js', async: true }));
}
}
