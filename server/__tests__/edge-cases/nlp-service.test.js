/**
 * Google NLP Service — Unit Tests
 * Tests sentiment analysis, content classification, and entity extraction
 * with the service unavailable (fallback behavior).
 */

describe('Google NLP Service — Fallback Behavior', () => {
  let googleNLPService;

  beforeEach(() => {
    jest.resetModules();
    // Mock @google-cloud/language to simulate unavailable service
    jest.mock('@google-cloud/language', () => ({
      LanguageServiceClient: class {
        constructor() { throw new Error('No credentials'); }
      },
    }));
    googleNLPService = require('../../services/googleNLPService');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should report as unavailable when credentials are missing', () => {
    expect(googleNLPService.isAvailable()).toBe(false);
  });

  it('should return neutral fallback for analyzeSentiment', async () => {
    const result = await googleNLPService.analyzeSentiment('I love voting!');
    expect(result).toBeDefined();
    expect(result.label).toBe('neutral');
    expect(result.score).toBe(0);
    expect(result.provider).toBe('fallback');
  });

  it('should return empty array for extractEntities when unavailable', async () => {
    const result = await googleNLPService.extractEntities('Election Commission of India');
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(0);
  });

  it('should handle empty string input gracefully', async () => {
    const result = await googleNLPService.analyzeSentiment('');
    expect(result.label).toBe('neutral');
    expect(result.score).toBe(0);
  });
});
