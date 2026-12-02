class HomePage{
    login(nickname,password,email = null){
    
        cy.visit('/')
        cy.contains('Sign in').click()
        cy.get('[placeholder="Email"]').clear().type(nickname)
        cy.get('[placeholder="Password"]').clear().type(password)
        cy.contains('button', ' Sign in ').click({force: true})
    }

}

export const onHomePage = new HomePage()
// itsMe2 , test123@gmail.com , 12345678
// fufa@gmail.com fufa 11112222