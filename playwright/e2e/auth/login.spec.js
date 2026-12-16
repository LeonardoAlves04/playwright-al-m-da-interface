import { test, expect } from "../../support/fixtures";
import { getUser } from "../../support/factories/user.js";

test.describe("POST /auth/login", () => {
  test("deve fazer login com sucesso", async ({ auth }) => {
    const user = getUser();

    const respCreate = await auth.createUser(user);
    expect(respCreate.status()).toBe(201);

    const response = await auth.login(user);
    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty("message", "Login realizado com sucesso");
    expect(body.data).toHaveProperty("token");
    expect(body.data.user).toHaveProperty("id");
    expect(body.data.user).toHaveProperty("name", user.name);
    expect(body.data.user).toHaveProperty("email", user.email);
    expect(body.data.user).not.toHaveProperty("password");
  });

  test("não deve fazer login com senha inválida", async ({ auth }) => {
    const user = getUser();

    const respCreate = await auth.createUser(user);
    expect(respCreate.status()).toBe(201);

    const response = await auth.login({ ...user, password: "901283010" });
    expect(response.status()).toBe(401);

    const body = await response.json();

    expect(body).toHaveProperty("message", "Credenciais inválidas");
  });

  test("não deve fazer login com email que não foi cadastrado", async ({
    auth,
  }) => {
    const user = {
      email: "joaoemailquenaoexiste@email.com.br",
      password: "123456",
    };

    const response = await auth.login(user);
    expect(response.status()).toBe(401);

    const body = await response.json();
    expect(body).toHaveProperty("message", "Credenciais inválidas");
  });

  test("não deve fazer login quando o email não é informado ", async ({
    auth,
  }) => {
    const user = {
      password: "123456",
    };

    const response = await auth.login(user);
    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body).toHaveProperty("message", "O campo 'Email' é obrigatório");
  });

  test("não deve fazer login quando a senha não é informada", async ({
    auth,
  }) => {
    const user = {
      email: "leonardoalves201510@gmail.com",
    };

    const response = await auth.login(user);
    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body).toHaveProperty("message", "O campo 'Password' é obrigatório");
  });
});
