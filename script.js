"use strict";

const books = [
  {
    id: 1,
    title: "Гаррі Поттер і філософський камінь",
    author: "Дж. К. Роулінг",
    year: 1997,
    pages: 320,
    genre: "Фантастика",
    rating: 4.9,
    hue: 262,
    description: "Одинадцятирічний Гаррі Поттер дізнається, що він чарівник, і вступає до школи Гоґвортс. Разом із друзями він розгадує таємницю філософського каменя, який охороняє могутній темний чарівник."
  },
  {
    id: 2,
    title: "Гобіт, або Туди і звідти",
    author: "Дж. Р. Р. Толкін",
    year: 1937,
    pages: 300,
    genre: "Пригоди",
    rating: 4.8,
    hue: 145,
    description: "Гобіт Більбо Торбин вирушає в несподівану подорож із тринадцятьма гномами та чарівником Ґандальфом, щоб допомогти їм відвоювати скарб, який охороняє дракон Смоґ."
  },
  {
    id: 3,
    title: "1984",
    author: "Джордж Орвелл",
    year: 1949,
    pages: 328,
    genre: "Антиутопія",
    rating: 4.7,
    hue: 210,
    description: "Вінстон Сміт живе в державі, де за кожним кроком стежить Великий Брат, а думки історію переписують щодня. Роман попереджає про небезпеку тотального контролю суспільства."
  },
  {
    id: 4,
    title: "Старий і море",
    author: "Ернест Гемінґвей",
    year: 1952,
    pages: 127,
    genre: "Класика",
    rating: 4.6,
    hue: 195,
    description: "Старий рибалка Сантьяго три дні бореться з велетенським марліном далеко в морі. Повість про наполегливість, гідність і межу людських можливостей."
  },
  {
    id: 5,
    title: "Гордість і упередження",
    author: "Джейн Остін",
    year: 1813,
    pages: 432,
    genre: "Класика",
    rating: 4.7,
    hue: 330,
    description: "Елізабет Беннет знайомиться з заможним і гордовитим містером Дарсі. Їхні стосунки — це дотепна історія про перші враження, помилки та подолання власних упереджень."
  },
  {
    id: 6,
    title: "Мартін Іден",
    author: "Джек Лондон",
    year: 1909,
    pages: 496,
    genre: "Пригоди",
    rating: 4.5,
    hue: 25,
    description: "Моряк Мартін Іден закохується в дівчину з вищого світу і вирішує стати письменником. Роман про ціну самоосвіти, успіху і розчарування в суспільстві."
  },
  {
    id: 7,
    title: "451 градус за Фаренгейтом",
    author: "Рей Бредбері",
    year: 1953,
    pages: 256,
    genre: "Антиутопія",
    rating: 4.6,
    hue: 12,
    description: "Пожежник Ґай Монтег спалює заборонені книжки, але одного дня зустрічає дівчину, яка змушує його поставити під сумнів усе його життя."
  },
  {
    id: 8,
    title: "Дюна",
    author: "Френк Герберт",
    year: 1965,
    pages: 704,
    genre: "Фантастика",
    rating: 4.8,
    hue: 35,
    description: "На пустельній планеті Арракіс, єдиному джерелі цінної пряності, розгортається боротьба великих домів. Молодий Пол Атрейдес опиняється у центрі цієї боротьби."
  }
];

const STORAGE_KEY = "books-wishlist";

const booksGrid = document.getElementById("booksGrid");
const emptyMessage = document.getElementById("emptyMessage");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const genreSelect = document.getElementById("genreSelect");
const wishlistList = document.getElementById("wishlistList");
const wishlistEmpty = document.getElementById("wishlistEmpty");
const wishlistCounter = document.getElementById("wishlistCounter");

const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalAuthor = document.getElementById("modalAuthor");
const modalDescription = document.getElementById("modalDescription");
const modalCover = document.getElementById("modalCover");
const modalMeta = document.getElementById("modalMeta");
const modalAddBtn = document.getElementById("modalAddBtn");
const modalClose = document.getElementById("modalClose");

let currentBookId = null;

function loadWishlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let wishlist = loadWishlist();

function saveWishlist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
}

function coverStyle(hue) {
  return `background: linear-gradient(135deg, hsl(${hue} 45% 32%), hsl(${(hue + 40) % 360} 50% 45%));`;
}

function renderBooks() {
  const query = searchInput.value.trim().toLowerCase();
  const genre = genreSelect.value;

  const filtered = books.filter((book) => {
    const matchesGenre = genre === "all" || book.genre === genre;
    const matchesQuery =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);
    return matchesGenre && matchesQuery;
  });

  booksGrid.innerHTML = filtered.map((book) => `
    <article class="book-card">
      <div class="book-cover" style="${coverStyle(book.hue)}">${book.title}</div>
      <div class="book-info">
        <h3>${book.title}</h3>
        <p class="book-author">${book.author}</p>
        <p class="book-genre">${book.genre} · ${book.year} · ${book.pages} стор.</p>
        <p class="book-rating">★ ${book.rating.toFixed(1)}</p>
        <div class="book-actions">
          <button class="btn" data-details="${book.id}">Детальніше</button>
          <button class="btn ${wishlist.includes(book.id) ? "btn-primary added" : "btn-primary"}" data-add="${book.id}">
            ${wishlist.includes(book.id) ? "У списку ✓" : "У список"}
          </button>
        </div>
      </div>
    </article>
  `).join("");

  emptyMessage.classList.toggle("hidden", filtered.length > 0);
  resultCount.textContent = `Знайдено книжок: ${filtered.length}`;
}

function renderWishlist() {
  const items = wishlist
    .map((id) => books.find((book) => book.id === id))
    .filter(Boolean);

  wishlistList.innerHTML = items.map((book) => `
    <li class="wishlist-item">
      <span><b>${book.title}</b> — ${book.author}</span>
      <button class="remove-btn" data-remove="${book.id}">Прибрати</button>
    </li>
  `).join("");

  wishlistEmpty.classList.toggle("hidden", items.length > 0);
  wishlistCounter.textContent = items.length;
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((item) => item !== id);
  } else {
    wishlist.push(id);
  }
  saveWishlist();
  renderBooks();
  renderWishlist();
  if (currentBookId === id) {
    updateModalButton();
  }
}

function openModal(id) {
  const book = books.find((item) => item.id === id);
  if (!book) return;

  currentBookId = id;
  modalTitle.textContent = book.title;
  modalAuthor.textContent = book.author;
  modalDescription.textContent = book.description;
  modalCover.textContent = book.title;
  modalCover.style.cssText = coverStyle(book.hue);
  modalMeta.innerHTML = `
    <div><dt>Жанр</dt><dd>${book.genre}</dd></div>
    <div><dt>Рік видання</dt><dd>${book.year}</dd></div>
    <div><dt>Сторінок</dt><dd>${book.pages}</dd></div>
    <div><dt>Рейтинг</dt><dd>★ ${book.rating.toFixed(1)}</dd></div>
  `;
  updateModalButton();
  modalOverlay.classList.remove("hidden");
}

function updateModalButton() {
  const added = wishlist.includes(currentBookId);
  modalAddBtn.textContent = added ? "Прибрати зі списку" : "У список";
  modalAddBtn.classList.toggle("added", added);
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  currentBookId = null;
}

searchInput.addEventListener("input", renderBooks);
genreSelect.addEventListener("change", renderBooks);

booksGrid.addEventListener("click", (event) => {
  const detailsBtn = event.target.closest("[data-details]");
  const addBtn = event.target.closest("[data-add]");
  if (detailsBtn) openModal(Number(detailsBtn.dataset.details));
  if (addBtn) toggleWishlist(Number(addBtn.dataset.add));
});

wishlistList.addEventListener("click", (event) => {
  const removeBtn = event.target.closest("[data-remove]");
  if (removeBtn) toggleWishlist(Number(removeBtn.dataset.remove));
});

modalAddBtn.addEventListener("click", () => {
  if (currentBookId !== null) toggleWishlist(currentBookId);
});
modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

renderBooks();
renderWishlist();
