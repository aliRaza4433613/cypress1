import saucedemo from "../../pages/saucedemo"

Cypress.on('uncaught:exception', () => false)

const data = require('../../fixtures/saucedemo.json')

const newobj = new saucedemo ()

describe('add to cart', () => {

    it('from login', () => {

        newobj.openUrl()

        newobj.Usname(data.username)

        newobj.Pasword(data.pasword)

        newobj.Click()
        
        newobj.Cart()

        newobj.Carticon()

        newobj.Checkout()

        newobj.Firstname(data.firstname)

        newobj.Lastname(data.lastname)

        newobj.PostalCode(data.postalcode)

        newobj.Continue()

        newobj.Finish()

        newobj.BackToHome()

    })

})