const request = require("supertest");
const app = require("../server");
const pool = require("../connection");

//resets the test database each time tests are ran
beforeEach(() => {
  return pool.query("DELETE FROM users");
});

afterAll(() => {
  return pool.end();
});

describe("Authentication", () => {
  test("201: registers a user", () => {
    const user = {
      username: "testuser",
      email: "test@example.com",
      password: "test",
    };
    return request(app)
      .post("/auth/register")
      .send(user)
      .expect(201)
      .then((res) => {
        expect(res.body.message).toBe("New user created successfully");
      });
  });

  test("200: sets a password", () => {
    const user = {
      username: "testuser",
      email: "test@example.com",
      password: "test",
    };
    return request(app)
      .post("/auth/reset-password")
      .send({ email: user.email, newPassword: "newpass" })
      .expect(200)
      .then((res) => {
        expect(res.body.message).toBe("Password was reset successfully!");
      });
  });
});
test("GET /books - 200", () => request(app).get("/books").expect(200));

test("GET  /reading-progress    → 200", () =>
  request(app).get("/reading-progress").expect(200));

test("GET  /reviews             → 200", () =>
  request(app).get("/reviews").expect(200));

test("GET /social-200", () => request(app).get("/social").expect(200));

test("GET /tags-200", () => request(app).get("/tags").expect(200));

test("GET /tbr-200", () => request(app).get("/tbr").expect(200));

test("GET  /user-200", () => request(app).get("/user").expect(200));
