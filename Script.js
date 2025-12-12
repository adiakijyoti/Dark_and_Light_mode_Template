//Select the toggle button
const toggleButton = document.getElementById("toggleButton");

//Function to switch between light and dark mode
function toggleMode() {
  const body = document.body;
  const header = document.querySelector("header");

  //toggle the dark mode class on body and header
  body.classList.toggle("dark-mode");
  header.classList.toggle("dark-mode");
  toggleButton.classList.toggle("dark-mode");

  //update button text

  if (body.classList.contains("dark-mode")) {
    toggleButton.textContent = "Switch to Light mode";
  } else {
    toggleButton.textContent = "Switch to Dark mode";
  }
}

//Add event listener to the toggle button
toggleButton.addEventListener("click", toggleMode);
