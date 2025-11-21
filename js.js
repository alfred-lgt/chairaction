let navbar = document.querySelector(".navbar");
let menuicon = document.querySelector(".menuicon");
let x = document.querySelector(".x");
menuicon.onclick = function () {
  navbar.classList.toggle("active");
};
x.onclick = function () {
  navbar.classList.remove("active");
};
const header = document.querySelector(".main1 header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
let conteur = 0;
function cont() {
  let p = document.querySelector(".cart");
  conteur++;
  p.textContent = conteur;
}
