# Tesztterv – Hify

- **Csapat:** Hify
- **Tagok:** Petényi Bence Roland, Gattyán Tamás, Maixner Dominik
- **Repó:** https://github.com/hify-pbr-gt-md/hify
- **Utolsó módosítás:** 2026.12.17.

---

## 1. Hatókör

*Készítette: Maixner Dominik*

**A vizsgaremek egy mondatban:** A Hify célja a zenehallgatás- és készítés könnyen elérhetővé tétele mind hallgatóknak, mind művészeknek.

**Célcsoport (a UX-alaplapból):** 16-50 éves zenerajongók, producerek · zene hallgatása, zene-alapanyagok (pl. sample-ök) beszerzése · nem igényel informatikai előképzettséget

### 1.1 Mi tartozik a hatókörbe?

- accessibility
- zenehallgatás
- információs oldalak (profiloldalak)
- backend pen-test

### 1.2 Mi nem tartozik a hatókörbe, és miért?

| Kizárt elem | Indoklás |
|---|---|
| OAuth bejelentkezés | külső könyvtár által kezelt |
| Extenzív zenehallgatás | nem lehet nagy fájlokat tárolni GitHub-on (tömörítetlen zenék) |
| Zeneletöltés | letöltések végeredményét nem lehet vizsgálni automatikus teszteléssel |

### 1.3 Tesztelendő követelmények

Legalább 8 funkcionális (R1, R2, …) és 3 nemfunkcionális/UX (UX-1, UX-2, …) követelmény.

| ID | Követelmény (ellenőrizhető állítás) | Típus |
|---|---|---|
| R1 | fiókbejelentkezés sikeres adatokkal átirányít a főoldalra | funkcionális |
| R2 | bejelentkezett felhasználó kedvelt zenéi elmentve a kedvelt zenék listájába | funkcionális |
| R3 | nem bejelentkezett (anonymous) felhasználó nem tud zenéket lementeni, bejelentkezési ablak ugrik fel | funkcionális |
| R4 | alkotói profil bekapcsolása esetén elérhetővé válik a részletes információ rész a zene adatlapjában | funkcionális |
| R5 | anonymous felhasználó a bal alsó sarokban a saját profilja helyett bejelentkezés gombot lát | funkcionális |
| R6 | ha egy feltöltött zene meghaladja az 50 MB méretet, hibaüzenetet kap | funkcionális |
| R7 | ha bejelentkezett felhasználó törli a profilképét, az azonnal törlődik az adatbázisból | funkcionális |
| R8 | alkotói és hallgatói felhasználó nem fér hozzá a moderációs pulthoz | funkcionális |
| R9 | értékelés posztolása után a megjelenített vélemények száma és az összesített átlagvélemény aránya azonnal frissül | funkcionális |
| UX-1 | a hibaüzenet részletes leírást ad arról, hogy mi történt, és nem a felhasználót hibáztatja | UX |
| UX-2 | regisztráció legfeljebb 2 perc alatt sikeresen végrehajtható | UX |
| UX-3 | ha alkotói profil letölt egy zenerészt, felugrik egy köszönetnyilvánítási ablak, ami részletezi, hogyan kezelje az alkotó a copyright/copyleft attribúciót | UX |

---

## 2. Kockázatlista

*Készítette: Gattyán Tamás*

V = valószínűség (1–3), H = hatás (1–3), P = V × H. Kötelező: legalább 1 jogosultsági/biztonsági, 1 adatintegritási és 1 használhatósági kockázat.

