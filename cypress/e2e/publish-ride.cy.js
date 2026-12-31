// E2E Tests (Task 5.3 - User Story S-3): δημοσίευση νέας διαδρομής από οδηγό.
// Καλύπτει δύο σενάρια: (1) απόρριψη παρελθοντικής ημερομηνίας στο frontend validation
// και (2) επιτυχή δημιουργία διαδρομής με ανακατεύθυνση στη σελίδα λεπτομερειών.
// Μετά το τέλος των tests η διαδρομή διαγράφεται μέσω API για καθαρό state.
describe("5.3 Δημοσίευση διαδρομής (Publish Ride)", () => {
  const apiUrl = (
    Cypress.expose("apiUrl") ||
    "https://uniride-auth-backend.onrender.com/api/v1"
  ).replace(/\/$/, "");

  // Μελλοντική ημερομηνία (+14 ημέρες) για το έγκυρο σενάριο δημοσίευσης
  const future = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  const futureDate = future.toISOString().slice(0, 10);
  let createdRideId;

  // Ο οδηγός είναι πάντα ο χρήστης 1, ώστε το after() να μπορεί να σβήσει τη διαδρομή
  // (στο CI το VITE_DEV_USER_ID είναι 3, άρα χωρίς αυτό ο οδηγός θα ήταν ο 3).
  const visitAsDriver1 = (path) => {
    cy.visit(path, {
      onBeforeLoad(win) {
        win.localStorage.setItem("uniride_dev_user_id", "1");
      },
    });
  };

  before(() => {
    // Ξυπνάμε το backend στο Render πριν τρέξει το UI flow
    cy.request({
      method: "GET",
      url: `${apiUrl}/rides/search`,
      timeout: 65000,
      failOnStatusCode: false,
    });
  });

  after(() => {
    // Καθαρίζουμε τη διαδρομή που δημοσίευσε το test
    if (createdRideId) {
      cy.request({
        method: "DELETE",
        url: `${apiUrl}/rides/${createdRideId}`,
        timeout: 65000,
        headers: {
          "X-User-Id": "1",
          Authorization: "Bearer mock-auth-sso-token-1",
        },
        failOnStatusCode: false,
      });
    }
  });

  // Σενάριο 1 (Negative): συμπλήρωση φόρμας με ημερομηνία στο παρελθόν.
  // Αναμενόμενο αποτέλεσμα: μήνυμα σφάλματος, aria-invalid="true" και παραμονή στο /rides/new.
  it("εμφανίζει μήνυμα σφάλματος όταν η ημερομηνία/ώρα είναι στο παρελθόν", () => {
    visitAsDriver1("/rides/new");

    // Συμπλήρωση πεδίων με παρελθοντική ημερομηνία και υποβολή φόρμας
    cy.get('input[name="startLocation"]').clear().type("Nikis Ave");
    cy.get('input[name="date"]').type("2020-01-01");
    cy.get('input[name="time"]').type("09:00");
    cy.get('input[name="availableSeats"]').clear().type("2");

    cy.contains("button", /^Publish Ride$/i).click();

    // Έλεγχος μηνύματος επικύρωσης και επιβεβαίωση ότι δεν έγινε ανακατεύθυνση
    cy.contains("Invalid departure date and time. Must be in the future.").should(
      "be.visible"
    );
    cy.get('input[name="date"]').should("have.attr", "aria-invalid", "true");
    cy.url().should("include", "/rides/new");
  });

  // Σενάριο 2 (Happy Path): δημοσίευση έγκυρης διαδρομής με στάσεις, θέσεις και κόστος.
  // Αναμενόμενο αποτέλεσμα: 200/201 στο POST /rides, redirect σε /rides/:id και μήνυμα επιτυχίας.
  it("δημοσιεύει νέα διαδρομή και εμφανίζει Ride Published Successfully!", () => {
    cy.intercept("POST", "**/rides").as("createRide");

    visitAsDriver1("/rides/new");
    cy.contains("h1", "Publish Ride").should("be.visible");

    // Συμπλήρωση όλων των πεδίων της φόρμας με έγκυρα μελλοντικά δεδομένα
    cy.get('input[name="startLocation"]').clear().type("Nikis Ave");
    cy.get('input[name="stops"]').clear().type("Tsimiski 10, Kamara");
    cy.get('input[name="endLocation"]').clear().type("AUTH Campus");
    cy.get('input[name="date"]').type(futureDate);
    cy.get('input[name="time"]').type("10:30");
    cy.get('input[name="availableSeats"]').clear().type("3");
    cy.get('input[name="costPerPassenger"]').clear().type("2.0");

    cy.contains("button", /^Publish Ride$/i).click();

    // Επιβεβαίωση επιτυχούς δημιουργίας στο API και αποθήκευση του rideId για cleanup
    cy.wait("@createRide", { timeout: 65000 }).then((interception) => {
      expect(interception.response.statusCode).to.be.oneOf([200, 201]);
      createdRideId = interception.response.body?.data?.rideId;
      expect(createdRideId).to.exist;
    });

    // Έλεγχος ανακατεύθυνσης στη σελίδα της νέας διαδρομής και εμφάνισης επιβεβαίωσης
    cy.url().should("match", /\/rides\/\d+$/);
    cy.contains("Ride Published Successfully!", { timeout: 65000 }).should(
      "be.visible"
    );
    cy.contains("h1", "Your Ride").should("be.visible");
    cy.contains("Nikis Ave").should("be.visible");
  });
});