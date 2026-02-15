// Hero Text Animation

window.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".ml6");
  const words = [...document.querySelectorAll(".letters")];

  let index = 0;
  const widths = [];

  /* =====================
     FORCE HIDE IMMEDIATELY
  ===================== */

  container.style.visibility = "hidden";
  words.forEach((w) => (w.style.opacity = 0));

  /* =====================
     Measure widths + height
  ===================== */

  words.forEach((word, i) => {
    word.style.opacity = 1;
    widths[i] = word.getBoundingClientRect().width;
    word.style.opacity = 0;
  });

  const height = words[0].getBoundingClientRect().height;
  container.style.height = height + "px";

  /* =====================
     Split letters
  ===================== */

  words.forEach((word) => {
    word.innerHTML = word.textContent.replace(
      /\S/g,
      "<span class='letter'>$&</span>",
    );
  });

  function setWidth(i) {
    container.style.width = widths[i] + "px";
  }

  setWidth(0);

  /* =====================
     START ONLY VIA ANIMATION
  ===================== */

  function showFirst() {
    container.style.visibility = "visible";
    words[0].style.opacity = 1;

    anime({
      targets: words[0].querySelectorAll(".letter"),
      translateY: ["1.2em", 0],
      opacity: [0, 1],
      delay: anime.stagger(40),
      duration: 600,
      easing: "easeOutExpo",
    });
  }

  /* Slight delay prevents reload paint bleed */
  setTimeout(showFirst, 80);

  function rotate() {
    const current = words[index];
    const nextIndex = (index + 1) % words.length;
    const next = words[nextIndex];

    setWidth(nextIndex);

    anime({
      targets: current,
      opacity: 0,
      duration: 400,
      easing: "easeOutQuad",
    });

    next.style.opacity = 1;

    anime({
      targets: next.querySelectorAll(".letter"),
      translateY: ["1.2em", 0],
      opacity: [0, 1],
      delay: anime.stagger(40),
      duration: 600,
      easing: "easeOutExpo",
    });

    index = nextIndex;
  }

  setInterval(rotate, 2200);
});

// Hero Text Animation End Here

// Glitch Button

var counted = 0;
$(window).scroll(function () {
  var oTop = $("#counter").offset().top - window.innerHeight;
  if (counted == 0 && $(window).scrollTop() > oTop) {
    $(".count").each(function () {
      var $this = $(this),
        countTo = $this.attr("data-count");
      $({
        countNum: $this.text(),
      }).animate(
        {
          countNum: countTo,
        },

        {
          duration: 2000,
          easing: "swing",
          step: function () {
            $this.text(Math.floor(this.countNum));
          },
          complete: function () {
            $this.text(this.countNum);
            //alert('finished');
          },
        },
      );
    });
    counted = 1;
  }
});

// Glitch Button End Here

// progress-bar
 document.addEventListener("DOMContentLoaded", function () {

    const skillsSection = document.querySelector("#skills");
    const progressBars = document.querySelectorAll(".progress");

    const observer = new IntersectionObserver(function(entries, observer) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          progressBars.forEach(bar => {
            const percent = bar.getAttribute("data-percent");
            bar.style.width = percent + "%";
          });

          observer.unobserve(skillsSection); // run once
        }
      });
    }, {
      threshold: 0.3
    });

    observer.observe(skillsSection);
  });
// progress-bar end