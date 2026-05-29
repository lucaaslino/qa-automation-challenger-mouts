const { buildUserCredentials } = require("../../support/dataGenerator");

function buildUser(overrides = {}) {
  const user = {
    ...buildUserCredentials({
      role: overrides.isAdmin ? "administrator" : "customer",
      isAdmin: Boolean(overrides.isAdmin),
    }),
    ...overrides,
  };

  return {
    nome: user.name,
    email: user.email,
    password: user.password,
    administrador: String(user.isAdmin),
  };
}

module.exports = { buildUser };
