import express from "express";
import mainController from "./controllers/mainController.js"

const router = express.Router();

//page accueil
router.get('/', mainController.showHomepage);

//page catalogue
router.get('/catalogue', mainController.showCatalogPage);

//page produit
router.get('/produit/:reference', mainController.showProductPage);

//page boutique
router.get('/boutique', mainController.showShopPage);

router.use((req, res) => {
  res.status(404).render("404");
});

// on exporte le router
export default router;