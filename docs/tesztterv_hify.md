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

*Készítette: <név>*

V = valószínűség (1–3), H = hatás (1–3), P = V × H. Kötelező: legalább 1 jogosultsági/biztonsági, 1 adatintegritási és 1 használhatósági kockázat.

| ID | Kockázat | Típus | V | H | P | Indoklás (1 mondat) |
|---|---|---|---:|---:|---:|---|
| K1 | <…> | jogosultság | | | | <…> |
| K2 | <…> | adatintegritás | | | | <…> |
| K3 | <…> | használhatóság | | | | <…> |

---

## 3. Nyomon követhetőségi mátrix

*Készítette: <név>*

Minden P ≥ 6 kockázathoz legalább két teszt, két különböző szinten. Legalább 15 sor. A kritikus user-flow pozitív útja és legalább két hibaága külön E2E-teszt.

| Követelmény | Kockázat | Teszt-ID | Szint / eszköz | Rövid leírás (bemenet → elvárt eredmény) | Bizonyíték | Tervezett időpont |
|---|---|---|---|---|---|---|
| R1 | K1 (6) | ILT-01 | ILT, NUnit + `HttpClient` | <…> → <…> | <pl. TRX + CI-futás linkje> | <ÉÉÉÉ.HH.> |

### 3.1 C# NUnit-vázlat (legalább egy unit- vagy ILT-teszthez)

```csharp
[Test, Category("ILT")]
public async Task <MetodusNev>()
{
    // bemenet
    // művelet
    // Assert.That(...);
}
```

---

## 4. Környezet, tesztadat, CI

*Készítette: <név>*

- **Tesztkörnyezet(ek):** <helyi gép / tesztszerver / CI-runner>
- **Adatbázis:** <típus, verzió>
- **Böngésző(k):** <név, verzió>
- **Konfiguráció forrása:** <`appsettings.Test.json` / környezeti változó> – beégetett URL és jelszó nélkül
- **Tesztadatok és szerepkörök:** <…>
- **Az adatbázis visszaállítása minden futás előtt:** <seed script / tranzakció-visszagörgetés / újralétrehozás>

| Tesztcsoport | CI-ban fut (GitHub Actions / GitLab CI)? | Csak manuális? |
|---|---|---|
| Unit | | |
| ILT | | |
| SLT / E2E | | |
| UAT | | |
| UX / hozzáférhetőség | | |

- **Belépési feltétel:** <…>
- **Kilépési feltétel:** <…>

---

## 5. Tavaszi ütemezés

*Készítette: <név>*

| Időszak | Kapu | Tesztelési tevékenység | Felelős |
|---|---|---|---|
| 2026. december | C | <…> | <…> |
| 2027. január | D | <…> | <…> |
| 2027. február | D | <…> | <…> |
| **2027.03.01.** | **24. alkalom – vizsgaremek-tesztelés** | <…> | <…> |
| 2027. március – április közepe | E | <…> | <…> |

### 5.1 Tartalékterv

Ha egy funkció 2–3 hetet csúszik:

- **Ami elmaradhat:** <…>
- **Ami nem maradhat el:** <…>

---

## Ellenőrzőlista beadás előtt

- [ ] Minden kockázatnak van azonosítója, és legalább egy teszt hivatkozik rá.
- [ ] Minden bizonyíték konkrét (fájlnév, riport, link), nem „sikeres”.
- [ ] Szerepel unit, ILT, SLT/E2E, UAT és UX/hozzáférhetőségi teszt.
- [ ] Nincs beégetett base URL, jelszó vagy kapcsolati karakterlánc.
- [ ] Az ütemezésben látszik a 2027.03.01.-i mérföldkő és a tartalékterv.
- [ ] Minden fejezet alatt ott a készítő neve.