// Student login setup
// Each student account uses their LRN as the username.
// Lucillo's profile has no LRN, so "N/A" is used as a temporary placeholder.

// const studentAccounts = [
//   // Sachiel Zephyr Miranda — LRN and assigned demo password
//   { lrn: "406932170012", password: "Mira7!Qx", redirect: "Miranda.html" },

//   // Elise Mialuz Bernaldez — LRN and assigned demo password
//   { lrn: "406765160002", password: "Bern4#Kv", redirect: "Bernaldez.html" },

//   // Prince Paul Pedines — LRN and assigned demo password
//   { lrn: "484507170004", password: "Pedi9$Lz", redirect: "Pedines.html" },

//   // Shanine Grace Tepase — LRN and assigned demo password
//   { lrn: "484530170007", password: "Tepa6!Rs", redirect: "Tepase.html" },

//   // Peter Daniel Arroyo — LRN and assigned demo password
//   { lrn: "484530170002", password: "Arro3@Wx", redirect: "Arroyo.html" },

//   // Rafael Libed — LRN and assigned demo password
//   { lrn: "136675160254", password: "Libe8#Hm", redirect: "Libed.html" },

//   // Antonnio Pierre Wilfred Lucillo — LRN is unavailable on the profile
//   { lrn: "N/A", password: "Lucy5!Vz", redirect: "Lucillo.html" }
// ];

const studentAccounts = [
    {lrn: "123456789012", password: "passkey", redirect: "student1.html"},

]
const loginForm = document.getElementById("login-form");
const lrnInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const enteredLRN = lrnInput.value.trim();
  const enteredPassword = passwordInput.value;

  // Find the account that matches both the entered LRN and password
  const account = studentAccounts.find((student) =>
    student.lrn === enteredLRN && student.password === enteredPassword
  );

  if (!account) {
    alert("Invalid LRN or password.");
    passwordInput.select();
    return;
  }

  window.location.href = account.redirect;
});