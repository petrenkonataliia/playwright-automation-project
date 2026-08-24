import { test, expect } from '../fixtures/userGaragePage';

test.describe('Garage Page - Custom Fixture', () => {
    test('User should be logged in and see Add car button on Garage page', async ({ userGaragePage }) => {
        await userGaragePage.expectLoaded();
        await expect(userGaragePage.addCarButton).toBeVisible();
    });
});