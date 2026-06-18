# Wdrazanie aplikacji Node.js na Render

## 1. Przygotowanie projektu

W repozytorium powinny byc te pliki i foldery:

- `index.js`
- `package.json`
- `utilities/`
- `public/`

## 2. Wgranie na GitHub

1. Wejdz na GitHub.
2. Utworz nowe repozytorium, np. `zadanka3232`.
3. Wgraj cala zawartosc folderu projektu.

## 3. Konfiguracja na Render

1. Wejdz na `https://render.com/`.
2. Zaloguj sie lub zarejestruj.
3. Kliknij `New` -> `Web Service`.
4. Polacz konto GitHub.
5. Wybierz repozytorium z projektem.
6. Ustaw:

```text
Language: Node
Build Command: npm install
Start Command: npm start
```

7. Wybierz darmowy plan, jesli jest dostepny.
8. Kliknij `Create Web Service`.

Po zakonczeniu wdrozenia Render pokaze publiczny adres strony w domenie `onrender.com`.
