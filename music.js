
// Modal script
function openModal() {
  document.getElementById("myModal").style.display = "block";
}

function closeModal() {
  document.getElementById("myModal").style.display = "none";
}

var slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("demo");
  var captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace("active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += "active";
  captionText.innerHTML = dots[slideIndex-1].alt;
}
// Keydown inputs
window.addEventListener("keydown", function(e) {
        if(e.keyCode === 39) { 
            plusSlides(1); // modal will go forward a slide when user press Arrow Right key 
        }else if(e.keyCode === 37) {
            plusSlides(-1); // modal will go back a slide when user press Arrow Left key
        }else if(e.keyCode === 27) {
            closeModal(); // modal will be closed when user press Escape key
        }else if(e.keyCode === 13) {
            openModal(); // modal will be open when user press Enter key
        }
    });