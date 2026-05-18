if (typeof gsap === "undefined" || typeof ScrollTrigger ===
"undefined") {
    throw new Error("GSAP or ScrollTrigger not loaded");
  }

  gsap.registerPlugin(ScrollTrigger);

  Shery.mouseFollower();
  Shery.makeMagnet(".magnet, #btnn");
  //Shery.makeMagnet("#btnn");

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
let media = gsap.matchMedia();
let mobileTriggers = [];

function getSectionHeight() {
  return sections[0]?.offsetHeight || 0;
}

function getScrollDistance() {
  return getSectionHeight() * sectionCount;
}

function clearMobileTriggers() {
  mobileTriggers.forEach((trigger) => trigger.kill());
  mobileTriggers = [];
}

function setupMobileScroll(setScroll) {
  clearMobileTriggers();
  setScroll(0);

  sections.forEach((section, index) => {
    mobileTriggers.push(
      ScrollTrigger.create({
        trigger: section,
        start: "top 70%",
        end: "bottom 35%",
        onEnter: () => setScroll(index),
        onEnterBack: () => setScroll(index),
      })
    );
  });
}

Shery.imageEffect(".frightimg", {
  style: 5,
  config: {onMouse:{value:1}},


  slideStyle: (setScroll) => {
    media.add("(min-width: 769px)", () => {
      clearMobileTriggers();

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
    });

    media.add("(max-width: 768px)", () => {
      setupMobileScroll(setScroll);

      return () => {
        clearMobileTriggers();
      };
    });
  }

});
