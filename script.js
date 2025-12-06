let tl = gsap.timeline();

tl.from(".loader-text", {
    y: 50,
    opacity: 0,
    duration: 2,
})
tl.to("#loader", {
    y: "-100%",
    duration: 3,
    ease: "power4.out"
})

tl.from(".content", {
    y:50,
    opacity: 0,
    duration: 2,
    ease: "power3.out"
},"-=1.5")