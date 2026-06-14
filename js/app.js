const booksContainer = document.getElementById("books-container");

function displayBooks() {

    let bookHTML = "";

    books.forEach((book) => {
        console.log(book);

        bookHTML += `

        <div class="book-card fade-in">

            <img
                src="${book.image}"
                alt="${book.title}"
                class="book-image"
            >

            <div class="book-content">

                <span class="text-green-400 text-sm">
                    ${book.category}
                </span>

                <h3 class="text-2xl font-bold mt-2 mb-3">
                    ${book.title}
                </h3>

                <p class="text-slate-300 mb-4">
                    ${book.description}
                </p>

                <div class="mb-4">

                    <p class="old-price">
                        Original Price ₹${book.originalPrice}
                    </p>

                    <p class="offer-price">
                        Limited time deal ₹${book.offerPrice}
                    </p>

                </div>

                <div class="flex flex-col gap-3">

                    <button
                    
                        onclick="showPreview(
                           '${book.title}',
                           '${book.description}',
                           '${book.image}',
                           '${book.sample1}',
                           '${book.sample2}',
                           '${book.sample3}'
                           )"
                        class="btn-outline"
                    >
                        Preview Book
                    </button>

                    <a
                        href="https://wa.me/919424865845?text=${book.whatsappMessage}"
                        target="_blank"
                        class="btn-primary text-center"
                    >
                        Buy On WhatsApp
                    </a>

                </div>

            </div>

        </div>

        `;
    });

    booksContainer.innerHTML = bookHTML;
}

displayBooks();

function showPreview(title, description, image, sample1, sample2, sample3) {
    
    const modal = document.getElementById("previewModal");

    document.getElementById("modalTitle").innerText = title;

    document.getElementById("modalDescription").innerText = description;

    document.getElementById("modalImage").src = image;
    document.getElementById("sample1").src = sample1;
    document.getElementById("sample2").src = sample2;
    document.getElementById("sample3").src = sample3;

    modal.classList.remove("hidden");
}

function closePreview() {

    document
        .getElementById("previewModal")
        .classList.add("hidden");
}

function filterBooks(category) {

    let filteredBooks = books;

    if (category !== "all") {
        filteredBooks = books.filter(
            book => book.category === category
        );
    }

    let bookHTML = "";

    filteredBooks.forEach((book) => {
          console.log(book);
        bookHTML += `

        <div class="book-card fade-in">

            <img
                src="${book.image}"
                alt="${book.title}"
                class="book-image">

            <div class="book-content">

                <span class="text-green-400 text-sm">
                    ${book.category}
                </span>

                <h3 class="text-2xl font-bold mt-2 mb-3">
                    ${book.title}
                </h3>

                <p class="text-slate-300 mb-4">
                    ${book.description}
                </p>

                <div class="mb-4">

                    <p class="old-price">
                        ₹${book.originalPrice}
                    </p>

                    <p class="offer-price">
                        ₹${book.offerPrice}
                    </p>
                
                </div>

                <div class="flex flex-col gap-3">

                    <button
                       onclick="showPreview(
                           '${book.title}',
                          '${book.description}',
                          '${book.image}',
                          '${book.sample1}',
                          '${book.sample2}',
                          '${book.sample3}'
                        )"

                        class="btn-outline">

                        Preview Book

                    </button>

                    <a
                        href="https://wa.me/919424865845?text=${book.whatsappMessage}"
                        target="_blank"
                        class="btn-primary text-center">

                        Buy On WhatsApp

                    </a>

                </div>

            </div>

        </div>

        `;
    });

    booksContainer.innerHTML = bookHTML;
}
function animateCounter(id, target) {

    let count = 0;

    const element = document.getElementById(id);

    const interval = setInterval(() => {

        count += Math.ceil(target / 50);

        if (count >= target) {

            count = target;

            clearInterval(interval);

        }

        element.innerText = count + "+";

    }, 30);
}

animateCounter("readerCount", 500);

animateCounter("bookCount", 20 );

animateCounter("categoryCount", 4);

const menuToggle =
document.getElementById("menu-toggle");

const mobileMenu =
document.getElementById("mobile-menu");

if(menuToggle){

    menuToggle.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

    });
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});
}
