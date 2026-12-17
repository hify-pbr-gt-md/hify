# Tesztterv – Hify

- **Csapat:** Hify
- **Tagok:** Petényi Bence Roland, Gattyán Tamás, Maixner Dominik
- **Repó:** https://github.com/hify-pbr-gt-md/hify
- **Utolsó módosítás:** 2026.12.17.

---

## 1. Hatókör

*Készítette: <név>*

**A vizsgaremek egy mondatban:** <…>

**Célcsoport (a UX-alaplapból):** <demográfia · felhasználói szándék · informatikai előképzettség>

### 1.1 Mi tartozik a hatókörbe?

- <…>

### 1.2 Mi nem tartozik a hatókörbe, és miért?

| Kizárt elem | Indoklás |
|---|---|
| <pl. külső fizetési szolgáltató> | <…> |

### 1.3 Tesztelendő követelmények

Legalább 8 funkcionális (R1, R2, …) és 3 nemfunkcionális/UX (UX-1, UX-2, …) követelmény.

| ID | Követelmény (ellenőrizhető állítás) | Típus |
|---|---|---|
| R1 | <…> | funkcionális |
| UX-1 | <…> | UX |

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