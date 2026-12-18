import { test, expect } from "../../support/fixtures";
import { getUserWithLinks } from "../../support/factories/user.js";
import { generateULID } from "../../support/utils.js";

test.describe("DELETE /link/:id", () => {
  const user = getUserWithLinks();
  let token;

  test.beforeEach(async ({ auth }) => {
    await auth.createUser(user);
    token = await auth.getToken(user);
  });

  test("deve remover um link encurtado", async ({ links }) => {
    const linkId = await links.createLink(user.link, token);

    const response = await links.removeLinks(linkId, token);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.message).toBe("Link excluído com sucesso");
  });

  test("não deve remover quando o id do link não existe", async ({ links }) => {
    const linkId = generateULID();

    const response = await links.removeLinks(linkId, token);
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.message).toBe("Link excluído com sucesso");
  });
});
