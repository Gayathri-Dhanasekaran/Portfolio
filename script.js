document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal")

  function revealAll() {
    revealElements.forEach(el => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight - 60) el.classList.add("visible")
    })
  }

  function floatingPulse() {
    document.querySelectorAll(".float-shape").forEach((s, i) => {
      s.animate(
        [
          { transform: "translateY(0px)" },
          { transform: `translateY(${i % 2 ? 20 : -18}px)` }
        ],
        {
          duration: 4000 + i * 800,
          iterations: Infinity,
          direction: "alternate",
          easing: "ease-in-out"
        }
      )
    })
  }

  window.addEventListener("scroll", revealAll)
  revealAll()
  floatingPulse()

  const img = document.querySelector(".photo img")
  if (img && img.complete && img.naturalWidth > 0) {
    const placeholder = document.querySelector(".photo .placeholder")
    if (placeholder) placeholder.style.display = "none"
  }
})
