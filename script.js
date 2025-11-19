function toggleMenu() {
    const navMenu = document.getElementById('mobile-menu');

    // Menggunakan toggle class untuk menambahkan/menghapus class 'is-open'
    // Ini jauh lebih stabil daripada memeriksa navMenu.style.display
    navMenu.classList.toggle('is-open');
    // Cek apakah menu sedang tersembunyi
    if (navMenu.style.display === "none" || navMenu.style.display === "") {
        // JIKA TERTUTUP (Klik Hamburger) -> TAMPILKAN
        navMenu.style.display = "flex"; 
    } else { 
        // JIKA TERBUKA (Klik Hamburger Lagi ATAU Klik Link Menu) -> SEMBUNYIKAN
        navMenu.style.display = "none";
    }
}


function setupScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-item');

    if (!('IntersectionObserver' in window)) {
        revealElements.forEach(el => el.classList.add('is-visible'));
        return;
    }

    // Definisikan Observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // KETIKA MASUK VIEWPORT: Tampilkan Elemen
                entry.target.classList.add('is-visible');
                
                // PENTING: JANGAN LAKUKAN observer.unobserve(entry.target); 
                // Kita ingin Observer terus memantau!
                
            } else {
                // KETIKA KELUAR DARI VIEWPORT: Sembunyikan Elemen (Siap Animasi Ulang)
                // Hapus class agar animasi terjadi lagi saat user scroll balik
                entry.target.classList.remove('is-visible'); 
            }
        });
    }, {
        // threshold: 0.1 berarti memicu saat 10% elemen terlihat
        // rootMargin: '-100px 0px -100px 0px' berarti memicu saat elemen masuk ke zona yang lebih kecil
        rootMargin: '0px', 
        threshold: 0.1 
    });

    // Mulai memantau setiap elemen
    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// Panggil fungsi ini saat seluruh halaman selesai dimuat (DOM Content Loaded)
document.addEventListener('DOMContentLoaded', setupScrollReveal);