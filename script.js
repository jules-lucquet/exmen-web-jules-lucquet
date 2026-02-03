const button = document.querySelector("button");

button.addEventListener("click", (event) => {
  button.innerHTML = `Nombre de clics : ${event.detail}`;
});

titre.addEventListener('click', () => {
  titre.textContent = "Vous avez cliqué sur le titre !";
  console.log('Bouton cliqué !');
});