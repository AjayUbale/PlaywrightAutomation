import { Given, When, Then } from "@cucumber/cucumber";
import { FlightPage } from "../../pages/FlightPage";
import { CustomWorld } from "../../support/world";

let flight: FlightPage;

Given('User launches the PHP Travels Flight page', async function (this: CustomWorld) {

    flight = new FlightPage(this.page);
    await flight.openApp();

});
When('User logs into the application with {string} and {string}', async function (email: string, password: string) {

    await flight.login(email, password);

});

When('User selects trip', async function () {

    await flight.selectTrip();

});

When('User selects origin as {string}', async function (origin: string) {

    await flight.selectOrigin(origin);

});

When('User selects destination as {string}', async function (destination: string) {

    await flight.selectDestination(destination);

});

When('User selects departure date {string}', async function (date: string) {

    await flight.selectDepartureDate(date);

});

When('User selects {int} adults', async function (adults: number) {

    await flight.selectAdults(adults);

});

When('User clicks Search button', async function () {

    await flight.clickSearch();

});

Then('Flight search results should be displayed', async function () {

    await flight.verifyResults();

});