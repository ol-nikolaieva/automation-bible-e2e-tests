import { expect, Page } from "@playwright/test";
import { constants } from "buffer";

export class LoginPage {
  constructor(private page: Page) {}

  async navigateToLoginPage() {
    await this.page.goto("/auth");
  }

  async loginWithCredentials(email: string, password: string) {
    await this.page.getByTestId("login-email").fill(email);
    await this.page.getByTestId("login-password").fill(password);
    await this.page.getByTestId("login-submit").click();
  }

  async waitForExpectedStatusText(status: string) {
    await expect(this.page.locator("section")).toContainText(status, {
      timeout: 20000,
    });
  }

  async waitForExpectedUser(email: string) {
    await this.waitForExpectedIdentity(false, email);
  }

  async waitForExpectedGuest() {
    await this.waitForExpectedIdentity(true, "guest user");
  }

  async waitForExpectedIdentity(isGuest: boolean, expectedText: string) {
    const testId = isGuest ? "guest-message" : "user-email";
    await expect(
      this.page.getByTestId(testId).getByRole("strong"),
    ).toContainText(expectedText);
  }
}
