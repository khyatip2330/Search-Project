const { expect } = require('@playwright/test');

exports.SearchPage = class SearchPage {
    constructor(page) {
        this.page = page;
        this.enterKeyword = page.locator('input#home-page-autocomplete-input');
        this.searchButton = page.locator('//button[@aria-label="Let’s go"]');
        this.logo = page.getByAltText('OpenTable logo').first();
        this.SignInButton = page.getByRole('button', { name: 'Sign in ' });
        this.pageTitle = page.locator('//h2[data-test="multi-search-freetext-title"]');
        this.firstRow = page.locator('//*[@data-testid="restaurant-cards"]/li').first();
    }

    async goTo() {
        await this.page.goto(process.env.BASE_URL);
    }

    async enterDestination(name) {
        await this.enterKeyword.fill(name);
    }

    async clickSearchButton() {
        if (await this.searchButton.isVisible())
            await this.searchButton.click({ timeout: 20000 });
    }

    async clickOnSuggestion() {
        await this.firstRow.click();
    }
};