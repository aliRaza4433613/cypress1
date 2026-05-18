import { validatelogin } from "../../pages/validatelogin";

Cypress.on('uncaught:exception', () => false)

const data = require('../../fixtures/validation.json')

const obj = new validatelogin()

describe('logintest', () => {

  data.forEach((validation, index) => {

    it(`login test ${index + 1}`, () => {

      obj.openUrl()

      obj.Usname(validation.username)

      obj.Pasword(validation.password)

      obj.Click()

      if (!validation.valid) {

        cy.contains('Epic sadface: Username and password do not match any user in this service')
          .should('be.visible')

      } else {

        cy.contains('Swag Labs')
          .should('be.visible')

      }

    })

  })

})