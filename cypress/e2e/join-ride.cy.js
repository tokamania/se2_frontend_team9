// E2E Test (Task 5.2 - User Stories S-1 & S-2): αναζήτηση διαδρομής, προβολή λεπτομερειών και υποβολή αιτήματος συμμετοχής.
// Προετοιμασία: δημιουργία φρέσκιας διαδρομής μέσω API (οδηγός 2) πριν την εκτέλεση και διαγραφή της στο τέλος.
// Βήματα: αναζήτηση ως επιβάτης 3 -> άνοιγμα σελίδας λεπτομερειών -> κλικ στο "Request to Join".
// Αναμενόμενο αποτέλεσμα: HTTP 200/201 από το POST /join-requests και εμφάνιση απενεργοποιημένου κουμπιού "Pending Approval".
describe("5.2 Happy Path: Αναζήτηση -> Λεπτομέρειες -> Αίτημα συμμετοχής", () => {
  const apiUrl = (
    Cypress.expose("apiUrl") ||
    "https://uniride-auth-backend.onrender.com/api/v1"
  ).replace(/\/$/, "");

  // Τυχαία μελλοντική ημερομηνία/λεπτά για αποφυγή συγκρούσεων με προηγούμενες εκτελέσεις
  // και σταθερό σημείο εκκίνησης για το φίλτρο αναζήτησης.
  const randomDaysAhead = 15 + Math.floor(Math.random() * 120);
  const randomMinutes = String(Math.floor(Math.random() * 55)).padStart(2, "0");
  const future = new Date(Date.now() + randomDaysAhead * 24 * 60 * 60 * 1000);
  const futureDate = future.toISOString().slice(0, 10);
  const origin = "Kamara";
  let createdRideId;

  // Δημιουργεί διαδρομή ως οδηγός 2 και ελέγχει ότι δεν υπάρχει ήδη αίτημα από τον επιβάτη 3
  // σε ανακυκλωμένο rideId, ώστε να αποφευχθεί σφάλμα 409 Conflict κατά την υποβολή.
  const createCleanRide = (attemptsLeft = 5) => {
    return cy
      .request({
        method: "POST",
        url: `${apiUrl}/rides`,
        timeout: 65000,
        headers: {
          "X-User-Id": "2",
          Authorization: "Bearer mock-auth-sso-token-2",
        },
        body: {
          route: {
            startLocation: origin,
            endLocation: "AUTH Campus",
            distanceKm: 4.2,
            estimatedDuration: 15,
            waypoints: [],
          },
          car: {
            model: "Peugeot 208",
            color: "White",
            licensePlate: "NKB-8890",
            capacity: 4,
          },
          departureDateTime: `${futureDate}T09:${randomMinutes}:00.000Z`,
          availableSeats: 3,
          costPerPassenger: 2.0,
          womenOnly: false,
          smokingAllowed: false,
          petsAllowed: false,
        },
      })
      .then((response) => {
        expect(response.status).to.be.oneOf([200, 201]);
        const rideId = response.body.data.rideId;

        // Επαλήθευση ότι ο επιβάτης 3 δεν έχει ήδη καταχωρημένο join request για αυτό το rideId
        return cy
          .request({
            method: "GET",
            url: `${apiUrl}/rides/${rideId}/join-requests`,
            timeout: 65000,
            headers: {
              "X-User-Id": "2",
              Authorization: "Bearer mock-auth-sso-token-2",
            },
            failOnStatusCode: false,
          })
          .then((reqRes) => {
            const existing = Array.isArray(reqRes.body?.data)
              ? reqRes.body.data
              : [];
            const alreadyRequestedBy3 = existing.some(
              (r) => String(r.passengerId) === "3"
            );

            if (alreadyRequestedBy3 && attemptsLeft > 1) {
              return createCleanRide(attemptsLeft - 1);
            }

            createdRideId = rideId;
          });
      });
  };

  before(() => {
    // 1. Ξυπνάμε το backend στο Render
    cy.request({
      method: "GET",
      url: `${apiUrl}/rides/search`,
      timeout: 65000,
      failOnStatusCode: false,
    });

    // 2. Δημιουργούμε καθαρή διαδρομή ως οδηγός 2 χωρίς προηγούμενο αίτημα από τον επιβάτη 3
    createCleanRide();
  });

  after(() => {
    // Καθαρίζουμε τη διαδρομή που δημιούργησε το test (ως οδηγός 2)
    if (createdRideId) {
      cy.request({
        method: "DELETE",
        url: `${apiUrl}/rides/${createdRideId}`,
        timeout: 65000,
        headers: {
          "X-User-Id": "2",
          Authorization: "Bearer mock-auth-sso-token-2",
        },
        failOnStatusCode: false,
      });
    }
  });

  // Σενάριο Happy Path: ο επιβάτης βρίσκει τη διαδρομή, ανοίγει τις λεπτομέρειες και στέλνει αίτημα.
  // Αναμενόμενο αποτέλεσμα: επιτυχές POST /join-requests και μετάβαση του κουμπιού σε "Pending Approval".
  it("αναζητά διαδρομή, ανοίγει λεπτομέρειες, στέλνει αίτημα και βλέπει Pending Approval", () => {
    // Παρακολουθούμε το POST αίτημα συμμετοχής για έλεγχο του HTTP status code
    cy.intercept("POST", "**/rides/*/join-requests").as("createJoinRequest");

    // Βήμα 1: Αναζήτηση διαδρομής ως επιβάτης 3 (/ -> /search)
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("uniride_dev_user_id", "3");
      },
    });
    cy.url().should("include", "/search");

    // Συμπλήρωση φίλτρων αναζήτησης (αφετηρία, ημερομηνία, ώρα) και υποβολή
    cy.get('input[name="origin"]').clear().type(origin);
    cy.get('input[name="date"]').type(futureDate);
    cy.get('input[name="time"]').type("18:00");
    cy.contains("button", /^Search$/i).click();

    // Επιλογή της διαδρομής από τα αποτελέσματα
    cy.get(`a[href="/rides/${createdRideId}"]`, { timeout: 65000 })
      .should("be.visible")
      .click();

    // Βήμα 2: Λεπτομέρειες διαδρομής (/rides/:rideId)
    cy.url().should("include", `/rides/${createdRideId}`);
    cy.contains("h1", "Available Ride Details", { timeout: 65000 }).should(
      "be.visible"
    );

    // Υποβολή αιτήματος συμμετοχής
    cy.contains("button", /Request to Join/i).should("be.visible").click();

    // Επιβεβαίωση επιτυχούς απάντησης (200 ή 201) από το backend
    cy.wait("@createJoinRequest", { timeout: 65000 })
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);

    // Επιβεβαίωση "Pending Approval"
    cy.contains("button", /Pending Approval/i)
      .should("be.visible")
      .and("be.disabled");
  });
});