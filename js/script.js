$(function () {
  const $nav = $(".navbar");
  const $navLinks = $(".nav-link");
  const $projectItems = $(".project-item");
  const $filterButtons = $(".filter-btn");
  const $progressFill = $(".progress-fill");
  const $form = $("#contactForm");
  const $formStatus = $("#formStatus");

  if (typeof Typed !== "undefined") {
    new Typed("#typing", {
      strings: ["Creative", "Curious", "Building"],
      typeSpeed: 65,
      backSpeed: 32,
      backDelay: 1200,
      loop: true
    });
  }

  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 900,
      once: true,
      offset: 90
    });
  }

  function updateNavbarState() {
    $nav.toggleClass("scrolled", $(window).scrollTop() > 24);
  }

  function animateSkillBars() {
    $progressFill.each(function () {
      const width = $(this).data("width");
      $(this).css("width", width);
    });
  }

  $("a[href^='#']").on("click", function (e) {
    const target = $(this.getAttribute("href"));

    if (!target.length) {
      return;
    }

    e.preventDefault();

    $("html, body").stop().animate(
      {
        scrollTop: target.offset().top - 72
      },
      700
    );

    $(".navbar-collapse").collapse("hide");
  });

  $filterButtons.on("click", function () {
    const filter = $(this).data("filter");

    $filterButtons.removeClass("active");
    $(this).addClass("active");

    $projectItems.each(function () {
      const matches = filter === "all" || $(this).data("category") === filter;
      $(this).toggleClass("is-hidden", !matches);
    });
  });

  $form.on("submit", function (e) {
    e.preventDefault();

    $formStatus.removeClass("is-success is-error").text("Sending your message...");

    $.ajax({
      url: "https://jsonplaceholder.typicode.com/posts",
      method: "POST",
      data: $form.serialize()
    })
      .done(function () {
        $formStatus.addClass("is-success").text("Message sent successfully.");
        $form[0].reset();
      })
      .fail(function () {
        $formStatus.addClass("is-error").text("Unable to send right now. Please try again later.");
      });
  });

  $(window).on("scroll", updateNavbarState);
  updateNavbarState();
  animateSkillBars();
});
