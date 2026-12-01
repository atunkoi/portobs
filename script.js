// Interaksi kecil untuk website portofolio.
document.addEventListener("DOMContentLoaded", function () {
  const profilePhoto = document.getElementById("agungilhamsProfilePhoto");
  const photoFallback = document.getElementById("agungilhamsPhotoFallback");
  const backTop = document.getElementById("agungilhamsBackTop");
  const year = document.getElementById("agungilhamsYear");

  if (year) year.textContent = new Date().getFullYear();

  if (profilePhoto) {
    profilePhoto.addEventListener("load", function () {
      profilePhoto.classList.add("agungilhams-photo-loaded");
      if (photoFallback) photoFallback.style.display = "none";
    });
    profilePhoto.addEventListener("error", function () {
      profilePhoto.classList.remove("agungilhams-photo-loaded");
      if (photoFallback) photoFallback.style.display = "flex";
    });
    if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
      profilePhoto.classList.add("agungilhams-photo-loaded");
      if (photoFallback) photoFallback.style.display = "none";
    }
  }

  window.addEventListener("scroll", function () {
    if (backTop) backTop.classList.toggle("agungilhams-show", window.scrollY > 450);
  });

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Tutup menu Bootstrap setelah salah satu tautan navigasi dipilih.
  document.querySelectorAll("#agungilhamsNav .nav-link, #agungilhamsNav .agungilhams-nav-button").forEach(function (link) {
    link.addEventListener("click", function () {
      const nav = document.getElementById("agungilhamsNav");
      if (nav && nav.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
});
