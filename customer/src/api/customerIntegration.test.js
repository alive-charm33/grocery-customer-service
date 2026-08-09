const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const app = require('../app');

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
    
    await mongoose.connect(uri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe('Customer API Integration Tests', () => {
    const testUser = {
        email: 'integration@test.com',
        password: 'mysecurepassword',
        phone: '9998887777'
    };
    let token;

    test('POST /signup - Should register new user and return token', async () => {
        const res = await request(app)
            .post('/signup')
            .send(testUser);

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('token');
        token = res.body.token;
    });

    test('POST /signup - Should reject duplicate email', async () => {
        const res = await request(app)
            .post('/signup')
            .send(testUser);

        expect(res.statusCode).toBe(500);
    });

    test('POST /login - Should authenticate user and return token', async () => {
        const res = await request(app)
            .post('/login')
            .send({
                email: testUser.email,
                password: testUser.password
            });

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('token');
    });

    test('GET /profile - Should retrieve authenticated user profile', async () => {
        const res = await request(app)
            .get('/profile')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.email).toBe(testUser.email);
        expect(res.body).not.toHaveProperty('password');
        expect(res.body).not.toHaveProperty('salt');
    });

    test('GET /profile - Should fail without token (403)', async () => {
        const res = await request(app)
            .get('/profile');

        expect(res.statusCode).toBe(403);
    });

    test('POST /address - Should add address to profile', async () => {
        const res = await request(app)
            .post('/address')
            .set('Authorization', `Bearer ${token}`)
            .send({
                street: '123 Integration Way',
                postalCode: '90001',
                city: 'Test City',
                country: 'Test Country'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.street).toBe('123 Integration Way');
        
        const profileRes = await request(app)
            .get('/profile')
            .set('Authorization', `Bearer ${token}`);
        expect(profileRes.body.address.length).toBe(1);
        expect(profileRes.body.address[0].street).toBe('123 Integration Way');
    });
});
