const containers = document.querySelectorAll(".container");

containers.forEach((container) => {
  container.addEventListener("click", () => {
    const answer = container.querySelector(".answer");
    const icon = container.querySelector(".icon");

    if (answer.style.display == "block") {
      answer.style.display = "none";
      icon.textContent = "+";
    } else {
      answer.style.display = "block";
      icon.textContent = "-";
    }
  });
});
