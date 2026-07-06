import { expect, Page } from "@playwright/test";

export class SignUpPage {

    constructor(private page: Page) {}

    // Locators
    private btnSignUp = "//button[@class='btn !rounded-full flex items-center gap-1.5']";
    private lnkCustomerSignUp = "//span[@class='font-medium'][normalize-space()='Customer Signup']";

    private txtFirstName = "//input[@placeholder='First Name']";
    private txtLastName = "//input[@placeholder='Last Name']";
    private txtEmail = "//input[@placeholder='Email Address']";
    private txtPassword = "//input[@placeholder='Password']";
    private txtConfirmPassword = "//input[@placeholder='Confirm Password']";
    private txtSecurityAnswer = "//input[@placeholder='Enter the answer']";
 private iAgree = "//span[@class='material-symbols-outlined text-white text-xs checkbox-icon']";

    private btnCreateAccount = "//button[@type='submit']";

    async openApp() {

        await this.page.goto("https://phptravels.net/login");
         const popup = this.page.locator("//button[contains(.,'I Understand & Continue')]");

        try {
            await popup.waitFor({ state: "visible", timeout: 5000 });
            await popup.click();
        } catch {
            console.log("Cookie popup not displayed");
        }

    }

    async clickSignup() {

        await this.page.locator(this.btnSignUp).click();
        const customer=this.page.locator(this.lnkCustomerSignUp);
 await customer.waitFor({ state: "visible", timeout: 5000 });
        await this.page.locator(this.lnkCustomerSignUp).click();

    }

    async enterFirstName(firstName: string) {

        await this.page.locator(this.txtFirstName).fill(firstName);

    }

    async enterLastName(lastName: string) {

        await this.page.locator(this.txtLastName).fill(lastName);

    }

    async enterEmail(email: string) {

        await this.page.locator(this.txtEmail).fill(email);

    }

    async enterPassword(password: string) {

        await this.page.locator(this.txtPassword).fill(password);

    }

    async enterConfirmPassword(confirmPassword: string) {

        await this.page.locator(this.txtConfirmPassword).fill(confirmPassword);

    }

async enterSecurityAnswer() {

    let question = await this.page
        .locator("//label[contains(.,'Security Check')]")
        .innerText();

    question = question.replace(/\s+/g, " ").trim();

    console.log(question);

    const numbers = question.match(/\d+/g);

    if (!numbers || numbers.length < 2) {
        throw new Error("Unable to extract numbers");
    }

    const num1 = Number(numbers[0]);
    const num2 = Number(numbers[1]);

    let answer = 0;

    if (question.includes("+")) {
        answer = num1 + num2;
    }
    else if (question.includes("-")) {
        answer = num1 - num2;
    }
    else if (question.includes("*")) {
        answer = num1 * num2;
    }
    else if (question.includes("/")) {
        answer = Math.floor(num1 / num2);
    }
    else {
        throw new Error("Operator not found");
    }

    console.log(answer);

    await this.page
        .locator("//input[@placeholder='Enter the answer']")
        .fill(answer.toString());
}
 async iAgreeButton() {

        await this.page.locator(this.iAgree).click();

    }
    async clickSignupButton() {

        await this.page.locator(this.btnCreateAccount).click();

    }
    

    async verifyRegistration() {

        await this.page.waitForLoadState("networkidle");

        // Verify registration was successful
        await expect(this.page).toHaveURL(/account|dashboard|login/i);

    }

}