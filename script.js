const texts = ["Frontend Dev", "React JS Dev", "Python Dev", "WordPress"];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";
const typingElement = document.getElementById("typing");

(function type() {
  if (count === texts.length) {
    count = 0; // loop back
  }
  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  typingElement.textContent = letter;
  if (letter.length === currentText.length) {
    // pause, then delete
    setTimeout(() => {
      (function erase() {
        letter = currentText.slice(0, --index);
        typingElement.textContent = letter;
        if (letter.length > 0) {
          setTimeout(erase, 50);
        } else {
          count++;
          setTimeout(type, 200);
        }
      })();
    }, 1000);
  } else {
    setTimeout(type, 200);
  }
})();

document.getElementById("copyEmailBtn").addEventListener("click", function () {
  const email = "zimaltajwer@gmail.com";
  navigator.clipboard.writeText(email).then(() => {
    document.getElementById("copyEmailBtn").innerText = "✔ Copied!";
    setTimeout(() => {
      document.getElementById("copyEmailBtn").innerText = "📩 Copy my email";
    }, 2000);
  });
});

const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 12;
    const rotateX = (y / rect.height - 0.5) * -12;

    card.style.transform = `
      perspective(900px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.01)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
  });
});

const fullText =
  "I am Zimal Tajwer, a 6th-grade student deeply passionate about the world of technology and software development. I work professionally as a Frontend Developer, React.js Developer, Python Developer, and WordPress Developer. I have also completed development experience in Flutter, Dart, PHP, and MySQL. I actively explore UI/UX, modern web design trends, database management, and scalable application development. I’ve worked with frameworks like Bootstrap and Tailwind CSS, and I continue to expand my knowledge every day, building real projects and strengthening my multi-stack skill set.";

const mobileText =
  "I’m Zimal, a 6th-grade tech learner and developer experienced in web and app development using HTML, Css, Js, React.js, Python, WordPress, Flutter, Dart, Php, Laravel, Mysql and modern frameworks.";

function updateBannerText() {
  if (window.innerWidth < 768) {
    document.querySelector(".banner-text").innerHTML = mobileText;
  } else {
    document.querySelector(".banner-text").innerHTML = fullText;
  }
}

updateBannerText();
window.addEventListener("resize", updateBannerText);



const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  sidebar.classList.toggle("show"); // slide the sidebar in/out
});
