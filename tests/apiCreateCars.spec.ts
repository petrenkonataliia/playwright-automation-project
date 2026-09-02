import { test, expect } from '@playwright/test';

test.describe('Task 2: API POST /api/cars', () => {

    // 1. POSITIVE SCENARIO
    test('Positive: Create car with valid brandId, modelId, and mileage', async ({ request }) => {
        const response = await request.post('/api/cars', {
            data: {
                carBrandId: 1,      // Audi
                carModelId: 1,      // TT
                mileage: 150
            }
        });

        expect(response.status()).toBe(201);
        
        const responseBody = await response.json();
        expect(responseBody.status).toBe('ok');
        expect(responseBody.data.carBrandId).toBe(1);
        expect(responseBody.data.carModelId).toBe(1);
        expect(responseBody.data.mileage).toBe(150);
        expect(responseBody.data.id).toBeDefined();
    });

    // 2. NEGATIVE SCENARIO: Invalid car brand ID
    test('Negative: Fail to create car with non-existent carBrandId', async ({ request }) => {
        const response = await request.post('/api/cars', {
            data: {
                carBrandId: 9999,
                carModelId: 1,
                mileage: 100
            }
        });

        expect(response.status()).toBe(404);
        const responseBody = await response.json();
        expect(responseBody.status).toBe('error');
        expect(responseBody.message).toBe('Brand not found');
    });

    // 3. NEGATIVE SCENARIO: Model ID does not belong to the Brand ID
    test('Negative: Fail to create car when carModelId does not match carBrandId', async ({ request }) => {
        const response = await request.post('/api/cars', {
            data: {
                carBrandId: 1,      // Audi
                carModelId: 6,      // BMW model ID
                mileage: 100
            }
        });

        expect(response.status()).toBe(404);
        const responseBody = await response.json();
        expect(responseBody.status).toBe('error');
        expect(responseBody.message).toBe('Model not found');
    });

    // 4. NEGATIVE SCENARIO: Missing required field (mileage)
    test('Negative: Fail to create car when required field (mileage) is missing', async ({ request }) => {
        const response = await request.post('/api/cars', {
            data: {
                carBrandId: 1,
                carModelId: 1
            }
        });

        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        expect(responseBody.status).toBe('error');
        expect(responseBody.message).toBe('Mileage is required');
    });

    // 5. NEGATIVE SCENARIO: Invalid mileage data type (negative number)
    test('Negative: Fail to create car with negative mileage value', async ({ request }) => {
        const response = await request.post('/api/cars', {
            data: {
                carBrandId: 1,
                carModelId: 1,
                mileage: -50
            }
        });

        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        expect(responseBody.status).toBe('error');
        expect(responseBody.message).toBe('Mileage has to be from 0 to 999999');
    });
});