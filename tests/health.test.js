// Simple test that ensures /health returns { ok: true }

const request = require('supertest');
const { app } = require('../src/app');
const { connectDB } = require('../src/config/db');

beforeAll(async () => {
  // Use test DB provided by script env: MONGO_URI=... in package.json test script
  await connectDB(process.env.MONGO_URI);
});

describe('GET /health', () => {
  it('returns ok: true', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});
