# Chario — strona prezentacyjna marki

Statyczna, jednostronicowa prezentacja włoskiej manufaktury kolumn głośnikowych
Chario. Bez frameworka: czysty HTML, CSS i ~120 linii JavaScriptu.
Vite pełni wyłącznie rolę dev-serwera i bundlera.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # podgląd builda
npm run lint
```

### Podgląd bez Node.js

Strona nie używa importów bare-module ani składni wymagającej transpilacji —
CSS `@import` i `<script type="module">` przeglądarka obsłuży sama. Jedyne,
co daje Vite w trybie dev, to mapowanie katalogu `public/` na root. Odtwarza
to skrypt bez żadnych zależności:

```bash
python3 scripts/dev-server.py       # http://localhost:5173
python3 scripts/dev-server.py 8080  # inny port
```

Przydaje się na maszynach bez Node.js. Do produkcji nadal `npm run build`.

## Dlaczego bez Reacta

Poprzednia wersja była SPA — przeglądarka dostawała pusty `<div id="root">`,
a treść dorabiał JavaScript. Google zwykle sobie z tym radzi, ale crawlery
silników generatywnych (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot)
w większości nie wykonują JS i widziałyby pustą stronę. Przy stronie
wizerunkowej, której jedynym zadaniem jest być znalezioną i zacytowaną,
React nic nie wnosił, a kosztował widoczność.

Teraz **cała treść jest w źródle HTML**. Strona renderuje się w pełni
z wyłączonym JavaScriptem; skrypt jedynie dokłada animacje wejścia,
stan nagłówka i menu mobilne.

## Struktura

```
index.html              treść + meta + JSON-LD (jedno źródło prawdy)
src/main.js             scroll-reveal, nagłówek, nawigacja mobilna
scripts/dev-server.py   podgląd bez Node.js (zamiennik `npm run dev`)
src/styles/
  main.css              plik wejściowy — tylko @import w ustalonej kolejności
  tokens.css            kolory, typografia, rytm; motyw jasny jako nadpisanie
  base.css              reset, typografia bazowa, dostępność
  components.css        nagłówek, nawigacja, przyciski, hero, stopka
  sections.css          układy poszczególnych rozdziałów
  responsive.css        progi 1080 / 900 / 560 + druk
public/
  robots.txt            jawna zgoda dla crawlerów AI
  sitemap.xml
  llms.txt              streszczenie marki dla silników generatywnych
  favicon.svg
  img/                  zdjęcia
