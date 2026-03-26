const { test, expect } = require('../utils/fixtures');

test.beforeEach(async ({ searchPage, page }) => {
    await searchPage.goTo();
    await expect(page).toHaveURL(process.env.BASE_URL);
    await expect(searchPage.logo).toBeVisible();
    await expect(searchPage.SignInButton).toBeVisible();
})

test.describe('Test Search functionality', () => {
    const restaurnantName = 'Pizza';

    test('Verify restaurant search is successful', async ({ searchPage, page }) => {
        await searchPage.enterDestination(restaurnantName);
        await searchPage.clickSearchButton();
        await searchPage.clickOnSuggestion();
    });

})