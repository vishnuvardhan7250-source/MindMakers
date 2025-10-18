document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn-primary");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Welcome to Learno! Let's start learning.");
    });
  });
});
