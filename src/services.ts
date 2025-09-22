// Get elements from DOM
const helpBtn = document.getElementById("needHelp") as HTMLButtonElement | null;
const popup = document.getElementById("helpPopup") as HTMLDivElement | null;
const closeBtn = document.getElementById(
  "closePopup"
) as HTMLButtonElement | null;

// Control, if element exist
if (helpBtn && popup && closeBtn) {
  helpBtn.addEventListener("click", () => {
    popup.style.display = "flex";
  });

  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });
} else {
  console.warn("Některý z prvků nebyl nalezen v DOMu.");
}
