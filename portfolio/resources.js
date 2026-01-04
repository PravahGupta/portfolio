// function f(k) {
// 	if(Math.abs(k) > .5)
// 		scrollTo(0, .5*(k - Math.sign(k) + 1)*(document.documentElement.offsetHeight - window.innerHeight))
// }

// f(-1);

// addEventListener('scroll', e => f(+getComputedStyle(document.body).getPropertyValue('--k')))

const scene = document.querySelector('.scene');

scene.addEventListener('scroll', () => {
  const maxScroll = scene.scrollHeight - scene.clientHeight;

  if (scene.scrollTop < 0) scene.scrollTop = 0;
  if (scene.scrollTop > maxScroll) scene.scrollTop = maxScroll;
});
