const movies = [
  {
    id: 1,
    title: "Nollywood Blockbuster Spotlight",
    year: 2026,
    category: "Nollywood",
    badge: "Free on YouTube",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80",
    trailerId: "dQw4w9WgXcQ",
    review: "A gripping Nigerian drama packed with tension, family secrets, and standout performances. Streaming legally in full HD on official studio YouTube channels.",
    watchLinks: [
      { label: "Watch Full Movie on YouTube", url: "https://www.youtube.com" }
    ]
  },
  {
    id: 2,
    title: "Pan-African Cinema Showcase",
    year: 2025,
    category: "African Cinema",
    badge: "Official Stream",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=500&q=80",
    trailerId: "dQw4w9WgXcQ",
    review: "From Accra to Nairobi and Johannesburg, this acclaimed African thriller explores ambition and survival across vibrant cityscapes.",
    watchLinks: [
      { label: "Stream on Prime Video", url: "https://www.primevideo.com" },
      { label: "Watch Trailer on YouTube", url: "https://www.youtube.com" }
    ]
  },
  {
    id: 3,
    title: "Hollywood Action Feature",
    year: 2026,
    category: "Hollywood",
    badge: "Where to Stream",
    poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=500&q=80",
    trailerId: "dQw4w9WgXcQ",
    review: "High-stakes espionage and relentless action choreography make this one of the biggest theatrical-to-streaming releases of the season.",
    watchLinks: [
      { label: "Rent / Buy on YouTube Movies", url: "https://www.youtube.com/movies" }
    ]
  },
  {
    id: 4,
    title: "Bollywood Masala Thriller",
    year: 2025,
    category: "Bollywood",
    badge: "Subtitled HD",
    poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=500&q=80",
    trailerId: "dQw4w9WgXcQ",
    review: "Fast-paced Hindi crime drama with unforgettable music, sharp plot twists, and English subtitles available on official streaming platforms.",
    watchLinks: [
      { label: "Watch on Netflix", url: "https://www.netflix.com" }
    ]
  },
  {
    id: 5,
    title: "Night of the Living Dead (1968)",
    year: 1968,
    category: "Free Download",
    badge: "100% Legal Download",
    poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Night_of_the_Living_Dead_%281968%29_theatrical_poster.jpg/440px-Night_of_the_Living_Dead_%281968%29_theatrical_poster.jpg",
    trailerId: "H91BxkiuiaE",
    review: "George A. Romero's landmark horror classic is in the public domain, meaning anyone can stream or download the full MP4 file completely free and legally.",
    watchLinks: [
      { label: "Download MP4 (Internet Archive)", url: "https://archive.org/details/night_of_the_living_dead" }
    ]
  }
];

const grid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");

function renderMovies(list) {
  grid.innerHTML = list.map(m => `
    <div class="card" onclick="openModal(${m.id})">
      <img src="${m.poster}" alt="${m.title}" loading="lazy" />
      <div class="card-info">
        <span class="badge">${m.badge}</span>
        <div class="card-title">${m.title}</div>
        <div class="card-meta">${m.year} • ${m.category}</div>
      </div>
    </div>
  `).join("");
}

function openModal(id) {
  const m = movies.find(item => item.id === id);
  if (!m) return;
  modalBody.innerHTML = `
    <h2>${m.title} (${m.year})</h2>
    <span class="badge">${m.badge}</span>
    <div class="video-wrap">
      <iframe src="https://www.youtube.com/embed/${m.trailerId}" frameborder="0" allowfullscreen></iframe>
    </div>
    <p style="color:#cbd5e1; margin-bottom:0.8rem;"><strong>JenoPlug Review:</strong> ${m.review}</p>
    <div>
      ${m.watchLinks.map(link => `<a class="watch-btn" href="${link.url}" target="_blank" rel="noopener">${link.label}</a>`).join("")}
    </div>
  `;
  modal.style.display = "flex";
}

document.getElementById("closeModal").onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

searchInput.addEventListener("input", e => {
  const term = e.target.value.toLowerCase();
  renderMovies(movies.filter(m => m.title.toLowerCase().includes(term) || m.category.toLowerCase().includes(term)));
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.category;
    renderMovies(cat === "All" ? movies : movies.filter(m => m.category === cat));
  });
});

renderMovies(movies);

