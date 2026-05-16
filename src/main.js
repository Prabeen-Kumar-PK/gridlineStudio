import "./style.css";

import "locomotive-scroll/dist/locomotive-scroll.css";
import LocomotiveScroll from "locomotive-scroll";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const smoothScroll = new LocomotiveScroll({
  lenisOptions: {
    lerp: 0.08,
    smoothWheel: true,
    syncTouch: true,
    wheelMultiplier: 1,
  },
  scrollCallback: () => {
    ScrollTrigger.update();
  },
});

let cursor = document.querySelector(".cursor");
let page5 = document.querySelector(".page5");
let page5Boxes = document.querySelectorAll(".page5 .box");
const moveCursorX = gsap.quickTo(".cursor", "x", {
  duration: 0.25,
  ease: "power3.out",
});
const moveCursorY = gsap.quickTo(".cursor", "y", {
  duration: 0.25,
  ease: "power3.out",
});

document.addEventListener("mousemove", (dets) => {
  if (!cursor) return;

  moveCursorX(dets.clientX + 20);
  moveCursorY(dets.clientY + 20);
});

function expandCursorCard() {
  if (!cursor) return;

  if (window.innerWidth <= 768 ){
    gsap.to(cursor, {
      width: "12rem",
      height: "10rem",
      borderRadius: "20px",
      backgroundColor: "transparent",
      duration: 0.4,
      ease: "power3.out",
    });
  } else {
    gsap.to(cursor, {
      width: "20rem",
      height: "30rem",
      borderRadius: "20px",
      backgroundColor: "transparent",
      duration: 0.4,
      ease: "power3.out",
    });
  }
}

function resetCursorCard() {
  if (!cursor) return;

  gsap.to(cursor, {
    width: "3rem",
    height: "3rem",
    borderRadius: "50%",
    backgroundColor: "#fbfbfb",
    duration: 0.35,
    ease: "power3.out",
    onComplete: () => {
      cursor.style.backgroundImage = "none";
    },
  });
}

page5Boxes.forEach((box) => {
  box.addEventListener("mouseenter", () => {
    const image = box.dataset.image;

    if (!cursor) return;

    cursor.style.backgroundImage = `url(${image})`;
    expandCursorCard();
  });
});

if (page5) {
  page5.addEventListener("mouseleave", () => {
    resetCursorCard();
  });
}

const loadTl = gsap.timeline();

loadTl.from(".page1 h1", {
  x: -220,
  opacity: 0,
  duration: 1.1,
  ease: "power3.out",
});

loadTl.from(
  ".page1 h2",
  {
    x: 220,
    opacity: 0,
    duration: 1.1,
    ease: "power3.out",
  },
  "-=0.6",
);

function setLightTheme() {
  gsap.to(" .page2, .page3", {
    backgroundColor: "#ffffff",
    duration: 0.6,
    overwrite: "auto",
  });

  gsap.to(".page2 h1, .page2-left h2, .page2-right p, .page3 h1", {
    color: "#111111",
    duration: 0.6,
    overwrite: "auto",
  });

  gsap.to(".page2", {
    borderBottomColor: "#111111",
    duration: 0.6,
    overwrite: "auto",
  });

  gsap.to(".page2-right button", {
    backgroundColor: "#111111",
    color: "#ffffff",
    duration: 0.6,
    overwrite: "auto",
  });
}

function setDarkTheme() {
  gsap.to("body, .page2, .page3", {
    backgroundColor: "#151414",
    duration: 0.6,
    overwrite: "auto",
  });

  gsap.to(".page2 h1, .page2-left h2, .page2-right p, .page3 h1", {
    color: "#ffffff",
    duration: 0.6,
    overwrite: "auto",
  });

  gsap.to(".page2", {
    borderBottomColor: "#ffffff",
    duration: 0.6,
    overwrite: "auto",
  });

  gsap.to(".page2-right button", {
    backgroundColor: "#fcf1fc",
    color: "#111111",
    duration: 0.6,
    overwrite: "auto",
  });
}

[".page2", ".page3"].forEach((section) => {
  ScrollTrigger.create({
    trigger: section,
    start: "top 55%",
    onEnter: setLightTheme,
    onEnterBack: setLightTheme,
  });
});

ScrollTrigger.create({
  trigger: ".page4",
  start: "top 55%",
  onEnter: setDarkTheme,
  onEnterBack: setDarkTheme,
});

ScrollTrigger.create({
  trigger: ".page1",
  start: "top top",
  end: "bottom 45%",
  onEnter: setDarkTheme,
  onEnterBack: setDarkTheme,
});

ScrollTrigger.addEventListener("refresh", () => {
  smoothScroll.resize();
});

window.addEventListener("resize", () => {
  smoothScroll.resize();
});

const footerTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".footer",
    start: "top 78%",
  },
});

footerTl.from(".footer-top > *", {
  y: 80,
  opacity: 0,
  duration: 0.9,
  stagger: 0.12,
  ease: "power3.out",
});

footerTl.from(
  ".footer-col",
  {
    y: 70,
    opacity: 0,
    duration: 0.8,
    stagger: 0.14,
    ease: "power3.out",
  },
  "-=0.45",
);

footerTl.from(
  ".footer-bottom span",
  {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out",
  },
  "-=0.35",
);

gsap.to(".footer-glow-left", {
  x: 50,
  y: 35,
  duration: 5,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

gsap.to(".footer-glow-right", {
  x: -40,
  y: -30,
  duration: 6,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

ScrollTrigger.refresh();
