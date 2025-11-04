// Chờ cho toàn bộ nội dung DOM được tải xong
document.addEventListener('DOMContentLoaded', () => {

    // === 1. TÍNH NĂNG SCROLL-SPY (Highlight link Navbar khi cuộn) ===
    
    // Lấy tất cả các section có ID và các link trong navbar
    // header[id] để lấy cả #home (phần header)
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('#navbar .nav-links li a');

    function activateNavLink() {
        let currentSectionId = '';
        const scrollY = window.pageYOffset;

        // Tìm section hiện tại đang xem
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 70; // Trừ đi chiều cao navbar + 10px đệm
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            // Logic để xác định section nào đang trong tầm nhìn
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSectionId = sectionId;
            }
        });

        // Kích hoạt (thêm class "active") cho link tương ứng
        navLinks.forEach(link => {
            link.classList.remove('active');
            // So sánh href của link (ví dụ: "#gioi-thieu") với ID của section
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // === 2. TÍNH NĂNG NÚT "SCROLL TO TOP" ===

    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    // Hàm hiển thị/ẩn nút
    function toggleScrollTopButton() {
        // Hiển thị nút khi cuộn xuống 100px
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    }

    // Hàm cuộn lên đầu trang
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // Cuộn mượt
        });
    }

    // Gán sự kiện click cho nút
    scrollToTopBtn.addEventListener('click', scrollToTop);


    // === 3. TÍNH NĂNG "FADE-IN" KHI CUỘN (Dùng IntersectionObserver) ===
    
    const revealElements = document.querySelectorAll('.reveal');

    // IntersectionObserver là API hiện đại, hiệu suất cao để theo dõi
    // khi một phần tử đi vào hoặc đi ra khỏi màn hình.
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Khi phần tử đi vào màn hình, thêm class "active"
                // Class "active" này sẽ kích hoạt CSS transition
                entry.target.classList.add('active');
                
                // (Tùy chọn) Ngừng quan sát sau khi đã hiển thị 1 lần
                // revealObserver.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 // Kích hoạt khi 10% phần tử xuất hiện
    });

    // Bắt đầu quan sát tất cả các phần tử có class ".reveal"
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
    

    // === GỌI CÁC HÀM KHI NGƯỜI DÙNG CUỘN TRANG ===
    window.onscroll = () => {
        activateNavLink(); // Kích hoạt scrollspy
        toggleScrollTopButton(); // Kiểm tra nút Lên đầu trang
    };

    // Kích hoạt lần đầu khi tải trang (để highlight đúng mục nếu trang tải lại ở giữa)
    activateNavLink();
});