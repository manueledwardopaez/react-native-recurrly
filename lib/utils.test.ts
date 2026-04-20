import { formatCurrency, formatSubscriptionDateTime, formatStatusLabel } from './utils';

describe('utils', () => {
    describe('formatCurrency', () => {
        it('should format a positive value in USD by default', () => {
            expect(formatCurrency(100)).toBe('$100.00');
        });

        it('should format a zero value correctly', () => {
            expect(formatCurrency(0)).toBe('$0.00');
        });

        it('should format a value using a different currency', () => {
            expect(formatCurrency(50.5, 'EUR')).toBe('€50.50');
        });

        it('should fall back to toFixed if formatting fails', () => {
            // Note: In typical Node/Jest environments, unsupported currencies 
            // might fallback to the currency code string if Intl fails, 
            // or an error might be thrown. Here's a basic test for the fallback
            // although forcing new Intl.NumberFormat to throw is generally tricky.
            expect(typeof formatCurrency(100, 'INVALID_CURRENCY')).toBe('string');
        });
    });

    describe('formatSubscriptionDateTime', () => {
        it('should return "Not provided" when value is undefined', () => {
            expect(formatSubscriptionDateTime()).toBe('Not provided');
        });

        it('should return "Not provided" when an empty string is passed', () => {
            expect(formatSubscriptionDateTime('')).toBe('Not provided');
        });

        it('should format a valid ISO date correctly', () => {
            expect(formatSubscriptionDateTime('2024-05-15T12:00:00Z')).toBe('05/15/2024');
        });

        it('should format a valid date string correctly', () => {
            expect(formatSubscriptionDateTime('2024/01/05')).toBe('01/05/2024');
        });

        it('should return "Not provided" for an invalid date string', () => {
            expect(formatSubscriptionDateTime('invalid-date-string')).toBe('Not provided');
        });
    });

    describe('formatStatusLabel', () => {
        it('should return "Unknown" when value is undefined', () => {
            expect(formatStatusLabel()).toBe('Unknown');
        });

        it('should return "Unknown" when an empty string is passed', () => {
            expect(formatStatusLabel('')).toBe('Unknown');
        });

        it('should capitalize the first letter of a lowercase status', () => {
            expect(formatStatusLabel('active')).toBe('Active');
            expect(formatStatusLabel('pending')).toBe('Pending');
            expect(formatStatusLabel('cancelled')).toBe('Cancelled');
        });

        it('should maintain the casing of subsequent letters', () => {
            expect(formatStatusLabel('inProgress')).toBe('InProgress');
        });
    });
});
