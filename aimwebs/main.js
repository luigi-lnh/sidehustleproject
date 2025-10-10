// Button event listeners

document.getElementById("start-btn").addEventListener("click", function () {
  console.log("Start Game clicked!");
  alert("Start Game clicked!");
});

document.getElementById("load-btn").addEventListener("click", function () {
  console.log("Load Game clicked!");
  alert("Load Game clicked!");
});

document.getElementById("exit-btn").addEventListener("click", function () {
  console.log("Exit clicked!");
  alert("Exit clicked!");
});

document.getElementById("settings").addEventListener("click", function () {
  console.log("Settings button clicked!");
  alert("Settings button clicked!");
});

// Show Credits Window
document.getElementById("credits-btn").addEventListener("click", function () {
  document.querySelector(".menu").style.display = "none";
  document.getElementById("credits-window").style.display = "block";
});

// Close Credits Window
document.getElementById("close-credits").addEventListener("click", function () {
  document.getElementById("credits-window").style.display = "none";
  document.querySelector(".menu").style.display = "block";
});
