'use strict';
// Макет: данные вымышленные; состояния повторяют типичные случаи. ok ✅ · part 🟡 · no ❌ · na — (не предусмотрено)
const EX=['Upwork','Freelancer','Freelancehunt','PeoplePerHour'];
const ST={ok:['✅','Работает','s-done'],part:['🟡','Частично работает','s-wait'],no:['❌','Не работает','s-err'],na:['—','Не предусмотрено','s-skip'],todo:['·','Ещё не дошло','s-skip']};
const STAGES=[
 {n:1,t:'Подключение к бирже',sub:['1.1 Регистрация аккаунта и профиль','1.2 Связь с биржей: e-mail, API','1.3 Уведомления о новых заказах по направлениям','1.4 Проверка писем и подключения']},
 {n:2,t:'Получение заявок',sub:['2.1 Через e-mail','2.2 Через API биржи','2.3 Советник ищет на бирже','2.4 Вручную — Owner','2.5 Регистрация в едином реестре','2.6 Проверка на дубли','2.7 Передача в «Предзаказ»']},
 {n:3,t:'Предзаказ',sub:['3.1 Навигатор','3.2 Конструктор','3.3 Блоки предзаказа']},
 {n:4,t:'Переписка с заказчиком',sub:['4.1 Повод для письма — ставится сам','4.2 Черновик готовит модель','4.3 Исполнитель проверяет и правит','4.4 Owner отправляет','4.5 Контроль срока']},
 {n:5,t:'Выполнение заказа',stub:true},
 {n:6,t:'Закрытие заказа',stub:true}];
// Этап 1: Регистрация, Профиль, E-mail, API, Проверка связи
// Этап 1: Регистрация, Профиль, E-mail, API, Проверка связи — правила 043/1.2
const CONN_COLS=['Регистрация','Профиль','E-mail','API','Проверка связи'];
const CONN={Upwork:['part','no','ok','no','part'],Freelancer:['ok','part','ok','ok','part'],Freelancehunt:['ok','part','na','ok','part'],PeoplePerHour:['no','no','na','na','no']};
const CONN_NOTE={Upwork:'В карточке нет логина; нет ключа API; аккаунт не проверялся',Freelancer:'Профиль и навыки не заполнены; проверка аккаунта старше суток',Freelancehunt:'Профиль не заполнен; e-mail не подключён',PeoplePerHour:'Нет карточки аккаунта, хотя есть ручная заявка'};
// Этап 2: за 7 дней (08–15.12)
const RECV_COLS=['Через e-mail','Через API','Через Советника','Вручную','Передача в предзаказ'];
const RECV={Upwork:['part','no','ok','ok','part'],Freelancer:['part','no','ok','ok','part'],Freelancehunt:['na','no','na','ok','ok'],PeoplePerHour:['na','na','na','ok','ok']};
const RECV_NOTE={Upwork:'Из почты пришло служебное письмо — записано как заявка; получение через API не сделано',Freelancer:'Из почты — переписка, не заявка; от Советника — две заявки',Freelancehunt:'Только вручную; API есть, но заявки им не получаем',PeoplePerHour:'Только вручную'};
const KON=['Получена от Навигатора','Исполнитель','Работа начата','Цепочка создана','Влияние на цепочку'];
const BLK=[[1,'Что требует заказчик'],[2,'Как мы будем это выполнять'],[3,'Знания и решения'],[4,'Чего не хватает'],[5,'Отклики конкурентов'],[6,'Предварительный план'],
 [7,'Заключение Architect'],[8,'Анализ Советника'],[9,'Проверка Помощника Советника'],[10,'Окончательное заключение Советника']];
