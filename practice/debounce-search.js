
const searchInput = document.querySelector("#search");
const results = document.querySelector("#results");
const productCount = document.querySelector("#product-count");

let timer;

// Sample product data
const sampleProducts = [
    {
        title: "Wireless Headphones",
        price: 120,
        thumbnail: "https://placehold.co/300x200?text=Headphones"
    },
    {
        title: "Smartphone",
        price: 450,
        thumbnail: "https://placehold.co/300x200?text=Phone"
    },
    {
        title: "Smart Watch",
        price: 90,
        thumbnail: "https://placehold.co/300x200?text=Watch"
    },
    {
        title: "Laptop",
        price: 850,
        thumbnail: "https://placehold.co/300x200?text=Laptop"
    },
    {
        title: "Gaming Keyboard",
        price: 75,
        thumbnail: "https://placehold.co/300x200?text=Keyboard"
    },
    {
        title: "Bluetooth Speaker",
        price: 60,
        thumbnail: "https://placehold.co/300x200?text=Speaker"
    }
];

// Debounced search
function searchProducts() {
    const query = searchInput.value.trim();

    clearTimeout(timer);

    if (!query) {
        results.textContent = "Start typing to discover products";
        productCount.textContent = "";
        return;
    }

    timer = setTimeout(() => {
        productCount.textContent = "";
        results.textContent = "Searching...";

        fetchProducts(query);
    }, 500);
}

// Filter and display products
function fetchProducts(query) {
    try {
        const products = sampleProducts.filter(product =>
            product.title.toLowerCase().includes(query.toLowerCase())
        );

        // Update product count
        productCount.textContent =
            `${products.length} products found`;

        // Handle no results
        if (products.length === 0) {
            results.textContent = "No products found.";
            return;
        }

        // Generate product cards
        let html = "";

        for (let i = 0; i < products.length; i++) {
            html += `
                <article class="product-card">

                    <img
                        src="${products[i].thumbnail}"
                        alt="${products[i].title}"
                    >

                    <h3>${products[i].title}</h3>

                    <p>$${products[i].price}</p>

                </article>
            `;
        }

        results.innerHTML = html;

    } catch (error) {
        console.error("Search error:", error);

        productCount.textContent = "";
        results.textContent =
            "Unable to load products. Please try again.";
    }
}

// Listen for user input
searchInput.addEventListener("input", searchProducts);
