const CODE={Python:["def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n\nprint(fib(N))","python main.py"],"C#":["static long Fib(int n)\n{\n    long a = 0, b = 1;\n    for (int i = 0; i < n; i++)\n        (a, b) = (b, a + b);\n    return a;\n}\n\nConsole.WriteLine(Fib(N));","dotnet run"],JavaScript:["function fib(n) {\n  let [a, b] = [0, 1];\n  for (let i = 0; i < n; i++) [a, b] = [b, a + b];\n  return a;\n}\n\nconsole.log(fib(N));","node main.js"]};
const C=[{id:"py",lv:1,w:20,st:["Python","Git","SQLite","Telegram API"]},{id:"web",lv:2,w:24,st:["JavaScript","React","Node.js","PostgreSQL"]},{id:"net",lv:2,w:24,st:["C#",".NET 8","ASP.NET Core","EF Core"]},{id:"algo",lv:3,w:12,st:["Python","C#","Big-O","LeetCode"]}];
const DF={old:["def avg(l):","    s = 0","    for i in range(len(l)):","        s = s + l[i]","    return s / len(l)"],nw:[["def average(numbers: list[float]) -> float:",1],["    if not numbers:",2],["        raise ValueError(\"empty list\")",2],["    return sum(numbers) / len(numbers)",3]]};
const T={
az:{meta:"sintax.az — Bakıdan proqramlaşdırma məktəbi",nav:["Kurslar","Review","Trek seçimi","Sual-cavab"],cta:"Pulsuz dərs",
lb:{c:"01 / KURSLAR",w:"02 / HƏFTƏ",r:"03 / REVIEW",m:"04 / TREK",a:"05 / QEYDİYYAT",s:"06 / SOSİAL ŞƏBƏKƏLƏR",q:"07 / SUAL-CAVAB"},
social:{h:"Bizi sosial şəbəkələrdə izlə.",soon:"Tezliklə"},
py:{label:"PYTHON / OYUN SAHƏSİ",h:"Özünü sına",editor:"Kodun",idle:"Hazırdır",loading:"Python yüklənir...",running:"Kod icra olunur...",ready:"İcra tamamlandı",error:"İcra xətası",stopped:"İcra dayandırıldı",run:"İcra et",stop:"Dayandır",shortcut:"Ctrl + Enter ilə də başlada bilərsən",output:"NƏTİCƏ",empty:"Nəticə burada görünəcək.",noWorker:"Python mühiti başladıra bilmədik. Səhifəni HTTPS üzərindən aç və yenidən cəhd et."},
hero:{h1:"Layihələr quraraq proqramlaşdırmanı öyrən.",sub:"Yalnız onlayn. 8 nəfərədək qruplar və fərdi dərslər, həftədə 3 canlı Zoom dərsi, hər sətrin mentorla təhlili.",value:"Böyük kursların yarı qiyməti. İkiqat keyfiyyət: layihə praktikası və mentorla kod təhlili — kütləvi axınsız.",sec:"Kursların reyestri",m0:"Yalnız onlayn · Zoom",m1:"Qrup və fərdi dərslər",m2:"3 dərs / həftə"},
comp:{task:"Tapşırıq: n-ci Fibonaççi ədədi",run:"Run",idle:"Run düyməsini bas.",mh:"MENTOR",ex:"exit 0 · {ms} ms",bad:"n 0 ilə 70 arasında olmalıdır.",m0:"Dəyər 0–70 aralığında olmalıdır. Funksiya əvvəlcə girişi yoxlamalıdır.",m1:"Baza halı: n={n} üçün dövr işləmir, nəticə dərhal qaytarılır.",m2:"Dövr {n} addım edir. Rekursiv variant {calls} çağırış edərdi, ona görə dövr seçirik."},
c:{h:"Beş kurs yox, dörd dəqiq yol.",lvl:["Sıfırdan","Praktika","Alqoritmlər"],w:"{w} həftə",pr:"Çıxışda layihə",stk:"Stack",lvt:"Səviyyə",mod:"Modullar həftələr üzrə",en:"Qeydiyyat",
cs:{py:{n:"Python sıfırdan",s:"Dəyişənlərdən ilk işləyən botadək.",p:"Bakı marşrutları üçün Telegram bot, SQLite bazası ilə.",m:[["1–4","Sintaksis, şərtlər, dövrlər"],["5–9","Funksiyalar, fayllar, xətalar"],["10–15","OOP, Git, testlər"],["16–20","Bot layihəsi və review"]]},
web:{n:"Veb: JavaScript + React",s:"Brauzerdən serverə qədər tam yol.",p:"Restoran masalarının rezervasiya tətbiqi.",m:[["1–5","HTML, CSS, JavaScript"],["6–12","React, state, marşrutlaşdırma"],["13–18","Node.js API, PostgreSQL"],["19–24","Deploy və pet-layihə"]]},
net:{n:"C# və .NET backend",s:"Bank və korporativ sistemlərin dili.",p:"Autentifikasiyası olan REST API.",m:[["1–5","C# əsasları, LINQ"],["6–12","ASP.NET Core"],["13–18","EF Core, SQL, testlər"],["19–24","Docker, deploy, defense"]]},
algo:{n:"Alqoritmlər və CS",s:"Müsahibə üçün düşünmə tərzi.",p:"12 mock-müsahibə və şəxsi tapşırıq bankı.",m:[["1–3","Mürəkkəblik, massivlər, hash"],["4–7","Ağaclar, qraflar"],["8–10","Dinamik proqramlaşdırma"],["11–12","Mock-müsahibələr"]]}}},
r:{h:"Kodu belə yoxlayırıq.",sub:"Eyni funksiya, iki versiya. Mentor nəyi və niyə dəyişdiyini sətir-sətir yazır.",a:"Yeni başlayanın kodu",b:"sintax.az review-dan sonra"},
m:{h:"3 sual, 15 saniyə, sənin trekin.",q:[{t:"Nə qurmaq istəyirsən?",o:[["Bot və ya avtomatlaşdırma",[3,0,1,0]],["Sayt və ya tətbiq",[0,3,0,0]],["Server tərəfi, API",[0,0,3,1]],["Müsahibəyə hazırlıq",[0,0,0,3]]]},{t:"Kod təcrübən nə qədərdir?",o:[["Heç yox",[3,1,0,-3]],["Bir az: video və kurslar",[1,2,2,0]],["İşləyirəm, dərinləşmək istəyirəm",[0,1,2,2]]]},{t:"Həftədə neçə saat ayıra bilərsən?",o:[["4–6 saat",[1,1,1,0]],["8–10 saat",[0,1,1,1]],["12+ saat",[0,0,1,2]]]}],res:"Sənin trek:",open:"Proqrama bax",join:"Bu trekə yazıl",again:"Yenidən"},
f:{h:"Birinci dərs pulsuzdur.",sub:"Təəssüf ki, forma hazırda işləmir. Tezliklə düzəldəcəyik!",unavailable:"Forma müvəqqəti işləmir — tezliklə düzəldəcəyik!",direct:"Hələlik bizə sosial şəbəkələrdə yazın.",directHelp:"Instagram və ya TikTok-da şəxsi mesaj göndərin, sizə cavab verək.",formats:"DƏRS FORMATLARI",group:"Qrup dərsi",groupSize:"8 nəfərədək",individual:"Fərdi dərs",individualDetail:"Şəxsi yanaşma",dir:"Hansı istiqamət",lang:"Təlim dili",name:"Adın",ms:"Mesajlaşma",val:"Nömrə və ya @istifadəçi",send:"Göndər",sending:"Göndərilir...",sendError:"Sorğu göndərilmədi. Yenidən cəhd et.",e1:"Adı yaz (ən azı 2 simvol).",e2:"Əlaqə düzgün deyil.",ok:"Göndərildi.",ok2:"{n}, {c} üzərindən yazacağıq.",again:"Yeni qeydiyyat"},
wk:{h:"Həftə belə keçir. Hamısı onlayn.",d:[["B.e","Zoom dərs","z","20:00"],["Ç.a","Praktika","p","ev tapşırığı"],["Çər","Zoom dərs","z","20:00"],["C.a","Mentor review","r","kod təhlili"],["Cümə","Zoom dərs","z","20:00"],["Şən","Mini-layihə","p","GitHub-a push"],["Baz","İstirahət","o",""]]},
faq:[["Dərslər harada və hansı formatda keçirilir?","Dərslər yalnız onlayn, Zoom-da keçirilir: qrupda (8 nəfərədək) və ya fərdi. Dünyanın istənilən yerindən qoşula bilərsən."],["Heç nə bilmirəm. Gec deyil?","Gec deyil. Python kursu ilk gün «print»-dən başlayır."],["Dərslər hansı dildədir?","Azərbaycan və ya rus dilində. Qrupu özün seçirsən."],["Dərsi qaçırsam nə olur?","Hər dərsin qeydi qrupda qalır, mentora sual yaza bilərsən."],["Sertifikat verirsiniz?","Verilir, amma əsas nəticə GitHub-dakı layihələrindir."],["Pulsuz dərsdən sonra öhdəlik var?","Xeyr. Bəyənməsən, sadəcə dayan."]],
mq:["Python","C#","JavaScript","React",".NET","PostgreSQL","Git","Docker","100% onlayn","Zoom","Dərs qeydləri","Axşam qrupları","Dünyanın istənilən yerindən"],
rv:{c1:"Adı aydın et: l nədir? Tip göstəricisi oxucuya kontrakt verir.",c2:"Boş siyahı ZeroDivisionError verərdi. Xətanı özümüz idarə edirik.",c3:"Dövrü sum() ilə əvəz et: üç sətir bir sətirdə, səhv üçün yer yox.",mn:"mentor"}},
ru:{meta:"sintax.az — школа программирования из Баку",nav:["Курсы","Ревью","Подбор трека","FAQ"],cta:"Бесплатный урок",
lb:{c:"01 / КУРСЫ",w:"02 / НЕДЕЛЯ",r:"03 / РЕВЬЮ",m:"04 / ТРЕК",a:"05 / ЗАПИСЬ",s:"06 / СОЦСЕТИ",q:"07 / FAQ"},
social:{h:"Мы в социальных сетях.",soon:"Скоро"},
py:{label:"PYTHON / ПЕСОЧНИЦА",h:"Испытай себя",editor:"Ваш код",idle:"Готово",loading:"Загружаем Python...",running:"Выполняем код...",ready:"Выполнение завершено",error:"Ошибка выполнения",stopped:"Выполнение остановлено",run:"Запустить",stop:"Остановить",shortcut:"Также можно запустить сочетанием Ctrl + Enter",output:"ВЫВОД",empty:"Результат появится здесь.",noWorker:"Не удалось запустить Python. Откройте страницу по HTTPS и попробуйте ещё раз."},
hero:{h1:"Учись программировать, создавая проекты.",sub:"Только онлайн: группы до 8 человек и индивидуальные занятия. Три живых урока в Zoom в неделю и разбор каждой твоей строчки с ментором.",value:"Половина цены больших курсов. Вдвое больше качества: практика на проектах и разбор кода с ментором — без массового потока.",sec:"Реестр курсов",m0:"Только онлайн · Zoom",m1:"Группы и индивидуальные занятия",m2:"3 урока в неделю"},
comp:{task:"Задача: n-е число Фибоначчи",run:"Run",idle:"Нажми Run.",mh:"МЕНТОР",ex:"exit 0 · {ms} мс",bad:"n должно быть от 0 до 70.",m0:"Значение должно быть от 0 до 70. Функция сначала проверяет вход.",m1:"Базовый случай: при n={n} цикл не запускается, результат возвращается сразу.",m2:"Цикл делает {n} шагов. Рекурсивная версия сделала бы {calls} вызовов, поэтому берём цикл."},
c:{h:"Не пять курсов, а четыре точных маршрута.",lvl:["С нуля","Практика","Алгоритмы"],w:"{w} недель",pr:"Проект на выходе",stk:"Стек",lvt:"Уровень",mod:"Модули по неделям",en:"Записаться",
cs:{py:{n:"Python с нуля",s:"От первой переменной до рабочего бота.",p:"Telegram-бот с маршрутами по Баку и базой SQLite.",m:[["1–4","Синтаксис, условия, циклы"],["5–9","Функции, файлы, ошибки"],["10–15","ООП, Git, тесты"],["16–20","Проект-бот и ревью"]]},
web:{n:"Веб: JavaScript + React",s:"Полный путь от браузера до сервера.",p:"Приложение для бронирования столиков в ресторане.",m:[["1–5","HTML, CSS, JavaScript"],["6–12","React, состояние, роутинг"],["13–18","API на Node.js, PostgreSQL"],["19–24","Деплой и пет-проект"]]},
net:{n:"C# и .NET backend",s:"Язык банков и корпоративных систем.",p:"REST API с аутентификацией.",m:[["1–5","Основы C#, LINQ"],["6–12","ASP.NET Core"],["13–18","EF Core, SQL, тесты"],["19–24","Docker, деплой, защита"]]},
algo:{n:"Алгоритмы и CS",s:"Мышление для технических интервью.",p:"12 мок-интервью и личный банк задач.",m:[["1–3","Сложность, массивы, хеши"],["4–7","Деревья, графы"],["8–10","Динамическое программирование"],["11–12","Мок-интервью"]]}}},
r:{h:"Вот как мы проверяем код.",sub:"Одна и та же функция в двух версиях. Ментор пишет, что поменял и почему, строка за строкой.",a:"Код новичка",b:"После ревью в sintax.az"},
m:{h:"3 вопроса, 15 секунд, твой трек.",q:[{t:"Что хочешь собрать?",o:[["Бота или автоматизацию",[3,0,1,0]],["Сайт или приложение",[0,3,0,0]],["Серверную часть, API",[0,0,3,1]],["Подготовиться к интервью",[0,0,0,3]]]},{t:"Какой у тебя опыт?",o:[["Нулевой",[3,1,0,-3]],["Немного: видео и курсы",[1,2,2,0]],["Работаю, хочу глубже",[0,1,2,2]]]},{t:"Сколько часов в неделю есть?",o:[["4–6 часов",[1,1,1,0]],["8–10 часов",[0,1,1,1]],["12 и больше",[0,0,1,2]]]}],res:"Твой трек:",open:"Смотреть программу",join:"Записаться на этот трек",again:"Пройти заново"},
f:{h:"Первый урок бесплатный.",sub:"К сожалению, форма пока не работает. Скоро мы это исправим!",unavailable:"Форма временно не работает — скоро мы всё исправим!",direct:"Пока напишите нам в личные сообщения в соцсетях.",directHelp:"Напишите нам в Instagram или TikTok — ответим на ваши вопросы.",formats:"ФОРМАТ ЗАНЯТИЙ",group:"В группе",groupSize:"До 8 человек",individual:"Индивидуально",individualDetail:"Персональный подход",dir:"Направление",lang:"Язык обучения",name:"Имя",ms:"Мессенджер",val:"Номер или @username",send:"Отправить",sending:"Отправляем...",sendError:"Не удалось отправить заявку. Попробуй ещё раз.",e1:"Введи имя (от 2 символов).",e2:"Проверь контакт.",ok:"Заявка отправлена.",ok2:"{n}, напишем в {c}.",again:"Новая заявка"},
wk:{h:"Так проходит неделя. Всё онлайн.",d:[["Пн","Zoom-урок","z","20:00"],["Вт","Практика","p","домашка"],["Ср","Zoom-урок","z","20:00"],["Чт","Ревью","r","разбор кода"],["Пт","Zoom-урок","z","20:00"],["Сб","Мини-проект","p","push на GitHub"],["Вс","Отдых","o",""]]},
faq:[["Где проходят уроки и в каком формате?","Занятия проходят онлайн, в Zoom: в группе до 8 человек или индивидуально. Подключиться можно из любой точки мира."],["Я ничего не умею. Не поздно?","Не поздно. Курс Python в первый день начинается с print."],["На каком языке уроки?","На азербайджанском или русском. Группу выбираешь сам."],["Что если пропущу урок?","Запись каждого урока остаётся в группе, вопросы можно писать ментору."],["Выдаёте сертификат?","Выдаём, но главный результат — проекты на твоём GitHub."],["После бесплатного урока есть обязательства?","Нет. Не понравилось — просто останавливаешься."]],
mq:["Python","C#","JavaScript","React",".NET","PostgreSQL","Git","Docker","100% онлайн","Zoom","Записи уроков","Вечерние группы","Из любой точки мира"],
rv:{c1:"Имя должно говорить само за себя: что за l? Аннотации типов — контракт для читателя.",c2:"Пустой список дал бы ZeroDivisionError. Ошибку обрабатываем сами.",c3:"Цикл заменяем на sum(): три строки в одной, ошибиться негде.",mn:"ментор"}}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let L="az",tab="Python",N=10,runD=null,hov=0,sel=null,rv=0,qi=0,sc=[0,0,0,0],pick=0;
try{const s=localStorage.getItem("lang");if(s==="az"||s==="ru")L=s}catch(e){}
const t=k=>k.split(".").reduce((o,i)=>o&&o[i],T[L]);
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const hl=s=>esc(s).replace(/(#.*|\/\/.*)|("[^"]*")|\b(def|return|for|in|print|function|let|static|long|int|range)\b|\b(\d+)\b/g,(m,c,q,k)=>c?`<i class=c>${m}</i>`:q?`<i class=s>${m}</i>`:k?`<i class=k>${m}</i>`:`<i class=n>${m}</i>`);
const fib=n=>{let a=0,b=1;for(let i=0;i<n;i++)[a,b]=[b,a+b];return a};
const lines=h=>h.split("\n").map(l=>`<span class=ln>${l}</span>`).join("");
function renderComp(){$("#tabs").innerHTML=Object.keys(CODE).map(n=>`<button role="tab" aria-selected="${n==tab}" data-tab="${n}">${n}</button>`).join("");
$("#code").innerHTML=lines(hl(CODE[tab][0].replace("N",isNaN(N)?"n":N)));$("#run").textContent=t("comp.run")+" ▶";$("#mh").textContent=t("comp.mh");renderOut()}
function renderOut(){const cmd=`<span class=c>$ ${CODE[tab][1]}</span>`;
if(!runD){$("#con").innerHTML=cmd+`<br><span class=c>${t("comp.idle")}</span>`;$("#mm").textContent="—";$("#ft").textContent="";return}
if(runD.bad){$("#con").innerHTML=cmd+`<br><span class=ok>${t("comp.bad")}</span>`;$("#mm").textContent=t("comp.m0");$("#ft").textContent="exit 1";return}
const n=runD.n;$("#con").innerHTML=cmd+`<br>${fib(n)}<br><span class=c>${t("comp.ex").replace("{ms}",runD.ms)}</span>`;$("#ft").textContent="exit 0";
$("#mm").textContent=n<2?t("comp.m1").replace("{n}",n):t("comp.m2").replace("{n}",n).replace("{calls}",(2*fib(n+1)-1).toLocaleString(L=="az"?"az-AZ":"ru-RU"))}
function renderReg(){const cs=C;$("#rows").innerHTML=cs.map((c,i)=>`<button class="row ${i==hov?"on":""}" data-i="${i}"><span class="lb">0${i+1}</span><h3>${t("c.cs."+c.id+".n")}</h3><span class="lb lv">${t("c.lvl")[c.lv-1]} · ${t("c.w").replace("{w}",c.w)}</span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></button>`).join("");renderPv()}
function renderPv(){const c=C[hov],k="c.cs."+c.id;$("#pv").innerHTML=`<span class="lb">${t("c.lvl")[c.lv-1]} · ${t("c.w").replace("{w}",c.w)}</span><h3 style="font-size:30px;letter-spacing:-.03em;line-height:1.05">${t(k+".n")}</h3><p>${t(k+".s")}</p><div class="lb">${t("c.pr")}</div><p style="color:var(--ink)">${t(k+".p")}</p><div class="chips">${c.st.map(s=>`<span>${s}</span>`).join("")}</div>`}
function renderDr(){if(sel===null)return;const c=C[sel],k="c.cs."+c.id;$("#dr").innerHTML=`<button class="x" data-close aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><span class="lb">${t("c.lvt")}: ${t("c.lvl")[c.lv-1]} · ${t("c.w").replace("{w}",c.w)}</span><h2 style="font-size:40px">${t(k+".n")}</h2><p>${t(k+".s")}</p><div class="lb">${t("c.stk")}</div><div class="chips">${c.st.map(s=>`<span>${s}</span>`).join("")}</div><div class="lb">${t("c.mod")}</div><ul class="mods">${t(k+".m").map(m=>`<li><b>${m[0]}</b><span>${m[1]}</span></li>`).join("")}</ul><div class="lb">${t("c.pr")}</div><p style="color:var(--ink);font-size:19px">${t(k+".p")}</p><a class="btn ac" href="#apply" data-close data-pick="${sel}">${t("c.en")}</a>`}
function openD(i){sel=i;renderDr();$("#ov").classList.add("on");$("#dr").classList.add("on");$("#dr").setAttribute("aria-hidden","false");$("#dr .x").focus()}
function closeD(){sel=null;$("#ov").classList.remove("on");$("#dr").classList.remove("on");$("#dr").setAttribute("aria-hidden","true")}
function renderDiff(){const b=$$("#tg button");b[0].textContent=t("r.a");b[1].textContent=t("r.b");$("#tg").dataset.s=rv;b.forEach((x,i)=>x.setAttribute("aria-pressed",i==rv));
let h="";if(!rv)h=DF.old.map((l,i)=>`<div class="dl"><span>${i+1}</span><span>${hl(l)}</span></div>`).join("");
else DF.nw.forEach(([l,g],i)=>{h+=`<div class="dl hl" style="--i:${i}"><span>${i+1}</span><span>${hl(l)}</span></div>`;if(!DF.nw[i+1]||DF.nw[i+1][1]!=g)h+=`<div class="cm" style="--i:${i}"><b>${t("rv.mn")}</b>${t("rv.c"+g)}</div>`});$("#dc").innerHTML=h}
function renderQz(){const q=t("m.q"),b=$("#qz"),pg=`<div class="pg">${[0,1,2].map(i=>`<i class="${i<=qi?"on":""}"></i>`).join("")}</div>`;
if(qi<3){b.innerHTML=`${pg}<span class="lb">0${qi+1} / 03</span><h3>${q[qi].t}</h3><div class="qo">${q[qi].o.map((o,i)=>`<button data-q="${i}">${o[0]}</button>`).join("")}</div>`;return}
let best=0;sc.forEach((v,i)=>{if(v>sc[best])best=i});pick=best;const k="c.cs."+C[best].id;
b.innerHTML=`${pg}<span class="lb">${t("m.res")}</span><h3>${t(k+".n")}</h3><p>${t(k+".s")}</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn g" data-open="${best}">${t("m.open")}</button><a class="btn ac" href="#apply" data-pick="${best}">${t("m.join")}</a><button class="btn g" id="qre">${t("m.again")}</button></div>`}
function renderForm(){const f=t("f");$("#fb").innerHTML=`<div class="form-locked"><form id="form"><fieldset class="form-disabled-fields" disabled>
<label>${f.dir}<select name="d">${C.map((c,i)=>`<option value="${i}" ${i==pick?"selected":""}>${t("c.cs."+c.id+".n")}</option>`).join("")}</select></label>
<div class="fl">${f.lang}<div class="rd"><label><input type="radio" name="l" value="AZ" ${L=="az"?"checked":""}><span>AZ</span></label><label><input type="radio" name="l" value="RU" ${L=="ru"?"checked":""}><span>RU</span></label></div></div>
<label>${f.name}<input type="text" name="n" autocomplete="name" maxlength="80"></label>
<div class="fl">${f.ms}<div class="rd"><label><input type="radio" name="m" value="WhatsApp" checked><span>WhatsApp</span></label><label><input type="radio" name="m" value="Telegram"><span>Telegram</span></label></div></div>
<label>${f.val}<input type="text" name="c" autocomplete="off" maxlength="100"></label>
<button class="btn ac" type="button">${t("f.send")}</button></fieldset></form>
<div class="form-overlay" role="status"><span class="lb">NOTICE / QEYD</span><h3>${f.unavailable}</h3><p>${f.direct}</p><p>${f.directHelp}</p><div class="direct-links"><a class="btn g" href="https://www.instagram.com/sintax.az/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a class="btn g" href="https://www.tiktok.com/@sintax.az" target="_blank" rel="noopener noreferrer">TikTok ↗</a></div></div></div>`}
let pythonWorker=null,pythonRunning=false;
function setPythonRunning(running){pythonRunning=running;$("#py-run").disabled=running;$("#py-stop").disabled=!running}
function appendPythonOutput(text,isError){const output=$("#py-output");if(output.textContent)output.textContent+="\n";output.textContent+=isError?"✖ "+text:text}
function startPythonWorker(){if(pythonWorker)return true;
try{pythonWorker=new Worker("./python-worker.js")}catch(error){console.error("Could not start Python worker",error);$("#py-status").textContent=t("py.error");$("#py-output").textContent=t("py.noWorker");return false}
pythonWorker.addEventListener("message",e=>{const message=e.data;
if(message.type==="output")appendPythonOutput(message.text,false);
else if(message.type==="stderr")appendPythonOutput(message.text,true);
else if(message.type==="status")$("#py-status").textContent=t("py."+message.value);
else if(message.type==="result")appendPythonOutput(message.text,false);
else if(message.type==="done"){setPythonRunning(false);$("#py-status").textContent=t("py.ready")}
else if(message.type==="error"){appendPythonOutput(message.text,true);setPythonRunning(false);$("#py-status").textContent=t("py.error")}});
pythonWorker.addEventListener("error",e=>{console.error("Python worker failed",e.message);$("#py-output").textContent=e.message||t("py.noWorker");$("#py-status").textContent=t("py.error");setPythonRunning(false);pythonWorker.terminate();pythonWorker=null});
return true}
function runPython(){if(pythonRunning)return;$("#py-output").textContent="";$("#py-status").textContent=t("py.loading");setPythonRunning(true);if(!startPythonWorker()){setPythonRunning(false);return}pythonWorker.postMessage({code:$("#py-code").value})}
function stopPython(){if(!pythonRunning)return;if(pythonWorker){pythonWorker.terminate();pythonWorker=null}setPythonRunning(false);$("#py-status").textContent=t("py.stopped");appendPythonOutput(t("py.stopped"),true)}
function render(){document.documentElement.lang=L;document.title=t("meta");$("#seg").dataset.l=L;$$("#seg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l==L));
$$("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));$("#nav").innerHTML=t("nav").map((n,i)=>`<a href="#${["syllabus","review","match","faq"][i]}">${n}</a>`).join("");
const m=t("mq").map(x=>`<span>${x}</span>`).join("");$("#mqt").innerHTML=m+m;
renderComp();renderReg();renderDr();renderDiff();renderQz();renderForm();$("#faqs").innerHTML=t("faq").map(i=>`<details><summary>${i[0]}</summary><p>${i[1]}</p></details>`).join("");renderWeek();splitH1();observe()}
document.addEventListener("click",e=>{const q=s=>e.target.closest(s);let x;
if(x=q("#seg button")){L=x.dataset.l;try{localStorage.setItem("lang",L)}catch(_){}render()}
else if(x=q("[data-tab]")){tab=x.dataset.tab;renderComp()}
else if(x=q(".row"))openD(+x.dataset.i);
else if(x=q("[data-open]"))openD(+x.dataset.open);
else if(x=q("#tg button")){rv=+x.dataset.s;renderDiff()}
else if(x=q("[data-q]")){const o=t("m.q")[qi].o[+x.dataset.q][1];sc=sc.map((v,i)=>v+o[i]);qi++;renderQz()}
else if(q("#qre")){qi=0;sc=[0,0,0,0];renderQz()}
if(x=q("[data-pick]")){pick=+x.dataset.pick;renderForm()}
if(q("[data-close]")||e.target.id=="ov")closeD()});
document.addEventListener("keydown",e=>{if(e.key=="Escape")closeD()});
$("#rows").addEventListener("pointerover",e=>{const r=e.target.closest(".row");if(r&&+r.dataset.i!=hov){hov=+r.dataset.i;$$(".row").forEach((x,i)=>x.classList.toggle("on",i==hov));renderPv()}});
$("#rows").addEventListener("focusin",e=>{const r=e.target.closest(".row");if(r){hov=+r.dataset.i;$$(".row").forEach((x,i)=>x.classList.toggle("on",i==hov));renderPv()}});
$("#py-run").addEventListener("click",runPython);$("#py-stop").addEventListener("click",stopPython);
$("#py-code").addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();runPython()}});
$("#n").addEventListener("input",e=>{N=parseInt(e.target.value,10);$("#code").innerHTML=lines(hl(CODE[tab][0].replace("N",isNaN(N)?"n":N)))});
$("#n").addEventListener("keydown",e=>{if(e.key=="Enter")$("#run").click()});
$("#run").addEventListener("click",()=>{const bar=$(".bar");bar.classList.remove("go");void bar.offsetWidth;bar.classList.add("go");const n=parseInt($("#n").value,10);N=n;$("#code").innerHTML=lines(hl(CODE[tab][0].replace("N",isNaN(n)?"n":n)));$("#con").innerHTML=`<span class=c>$ ${CODE[tab][1]}</span>`;
setTimeout(()=>{if(isNaN(n)||n<0||n>70){runD={bad:1}}else{const t0=performance.now();fib(n);runD={n,ms:Math.max(.01,performance.now()-t0).toFixed(2)}}renderOut()},300)});
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function splitH1(){$(".hero h1").innerHTML=t("hero.h1").split(" ").map((w,i)=>`<span class=wd><span style="--i:${i}">${w}</span></span>`).join(" ")}
function renderWeek(){$("#wk").innerHTML=t("wk.d").map((d,i)=>`<div class="dy ${d[2]}" style="--i:${i}"><span class="lb">${d[0]}</span><b>${d[1]}</b><span>${d[3]}</span></div>`).join("")}
const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12}):null;
function observe(){$$(".sec>.lb,.sec .bd>h2,.sec .bd>p,#rows,#dc,#tg,#wk,.qz,.fm>*,#faqs details,.pv,.social-card").forEach((el,i)=>{if(el.dataset.o)return;el.dataset.o=1;el.classList.add("rv");el.style.setProperty("--i",i%4);io?io.observe(el):el.classList.add("in")})}
const sp=$("#sp"),bdg=$("#bdg"),mqt=$("#mqt"),nd=$("#nd"),rl=$("#rl");let tk=0;
function onS(){tk=0;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight,p=h>0?Math.min(1,y/h):0;sp.style.transform=`scaleX(${p})`;nd.style.transform=`translateX(${p*rl.clientWidth}px)`;if(!rm){bdg.style.transform=`rotate(${y*.25}deg)`;const half=mqt.scrollWidth/2;if(half)mqt.style.transform=`translateX(${-((y*.6)%half)}px)`}}
addEventListener("scroll",()=>{if(!tk){tk=1;requestAnimationFrame(onS)}},{passive:true});
document.addEventListener("pointermove",e=>{const b=e.target.closest&&e.target.closest(".btn");if(b&&!rm){const r=b.getBoundingClientRect();b.style.setProperty("--tx",(e.clientX-r.left-r.width/2)*.1+"px");b.style.setProperty("--ty",(e.clientY-r.top-r.height/2)*.15+"px")}});
document.addEventListener("pointerout",e=>{const b=e.target.closest&&e.target.closest(".btn");if(b){b.style.setProperty("--tx","0px");b.style.setProperty("--ty","0px")}});
const cp=$("#comp"),hero=$(".hero");hero.addEventListener("pointermove",e=>{if(rm||e.pointerType!="mouse")return;const r=cp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cp.style.setProperty("--ry",(x*2.4).toFixed(2)+"deg");cp.style.setProperty("--rx",(-y*2.4).toFixed(2)+"deg")});
hero.addEventListener("pointerleave",()=>{cp.style.setProperty("--rx","0deg");cp.style.setProperty("--ry","0deg")});
$(".cv").addEventListener("animationend",e=>e.currentTarget.remove());
render();onS();
