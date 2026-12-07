describe("5.2 Happy Path: Αναζήτηση -> Λεπτομέρειες -> Αίτημα συμμετοχής", () => {
  const apiUrl = (
    Cypress.expose("apiUrl") || "https://uniride-auth-backend.onrender.com/api/v1"
  ).replace(/\/$/, "");

  const future = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  const futureDate = future.toISOString().slice(0, 10);
  const origin = "Kamara";
  let createdRideId;

  before(() => {
    // 1. Ξυπνάμε το backend στο Render (μπορεί να χρειαστεί έως ~60s)
    cy.request({
      method: "GET",
      url: `${apiUrl}/rides/search`,
      timeout: 65000,
      failOnStatusCode: false,
    });

    // 2. Δημιουργούμε φρέσκια διαδρομή ως οδηγός 2 για να κάνει αίτημα ο χρήστης 1
    cy.request({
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
        departureDateTime: `${futureDate}T09:00:00.000Z`,
        availableSeats: 3,
        costPerPassenger: 2.0,
        womenOnly: false,
        smokingAllowed: false,
        petsAllowed: false,
      },
    }).then((response) => {
      expect(response.status).to.be.oneOf([200, 201]);
      createdRideId = response.body.data.rideId;
    });
  });

  after(() => {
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

  it("αναζητά διαδρομή, ανοίγει λεπτομέρειες, στέλνει αίτημα και βλέπει Pending Approval", () => {
    // Οθόνη 1: Αναζήτηση διαδρομής (/ -> /search)
    cy.visit("/");
    cy.url().should("include", "/search");

    cy.get('input[name="origin"]').clear().type(origin);
    cy.get('input[name="date"]').type(futureDate);
    cy.get('input[name="time"]').type("18:00");
    cy.contains("button", /^Search$/i).click();

    // Επιλογή της διαδρομής από τα αποτελέσματα
    cy.get(`a[href="/rides/${createdRideId}"]`, { timeout: 65000 })
      .should("be.visible")
      .click();

    // Οθόνη 2: Λεπτομέρειες διαδρομής (/rides/:rideId)
    cy.url().should("include", `/rides/${createdRideId}`);
    cy.contains("h1", "Available Ride Details", { timeout: 65000 }).should(
      "be.visible"
    );

    // Υποβολή αιτήματος συμμετοχής
    cy.contains("button", /Request to Join/i).should("be.visible").click();

    // Επιβεβαίωση "Pending Approval"
    cy.contains("button", /Pending Approval/i, { timeout: 65000 })
      .should("be.visible")
      .and("be.disabled");
  });
});