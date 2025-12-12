// Modal Elements
const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const closeLogin = document.getElementById('close-login');
const closeSignup = document.getElementById('close-signup');

// Open Login Modal
loginBtn.addEventListener('click', () => {
    loginModal.style.display = 'flex';
});

// Open Signup Modal
signupBtn.addEventListener('click', () => {
    signupModal.style.display = 'flex';
});

// Close Login Modal
closeLogin.addEventListener('click', () => {
    loginModal.style.display = 'none';
});

// Close Signup Modal
closeSignup.addEventListener('click', () => {
    signupModal.style.display = 'none';
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.style.display = 'none';
    if (e.target === signupModal) signupModal.style.display = 'none';
});

// Handle Login Form Submission
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login Successful');
    loginModal.style.display = 'none';
});

// Handle Signup Form Submission
document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Signup Successful');
    signupModal.style.display = 'none';
});


// TMDB API Configurations
const API_URL = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=3fd2be6f0c70a2a598f084ddfb75487c';
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280';
const SEARCH_API = 'https://api.themoviedb.org/3/search/movie?api_key=3fd2be6f0c70a2a598f084ddfb75487c&query=';
const mainContent = document.getElementById('main-content');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

// Fetch Movies from API
async function fetchMovies(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        const data = await response.json();
        displayMovies(data.results); // Display movies on the page
    } catch (error) {
        console.error('Failed to fetch movies:', error);
        mainContent.innerHTML = '<p style="color: red;">Failed to load movies. Please try again later.</p>';
    }
}

// Display Movies
function displayMovies(movies) {
    mainContent.innerHTML = ''; // Clear previous content
    movies.forEach(movie => {
        const { title, poster_path, vote_average } = movie;
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        movieCard.innerHTML = `
            <img src="${IMG_PATH + poster_path}" alt="${title}">
            <h3>${title}</h3>
            <span>Rating: ${vote_average}</span>
        `;
        mainContent.appendChild(movieCard); // Add movie card to the page
    });
}

// Event: Search Movies
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        fetchMovies(SEARCH_API + searchTerm); // Fetch search results
        searchInput.value = ''; // Clear search input
    }
});

// Initial Fetch: Popular Movies
fetchMovies(API_URL);
