const request = require('supertest');
const app = require('./server');

describe('API Tests - Items CRUD', () => {
  let createdItemId;

  it('should create a new item', async () => {
    const res = await request(app)
      .post('/items')
      .send({ name: 'Test Item', quantity: 3 });

    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe('Test Item');
    createdItemId = res.body.id;
  });

  it('should get all items', async () => {
    const res = await request(app).get('/items');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should update an existing item', async () => {
    const res = await request(app)
      .put(`/items/${createdItemId}`)
      .send({ name: 'Updated Item', quantity: 5 });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Updated Item');
  });

  it('should delete the item', async () => {
    const res = await request(app).delete(`/items/${createdItemId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(createdItemId);
  });

  it('should return 404 for deleting non-existent item', async () => {
    const res = await request(app).delete(`/items/99999`);
    expect(res.statusCode).toBe(404);
  });
});
