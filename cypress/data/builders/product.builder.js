function buildProduct(overrides = {}) {
  const suffix = Date.now();

  const product = {
    name: `QA Product ${suffix}`,
    price: 120,
    description: "Product created by the automated test suite",
    quantity: 5,
    ...overrides,
  };

  return {
    nome: product.name,
    preco: product.price,
    descricao: product.description,
    quantidade: product.quantity,
  };
}

function buildMattressProduct(overrides = {}) {
  const suffix = Math.floor(Math.random() * 9000 + 1000);

  return {
    name: `Mattress ${suffix}`,
    price: Math.floor(Math.random() * 900 + 100),
    description: "Comfortable mattress",
    quantity: Math.floor(Math.random() * 10 + 1),
    imagePath: "cypress/Images/colchao.jpg",
    imageName: "colchao.jpg",
    ...overrides,
  };
}

module.exports = { buildMattressProduct, buildProduct };
