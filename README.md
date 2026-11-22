# UniRide AUTH – Frontend (Team 9)

Software Engineering 2 (2026–2027) – React frontend για το UniRide AUTH,
πλατφόρμα carpooling για τα μέλη του ΑΠΘ.

## Τεχνολογίες
- React + Vite
- React Router
- Axios (κλήσεις στο backend, βλ. `src/api/README.md`)
- ESLint

## Οθόνες
| Route | Οθόνη | Mockups |
|---|---|---|
| `/search` | Αναζήτηση διαδρομών | M-4, M-6 |
| `/rides/:rideId` | Λεπτομέρειες διαδρομής & αίτημα συμμετοχής | M-4, M-5 |
| `/rides/new` | Δημοσίευση διαδρομής | M-1, M-2, M-3 |
| `/rides/:rideId/rate` | Αξιολόγηση οδηγού | M-7, M-8, M-9 |

## Εκτέλεση
Απαιτείται Node.js 20.19+ και το backend (`se2_backend_team9`) σε λειτουργία.

```
npm install
copy .env.example .env      # Linux/macOS: cp .env.example .env
npm run dev                 # http://localhost:5173
```

## Μεταβλητές περιβάλλοντος
| Όνομα | Περιγραφή | Default |
|---|---|---|
| `VITE_API_URL` | Base URL του backend API | `http://localhost:5000/api/v1` |
| `VITE_DEV_USER_ID` | Mock χρήστης για development (header `x-user-id`). `3` = επιβάτης, `1` = οδηγός | `3` |