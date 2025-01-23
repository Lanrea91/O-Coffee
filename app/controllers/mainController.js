import dataMapper from "../dataMapper.js";

const mainController = {
  showHomepage: async (req, res) => {
    try {
      const lastProducts = await dataMapper.getLastProducts();
      res.render("accueil", {lastProducts});
    }catch (error) {
      res.status(500).send(error);
    }
  },

  showCatalogPage: async (req, res) => {
    try {
      const products = await dataMapper.getAllProducts();
      res.render("catalogue", {products});
    } catch (error) {
      res.status(500).send(error);
    }
  },

  showProductPage: async (req, res) => {
    try {
      const productId = Number(req.params.reference);
      const product = await dataMapper.getOneProduct(productId);
    res.render("produit", {product});
    } catch (error) {
    res.status(500).send(error);
    }
  },

  showShopPage(req, res) {
    res.render("boutique")
  },

  showContactPage(req, res) {
    res.render("contact")
  },

  showAproposPage(req, res) {
    res.render("apropos")
  },
};

export default mainController;