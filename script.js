// Wait until DOM is loaded
$(document).ready(function () {
  // ===== Sticky Navbar + Scroll-up Button =====
  $(window).scroll(function () {
    if (this.scrollY > 20) {
      $(".navbar").addClass("sticky");
    } else {
      $(".navbar").removeClass("sticky");
    }

    if (this.scrollY > 500) {
      $(".scroll-up-btn").addClass("show");
    } else {
      $(".scroll-up-btn").removeClass("show");
    }
  });

  // ===== Scroll-up Button Click =====
  $(".scroll-up-btn").click(function () {
    $("html").animate({ scrollTop: 0 });
    $("html").css("scrollBehavior", "auto");
  });

  // ===== Smooth Scroll on Menu & Buttons =====
  $(".navbar .menu li a, .skills .btn, .home .btn").click(function (e) {
    if (this.hash !== "") {
      e.preventDefault();
      $("html").css("scrollBehavior", "smooth");
      const target = this.hash;
      $("html, body").animate(
        {
          scrollTop: $(target).offset().top - 50,
        },
        800
      );
    }
  });

  // ===== Toggle Menu/Navbar =====
  $(".menu-btn").click(function () {
    $(".navbar .menu").toggleClass("active");
    $(".menu-btn i").toggleClass("active");
  });

  // ===== Typed.js Animations =====
  var typed = new Typed(".typing", {
    strings: ["Web Developer", "UI/UX Designer", "Software Engineer"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true,
  });

  var typed2 = new Typed(".typing-2", {
    strings: ["Web Developer", "UI/UX Designer", "Software Engineer"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true,
  });

  // ===== Owl Carousel for Teams Section =====
  $(".carousel").owlCarousel({
    margin: 20,
    loop: true,
    autoplay: true,
    autoplayTimeOut: 2000,
    autoplayHoverPause: true,
    responsive: {
      0: {
        items: 1,
        nav: false,
      },
      600: {
        items: 2,
        nav: false,
      },
      1000: {
        items: 3,
        nav: false,
      },
    },
  });
});
