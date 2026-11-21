# src/api – API layer (contract for F3)

Τα components καλούν **μόνο** τις συναρτήσεις αυτού του φακέλου, ποτέ το Axios απευθείας.
Προς το παρόν οι συναρτήσεις επιστρέφουν mock δεδομένα (`mock/`), ώστε να φτιαχτούν οι οθόνες (F2)
πριν υπάρξει η σύνδεση με το backend.

## Τι πρέπει να κάνει το F3

1. `npm install axios`
2. Ένα Axios instance (π.χ. `src/api/client.js`) με `baseURL: import.meta.env.VITE_API_URL`
   και header `x-user-id: import.meta.env.VITE_DEV_USER_ID` (το backend auth middleware τον διαβάζει·
   χωρίς αυτόν θεωρεί ότι είμαστε ο χρήστης 1).
3. Σε κάθε αρχείο, αλλάζει **μόνο το σώμα** των συναρτήσεων. Τα ονόματα, οι παράμετροι
   και οι τιμές επιστροφής μένουν ίδια, ώστε να μη χρειαστεί αλλαγή στα components.
4. Σβήνεται ο φάκελος `mock/`.

## Κανόνες επιστροφής

Το backend απαντά με `{ success, data, error, message }`.

- **Επιτυχία:** η συνάρτηση επιστρέφει το `data` (όχι ολόκληρο το envelope).
- **Αποτυχία:** η συνάρτηση πετάει `ApiError(message, status, code)` από το `apiError.js`,
  με `message` = το `message` του backend, `status` = HTTP status, `code` = `error.code`.
  Αν δεν υπάρχει απάντηση (backend κλειστό), `ApiError('Cannot reach the server', 0, 'NETWORK_ERROR')`.

## Συναρτήσεις

| Αρχείο | Συνάρτηση | Endpoint | Επιστρέφει |
|---|---|---|---|
| `rides.js` | `searchRides(filters)` | `GET /rides/search` | `{ count, results }` |
| `rides.js` | `getRideById(rideId)` | `GET /rides/{rideId}` | `Ride` |
| `rides.js` | `createRide(rideData)` | `POST /rides` | `Ride` |
| `rides.js` | `updateRide(rideId, updates)` | `PUT /rides/{rideId}` | `Ride` |
| `rides.js` | `deleteRide(rideId)` | `DELETE /rides/{rideId}` | τίποτα (204) |
| `joinRequests.js` | `createJoinRequest(rideId, data)` | `POST /rides/{rideId}/join-requests` | `JoinRequest` |
| `ratings.js` | `createRating(data)` | `POST /ratings` | `Rating` |
| `users.js` | `getCurrentUser()` | `GET /users/me` | `User` |
| `users.js` | `getUserById(userId)` | `GET /users/{userId}` | `PublicUser` |

Τα σχήματα (`Ride`, `JoinRequest`, ...) είναι αυτά του `docs/swagger.json` στο backend.

**Εκκρεμούν στο backend (B4):** `POST /rides/{rideId}/join-requests`, `POST /ratings`, `GET /users/{userId}`.