const REQ=[
{
"n": "Н-101",
"t": "SEO audit: organic traffic dropped",
"ex": "Freelancer",
"src": "Советник · прямой поиск",
"by": "Советник",
"at": "16.03.2027, 09:12",
"auto": true,
"manual": false,
"junk": false,
"kon": [
[
"ok",
"16.03 09:12"
],
[
"ok",
"Architect А"
],
[
"na",
"не записывается"
],
[
"ok",
"16.03 09:12 · WordPress → Google Search Console → Screaming Frog → Ahrefs → Google A"
],
[
"ok",
"нет"
]
],
"b": [
"ok",
"ok",
"todo",
"ok",
"todo",
"ok",
"ok",
"todo",
"todo",
"todo"
],
"now": "Заключение Architect готово; Советник не начинал (блоки 8–10)",
"exe": "Architect А"
},
{
"n": "Н-102",
"t": "Re: your message",
"ex": "Freelancer",
"src": "E-mail",
"by": "Навигатор (почта)",
"at": "15.03.2027, 18:40",
"auto": true,
"manual": false,
"junk": true,
"kon": [
[
"ok",
"15.03 18:40"
],
[
"ok",
"Architect Б"
],
[
"todo",
"—"
],
[
"part",
"ждёт с 15.03 18:40"
],
[
"todo",
"—"
]
],
"b": [
"todo",
"todo",
"todo",
"todo",
"todo",
"todo",
"todo",
"todo",
"todo",
"todo"
],
"now": "Не заявка: служебное письмо попало в заявки · цепочку ждёт с 15.03 18:40 (Architect Б)",
"exe": "Architect Б"
},
{
"n": "Н-103",
"t": "Account notification",
"ex": "Upwork",
"src": "E-mail",
"by": "Навигатор (почта)",
"at": "14.03.2027, 11:05",
"auto": true,
"manual": false,
"junk": true,
"kon": [
[
"ok",
"14.03 11:05"
],
[
"ok",
"Architect А"
],
[
"todo",
"—"
],
[
"part",
"ждёт с 14.03 11:05"
],
[
"todo",
"—"
]
],
"b": [
"todo",
"todo",
"todo",
"todo",
"todo",
"todo",
"todo",
"todo",
"todo",
"todo"
],
"now": "Не заявка: служебное письмо попало в заявки · цепочку ждёт с 14.03 11:05 (Architect А)",
"exe": "Architect А"
},
{
"n": "Н-104",
"t": "GA4 dashboard for online store",
"ex": "Freelancer",
"src": "Советник · прямой поиск",
"by": "Советник",
"at": "14.03.2027, 08:30",
"auto": true,
"manual": false,
"junk": false,
"kon": [
[
"ok",
"14.03 08:30"
],
[
"ok",
"Architect Б"
],
[
"na",
"не записывается"
],
[
"ok",
"14.03 08:30 · Магазин → Согласие → Google Tag Manager → Google Analytics 4 → BigQuer"
],
[
"ok",
"нет"
]
],
"b": [
"ok",
"ok",
"todo",
"ok",
"todo",
"ok",
"ok",
"ok",
"ok",
"ok"
],
"now": "Решение Owner: утверждено 14.03 08:30",
"exe": "Architect Б"
},
{
"n": "Н-105",
"t": "Conversion tracking specialist",
"ex": "Upwork",
"src": "Советник · прямой поиск",
"by": "Советник",
"at": "13.03.2027, 17:20",
"auto": true,
"manual": false,
"junk": false,
"kon": [
[
"ok",
"13.03 17:20"
],
[
"ok",
"Architect А"
],
[
"na",
"не записывается"
],
[
"ok",
"13.03 17:20 · Google Ads → Переходы → Офферные страницы → CheckoutChamp → Clym → Goo"
],
[
"ok",
"нет"
]
],
"b": [
"ok",
"ok",
"ok",
"ok",
"todo",
"ok",
"ok",
"todo",
"todo",
"todo"
],
"now": "Заключение Architect готово; Советник не начинал (блоки 8–10)",
"exe": "Architect А"
},
{
"n": "Б-201",
"t": "Consent banner + Consent Mode v2",
"ex": "PeoplePerHour",
"src": "Вручную — Owner",
"by": "Owner",
"at": "12.03.2027, 10:00",
"auto": true,
"manual": true,
"junk": false,
"kon": [
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
]
],
"b": [
"ok",
"todo",
"todo",
"ok",
"todo",
"ok",
"todo",
"ok",
"ok",
"todo"
],
"now": "Решение Owner: утверждено 12.03 10:00",
"exe": "Architect Б"
},
{
"n": "Б-202",
"t": "Настройка GTM и GA4",
"ex": "Freelancehunt",
"src": "Вручную — Owner",
"by": "Owner",
"at": "11.03.2027, 15:45",
"auto": true,
"manual": true,
"junk": false,
"kon": [
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
]
],
"b": [
"ok",
"todo",
"todo",
"ok",
"todo",
"ok",
"ok",
"todo",
"todo",
"todo"
],
"now": "Заключение Architect готово; Советник не начинал (блоки 8–10)",
"exe": "Architect А"
},
{
"n": "Б-203",
"t": "Исправить ошибки индексации",
"ex": "Freelancehunt",
"src": "Вручную — Owner",
"by": "Owner",
"at": "10.03.2027, 12:10",
"auto": true,
"manual": true,
"junk": false,
"kon": [
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
],
[
"na",
"не нужен: заявка добавлена вручную"
]
],
"b": [
"todo",
"todo",
"todo",
"ok",
"ok",
"ok",
"ok",
"todo",
"todo",
"todo"
],
"now": "Заключение Architect готово; Советник не начинал (блоки 8–10)",
"exe": "Architect Б"
}
];

