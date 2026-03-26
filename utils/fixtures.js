const base = require('@playwright/test');
const { SearchPage } = require('../pages/search');


exports.test = base.test.extend({
    searchPage: async ({ page }, use) => {
        await use(new SearchPage(page));
    }
});

exports.expect = base.expect;