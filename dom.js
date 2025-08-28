// Fonction pour mettre à jour le total global
function updateTotal() {
  let total = 0;
  
  // Récupère toutes les cartes de produits
  const cards = document.querySelectorAll(".card");
  
  cards.forEach(card => {
    // Récupère le prix et la quantité de chaque produit
    const priceElement = card.querySelector(".unit-price");
    const quantityElement = card.querySelector(".quantity");

    // Convertit les valeurs en nombre pour les calculs
    const price = parseFloat(priceElement.textContent.replace("$", ""));
    const quantity = parseInt(quantityElement.textContent);

    // Additionne le prix total
    total += price * quantity;
  });

  // Affiche le total mis à jour
  document.querySelector(".total").textContent = total + " $";
}

// Gestion des boutons "+"
const plusBtns = document.querySelectorAll(".fa-plus-circle");
plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.parentElement.querySelector(".quantity");
    // Incrémente la quantité
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    // Mise à jour du total après chaque clic
    updateTotal();
  });
});

// Gestion des boutons "-"
const minusBtns = document.querySelectorAll(".fa-minus-circle");
minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      // Décrémente la quantité
      quantitySpan.textContent = quantity - 1;
      // Mise à jour du total après chaque clic
      updateTotal();
    }
  });
});

// Gestion des boutons de suppression
const trashBtns = document.querySelectorAll(".fa-trash-alt");
trashBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card-body");
    // Supprime l'article du panier
    card.remove();
    // Mise à jour du total après suppression
    updateTotal();
  });
});

// Gestion des cœurs (ajouter aux favoris)
const heartBtns = document.querySelectorAll(".fa-heart");
heartBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Ajoute ou enlève la classe "liked" pour changer la couleur
    btn.classList.toggle("liked");
    // Change la couleur du cœur selon l'état
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});

// Initialiser le total au démarrage
updateTotal();
