jest.mock("../middleware/auth", () => (req, res, next) => next());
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

describe("Book Management", () => {});

describe("Reading Progress", () => {});

describe("Revies & Ratings", () => {});

describe("Socials", () => {});

describe("tags", () => {});

describe("TBR", () => {});

describe("UserManagement", () => {});
