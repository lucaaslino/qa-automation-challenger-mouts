const knownProducts = {
  logitechMxVertical: {
    nome: "Logitech MX Vertical",
    preco: 470,
    descricao: "Mouse",
    quantidade: 382,
  },
};

function findKnownProduct(productName) {
  return Object.values(knownProducts).find((product) => product.nome === productName);
}

module.exports = { findKnownProduct, knownProducts };
