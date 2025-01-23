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

//page contact
router.get('/contact', mainController.showContactPage)

//page a propos
router.get('/a-propos', mainController.showAproposPage);

router.use((req, res) => {
  res.status(404).render("404");
});

// on exporte le router
export default router;