```

Sekcje: Hero → **Wnętrze** → Marka → Historia → Filozofia → **Rzemiosło** →
Technologie → Galeria → FAQ → **Salony**.

Rzemiosło jest jedyną sekcją jasną (`.theme-light`) — nadpisuje wyłącznie
tokeny koloru, więc te same komponenty działają na obu tłach. Poza rytmem
wizualnym rozwiązuje to zdjęcia zrobione na białym tle.

## Siatki i rytm pionowy

Sekcje Filozofia i Technologie mają po **3 karty w jednym rzędzie**
(sztywne `repeat(3, minmax(0,1fr))`, nie `auto-fit` — auto-fit zawijał
czwartą kartę do drugiego rzędu i psuł geometrię). Poniżej 900 px
obie zwijają się do jednej kolumny.

Usunięte karty: „Żadnych kątów prostych" (Filozofia) i „T38 Wave Guide"
(Technologie). **T38 celowo został w FAQ i w tabeli faktów** — to prawdziwa
technologia Chario i wartościowe słowo kluczowe, więc znika tylko z siatki,
nie z treści. Dlatego nagłówek sekcji to teraz „Rozwiązania własne Chario",
bez liczebnika, który kłóciłby się z FAQ.

Odstępy pionowe ściągnięte o ~35%:

| | było (1440 px) | jest |
|---|---|---|
| `--section` | 160 px | 104 px |
| przerwa między sekcjami | 320 px | 208 px |
| górny padding stopki | 80 px | 52 px |

## Salony (sekcja nad stopką)

Zastąpiła poprzedni ogólnikowy CTA, który odsyłał do włoskiego producenta —
dwa bloki „przyjdź posłuchać" jeden pod drugim nie miały sensu.

Dane pochodzą z `audioplaza.pl/kontakt` oraz z listy autoryzowanych punktów
sprzedaży na `chario.pl/blank` (tam potwierdzone są też oba adresy e-mail):

| salon | adres | telefon | e-mail |
|---|---|---|---|
| Poznań | ul. Czechosłowacka 106a, 61-476 | 61 649 60 58 | sklep@audioplaza.pl |
| Wrocław | ul. Białowieska 65B, 54-234 | 668 606 636 | wroclaw@audioplaza.pl |

Godziny: pon–pt 10:00–18:00 w obu; sobota 10:00–14:00 w Poznaniu,
nieczynne we Wrocławiu.

Oba salony mają własne węzły `Store` w JSON-LD (adres, telefon, e-mail,
`openingHoursSpecification`) — to działa pod wyszukiwanie lokalne
i pod panele wiedzy. Logo dealera to oryginalny plik z audioplaza.pl
w wersji na ciemne tło (białe „audio" + czerwone „plaza" + białe „.pl",
przezroczyste tło).

## ⚠ Do zrobienia przed publikacją

### 1. Domena

W kodzie jest placeholder `https://chario.pl` — a ta domena **istnieje**
i stoi pod nią obecna strona Chario (Wix, tytuł „Chario | Włoskie kolumny
głośnikowe”), z podstroną `chario.pl/blank` wskazującą audioplaza.pl jako
autoryzowany punkt sprzedaży. Jeśli to jest domena docelowa, nie ma
nic do zmiany. Jeśli nie — Podmień w czterech miejscach:

```bash
grep -rn "chario.pl" index.html public/
```

Dotyczy: `<link rel="canonical">`, Open Graph, JSON-LD (`WebSite`, `WebPage`,
`FAQPage`), `sitemap.xml`, `robots.txt`.

### 2. Kompresja zdjęć

**`img_8_1700x1001.jpg` to w rzeczywistości PNG** — ma tylko rozszerzenie
`.jpg`. Przeglądarki to wybaczają (rozpoznają format po zawartości), ale
fotografia zapisana bezstratnie waży 1,9 MB zamiast ~150 KB. Ten jeden plik
to 60% wagi wszystkich zdjęć, a po przeniesieniu sekcji Wnętrze na drugie
miejsce ładuje się tuż pod hero.

| plik | waga | format faktyczny |
|---|---|---|
| `img_8_1700x1001.jpg` | **1855 KB** | **PNG** ← tu jest cały problem |
| `img_6_1257x1800.jpg` | 356 KB | JPEG |
| `img_10_1920x1285.jpg` | 260 KB | JPEG |
| `walnut-macro-1800x937.jpg` | 180 KB | JPEG |

Nie było czym tego przekonwertować (brak ImageMagick / cwebp w środowisku).
Do zrobienia u siebie — najpierw sam ten plik, bo to ~92% oszczędności:

```bash
# PNG → JPEG: 1855 KB → ok. 150 KB
magick public/img/img_8_1700x1001.jpg -quality 82 public/img/loft-1700x1001.jpg

# potem cała reszta na AVIF + WebP
for f in public/img/*.jpg; do
  cwebp -q 82 "$f" -o "${f%.jpg}.webp"
  avifenc --min 24 --max 34 "$f" "${f%.jpg}.avif"
done
```

Potem zamień `<img>` na `<picture>` ze źródłami AVIF/WebP. Łącznie
do odzyskania ok. 2,5 MB transferu.

### 3. Podmiana treści footera

Stopka opisuje stronę jako informacyjną i linkuje do `chariohifi.com`.
Jeśli jesteś oficjalnym dystrybutorem — zmień tę formułę i dopisz własne
dane kontaktowe (warto wtedy dodać do JSON-LD węzeł `Organization`
własnej firmy z `areaServed: PL`).

