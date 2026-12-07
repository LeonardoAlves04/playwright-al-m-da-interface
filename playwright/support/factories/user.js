import { faker } from "@faker-js/faker";

const getUser = () => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    name: `${firstName} ${lastName}`,
    email: faker.internet
      .email({ firstName: firstName, lastName: lastName })
      .toLowerCase(),
    password: faker.internet.password(),
  };
};

export default getUser;
