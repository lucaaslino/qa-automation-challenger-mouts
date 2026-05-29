const emailDomain = "gmailt.com";
const firstNames = ["John", "Mary", "Robert", "Linda", "Michael", "Sarah"];
const lastNames = ["Smith", "Brown", "Johnson", "Miller", "Wilson", "Davis"];

function uniqueSuffix() {
  return Math.floor(Math.random() * 9000 + 1000);
}

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.+|\.+$/g, "");
}

function generateFirstName() {
  const index = Math.floor(Math.random() * firstNames.length);
  return firstNames[index];
}

function generateLastName() {
  const index = Math.floor(Math.random() * lastNames.length);
  return lastNames[index];
}

function generateName(firstName = generateFirstName(), lastName = generateLastName()) {
  return `${firstName} ${lastName}`;
}

function generateEmail(firstName = "user", lastName = "test") {
  return `${normalize(firstName)}.${normalize(lastName)}${uniqueSuffix()}@${emailDomain}`;
}

function generatePassword() {
  return "123456";
}

function buildUserCredentials(options = {}) {
  const firstName = options.firstName || generateFirstName();
  const lastName = options.lastName || generateLastName();

  return {
    name: options.name || generateName(firstName, lastName),
    email: options.email || generateEmail(firstName, lastName),
    password: options.password || generatePassword(),
    isAdmin: Boolean(options.isAdmin),
  };
}

module.exports = {
  buildUserCredentials,
  generateEmail,
  generateFirstName,
  generateLastName,
  generateName,
  generatePassword,
};