// ---- Этап 4: переписка. «Сейчас» в макете — 16.03.2027 12:00 (Берлин). Данные вымышленные.
// Состояние письма: none — повода нет · draft — черновик готовит модель · exec — у исполнителя · late — срок прошёл · owner — ждёт вашей отправки · sent — отправлено, ответа нет · done — закрыто ответом
const LST={none:['—','повода нет','s-skip'],draft:['✎','черновик готовит модель','s-wait'],exec:['👤','у исполнителя','s-wait'],late:['⏰','срок прошёл','s-err'],owner:['➤','ждёт вашей отправки','s-you'],sent:['✓','отправлено, ждём заказчика','s-done'],done:['✓','закрыто','s-done']};
const WHY={first:'Первый отклик: решено «откликнуться»',reply:'Пришло сообщение заказчика',question:'Вопрос заказчика по предзаказу — отвечает исполнитель предзаказа'};
const RULES=[
 ['Повод появляется сам','решение «откликнуться» после предзаказа · новое сообщение заказчика · вопрос по предзаказу. Задание «нужно письмо» ставится в тот же момент — ни у кого не надо помнить.'],
 ['Кто готовит','первый отклик и ответы — исполнитель предзаказа; черновик сразу готовит модель, исполнитель проверяет и правит. Уведомление приходит ему в очередь заданий.'],
 ['Срок','первый отклик — 2 ч, ответ заказчику — 4 ч (рабочее время). Срок виден в журнале и карточке.'],
 ['Если срок прошёл','заявка «требует внимания», уведомление главному Architect; ещё через 2 ч — вам на Главную.'],
 ['Отправляет','только Owner. Готовое письмо попадает к вам в «Ждут вашей отправки». Отправка закрывает задание.']];
const LET={
 'Н-104':{st:'late',why:'reply',exe:'Architect Б',since:'15.03 18:02',due:'16.03 10:00',esc:'16.03 10:00 — уведомлён главный Architect; в 12:00 — вам на Главную',
  steps:[['ok','Повод записан сам','15.03 18:02'],['ok','Черновик модели','15.03 18:04'],['no','Исполнитель не проверил','срок 16.03 10:00'],['todo','Отправка Owner','—']],
  th:[['our','Owner','14.03 09:10','Hi! We can build the GA4 dashboard with ecommerce events and a Looker Studio report. Estimate 5 days, 400 USD.'],
      ['cust','Заказчик','14.03 16:40','Sounds good. Do you also handle BigQuery export?'],
      ['our','Owner','14.03 17:30','Yes — BigQuery export is included, daily tables.'],
      ['cust','Заказчик','15.03 18:02','Great. Could you also add a refund report? How would it change the price?'],
      ['draft','Черновик модели','15.03 18:04','Yes, we can add a refund report (GA4 refund event + Looker page). It adds 1 day and 80 USD…']]},
 'Б-201':{st:'owner',why:'first',exe:'Architect Б',since:'16.03 10:20',due:'16.03 12:20',
  steps:[['ok','Повод записан сам','16.03 10:20'],['ok','Черновик модели','16.03 10:22'],['ok','Исполнитель проверил','16.03 11:05 · 2 правки'],['you','Отправка Owner','ждёт вас']],
  th:[['draft','Готово к отправке','16.03 11:05','Hello! We set up consent banners with Consent Mode v2 regularly: banner, default denied, GTM tags by consent type, check in Tag Assistant. 2 days, 120 USD.']]},
 'Н-105':{st:'exec',why:'question',exe:'Architect А',since:'16.03 09:40',due:'16.03 13:40',
  steps:[['ok','Повод записан сам','16.03 09:40'],['ok','Черновик модели','16.03 09:42'],['wait','Исполнитель проверяет','с 16.03 09:45'],['todo','Отправка Owner','—']],
  th:[['our','Owner','15.03 11:00','Hi! We can fix conversion tracking across Google Ads and CheckoutChamp. 3 days.'],
      ['cust','Заказчик','16.03 09:40','Which tool do you use to check that purchases are counted once?'],
      ['draft','Черновик модели','16.03 09:42','We compare CheckoutChamp orders with GA4 purchases by transaction_id…']]},
 'Б-203':{st:'done',why:'first',exe:'Architect Б',since:'10.03 13:00',due:'10.03 15:00',
  steps:[['ok','Повод записан сам','10.03 13:00'],['ok','Черновик модели','10.03 13:02'],['ok','Исполнитель проверил','10.03 13:40'],['ok','Owner отправил','10.03 14:10']],
  th:[['our','Owner','10.03 14:10','Hi! We will fix the indexing errors in Search Console: sitemap, canonical, noindex pages. 2 days.'],
      ['cust','Заказчик','10.03 19:30','OK, let’s start.']],next:'Заказчик согласился → этап 5 «Выполнение заказа»'},
 'Н-101':{st:'none',why:'',exe:'Architect А',note:'Предзаказ ещё не готов (Советник не начинал) — повода для письма нет. Задание появится само после решения «откликнуться».',steps:[],th:[]}
};