| ID | Kockázat | Típus | V | H | P | Indoklás (1 mondat) |
|---|---|---|---:|---:|---:|---|
| K1 | Pszichológia manipuláció (Social Engineering) | jogosultság | 1 | 3 | 3 | Ezzel a módszerrel jogosulatlan emberek hozzáférhetnek szenzitív információkhoz informatikai rendszer exploit nélkül. |
| K2 | Adatbázis feltörése | jogosultság | 1 | 3 | 3 | Az adatbázishoz jogosulatlan személyek hozzáférést nyerhetnek. |
| K3 | Jelszavak helytelen tárolása | adatintegritás | 2 | 3 | 6 | Az adatbázisban ha „clear text”-ként vannak tárolva a jelszavak, akkor egy adatszivárgás során kritikus adatok is kikerülhetnek. |
| K4 | Adatbázis-korrupció | adatintegritás | 1 | 2  | 2 | Egyes adatok migráció során elveszhetnek, amennyiben helytelenül vannak kezelve. |
| K5 | Race condition | használhatóság / adatintegritás | 2 | 3 | 6 | Akkor fordul elő, amikor a rendszer állapota nem megfelelő sorrendben változik meg. |
| K6 | Dependency sebezhetőség | használhatóság | 2 | 2 | 4 | Valamilyen külső csomagban találnak sebezhetőséget amivel a mi alkalmazásunk is veszélybe kerülhet.  |
| K7 | Írás közbeni leállás | használhatóság | 1 | 2 | 2 | Ha a gazdagép leáll miközben valamilyen adatot ír a háttértárra akkor az adat korruptálódhat. |
| K8 | Scope-on kivüli változtatások | használhatóság | 1 | 1 | 1 | A fejlesztés közben el kell különíteni a hibajavitást, új funkció létrehozását, stb... egymástól! |

---

## 3. Nyomon követhetőségi mátrix

*Készítette: Maixner Dominik*

Minden P ≥ 6 kockázathoz legalább két teszt, két különböző szinten. Legalább 15 sor. A kritikus user-flow pozitív útja és legalább két hibaága külön E2E-teszt.

| Követelmény | Kockázat | Teszt-ID | Szint / eszköz  | Rövid leírás (bemenet → elvárt eredmény) |
|-------------|----------|----------|-----------------|------------------------------------------|
| R1          | K1 (3)   | -        | Manuális | Kötelezően elvégzendő social engineering elleni tananyag |
| R2 | K1 (3) | - | Manuális | SSH / AWS jogosultságok havi szintű ellenőrzése |
| R3 | K2 (3) | ILT-01 | ILT, Postman / Bruno | Publikus adatbázis-adminisztrációs felület portjának ellenőrzése minden release után -> zárt |
| R4 | K2 (3) | ILT-02 | ILT, Playwright | Bejelentkezési próbák a root fiókba -> sikertelen próbálkozás |
| R5 | K3 (6) | UNIT-01 | Unit, Playwright / Pytest | Adatbázisból egyenesen lekért hashelt jelszó SHA-256 visszafejtése -> értelmezhetetlen szöveg, ami különbözik a jelszótól |
| R6 | K3 (6) | E2E-01 | Unit, manuális | Bejelentkezési HTTP-kérés elemzése -> nem tartalmazza az adatbázisban tárolt hashelt, saltolt jelszót |
| R7 | K4 (3) | ILT-03 | ILT, adatbáziskezelő | Adatbázis a nulláról felhúzható tesztadatokkal előre- és hátrafele is tud migrálni |
| R8 | K5 (6) | UNIT-02 | Unit, Playwright | Egyszerre két HTTP-kérés ugyan oda, ugyan azokkal a paraméterekkel -> a kérések válasza megegyezik |
| R9 | K5 (6) | UNIT-03 | Unit, Playwright | <5 ms alatt kétszer ugyan arra a gombra nyomás -> a gomb nem kattintható, második kérés nincs elküldve |
| R10 | K6 (4) | DPB-01 | DependaBot | DependaBot automatikus futtatása heti 1 alkalommal az alap branchen (GitHub által biztosított), csak MINOR és PATCH verziókra |
| R11 | K7 (2) | MAN-01 | Manuális, Bash-scriptek | Tesztelési szervergép kikapcsolása magas artificiális késleltetés mellett írás közben -> az adat nem kerül mentésre, az adatintegritás biztonságos, a felhasználó kap egy hibaüzenetet |
| R12 | K8 (1) | MAN-02 | Manuális, GitHub | Review alatt kötelező értesítés és a PR elutasítása |
| R13 | K2 (3) | UNIT-04 | Unit, Playwright | Nem megfelelő HTTP headerrel bejelentkezési kísérlet moderátor fiókkal -> sikertelen bejelentkezés |
| R14 | K3 (6) | ILT-04 | ILT, adatbáziskezelő | Előző heti salt-tal visszafejtés -> értelmezhetetlen szöveg, eltérő jelszó |
| R15 | K6 (3) | CI-01 | GitHub runner, DependaBot | Eltérő lockfile -> automatikus PR elutasítás |

