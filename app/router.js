import express from "express";

const router = express.Router();

router.get('/', (req, res) => {
  res.render('accueil');
});

// on exporte le router
export default router;