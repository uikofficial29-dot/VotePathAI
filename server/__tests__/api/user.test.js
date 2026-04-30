const request = require('supertest');
const app = require('../../app');

describe('User API — /api/user', () => {
  let token;

  beforeEach(async () => {
    const uniqueEmail = `userapi${Date.now()}@example.com`;
    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({ name: 'User Test', email: uniqueEmail, password: 'password123' });
    token = registerRes.body.data.token;
  });

  it('should init a new user with valid data', async () => {
    const res = await request(app)
      .post('/api/user/init')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Test Voter',
        email: `init${Date.now()}@example.com`,
        age: 21,
        state: 'Maharashtra',
        voterStatus: 'registered',
        hasVoterId: true,
        pincode: '400001',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user).toBeDefined();
    expect(res.body.data.checklist).toBeDefined();
  });

  it('should reject init without required fields', async () => {
    const res = await request(app)
      .post('/api/user/init')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Test' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should reject under-age users', async () => {
    const res = await request(app)
      .post('/api/user/init')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Young Voter', email: `young${Date.now()}@example.com`, age: 15, state: 'UP' });

    expect(res.status).toBe(400);
  });

  it('should get user by ID', async () => {
    // Create a user first
    const initRes = await request(app)
      .post('/api/user/init')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Fetch Test',
        email: `fetch${Date.now()}@example.com`,
        age: 25,
        state: 'Delhi',
      });

    const userId = initRes.body.data.user._id;

    const res = await request(app)
      .get(`/api/user/${userId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Fetch Test');
  });

  it('should return 404 for non-existent user', async () => {
    const res = await request(app)
      .get('/api/user/000000000000000000000000')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });

  it('should require authentication', async () => {
    const res = await request(app)
      .post('/api/user/init')
      .send({ name: 'No Auth', age: 20, state: 'KA' });

    expect(res.status).toBe(401);
  });
});
