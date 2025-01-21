const mainController = {
  showHomepage: (req, res) => {
    res.render("accueil");
  },

  showCatalogPage: (req, res) => {
    res.render("catalogue");
  },

  showProductPage: (req, res) => {
    res.render("produit");
  },
};

export default mainController;