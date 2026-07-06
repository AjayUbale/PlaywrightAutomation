import { Given, When, Then } from "@cucumber/cucumber";
import { SignUpPage } from "../../pages/SignUpPage";
import { CustomWorld } from "../../support/world";

let signup: SignUpPage;

Given('User opens the PHP Travels application', async function (this: CustomWorld) {

    signup = new SignUpPage(this.page);

    await signup.openApp();

});

When('User clicks on Signup menu', async function () {

    await signup.clickSignup();

});

When('User enters First Name {string}', async function (firstName: string) {

    await signup.enterFirstName(firstName);

});

When('User enters Last Name {string}', async function (lastName: string) {

    await signup.enterLastName(lastName);

});

When('User enters Email {string}', async function (email: string) {

    await signup.enterEmail(email);

});

When('User enters Password {string}', async function (password: string) {

    await signup.enterPassword(password);

});

When('User enters Confirm Password {string}', async function (confirmPassword: string) {

    await signup.enterConfirmPassword(confirmPassword);

});

When('User enters Security Answer', async function () {

    await signup.enterSecurityAnswer();

});
When('User clicks i Agree checkbox', async function () {

    await signup.iAgreeButton();

});

When('User clicks Signup button', async function () {

    await signup.clickSignupButton();

});

Then('User should register successfully', async function () {

    await signup.verifyRegistration();

});