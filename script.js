// Floating hearts
setInterval(() => {
  const heart = document.createElement("div");

  heart.innerHTML = "❤️";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";
  heart.style.fontSize = (20 + Math.random() * 30) + "px";
  heart.style.animation = "fly 5s linear forwards";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}, 300);

// Animation
const style = document.createElement("style");
style.innerHTML = `
@keyframes fly{
  0%{
    transform:translateY(0);
    opacity:1;
  }
  100%{
    transform:translateY(-120vh);
    opacity:0;
  }
}`;
document.head.appendChild(style);