### 3.1 C# NUnit-vázlat (legalább egy unit- vagy ILT-teszthez)

Mivel még nincs működő prototípusunk, és a design fázisban tartunk, ezért nem írható tesztvázlat, valamint az előre megegyezett spec-ek alapján még csak nem is NUnit-ot fogunk használni, hanem Playwright-ot.

---

## 4. Környezet, tesztadat, CI

*Készítette: Maixner Dominik*

- **Tesztkörnyezet(ek):** CI-runner (GitHub, Ubuntu VM)
- **Adatbázis:** PostgreSQL v19.0
- **Böngésző(k):** Google Chrome >=156.0.8078.159; Mozilla Firefox >= 162.0 | UX: Zen >1.26b
- **Konfiguráció forrása:** dotenv fájl
- **Tesztadatok és szerepkörök:** felhasználók: 5 hallgató, 3 alkotó, 1 moderátor, 1 analitika; zene: 1 kis hangfájl
- **Az adatbázis visszaállítása minden futás előtt:** migráció; seedelés; factory 

| Tesztcsoport | CI-ban fut (GitHub Actions / GitLab CI)? | Csak manuális? |
|---|---|---|
| Unit | igen | nem |
| ILT | nem | nem |
| SLT / E2E | nem | nem |
| UAT | nem | igen |
| UX / hozzáférhetőség | nem | igen |

- **Belépési feltétel:** CI zöld, minimum 1 review a pull request-re (nem a PR készítője); nincsenek build, migration vagy seedelés hibák
- **Kilépési feltétel:** minor/patch: unit, integrációs, e2e, UX/accessibility tesztek; major: UAT tesztek sikeresek. Az automatizált tesztek 100%-a hibátlan, manuális tesztek közül hibás kimenetűek jelezve a PR body-ban; nincs merge conflict

---

## 5. Tavaszi ütemezés

*Készítette: Petényi Bence Roland*

| Időszak | Kapu | Tesztelési tevékenység | Felelős |
|---|---|---|---|
| 2026. december | C | Felület működése | Petényi Bence Roland, Gattyán Tamás, Maixner Dominik |
| 2027. január | C | Backend működése | Petényi Bence Roland, Gattyán Tamás, Maixner Dominik |
| 2027. február | D | Integráció, alapok működése | Petényi Bence Roland, Gattyán Tamás, Maixner Dominik |
| **2027.03.01.** | **24. alkalom – vizsgaremek-tesztelés** | Teljes frontend + backend működése | Petényi Bence Roland, Gattyán Tamás, Maixner Dominik |
| 2027. március – április közepe | E | Felhasználó dokumentáció, pentest | Petényi Bence Roland, Gattyán Tamás, Maixner Dominik |

### 5.1 Tartalékterv

Ha egy funkció 2–3 hetet csúszik:

- **Ami elmaradhat:** Szár elválasztás, vélemény nyilvánítás rendszer, videóklipp megjelenítés
- **Ami nem maradhat el:** Sötét téma, teljes backend, teljes frontend, tesztelés, fiók rendszer, könyvtár rendszer

---

## Ellenőrzőlista beadás előtt

- [ ] Minden kockázatnak van azonosítója, és legalább egy teszt hivatkozik rá.
- [ ] Minden bizonyíték konkrét (fájlnév, riport, link), nem „sikeres”.
- [ ] Szerepel unit, ILT, SLT/E2E, UAT és UX/hozzáférhetőségi teszt.
- [ ] Nincs beégetett base URL, jelszó vagy kapcsolati karakterlánc.
- [ ] Az ütemezésben látszik a 2027.03.01.-i mérföldkő és a tartalékterv.
- [ ] Minden fejezet alatt ott a készítő neve.