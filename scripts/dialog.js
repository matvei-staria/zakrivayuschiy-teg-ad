const saveDialog = document.querySelector(".save-dialog");
const saveButton = document.querySelector(".save-button");

saveButton.addEventListener("click", () => saveDialog.showModal());

document.querySelector(".cards").addEventListener("click", (event) => {
  const button = event.target.closest(".card__icon-button, .card__like-button");
  if (!button) return;

  const card = button.closest(".card");
  const isLiked = card
    .querySelector(".like-icon")
    .classList.contains("is-liked");
  card
    .querySelectorAll(".card__icon-button, .card__like-button")
    .forEach((item) => {
      item.setAttribute("aria-pressed", String(isLiked));
    });
});
