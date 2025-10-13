// script.js

const SECRET_CODE = "CharlesQuint"; // Ton code secret ici

function checkCode() {
  const input = document.getElementById("codeInput").value;
  const chest = document.getElementById("chest");
  const message = document.getElementById("message");

  if (input === SECRET_CODE) {
    chest.classList.add("open");
    message.textContent = "Coffre déverrouillé ! 🎉";
    message.style.color = "lime";
  } else {
    chest.classList.remove("open");
    message.textContent = "Code incorrect. Réessaie.";
    message.style.color = "red";
  }
}


