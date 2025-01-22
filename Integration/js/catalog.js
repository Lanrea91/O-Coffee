document.getElementById('see-all-products-button').addEventListener('click', function() {
  const productContainer = document.querySelector('.slider-container-product');
  productContainer.classList.toggle('only-display-3-articles'); // Toggle entre afficher et cacher les autres produits
  
  // Change le texte du bouton selon l'état
  if (productContainer.classList.contains('only-display-3-articles')) {
    this.textContent = 'Voir tous les produits'; // Afficher "Voir tous les produits"
  } else {
    this.textContent = 'Voir moins de produits'; // Afficher "Voir moins de produits"
  }
});