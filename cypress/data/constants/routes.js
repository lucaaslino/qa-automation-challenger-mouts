const routes = {
  frontend: {
    login: "/login",
    signup: "/cadastrarusuarios",
    catalog: "/home",
    adminHome: "/admin/home",
    adminCreateUser: "/admin/cadastrarusuarios",
    adminUsers: "/admin/listarusuarios",
    adminCreateProduct: "/admin/cadastrarprodutos",
    adminProducts: "/admin/listarprodutos",
    shoppingList: "/minhaListaDeProdutos",
    cart: "/carrinho",
  },
  api: {
    login: "/login",
    users: "/usuarios",
    products: "/produtos",
    carts: "/carrinhos",
  },
};

module.exports = { routes };
