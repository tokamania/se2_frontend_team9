describe("5.4 Αξιολόγηση Οδηγού & Έλεγχος Σφαλμάτων (Rate Ride)", () => {
  const apiUrl = (
    Cypress.expose("apiUrl") ||
    "https://uniride-auth-backend.onrender.com/api/v1"
  ).replace(/\/$/, "");

  const visitAsPassenger3 = (path) => {
    cy.visit(path, {
      onBeforeLoad(win) {
        win.localStorage.setItem("uniride_dev_user_id", "3");
      },
    });
  };

  before(() => {
    // Ξυπνάμε το backend στο Render πριν τρέξουν τα tests
    cy.request({
      method: "GET",
      url: `${apiUrl}/rides/search`,
      timeout: 65000,
      failOnStatusCode: false,
    });
  });

  it("δεν επιτρέπει αξιολόγηση σε διαδρομή που δεν έχει ολοκληρωθεί", () => {
    // Η διαδρομή 101 έχει status SCHEDULED
    visitAsPassenger3("/rides/101/rate");

    cy.contains("You can rate this ride once it has been completed.", {
      timeout: 65000,
    }).should("be.visible");
  });

  it("κρατά απενεργοποιημένο το Submit Rating χωρίς αστέρια και εμφανίζει σφάλμα σε αποτυχημένη υποβολή", () => {
    // Η διαδρομή 103 έχει status COMPLETED (οδηγός 1)
    visitAsPassenger3("/rides/103/rate");

    cy.contains("h1", "Ride Completed!", { timeout: 65000 }).should(
      "be.visible"
    );
    cy.contains("Tap to Rate").should("be.visible");

    // 1. Χωρίς επιλογή αστεριών (0 stars), το κουμπί υποβολής είναι disabled
    cy.contains("button", /^Submit Rating$/i).should("be.disabled");

    // 2. Επιλέγουμε 4 αστέρια -> ενεργοποιείται το Submit Rating
    cy.get('button[aria-label="4 stars"]').click();
    cy.contains("4 / 5").should("be.visible");
    cy.contains("button", /^Submit Rating$/i).should("not.be.disabled");

    // 3. Έλεγχος σφάλματος 422 (απόρριψη σχολίου από community guidelines -> Modal)
    cy.intercept("POST", "**/ratings", {
      statusCode: 422,
      body: {
        success: false,
        data: null,
        error: {
          code: "INAPPROPRIATE_COMMENT",
          message: "Comment blocked due to inappropriate language.",
        },
        message: "Comment blocked due to inappropriate language.",
      },
    }).as("blockedRating");

    cy.get("textarea").type("Inappropriate test comment");
    cy.contains("button", /^Submit Rating$/i).click();

    cy.wait("@blockedRating");
    cy.contains("Submission Blocked").should("be.visible");
    cy.contains("Comment blocked due to inappropriate language.").should(
      "be.visible"
    );
    cy.contains("button", /^OK$/i).click();
    cy.contains("Submission Blocked").should("not.exist");

    // 4. Έλεγχος γενικού σφάλματος API (π.χ. 400 -> Alert σφάλματος στη φόρμα)
    cy.intercept("POST", "**/ratings", {
      statusCode: 400,
      body: {
        success: false,
        data: null,
        error: {
          code: "INVALID_RATING",
          message: "You can only rate rides you participated in.",
        },
        message: "You can only rate rides you participated in.",
      },
    }).as("failedRating");

    cy.contains("button", /^Submit Rating$/i).click();
    cy.wait("@failedRating");
    cy.contains("You can only rate rides you participated in.").should(
      "be.visible"
    );
  });
});