import express from "express";
import mainController from "./controllers/mainController.js"

const router = express.Router();

//page accueil
router.get('/', mainController.showHomepage);

//page catalogue
router.get('/catalogue', mainController.showCatalogPage);

//page produit
router.get('/produit/:reference', mainController.showProductPage);

// on exporte le router
export default router;