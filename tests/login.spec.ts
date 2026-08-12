import { Config } from "@utils/configuration";
import { test } from "@fixtures/pages_fixture";

test.describe("login functionality", () => {
  const email = Config.EMAIL;

  test("successful login", async ({ loginPage }) => {
    //Arrange
    await loginPage.navigateToLoginPage();

    //Act
    await loginPage.loginWithCredentials(email, Config.PASSWORD);

    //Assert
    await loginPage.waitForExpectedStatusText("Logged in");
    await loginPage.waitForExpectedUser(email);
  });

  test("login with an invalid password", async ({ loginPage }) => {
    //Arrange
    await loginPage.navigateToLoginPage();

    //Act
    await loginPage.loginWithCredentials(email, Config.INVALID_PASSWORD);

    //Assert
    await loginPage.waitForExpectedStatusText("Invalid credentials");
    await loginPage.waitForExpectedGuest();
  });
});
