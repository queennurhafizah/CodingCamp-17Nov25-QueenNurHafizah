// POPUP USERNAME
window.onload = function () {
  const name = prompt("Masukkan nama kamu:");
  if (name) {
    document.getElementById("userName").innerText = name;
  }
};

// SCROLL EXPLORE
function scrollToAbout() {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
}

// HANDLE FORM SUBMIT
document.getElementById("messageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value;

  document.getElementById("resultName").innerText = "Name: " + name;
  document.getElementById("resultEmail").innerText = "Email: " + email;
  document.getElementById("resultDate").innerText = "Date: " + date;
  document.getElementById("resultMessage").innerText = "Message: " + message;

  document.getElementById("resultCard").classList.remove("hidden");
});
