document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll effect
  // document.querySelectorAll("nav ul li a").forEach((anchor) => {
  //   anchor.addEventListener("click", function (event) {
  //    event.preventDefault();
  //    const targetSection = document.querySelector(this.getAttribute("href"));
  //    if (targetSection) {
  //      window.scrollTo({
  //      top: targetSection.offsetTop - 60,
  //        behavior: "smooth",
  //      });
  //    }
  //  });
  // });

  // Explore Now button interaction
  document.querySelector(".hero button").addEventListener("click", () => {
    alert("Redirecting to Shop...");
  });

  // AI Try-On button interaction
  document.querySelector(".ai-feature button").addEventListener("click", () => {
    alert("Launching AI Virtual Try-On...");
  });
});

document.querySelector(".hero button").addEventListener("click", () => {
  window.location.href = "shop.html"; // Redirects to the Shop page
});

document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll effect for internal page navigation
  document.querySelectorAll("nav ul li a").forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
      const href = this.getAttribute("href");

      // Only apply smooth scroll if it's an anchor link to a section
      if (href.startsWith("#")) {
        event.preventDefault();
        const targetSection = document.querySelector(href);
        if (targetSection) {
          window.scrollTo({
            top: targetSection.offsetTop - 60,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // Explore Now button interaction (Redirect to Shop page)
  document.querySelector(".hero button").addEventListener("click", () => {
    window.location.href = "shop.html"; // Redirects to Shop page
  });

  // AI Try-On button interaction
  document.querySelector(".ai-feature button").addEventListener("click", () => {
    alert("Launching AI Virtual Try-On...");
  });
});

document.querySelector("a").addEventListener("click", (e) => {
  e.preventDefault(); // THIS stops the link from navigating
});
