const scroll = new LocomotiveScroll({
  el: document.querySelector('#main'),
  smooth: true
});

//  <!-- Initialize Swiper -->

var swiper = new Swiper(".mySwiper", {
  slidesPerView: "auto",
  centeredSlides: true,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});


function page4Animation() {
  let a = document.querySelectorAll(".elem");
  let fixedimage = document.querySelector("#scr");
  var elemC = document.querySelector("#elemContainer")
  elemC.addEventListener('mouseenter', function () {
    fixedimage.style.display = "block";
  })
  elemC.addEventListener("mouseleave", function () {
    fixedimage.style.display = "none"
  }
  )

  a.forEach(function (element) {
    element.addEventListener("mouseenter", function () {
      let image = element.getAttribute("data-image");
      fixedimage.style.backgroundImage = `url(${image})`
    })

  })
}

function menuBarAnimation() {
  var menuslide = document.querySelector("#menuslide");
  var menuButton = document.querySelector("#menu");
  flag = 0
  menuButton.addEventListener("click", function () {
    if (flag == 0) {
      menuslide.style.top = '0%';
      flag = 1
    }
    else {
      menuslide.style.top = '-100%';
      flag = 0
    }


  })
}

menuBarAnimation()
page4Animation()