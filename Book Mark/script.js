// ===============================
// Step 4: Default Settings
// ===============================
const DEFAULT_SETTINGS = Object.freeze({
  storageKey: "bookmarksData",
  categories: ["Work", "Study", "Entertainment"],
  defaultCategory: "Work"
});

// ===============================
// Step 1: Setup
// ===============================
const form = document.getElementById("bookmarkForm");
const bookmarksList = document.getElementById("bookmarksList");
const filterButtons = document.querySelectorAll("[data-category]");

let bookmarks = [];
let currentFilter = "All";

// ===============================
// Step 5: Local Storage Functions
// ===============================
function saveBookmarks() {
  localStorage.setItem(
    DEFAULT_SETTINGS.storageKey,
    JSON.stringify(bookmarks)
  );
}

function loadBookmarks() {
  const storedBookmarks = localStorage.getItem(
    DEFAULT_SETTINGS.storageKey
  );

  if (storedBookmarks) {
    bookmarks = JSON.parse(storedBookmarks);
  } else {
    bookmarks = [];
  }
}

// ===============================
// Step 2: Filter Function
// ===============================
function filterBookmarks(categoryFilter) {
  if (categoryFilter === "All") {
    return bookmarks;
  }

  const filtered = [];

  for (let i = 0; i < bookmarks.length; i++) {
    if (bookmarks[i].category === categoryFilter) {
      filtered.push(bookmarks[i]);
    }
  }

  return filtered;
}

// ===============================
// Step 1a: Add Bookmark
// ===============================
function addBookMark(e) {
  e.preventDefault();

  const websiteTitle = document.getElementById("websiteTitle").value;
  const websiteUrl = document.getElementById("websiteUrl").value;
  const category =
    document.getElementById("category").value ||
    DEFAULT_SETTINGS.defaultCategory;

  const newBookmark = {
    id: Date.now(),
    title: websiteTitle,
    url: websiteUrl,
    category: category
  };

  bookmarks.push(newBookmark);

  console.log("Bookmarks:", bookmarks);

  saveBookmarks();
  renderBookmarks();
  form.reset();
}

// ===============================
// Step 1b: Render Bookmarks
// ===============================
function renderBookmarks() {
  bookmarksList.innerHTML = "";

  const filteredBookmarks = filterBookmarks(currentFilter);

  if (filteredBookmarks.length === 0) {
    bookmarksList.innerHTML = "<p>No bookmarks found.</p>";
    return;
  }

  filteredBookmarks.forEach((bookmark) => {
    const { id, title, url, category } = bookmark;

    // Create main container
    const bookmarkElement = document.createElement("div");
    bookmarkElement.classList.add("bookmark-item");

    // Create info container
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("bookmark-info");

    // Title
    const titleEl = document.createElement("h3");
    titleEl.textContent = title;

    // URL
    const linkEl = document.createElement("a");
    linkEl.href = url;
    linkEl.textContent = url;
    linkEl.target = "_blank";

    // Category
    const categoryDiv = document.createElement("div");
    categoryDiv.classList.add("bookmark-category");
    categoryDiv.textContent = category;

    // Append info
    infoDiv.appendChild(titleEl);
    infoDiv.appendChild(linkEl);
    infoDiv.appendChild(categoryDiv);

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.setAttribute("data-id", id);

    // Delete event
    deleteBtn.addEventListener("click", () => deleteBookmark(id));

    // Append everything
    bookmarkElement.appendChild(infoDiv);
    bookmarkElement.appendChild(deleteBtn);

    bookmarksList.appendChild(bookmarkElement);
  });
}

// ===============================
// Step 3: Delete Bookmark
// ===============================
function deleteBookmark(id) {
  bookmarks = bookmarks.filter((bookmark) => bookmark.id !== id);

  console.log("After Delete:", bookmarks);

  saveBookmarks();
  renderBookmarks();
}

// ===============================
// Step 2: Init Function
// ===============================
function init() {
  loadBookmarks();
  renderBookmarks();

  // Form submit
  form.addEventListener("submit", addBookMark);

  // Filter buttons
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all
      filterButtons.forEach((btn) =>
        btn.classList.remove("active")
      );

      // Add active to clicked
      button.classList.add("active");

      // Update filter
      currentFilter = button.dataset.category;

      renderBookmarks();
    });
  });
}

// ===============================
// Run after DOM loads
// ===============================
document.addEventListener("DOMContentLoaded", init);
