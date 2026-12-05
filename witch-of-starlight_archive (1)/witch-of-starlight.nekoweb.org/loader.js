//loader
var load;
function loader() {
load = setTimeout(showPage, 500);}
function showPage() {
	var s = document.getElementById("loader").style;
s.opacity = 1;
(function fade() {
  (s.opacity -= 0.1) < 0 ? (s.display = "none") : setTimeout(fade, 50);
})();
  document.getElementById("loaderdiv").style.display = "block";
}