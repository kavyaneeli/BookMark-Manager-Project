//part-1
const DEFAULT_SETTINGS = Object.freeze({
    storageKey : "bookmarkData",
    categories: ["Work","study","Entertainment"],
    defultCategory: "work"
});

const form = document.getElementById("bookmarkForm");
const bookmarkList = document.getElementById("bookmarkList");

let bookmarks = [];

function addBookMark(e){
    e.preventdefault();


const title = document.getElementById("websiteTitle").value;
const url = document.getElementById("websiteurl").value;
const category = document.getElementById("category").value;

const newBookmark = {
    id: Date.now(),
    title: title,
    url: url,
    category: category
};

bookmarks.push(newBookmark);

saveBookmarks();
renderBookmarks();

form.reset();
};

function renderBookmarks(){
    bookmarksList.innerHTML = "";
    if(bookmarks.length === 0){
        bookmarksList.innerHTML = "<div>Nobookmarks found.</div>";
        return;
    }
    bookmarkd.forEach((bookmark)=> {

        const item = document.createElement("div");
        item.className = "bookmark-item";

        item.innerHTML = `<div>
        <h3>${bookmark.title}</h3>
        
        <a href=${bookmark.url}"
        target="_blank"
        class="bookmark-link">
        Visit Website
        </a>
        
        <div class="bookmark-category">${bookmark.category}</div>
        </div>
        <button class="delete-btn"
        data-id="${bookmark.id}">
        Delete
        </button>`;
const deleteBtn = item.querySelector(".delete-btn");
deleteBtn.addEventListener("click", () => {
    deleteBookmark(bookmark.id);
});
        bookmarksList.appendChild(item);
    });
}


//part-2
let currentFilter = "All";

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });
    
    button.classList.add("active");
    currentFilter = button.dataset.category;
    renderBookmarks();
    });
});

function filterBookmarks(categoryFilter){
    if(categoryFilter === "All"){
        return bookmarks;
    }
    return bookmarks.filter((bookmark) =>{
        return bookmark.category === categoryFilter;
    });
}

function deleteBookmark(id){
    bookmarks= bookmarks.filter((bookmark) => {

    });
    saveBookmarks();
    renderBookmarks();
}

//part-3
function saveBookmarks(){
    localStorage.setItem(DEFAULT_SETTINGS.storageKey, JSON.stringify(bookmarks));
}

function loadBookmarks(){
    const storedBookmarks = localStorage.getItem(DEFAULT_SETTINGS.storageKey);
    if(storedBookmarks){
        bookmarks = JSON.parse(storedBookmarks);
    }
}