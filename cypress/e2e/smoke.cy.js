describe("Smoke Test", () => {
  it("φορτώνει η αρχική σελίδα", () => {
    cy.visit("/");
    cy.get("body").should("be.visible");
  });
});