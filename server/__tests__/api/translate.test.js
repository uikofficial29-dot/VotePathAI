const request = require('supertest');
const app = require('../../app');

describe('Translate API — /api/translate', () => {
  let token;

  beforeEach(async () => {
    const uniqueEmail = `translate${Date.now()}@example.com`;
    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Translate User', email: uniqueEmail, password: 'password123' });
    token = registerRes.body.data.token;
  });

  it('should translate text when valid body provided', async () => {
    const res = await request(app)
      .post('/api/translate')
      .set('Authorization', `Bearer ${token}`)
      .send({ text: 'How do I register to vote?', targetLanguage: 'Hindi', targetLanguageCode: 'hi' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.translatedText).toBeDefined();
    expect(res.body.data.provider).toBeDefined();
  });

  it('should reject missing text field', async () => {
    const res = await request(app)
      .post('/api/translate')
      .set('Authorization', `Bearer ${token}`)
      .send({ targetLanguage: 'Hindi' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should reject missing targetLanguage', async () => {
    const res = await request(app)
      .post('/api/translate')
      .set('Authorization', `Bearer ${token}`)
      .send({ text: 'Hello' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should reject text over 1000 characters', async () => {
    const longText = 'A'.repeat(1001);
    const res = await request(app)
      .post('/api/translate')
      .set('Authorization', `Bearer ${token}`)
      .send({ text: longText, targetLanguage: 'Hindi' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should require authentication', async () => {
    const res = await request(app)
      .post('/api/translate')
      .send({ text: 'Hello', targetLanguage: 'Hindi' });

    expect(res.status).toBe(401);
  });
});
