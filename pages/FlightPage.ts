import { Page, expect } from "@playwright/test";

export class FlightPage {

    constructor(private page: Page) {}

    async openApp() {

        await this.page.goto("https://phptravels.net/flights");

        const popup = this.page.locator("//button[contains(.,'I Understand & Continue')]");

        try {
            await popup.waitFor({ state: "visible", timeout: 5000 });
            await popup.click();
        } catch {
            console.log("Cookie popup not displayed");
        }

    }
async login(email: string, password: string) {

    // Click Login menu
    await this.page.locator("(//a[contains(.,'Login')])[1]").click();

    // Enter Email
    await this.page.locator("//input[@name='email']").fill(email);

    // Enter Password
    await this.page.locator("//input[@name='password']").fill(password);

    // Click Login button
    await this.page.locator("//button[@type='submit']").click();

    // Wait for login to complete
    // await this.page.waitForLoadState("networkidle");

}
    async selectTrip() {

        // Select One Way
        await this.page.locator("//button[contains(.,'One Way')]").click();

    }

    async selectOrigin(origin: string) {

        await this.page.locator("//div[@x-show='!getFromText()']").click();
        await this.page.locator("//input[@id='fl_from_q']").click();

        await this.page.locator("//input[@id='fl_from_q']").fill(origin);

        await this.page.waitForTimeout(2000);

        await this.page.locator(`//div[normalize-space()='${origin}']`).first().click();
        

    }

    async selectDestination(destination: string) {

        await this.page.locator("//div[@x-show='!getToText()']").click();

       await this.page.locator("//input[@id='fl_to_q']").click();

        await this.page.locator("//input[@id='fl_to_q']").fill(destination);

        await this.page.waitForTimeout(2000);

        await this.page.locator(`//div[normalize-space()='${destination}']`).first().click();
    }

    async selectDepartureDate(date: string) {

        await this.page.locator("//input[@id='flights_departure_date']").click();

 await this.page.locator("//body[1]/div[8]/div[2]/table[1]/tbody[1]/tr[2]/td[4]/div[1]").click();
    }
    
    async selectAdults(adults: number) {

        await this.page.locator("//div[normalize-space()='1 Passenger']").click();

        // Default adults = 1
        for (let i = 1; i < adults; i++) {

            await this.page.locator("(//span[contains(text(),'add')])[3]").click();

        }

    }

    async clickSearch() {

        await this.page.locator("//button[@title='Search Flights']").click();

    }

    async verifyResults() {

    // Wait until flight results are loaded
    await this.page.waitForLoadState("networkidle");

    const flights = this.page.locator("//div[@class='p-3 sm:p-4']");

    const flightCount = await flights.count();

    console.log("==================================");
    console.log("Total Available Flights : " + flightCount);
    console.log("==================================");

    expect(flightCount).toBeGreaterThan(0);

}
async clickBookButton() {

    await this.page.locator("(//button[@class='btn flex items-center gap-2'])[1]").click();

}
}