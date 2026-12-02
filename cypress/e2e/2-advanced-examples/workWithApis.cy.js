/// <reference types="cypress" />
import { onHomePage } from "./condoit"

describe('tests', ()=> {


it("Mock data. Show the tags you need", () => {
    
    cy.intercept('GET','**/api/tags',{fixture:'tags.json'})
    cy.intercept('GET','**/articles?limit=10&offset=0',{fixture:'articles.json'})
    onHomePage.login('fufa@gmail.com','11112222')
})
it("Modify responce for testing. Modify 1mln likes", () => {
    cy.intercept('GET','**/api/articles?limit=10&offset=0', req => {
        req.continue( resp => {
            resp.body.articles[1].favoritesCount = 99999999
            resp.send(resp.body)
        })
    })
    onHomePage.login('fufa@gmail.com','11112222')
    cy.get('app-favorite-button').eq(1).should('contain.text', '99999999')
})
    it('t1', () => {
        cy.intercept( "GET", '**/api/articles/feed*', req => {
    req.continue(resp => {
        resp.body.articles = [], 
        resp.body.articlesCount = []
        resp.send(resp.body)
    })
    
})
onHomePage.login('fufa@gmail.com','11112222')
    cy.get('.nav-item').contains('Your Feed').click()
    cy.get('app-article-list').should('contain.text', 'No articles are here... yet.')
    })

it('t2', () => {
    cy.intercept('GET','**/api/articles/Discover-Bondar-Academy:-Your-Gateway-to-Efficient-Learning-1', req => {
        req.continue(resp => {
            resp.body.article.author.image = null
             resp.send(resp.body)
        })
    })
onHomePage.login('fufa@gmail.com','11112222')
cy.get('app-article-list').contains('a', 'Discover Bondar Academy: Your Gateway to Efficient Learning').click()
cy.get('.banner').find('app-article-meta img').should('be.visible').and('have.attr', 'src')

})

it.only('t2', () => {
    cy.intercept('POST', '**/api/articles/*/comments', { 
        statusCode: 500,
        body: {errors: { server: ['Something went wrong'] } }}).as('postComment')


    onHomePage.login('fufa@gmail.com','11112222')
    cy.get('a[href*="Discover"]').click()
    cy.get('[placeholder="Write a comment..."]').clear().type('comment')
    cy.get('[type="submit"]').click()

    // 1. Ждем наш мок с ошибкой 500
cy.wait('@postComment').its('response.statusCode').should('eq', 500)
})

})


