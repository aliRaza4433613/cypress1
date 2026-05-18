export default class saucedemo {

    weblocators = {
        username: "#user-name",
        password: "#password",
        click: "#login-button",
        cart:"button:contains('Add to cart')",
        carticon:".shopping_cart_link",
        checkout:"#checkout",
        Fname:"#first-name",
        Lname:"#last-name",
        Pcode:"#postal-code",
        continue:"#continue",
        finish:"#finish",
        home:"#back-to-products"
    }


    openUrl() {
        cy.visit(Cypress.env('URL'))
    }

    Usname(Un) {
        cy.get(this.weblocators.username).type(Un)
    }

    Pasword(pass) {
        cy.get(this.weblocators.password).type(pass)
    }

    Click() {
        cy.get(this.weblocators.click).click()
    }
    Cart(){
        cy.get(this.weblocators.cart)
        .first().click()
    }
    Carticon(){
        cy.get(this.weblocators.carticon).click()
    }
    Checkout(){
        cy.get(this.weblocators.checkout).click()

    }
    Firstname(FN){
        cy.get(this.weblocators.Fname).type(FN)
    }
    Lastname(LN){
        cy.get(this.weblocators.Lname).type(LN)
    }
    PostalCode(PC)
    {
        cy.get(this.weblocators.Pcode).type(PC)
    }
    Continue()
    {
        cy.get(this.weblocators.continue).click()
    }
    Finish(){
        cy.get(this.weblocators.finish).click()
    }
    BackToHome(){
        cy.get(this.weblocators.home).click()
    }

}
