const menu = document.querySelector(".header .menu");
const links = document.querySelector(".header .links");
const skillsContent = document.querySelector(".skills .skills-content");
const skillsSpans = document.querySelectorAll(".skills .skill-progress span");
const galleryImgs = document.querySelectorAll(".gallery .img img");
menu.addEventListener("click", (e) => {
  e.stopPropagation();
  links.classList.toggle("open");
  menu.classList.toggle("open");
});
const linksAnc = document.querySelectorAll(".header .links a");
linksAnc.forEach((link) => {
  link.addEventListener("click", (e) => {
    document.querySelector(e.target.dataset.section).scrollIntoView({
      behavior: "smooth",
    });
  });
});
window.addEventListener("click", (e) => {
  if (e.target !== menu && e.target !== links) {
    if (links.classList.contains("open")) {
      links.classList.remove("open");
      menu.classList.remove("open");
    }
  }
});
window.addEventListener("scroll", () => {
  if (window.scrollY > skillsContent.offsetTop - window.innerHeight + 30) {
    skillsSpans.forEach((span) => {
      span.style.width = span.dataset.prog;
    });
  }
});
links.addEventListener("click", (e) => {
  e.stopPropagation();
});
const settingsSec = document.querySelector(".settings-sec");
const settingsIcon = document.querySelector(".settings");
const settingsCloseIcon = document.querySelector(".settings-sec .close");

