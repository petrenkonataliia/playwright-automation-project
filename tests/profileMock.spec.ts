import { test, expect } from '../fixtures/userGaragePage';

test.describe('Task 1: Profile Response Mocking', () => {
    test('Should display mocked user profile data on the Profile page', async ({ page }) => {
        const mockedProfileData = {
            status: "ok",
            data: {
                userId: 389151,
                photoFilename: "default-user.png",
                name: "Emily-mock",
                lastName: "Willson-mock"
            }
        };

        // Intercept the API route and fulfill it with mocked JSON body
        await page.route('/api/users/profile', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify(mockedProfileData),
            });
        });

        // Navigate to Profile page
        await page.goto('/panel/profile');

        // Verify the mocked user full name is displayed on the UI
        const profileNameLocator = page.locator('.profile_name');
        await expect(profileNameLocator).toHaveText(`${mockedProfileData.data.name} ${mockedProfileData.data.lastName}`);
    });
});