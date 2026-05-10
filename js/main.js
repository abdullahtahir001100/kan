/*========== Toggle ==========*/
$(document).on("click", ".toggle", function () {
  $(".toggle").toggleClass("active");
  $("body").toggleClass("flow");
  $("[nav]").toggleClass("active");
  $(".upperlay").toggleClass("active");
  // $("nav > ul > li > .sub").slideUp();
});
w = $(window).width();
if (w <= 992) {
  $(document).on("click", "nav ul > li > a", function (e) {
    $(".toggle").removeClass("active");
    $("body").removeClass("flow");
    $("[nav]").removeClass("active");
    $(".upperlay").removeClass("active");
  });
}

// money=============
$(".port-carousel").owlCarousel({
  autoplay: true,
  nav: true,
  navText: [
    '<img src="images/right-arrow.svg">',
    '<img src="images/left-arrow.svg" >',
  ],
  // navText: [ 'prev', 'next' ],
  dots: false,
  loop: true,
  autoWidth: false,
  autoHeight: true,
  smartSpeed: 1000,
  autoplayTimeout: 10000,
  margin: 10,
  center: true,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 1,
      autoplay: true,
      autoHeight: true,
      dots: false,
      nav: true,
    },
    600: {
      items: 2,
    },
    991: {
      items: 3,
    },
    1000: {
      items: 3,
    },
  },
});

// =================owl===========
$(".testi-carousel").owlCarousel({
  autoplay: true,
  nav: true,
  navText: [
    '<img src="images/right-arrow.svg">',
    '<img src="images/left-arrow.svg" >',
  ],
  // navText: [ 'prev', 'next' ],
  dots: false,
  loop: true,
  autoWidth: false,
  autoHeight: true,
  smartSpeed: 1000,
  autoplayTimeout: 10000,
  margin: 10,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 1,
      autoplay: true,
      autoHeight: true,
      dots: false,
      nav: true,
    },
    600: {
      items: 1,
    },
    991: {
      items: 2,
    },
    1000: {
      items: 1.5,
    },
    1200: {
      items: 2.5,
    },
  },
});

// scrolling
$(document).on("click", "nav ul > li > a", function (e) {
  e.preventDefault();
  $span = $(this);
  $(".toggle").removeClass("active");
  $("nav").removeClass("active");
  let hash = $(this).attr("href");
  $("html, body").animate(
    {
      scrollTop: $(hash).offset().top - 10,
    },
    100
  );
});
