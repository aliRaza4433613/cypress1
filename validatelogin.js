export class validatelogin {

  webLocators = {
    username: "#user-name",
    password: "#password",
    click: "#login-button"
  }

  openUrl() {
    cy.visit(Cypress.env('URL'))
  }

  Usname(Un) {
    cy.get(this.webLocators.username).type(Un)
  }

  Pasword(pass) {
    cy.get(this.webLocators.password).type(pass)
  }

  Click() {
    cy.get(this.webLocators.click).click()
  }
}





