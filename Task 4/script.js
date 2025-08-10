const POSTS_PER_PAGE = 6;


const posts = [
  { id:1, title:"Understanding JavaScript Closures", category:"Tech", date:"2025-07-22",
    img:"https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
    desc:"A short, clear explanation of closures and how to use them." },
  { id:2, title:"My Weekend in the Himalayas", category:"Travel", date:"2025-06-12",
    img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop",
    desc:"A photo journal of steep trails, hot chai and blue skies." },
  { id:3, title:"Top 10 VSCode Extensions", category:"Tech", date:"2025-05-05",
    img:"https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    desc:"Extensions that boost your productivity and coding joy." },
  { id:4, title:"Street Food Finds: Lahore", category:"Food", date:"2025-04-12",
    img:"https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    desc:"Where to get the best gol gappay and parathay in town." },
  { id:5, title:"Deploying Static Sites", category:"Tech", date:"2025-03-18",
    img:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    desc:"Quick guide to deploy a static site using free hosting." },
  { id:6, title:"A Foodie's Guide to Istanbul", category:"Travel", date:"2025-02-08",
    img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    desc:"Markets, kebabs and sweet surprises by the Bosphorus." },
  { id:7, title:"Healthy Midday Meals", category:"Food", date:"2025-01-25",
    img:"https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=1200&auto=format&fit=crop",
    desc:"Quick, nutritious recipes you can prep in 15 minutes." },
  { id:8, title:"Remote Work Tips", category:"Tech", date:"2024-12-10",
    img:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop",
    desc:"Set up an effective remote working routine that lasts." },
  { id:9, title:"Roadtrip: Coastal Drive", category:"Travel", date:"2024-11-01",
    img:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
    desc:"Sunsets, pit-stops and the best roadside cafes." },
  { id:10, title:"Baking Simple Bread", category:"Food", date:"2024-10-05",
    img:"https://images.unsplash.com/photo-1548946526-f69e2424cf45?q=80&w=1200&auto=format&fit=crop",
    desc:"A beginner-friendly bread recipe for every kitchen." }
];


let currentCategory = 'All';
let searchTerm = '';
let currentPage = 1;


const postsGrid = document.getElementById ('postsGrid');
const noResults = document.getElementById('noResults');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageIndicator = document.getElementById('pageIndicator');
const catButtons = Array.from(document.querySelectorAll('.cat-btn'));
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');


function filteredPosts(){
  return posts.filter(p => {
    const matchesCat = (currentCategory === 'All') || (p.category === currentCategory);
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });
}


function renderPosts(){
  const filtered = filteredPosts();
  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = filtered.slice(start, start + POSTS_PER_PAGE);

  postsGrid.innerHTML = '';

  if (pagePosts.length === 0){
    noResults.hidden = false;
  } else {
    noResults.hidden = true;
    pagePosts.forEach((p, idx) => {
      const card = document.createElement('article');
      card.className = 'post-card fade';
      card.innerHTML = `
        <div class="post-media" style="background-image:url('${p.img}')"></div>
        <div class="post-body">
          <div class="post-meta">
            <span class="category-pill">${p.category}</span>
            <time datetime="${p.date}">${p.date}</time>
          </div>
          <h3 class="post-title">${p.title}</h3>
          <p class="post-desc">${p.desc}</p>
        </div>
      `;
      postsGrid.appendChild(card);

 
      requestAnimationFrame(() => {
        setTimeout(() => card.classList.add('show'), 80 * (idx + 1));
      });
    });
  }


  pageIndicator.textContent = `${currentPage} / ${totalPages}`;
  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;

  observeFade();
}


prevBtn.addEventListener('click', () => { currentPage = Math.max(1, currentPage - 1); renderPosts(); });
nextBtn.addEventListener('click', () => { currentPage = currentPage + 1; renderPosts(); });


catButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    catButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.cat;
    currentPage = 1;
    renderPosts();
  });
});

searchInput.addEventListener('input', (e) => {
  searchTerm = e.target.value.trim();
  currentPage = 1;
  renderPosts();
});
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  searchTerm = '';
  currentPage = 1;
  renderPosts();
});


let fadeObserver = null;
function observeFade(){
  const fades = document.querySelectorAll('.fade');
  if (fadeObserver) fadeObserver.disconnect();
  fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.18 });
  fades.forEach(f => fadeObserver.observe(f));
}


document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderPosts();

  window.addEventListener('load', renderPosts);
});
