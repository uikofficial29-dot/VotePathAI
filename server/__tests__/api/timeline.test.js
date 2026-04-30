const request = require('supertest');
const app = require('../../app');

describe('Timeline API — /api/timeline', () => {
  let token;
  let userId;

  beforeEach(async () => {
    const uniqueEmail = `timeline${Date.now()}@example.com`;
    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Timeline User', email: uniqueEmail, password: 'password123' });
    token = registerRes.body.data.token;
    userId = registerRes.body.data.user._id;

    await request(app)
      .put('/api/auth/complete-profile')
      .set('Authorization', `Bearer ${token}`)
      .send({ age: 22, state: 'Maharashtra', voterStatus: 'registered', hasVoterId: true });
  });

  it('should return a timeline for authenticated user', async () => {
    const res = await request(app)
      .get(`/api/timeline/${userId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeDefined();
  });

  it('should return 404 for non-existent user', async () => {
    const res = await request(app)
      .get('/api/timeline/000000000000000000000000')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });

  it('should require authentication', async () => {
    const res = await request(app)
      .get(`/api/timeline/${userId}`);

    expect(res.status).toBe(401);
  });
});
