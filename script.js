// FILTER PRODUK
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const emptyMessage = document.getElementById("empty-message");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

        // Mengambil kategori dari tombol yang diklik
        const selectedCategory = button.dataset.category;

        // Mengatur tombol aktif
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Menampilkan produk sesuai kategori
        let visibleProducts = 0;

        productCards.forEach((card) => {
            const productCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {
                card.hidden = false;
                visibleProducts++;
            } else {
                card.hidden = true;
            }
        });

        // Pesan jika produk tidak ditemukan
        emptyMessage.hidden = visibleProducts !== 0;
    });
});

// Menampilkan tahun secara otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();