settingsIcon.addEventListener("click", () => {
  settingsSec.classList.add("open");
});
settingsCloseIcon.addEventListener("click", () => {
  settingsSec.classList.remove("open");
});
galleryImgs.forEach((img) => {
  img.addEventListener("click", (e) => {
    const overlay = document.createElement("div");
    overlay.className = "overlay";
    const container = document.createElement("div");
    container.className = "box";
    const imageDiv = document.createElement("div");
    imageDiv.className = "img";
    const image = document.createElement("img");
    image.src = img.src;
    if (img.alt) {
      const heading = document.createElement("h3");
      heading.appendChild(document.createTextNode(img.alt));
      container.appendChild(heading);
    }
    const close = document.createElement("button");
    close.className = "close-popup";
    close.appendChild(document.createTextNode("X"));
    imageDiv.appendChild(image);
    container.appendChild(imageDiv);
    container.appendChild(close);
    overlay.appendChild(container);
    document.body.appendChild(overlay);
  });
});
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("close-popup")) {
    e.target.parentElement.parentElement.remove();
  }
});
const form = document.forms[0];
form.addEventListener("click", (e) => {
  e.preventDefault();
});
const sections = document.querySelectorAll("main section");
const bulletsContainer = document.createElement("div");
bulletsContainer.className = "bullets-container";
sections.forEach((section) => {
  let bulletDiv = document.createElement("div");
  bulletDiv.className = "con";
  let bullet = document.createElement("span");
  bullet.className = "bullet";
  bullet.setAttribute("data-sec", `.${section.getAttribute("class")}`);
  const info = document.createElement("span");
  info.appendChild(document.createTextNode(section.getAttribute("class")));
  info.className = "info";
  bulletDiv.appendChild(bullet);
  bulletDiv.appendChild(info);
  bulletsContainer.appendChild(bulletDiv);
  document.body.appendChild(bulletsContainer);
  bullet.addEventListener("click", (e) => {
    document.querySelector(e.target.dataset.sec).scrollIntoView({
      behavior: "smooth",
    });
  });
});
function rmActive(e) {
  e.target.parentElement.parentElement
    .querySelectorAll(".active")
    .forEach((el) => {
      el.classList.remove("active");
    });
  e.target.classList.add("active");
}
function putActive(els) {
  els.forEach((el, index) => {
    el.classList.remove("active");
    if (index === 0) {
      el.classList.add("active");
    }
  });
}
const bulletsCtrl = document.querySelectorAll(
  ".settings-sec .option-bullets button",
);
const optionalBullets = window.localStorage.getItem("option-bullets");
if (optionalBullets) {
  if (optionalBullets === "yes") {
    document
      .querySelector(".settings-sec .option-bullets .yes")
      .classList.add("active");
  } else {
    document
      .querySelector(".settings-sec .option-bullets .no")
      .classList.add("active");
    bulletsContainer.style.display = "none";
  }
} else putActive(bulletsCtrl);
bulletsCtrl.forEach((button) => {
  button.addEventListener("click", (e) => {
    rmActive(e);
    if (button.dataset.bullets === "yes") {
      bulletsContainer.style.display = "flex";
    } else {
      bulletsContainer.style.display = "none";
    }
    window.localStorage.setItem("option-bullets", e.target.dataset.bullets);
  });
});
const aboutImg = document.querySelector(".about-us .img img");
const devFeat = document.querySelector(".features .feat:first-child img");
const marketFeat = document.querySelector(".features .feat:nth-child(2) img");
const hostFeat = document.querySelector(".features .feat:nth-child(3) img");
const mobFeat = document.querySelector(".features .feat:nth-child(4) img");
const serversFeat = document.querySelector(".features .feat:nth-child(5) img");
const seoFeat = document.querySelector(".features .feat:last-child img");
const spanColors = document.querySelectorAll(".option-color .spans span");
const optionalColor = window.localStorage.getItem("option-color");
if (optionalColor) {
  document.documentElement.style.setProperty("--main-color", optionalColor);
  document
    .querySelector(`.option-color .spans span[data-color= "${optionalColor}"]`)
    .classList.add("active");
} else {
  putActive(spanColors);
}
spanColors.forEach((span, index) => {
  span.addEventListener("click", (e) => {
    rmActive(e);
    document.documentElement.style.setProperty(
      "--main-color",
      e.target.dataset.color,
    );
    window.localStorage.setItem("option-color", e.target.dataset.color);
  });
});
const body = document.body;
const fontButtons = document.querySelectorAll(".option-font .buttons button");
fontOption = window.localStorage.getItem("option-font");
if (fontOption) {
  body.style.fontFamily = fontOption;
  document
    .querySelector(`button[data-font= "${fontOption}"]`)
    .classList.add("active");
} else {
  putActive(fontButtons);
}
fontButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    rmActive(e);
    body.style.fontFamily = button.dataset.font;
    window.localStorage.setItem("option-font", button.dataset.font);
  });
});
const landingSec = document.querySelector(".landing");
const landingImg = document.querySelector(".landing img");
let counter;
function timer() {
let start = 1;
counter = setInterval(() => {
  landingSec.style.backgroundImage = `url("./imgs/bg-${start}.webp")`;
  if (start === 11) {
    start = 0;
  }
  start++; ;
}, 4000);
}
timer();
const bgButtons = document.querySelectorAll(
  ".option-background .buttons button",
);
const imgsContainer = document.querySelector(".option-background .imgs");
const imgsOptions = document.querySelectorAll(".option-background .imgs img");
const imgOption = window.localStorage.getItem("option-background");
if (imgOption) {
  if (imgOption === "yes") {
    imgsContainer.style.display = "none";
    document
      .querySelector(".option-background .buttons .yes")
      .classList.add("active");
  } else if (imgOption === "no") {
    clearInterval(counter);
    imgsContainer.style.display = "none";
    landingSec.style.backgroundImage = `url("./imgs/bg-1.webp")`;
    document
      .querySelector(".option-background .buttons .no")
      .classList.add("active");
  } else {
    clearInterval(counter);
    document
      .querySelector(".option-background .buttons .custom")
      .classList.add("active");
    let imgLocal = window.localStorage.getItem("img-option");
    landingSec.style.backgroundImage = `url("${imgLocal}")`;
    document
      .querySelector(`.option-background .imgs img[data-src="${imgLocal}"]`)
      .parentElement.classList.add("active");
  }
} else {
  putActive(bgButtons);
  imgsContainer.style.display = "none";
}
bgButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    rmActive(e);
    clearInterval(counter);
    if (button.dataset.bg === "yes") {
      imgRmActive(e);
      timer();
      imgsContainer.style.display = "none";
    } else if (button.dataset.bg === "no") {
      imgRmActive(e);
      landingSec.style.backgroundImage = `url("./imgs/bg-1.webp")`;
      imgsContainer.style.display = "none";
    } else {
      imgsContainer.style.display = "flex";
    }
    window.localStorage.setItem("option-background", button.dataset.bg);
    e.target.classList.add("active");
  });
});
imgsOptions.forEach((img) => {
  img.addEventListener("click", (e) => {
    imgRmActive(e);
    e.target.parentElement.classList.add("active");
    window.localStorage.setItem("img-option", e.target.dataset.src);
    landingSec.style.backgroundImage = `url("${e.target.dataset.src}")`;
  });
});
function imgRmActive(e) {
  e.target.parentElement.parentElement
    .querySelectorAll(".active")
    .forEach((img) => {
      img.classList.remove("active");
    });
}
let resetButton = document.querySelector(".settings-sec .option-reset button");
resetButton.addEventListener("click", (e) => {
  window.localStorage.clear();
  window.location.reload();
});
