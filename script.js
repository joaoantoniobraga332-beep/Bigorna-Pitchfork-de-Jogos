document.addEventListener("DOMContentLoaded", () => {
  const linkReviews = document.getElementById("link-reviews");
  const submenu = document.getElementById("submenu-reviews");

  linkReviews.addEventListener("click", (e) => {
    e.preventDefault();
    submenu.classList.toggle("show");
  });
});

