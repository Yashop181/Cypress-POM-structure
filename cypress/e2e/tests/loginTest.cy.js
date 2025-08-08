import { LoginPage, Logout } from '../pages/loginPage';
import loginData from '../../fixtures/loginData.json';

const loginPage = new LoginPage();
const logout = new Logout();
describe('Login Test Suite', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('Valid Login', () => {
    loginPage.login(loginData.validUser.username, loginData.validUser.password);
    cy.url().should('include', '/logged-in-successfully/');
    logout.logout(); 
  });
});
