import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('allows authenticated user to self-delete their own account', async () => {
    const unique = Date.now();
    const registerPayload = {
      name: 'Self Delete User',
      email: `self-delete-${unique}@example.com`,
      password: 'Qwerty123',
    };

    const registerResponse = await request(app.getHttpServer())
      .post('/auth/register')
      .send(registerPayload)
      .expect(201);

    const token: string = registerResponse.body?.token;
    const userId: number = registerResponse.body?.user?.id;

    expect(token).toBeDefined();
    expect(userId).toBeDefined();

    const deleteResponse = await request(app.getHttpServer())
      .delete(`/user/${userId}`)
      .set('Cookie', [`Authentication=${token}`])
      .expect(200);

    expect(deleteResponse.body).toEqual({});
  });
});
