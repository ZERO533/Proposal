if (typeof gsap === "undefined" || typeof ScrollTrigger ===
"undefined") {
    throw new Error("GSAP or ScrollTrigger not loaded");
  }

  gsap.registerPlugin(ScrollTrigger);

  Shery.mouseFollower();
  Shery.makeMagnet(".magnet");

  Shery.hoverWithMediaCircle("#headings h1", {
    images: [
      "./image/insta1.jpeg",
      "./image/insta1.jpeg",
      "./image/insta1.jpeg"
    ]
  });

let sections = gsap.utils.toArray(".fleftlm");
let leftTrack = document.querySelector(".fleft-track");
let sectionCount = sections.length - 1;

function getSectionHeight() {
  return sections[0]?.offsetHeight || 0;
}

function getScrollDistance() {
  return getSectionHeight() * sectionCount;
}

gsap.to(leftTrack, {
  y: () => -getScrollDistance(),
  ease: "none",
  scrollTrigger: {
    trigger: "#fimage",
    pin: true,
    start: "top top",
    end: () => `+=${getScrollDistance()}`,
    scrub: 1,
    invalidateOnRefresh: true,
  },
});

Shery.imageEffect(".frightimg", {
  style: 5,
  config: {onMouse:{value:1}},


  slideStyle: (setScroll) => {
    ScrollTrigger.create({
      trigger: "#fimage",
      start: "top top",
      end: () => `+=${getScrollDistance()}`,
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setScroll(self.progress * sectionCount);
      }
    });

  }

});
