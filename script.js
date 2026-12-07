function createCircle() {
  // Get the size entered by the user
  let size = document.getElementById("circleSize").value;

  // Get the selected color
  let color = document.getElementById("circleColor").value;

  // Create a new HTML div
  let circle = document.createElement("div");

  // Add CSS class
  circle.className = "circle";

  // Set circle width and height
  circle.style.width = size + "px";
  circle.style.height = size + "px";

  // Set circle background color
  circle.style.backgroundColor = color;

  // Add circle to the website
  document.getElementById("circleArea").appendChild(circle);
}

/*
function createHexagon() {
  // Create a new HTML element
  let hexagon = document.createElement("div");

  // Set width and height
  hexagon.style.width = "100px";
  hexagon.style.height = "100px";

  // Set background color
  hexagon.style.backgroundColor = "black";

  // Make it a hexagon
  hexagon.style.clipPath =
    "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

  // Add hexagon to webpage
  document.body.appendChild(hexagon);
} */
