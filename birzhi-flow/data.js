'use strict';
// Макет: данные вымышленные; состояния повторяют типичные случаи. ok ✅ · part 🟡 · no ❌ · na — (не предусмотрено)
const EX=['Upwork','Freelancer','Freelancehunt','PeoplePerHour'];
const ST={ok:['✅','Работает','s-done'],part:['🟡','Частично работает','s-wait'],no:['❌','Не работает','s-err'],na:['—','Не предусмотрено','s-skip'],todo:['·','Ещё не дошло','s-skip']};
const STAGES=[
 {n:1,t:'Подключение к бирже',sub:['1.1 Регистрация аккаунта и профиль','1.2 Связь с биржей: e-mail, API','1.3 Уведомления о новых заказах по направлениям','1.4 Проверка писем и подключения']},
 {n:2,t:'Получение заявок',sub:['2.1 Через e-mail','2.2 Через API биржи','2.3 Советник ищет на бирже','2.4 Вручную — Owner','2.5 Регистрация в едином реестре','2.6 Проверка на дубли','2.7 Передача в «Предзаказ»']},
 {n:3,t:'Предзаказ',sub:['3.1 Навигатор','3.2 Конструктор','3.3 Блоки предзаказа']},
 {n:4,t:'Переписка с заказчиком',stub:true},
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
