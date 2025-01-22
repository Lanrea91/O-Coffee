// Toujours commencer par importer les variables d'environnement !
import "dotenv/config";
import path from "node:path";
import express from "express";

// on importe le router
import router from "./app/router.js";

// un peu de config
const PORT = process.env.PORT;

const app = express();

// servir les fichiers statiques qui sont dans "integration"
app.use(express.static("Integration"));

// Propriétés d'usage du moteur de templates EJS
app.set("views", path.join(import.meta.dirname, "app", "views"));
app.set("view engine", "ejs");

// Favicon static route
app.use("/favicon.ico", express.static("./Integration/images/logo.svg"));

// routage !
app.use(router);

// on lance le serveur
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});