const flip = document.querySelector('.flip-circle');
let state = 1;

function advanceState() {
  state = state === 3 ? 1 : state + 1;
  flip.setAttribute('data-state', state);
}

flip.addEventListener('mouseenter', advanceState);
flip.addEventListener('click', advanceState);
flip.addEventListener('focus', advanceState);

// initial state
flip.setAttribute('data-state', state);

const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});


// const sticker = document.querySelector('.edge-sticker');

// sticker.addEventListener('click', (e) => {
//   e.stopPropagation();
//   sticker.classList.toggle('open');
// });

// document.addEventListener('click', () => {
//   sticker.classList.remove('open');
// });

const radialSticker = document.querySelector('.radial-sticker');

radialSticker.addEventListener('click', (e) => {
  e.stopPropagation();
  radialSticker.classList.toggle('open');
});

document.addEventListener('click', () => {
  radialSticker.classList.remove('open');
});

const projectItems = document.querySelectorAll('.project-item');
const projectImages = document.querySelectorAll('.project-image');

projectItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    const key = item.dataset.project;

    projectItems.forEach(i => i.classList.remove('active'));
    projectImages.forEach(img => img.classList.remove('active'));

    item.classList.add('active');
    document.querySelector(`.project-image[data-project="${key}"]`)
      .classList.add('active');
  });

  // mobile / click support
  item.addEventListener('click', () => {
    item.dispatchEvent(new Event('mouseenter'));
  });
});

// Supabase client and form handling
const supabaseClient = window.supabase.createClient('https://fegikxbugiaexqvzzlnb.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZlZ2lreGJ1Z2lhZXhxdnp6bG5iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1Mzg5NzMsImV4cCI6MjA4MzExNDk3M30.6IB-PiqMqlbFoWihfLwV-SyyYbb0A9EZja26QCgzbG8');

const form = document.getElementById("contactForm");
const alertBox = document.getElementById("formAlert");

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const formData = new FormData(form);
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  const { data, error } = await supabaseClient.from('contacts').insert([{ name, email, message }]);

  if (error) {
    console.error('Error submitting form:', error);
    alert('Error submitting form. Please try again.');
  } else {
    form.reset();
    alertBox.classList.add("show");
    setTimeout(() => {
      alertBox.classList.remove("show");
    }, 5000);
  }
});
