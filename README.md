# MŚ w Piłce Nożnej — Reprezentacje

System zarządzania reprezentacjami narodowymi na Mistrzostwach Świata w piłce nożnej (Express + MongoDB + EJS).

## Wymagania

- Node.js
- MongoDB (lokalnie lub przez Docker — patrz `docker.txt`)

## Struktura projektu

```
project/
├── src/
│   ├── app.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── views/
│   ├── middleware/
│   └── public/
├── package.json
├── docker.txt
└── README.md
```

## Instalacja

```bash
npm install
```

## Uruchomienie

1. Uruchom MongoDB (np. przez Docker — instrukcja w `docker.txt`).
2. W katalogu projektu:

```bash
npm start
```

Tryb deweloperski (auto-restart):

```bash
npm run dev
```

Aplikacja: http://localhost:3000

## Funkcje

- Lista reprezentacji z filtrowaniem po **grupie** turniejowej (np. A, B, C)
- Sortowanie po kraju, grupie lub liczbie tytułów mistrzowskich
- Dodawanie, edycja, usuwanie i podgląd szczegółów reprezentacji
- Pola: kraj, trener, grupa, tytuły mistrzowskie
- Hasła przy dodawaniu hashowane przez bcrypt

## Baza danych

Aplikacja łączy się z MongoDB pod adresem `mongodb://localhost:27017/worldCupDB`.
