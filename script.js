/* ===== 1. Burger Menu ===== */
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burger.classList.toggle('active');
});

/* ===== 2. Header & Scroll Effects ===== */
const header = document.getElementById('header');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    // Header-ის ფონის შეცვლა სქროლისას
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Scroll to Top ღილაკის გამოჩენა
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== 3. Password Visibility Toggle ===== */
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '🔒';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
    }
}

/* ===== 4. Form Validation with Regex ===== */
const registrationForm = document.getElementById('registrationForm');

registrationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullname = document.getElementById('fullname');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const errorMessages = document.querySelectorAll('.error-message');

    // შეცდომების გასუფთავება
    errorMessages.forEach(msg => msg.style.display = 'none');

    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/; // მინ. 6 სიმბოლო + 1 ციფრი

    // ვალიდაციის ლოგიკა
    if (fullname.value.trim().length < 3) {
        fullname.nextElementSibling.style.display = 'block';
        isValid = false;
    }

    if (!emailRegex.test(email.value)) {
        email.nextElementSibling.style.display = 'block';
        isValid = false;
    }

    if (!passRegex.test(password.value)) {
        // რადგან პაროლს wrapper აქვს, error message-ს სხვაგვარად ვწვდებით
        password.parentElement.nextElementSibling.style.display = 'block';
        isValid = false;
    }

    if (isValid) {
        alert('რეგისტრაცია წარმატებით დასრულდა! 🎉');
        registrationForm.reset();
    }
});

/* ===== 5. Fetch Games (API with Fallback) ===== */
async function fetchGames() {
    const gamesGrid = document.getElementById('gamesGrid');

    try {
        // შენიშვნა: ბევრი API (მაგ. freetogame) ბლოკავს პირდაპირ fetch-ს ბრაუზერიდან (CORS).
        // ამიტომ ვიყენებთ "AllOrigins" პროქსის, რომ გარანტირებულად წამოვიღოთ მონაცემები.
        const proxyUrl = 'https://api.allorigins.win/get?url=';
        const apiUrl = encodeURIComponent('https://www.freetogame.com/api/games');
        
        const response = await fetch(proxyUrl + apiUrl);
        if (!response.ok) throw new Error("API Error");

        const data = await response.json();
        const games = JSON.parse(data.contents); // AllOrigins აბრუნებს string-ს contents-ში

        gamesGrid.innerHTML = '';
        games.slice(0, 6).forEach(game => {
            const div = document.createElement('div');
            div.className = 'game-card';
            div.innerHTML = `
                <img src="${game.thumbnail}" alt="${game.title}">
                <h3>${game.title}</h3>
                <p style="font-size: 0.8rem; opacity: 0.7; margin-top: 5px;">${game.genre}</p>
            `;
            gamesGrid.appendChild(div);
        });
    } catch (error) {
        console.error("Fetching failed:", error);
        gamesGrid.innerHTML = '<p style="text-align:center; width:100%">ვერ მოხერხდა თამაშების ჩატვირთვა.</p>';
    }
}

/* ===== 6. Cookies & LocalStorage Logic ===== */
function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    const banner = document.getElementById('cookie-banner');
    if (banner) banner.style.display = 'none';
}

// გვერდის ჩატვირთვისას გაშვება
window.addEventListener('DOMContentLoaded', () => {
    // 1. თამაშების წამოღება
    fetchGames();

    // 2. Cookie ბანერის შემოწმება
    if (localStorage.getItem('cookiesAccepted')) {
        const banner = document.getElementById('cookie-banner');
        if (banner) banner.style.display = 'none';
    }
});