## Typografia

| rola | krój | dlaczego |
|---|---|---|
| nagłówki | **Fraunces** | zmienny serif z osią `SOFT` — zaokrągla zakończenia kresek; ciepły, rzemieślniczy, nie „bankowy" |
| tekst | **DM Sans** | geometryczny grotesk o miękkich, okrągłych formach, duża wysokość x |
| etykiety, liczby | **DM Mono** | z tej samej rodziny co DM Sans, obły — nie „terminalowy" jak IBM Plex Mono |

Fraunces jest krojem zmiennym. Dwie osie są wystawione jako tokeny
w `src/styles/tokens.css`:

```css
--soft: 60;   /* 0–100 — zaokrąglenie zakończeń kresek. To on daje „obłość" */
--wonk: 0;    /* 0 lub 1 — krzywe, charakterne warianty liter */
```

`--wonk: 1` wyraźnie podkręca charakter (litery robią się celowo
„koślawe"). Zostawiłem 0 jako wersję spokojniejszą — zmiana jednej
liczby przestawia całą stronę.

## Zdjęcia

Trzy kadry pobrane z CDN producenta (`chariohifi.com`), bo materiał
w repozytorium był mocno przekompresowany:

| plik | rozmiar | gdzie |
|---|---|---|
| `hero-aviator-1273x1800.jpg` | 1273×1800 | hero — pionowy, czarne tło |
| `walnut-macro-1800x937.jpg` | 1800×937 | galeria + obraz Open Graph (1,92:1) |
| `serendipity-1043x1004.jpg` | 1043×1004 | sekcja Rzemiosło (jasna) |

Usunięty: `img_4_1440x1014.jpg` — zaletterboxowany duplikat kadru z hero
w niższej jakości.

**Prawa do zdjęć:** to materiały producenta. Stopka to odnotowuje, ale przed
publikacją komercyjną uzgodnij ich użycie z Chario S.r.l. albo z dystrybutorem.

## SEO / GEO — co jest zrobione

- Pełna treść w źródle HTML, zero zależności od JS
- `title`, `description`, `canonical`, `robots` z `max-image-preview:large`
- Open Graph + Twitter Card z wymiarami obrazu
- JSON-LD: graf `Organization` → `WebSite` → `WebPage` → `FAQPage`
  (9 pytań, treść zsynchronizowana z widoczną sekcją FAQ)
- `robots.txt` jawnie wpuszczający crawlery AI
- `llms.txt` — streszczenie marki w Markdown dla silników generatywnych
- Blok definicyjny „Czym jest Chario" odpowiadający wprost na zapytanie,
  plus tabela faktów (`<dl>`) — format najłatwiejszy do zacytowania
- Nasycenie encjami: założyciele z imienia i nazwiska, daty, nazwy
  technologii (NRS, LFR, WMT, T38), materiały, lokalizacje
- Jedna `<h1>`, poprawna hierarchia nagłówków, semantyczne landmarki
- `width`/`height` na wszystkich obrazach (CLS), `loading="lazy"` poniżej zgięcia
- `preload` + `fetchpriority="high"` na obrazie LCP

## Dostępność

- Kontrast AA w obu motywach (zweryfikowany obliczeniowo, min. 4,8:1)
- Skip link, `aria-expanded` na menu, zamykanie Escape, blokada scrolla
- Jeden spójny pierścień `:focus-visible`
- `prefers-reduced-motion` wyłącza animacje i pokazuje treść od razu
- FAQ na natywnym `<details>`/`<summary>` — działa bez JS

## Źródła treści

Fakty pochodzą z materiałów producenta (`chariohifi.com`: History,
Handcrafting, Technologies) oraz z publikacji branżowych (Hi-Fi+,
Stereophile). Nie ma tu wymyślonych danych — jeśli zmieniasz liczby,
sprawdź je u źródła.
