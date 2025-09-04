// HEADER DROPDOWN MENU START
function showAndHide() {
  $(".dropdown").toggleClass("hide");
  $(".dropdown").toggleClass("menu-on");
  $(".drop-links").toggleClass("menu-off");
  $("main").toggleClass("blur");
};
// HEADER DROPDOWN MENU END

// Scroll to the top START
function scrollToTheTop() {
  $("html, body").animate({scrollTop: 0}, 500);
  return false;
};
// Scroll to the top END

function previousClick() {

  let currentImg = $(".active");

  if (currentImg.hasClass("start")) {

    let previousImg = $("img.end");
    currentImg.removeClass("active");
    previousImg.addClass("active");

  } else {

    let previousImg = currentImg.prev("img");
    currentImg.removeClass("active");
    previousImg.addClass("active");
  }
}

function nextClick() {

  let currentImg = $(".active");

  if (currentImg.hasClass("end")) {

    let nextImg = $("img.start");
    currentImg.removeClass("active");
    nextImg.addClass("active");

  } else {

    var nextImg = currentImg.next("img");
    currentImg.removeClass("active");
    nextImg.addClass("active");
  }
}

/* INIT */
function init () {
  // SCROLL TO THE TOP
  $(".scroll-top-btn ul").click(scrollToTheTop);
  // HAMBURGER MENU
  $(".fa-bars").click(showAndHide);
  // slider
  $(".fa-chevron-right").click(nextClick);
  $(".fa-chevron-left").click(previousClick);
};

$(document).ready(init);