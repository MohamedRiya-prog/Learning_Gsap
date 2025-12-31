gsap.to('.card', {
  opacity: 1,
  scale: 1,
  duration: 5,
  onComplete: () => {
    gsap.to('.card', {
      y: -100,
        x: 200,
      repeat: 0,
      yoyo: true,
      duration: 1,
        rotate: -180,
        scale: 0.5,
    });
  }
});