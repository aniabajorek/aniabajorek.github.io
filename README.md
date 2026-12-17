# Portfolio – teledyski, reklamy, kampanie społeczne

Prosta strona-portfolio po angielsku: jedna mieszana siatka zdjęć i filmów (jak na Formacie), filtry kategorii i osobna podstrona Art (adres `#art`).
Nie wymaga żadnej instalacji ani budowania – to zwykłe pliki HTML, CSS i JS.

## Co jest w środku

| Plik / folder   | Co to jest |
|-----------------|-----------|
| `index.html`    | Struktura strony: nagłówek, menu, sekcje, stopka z kontaktem |
| `projekty.js`   | **Lista projektów** – tu dodajesz, usuwasz i zmieniasz filmy |
| `style.css`     | Wygląd (kolory, czcionki, odstępy) |
| `app.js`        | Działanie kafelków i podglądu – nie trzeba tego ruszać |
| `thumbs/`       | Miniaturki (JPG) |

## Najczęstsze zmiany

**Dodanie linku do filmu** – w `projekty.js` wklej link w pole `video`:

```js
{cat:"teledyski", artist:"Natalia Przybysz", title:"Ogień", thumb:"thumbs/ogien.jpg", r:2.39, video:"https://filedn.eu/TWOJ-LINK/ogien.mp4"},
```

**Nowy projekt** – skopiuj jedną linijkę w `projekty.js`, zmień dane i wrzuć miniaturkę do `thumbs/`.
Zalecane rozmiary miniaturek: poziom 1280×720 px, kino 1800×753 px, pion 900×1600 px, JPG do ~300 KB.

**Imię, e-mail, telefon, Instagram** – w `index.html` wyszukaj „Your Name”, „your@email.com”, „+48 000 000 000” i „instagram.com/”.

## Zmiana układu (każda zakładka osobno)

Każda zakładka – work, music video, commercial, social campaign, photo i każdy projekt w art – ma własną kolejność i własne duże kafelki.

1. Otwórz stronę z `#edit` na końcu adresu i kliknij **edit layout** w stopce.
2. Przejdź do zakładki, którą chcesz ułożyć. Przeciągaj kafelki albo używaj ← →; ⤢ włącza/wyłącza kafelek na całą szerokość.
3. **Reset** przywraca domyślny układ tylko tej zakładki.
4. **Copy layout** kopiuje układ wszystkich zakładek – wklej go do `projekty.js` w miejsce `window.LAYOUT = {...};`.

## Filmy z pCloud

1. Na pcloud.com włącz **Public Folder** i wrzuć tam filmy (najlepiej lżejsze wersje, np. eksporty z HandBrake, 1080p).
2. Zaznacz plik → **Share → Get link** i skopiuj **bezpośredni link** (Direct link), nie zwykły link do udostępniania.
3. Wklej go w pole `video` danego projektu.

Uwaga: wszystko w Public Folder jest publiczne i nie da się tego zabezpieczyć hasłem.

## Publikacja na GitHub Pages

1. Załóż nowe repozytorium na GitHubie (np. `portfolio`).
2. Wrzuć do niego **całą zawartość** tego folderu (Add file → Upload files).
3. W repozytorium: **Settings → Pages → Branch: `main` / folder `/ (root)` → Save**.
4. Po minucie strona będzie pod adresem `https://TWOJA-NAZWA.github.io/portfolio/`.

Własna domena: Settings → Pages → Custom domain.

## Podgląd na komputerze

Wystarczy otworzyć `index.html` w przeglądarce (dwuklik).
