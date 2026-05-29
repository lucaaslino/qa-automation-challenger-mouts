function buildCart(productId, quantity = 1) {
  return {
    produtos: [
      {
        idProduto: productId,
        quantidade: quantity,
      },
    ],
  };
}

module.exports = { buildCart };
