// Mộc Miên Studio Flower - Main Application Logic
// 1. DỮ LIỆU 6 MẪU HOA (GIÁ BÌNH DÂN TỪ 29.000Đ ĐẾN 100.000Đ)
        const FLOWERS_DATA = [
            {
                id: 'fl-01',
                name: 'Bó Tulip Hồng Phấn Ngọt Ngào',
                category: 'bo-hoa',
                categoryName: 'Bó hoa nghệ thuật',
                price: 29000,
                badge: 'Giá 29.000đ',
                occasions: ['Sinh nhật', 'Kỷ niệm'],
                image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=85',
                description: 'Tulip hồng pastel phối hồng kem dâu và hoa baby trắng gói giấy kem thanh lịch, thắt dây thừng mộc mạc.',
                meaning: 'Biểu tượng của sự yêu thương nhẹ nhàng, ngọt ngào và trân trọng mỗi ngày.'
            },
            {
                id: 'fl-02',
                name: 'Bó Hoa Hồng & Cẩm Tú Cầu Pastel',
                category: 'bo-hoa',
                categoryName: 'Bó hoa nghệ thuật',
                price: 45000,
                badge: 'Giá 45.000đ',
                occasions: ['Sinh nhật', 'Cảm ơn'],
                image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=85',
                description: 'Hoa hồng phấn, cẩm tú cầu hồng điểm oải hương tím và lá dương xỉ hồng gói giấy lụa nơ đỏ rượu.',
                meaning: 'Lời chúc ấm áp, dịu dàng và đầy sự quan tâm tinh tế.'
            },
            {
                id: 'fl-03',
                name: 'Giỏ Bi Trắng Thủy Tiên & Dương Xỉ',
                category: 'gio-hoa',
                categoryName: 'Giỏ hoa chúc mừng',
                price: 59000,
                badge: 'Giá 59.000đ',
                occasions: ['Khai trương', 'Cảm ơn'],
                image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=85',
                description: 'Giỏ mây đan thủ công cắm tròn đầy hoa thủy tiên trắng, hoa bi trắng và lá dương xỉ xanh mát.',
                meaning: 'Mang lại sự tinh khôi, khởi đầu suôn sẻ và bình an cho không gian sống.'
            },
            {
                id: 'fl-04',
                name: 'Giỏ Hoa Hồng Phấn Kết Hợp Hoa Baby',
                category: 'gio-hoa',
                categoryName: 'Giỏ hoa chúc mừng',
                price: 75000,
                badge: 'Giá 75.000đ',
                occasions: ['Khai trương', 'Sinh nhật'],
                image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=800&q=85',
                description: 'Giỏ mây vintage tràn ngập hồng phấn, mao lương pastel và hoa baby hồng dịu dàng đầy đặn.',
                meaning: 'Lời chúc rạng rỡ, sung túc và gắn kết bền chặt.'
            },
            {
                id: 'fl-05',
                name: 'Bình Hoa Nắng Hồng Tuổi Mới',
                category: 'hoa-kho',
                categoryName: 'Hoa khô & Bình gốm',
                price: 89000,
                badge: 'Giá 89.000đ',
                occasions: ['Sinh nhật', 'Kỷ niệm'],
                image: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=800&q=85',
                description: 'Bình hoa thắt nơ lụa hồng đất cắm hồng kem, mẫu đơn nhạt kèm tag Happy Birthday xinh xắn.',
                meaning: 'Chúc tuổi mới ngập tràn niềm vui, ánh nắng ấm áp và nhiều kỷ niệm đẹp.'
            },
            {
                id: 'fl-06',
                name: 'Bình Hoa Nàng Thơ',
                category: 'hoa-cuoi',
                categoryName: 'Hoa cưới & Sự kiện',
                price: 100000,
                badge: 'Giá 100.000đ',
                occasions: ['Kỷ niệm', 'Cảm ơn'],
                image: 'https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=800&q=85',
                description: 'Bình hoa phong cách nàng thơ phối hồng cam, mẫu đơn hồng, cẩm chướng kèm tag chúc mừng ý nghĩa.',
                meaning: 'Gửi trao nét duyên dáng, thanh tao và lời tri ân sâu sắc.'
            }
        ];

        const VIDEOS_DATA = [
            {
                tag: '01 • Nghệ Thuật Phối Màu • HD 1080p',
                title: 'Bản Giao Hưởng Mẫu Đơn Pháp',
                story: 'Mỗi bông mẫu đơn được chọn lọc khi vừa hé nụ, kết hợp cùng lá bạch đàn bạc tạo nên hương thơm thư thái và độ chuyển màu tự nhiên dưới ánh nắng.',
                productId: 'fl-01',
                scenes: [
                    {
                        img: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 1/3: Tuyển chọn Mẫu Đơn hồng phấn Hà Lan hé nụ ban mai',
                        zoomFrom: 1.0, zoomTo: 1.14, panX: -12, panY: -8
                    },
                    {
                        img: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 2/3: Phối tầng lá Bạch Đàn bạc & hồng Juliet tạo độ bồng bềnh',
                        zoomFrom: 1.12, zoomTo: 1.02, panX: 14, panY: 6
                    },
                    {
                        img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 3/3: Hoàn thiện dải ruy băng lụa tơ tằm & niêm phong sáp đồng',
                        zoomFrom: 1.02, zoomTo: 1.15, panX: -10, panY: 10
                    }
                ]
            },
            {
                tag: '02 • Kỹ Thuật Gói Lụa • HD 1080p',
                title: 'Nắng Mai Trên Đồi Đà Lạt',
                story: 'Nghệ nhân của Mộc Miên Studio Flower sử dụng 4 lớp giấy lụa mờ chống thấm kết hợp ruy băng dệt thủ công để tôn lên vẻ rạng rỡ của từng cánh hoa.',
                productId: 'fl-02',
                scenes: [
                    {
                        img: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 1/3: Thu hoạch hồng Spirit & mao lương Đà Lạt lúc 4:30 sáng',
                        zoomFrom: 1.0, zoomTo: 1.15, panX: 12, panY: -10
                    },
                    {
                        img: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 2/3: Kỹ thuật xếp 4 lớp giấy lụa Hàn Quốc tạo phom dáng tự nhiên',
                        zoomFrom: 1.14, zoomTo: 1.03, panX: -14, panY: 8
                    },
                    {
                        img: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 3/3: Sắc cam ấm áp tỏa sáng dưới nắng sớm tinh khôi',
                        zoomFrom: 1.03, zoomTo: 1.16, panX: 8, panY: -6
                    }
                ]
            },
            {
                tag: '03 • Bình Gốm Nghệ Thuật • HD 1080p',
                title: 'Tĩnh Lặng & Thanh Tao',
                story: 'Lấy cảm hứng từ triết lý Ikebana Nhật Bản, tác phẩm chú trọng vào đường nét uốn lượn tự nhiên của cành hoa trên nền gốm mộc.',
                productId: 'fl-03',
                scenes: [
                    {
                        img: 'https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 1/3: Tuyển chọn bình gốm men hỏa biến chế tác thủ công Bát Tràng',
                        zoomFrom: 1.0, zoomTo: 1.13, panX: -10, panY: 8
                    },
                    {
                        img: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 2/3: Cân chỉnh tỷ lệ vàng Ikebana giữa cành hoa và khoảng không',
                        zoomFrom: 1.14, zoomTo: 1.02, panX: 12, panY: -8
                    },
                    {
                        img: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1080&q=90',
                        caption: 'Cảnh 3/3: Tác phẩm hoàn mỹ mang lại sự an yên cho không gian sống',
                        zoomFrom: 1.02, zoomTo: 1.15, panX: -8, panY: -6
                    }
                ]
            }
        ];

        // 2. TRẠNG THÁI ỨNG DỤNG
        function safeGetStorage(key, fallback) {
            try {
                const raw = localStorage.getItem(key);
                return raw ? JSON.parse(raw) : fallback;
            } catch (err) {
                return fallback;
            }
        }

        function safeSetStorage(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (err) {}
        }

        let usersDB = safeGetStorage('latelier_users_db', [
            { username: 'khachhang', password: '123456' }
        ]);
        let currentUser = safeGetStorage('latelier_user', null);
        let cart = safeGetStorage('latelier_cart', []);
        let wishlist = safeGetStorage('latelier_wishlist', []);
        // Lọc bỏ mọi đơn hàng đã từng gắn trạng thái 'Đã hủy' nếu tồn tại trong localStorage cũ
        let orders = safeGetStorage('latelier_orders', []).filter(o => o && o.status !== 'Đã hủy');
        safeSetStorage('latelier_orders', orders);

        const DEFAULT_REVIEWS_DATA = [
            {
                id: 'rev-default-1',
                orderId: 'LA-882910',
                authorName: 'Doanh nhân Hoàng Minh',
                authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
                subtitle: 'Quận 1, TP. Hồ Chí Minh',
                productName: 'Bó Tulip Hồng Phấn Ngọt Ngào',
                rating: 5,
                comment: 'Đặt bó Tulip Hồng Phấn tặng kỷ niệm ngày cưới, tiệm chụp ảnh gửi duyệt trước cực kỳ có tâm. Hoa ngoài đời còn đẹp và thơm hơn ảnh, đóng gói tinh tế khiến vợ mình xúc động mãi.',
                photo: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80',
                date: 'Đã xác thực'
            },
            {
                id: 'rev-default-2',
                orderId: 'LA-774125',
                authorName: 'Chị Thanh Trúc',
                authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
                subtitle: 'Thảo Điền, TP. Thủ Đức',
                productName: 'Giỏ Hoa Hồng Phấn Kết Hợp Hoa Baby',
                rating: 5,
                comment: 'Thiệp viết tay thư pháp siêu đẹp, giá lại vô cùng hợp lý. Mình đặt giỏ hoa hồng phấn tặng đối tác, ai cũng khen gu thẩm mỹ tinh tế khác hẳn các shop thông thường.',
                photo: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=600&q=80',
                date: 'Đã xác thực'
            },
            {
                id: 'rev-default-3',
                orderId: 'LA-663049',
                authorName: 'Á Khôi Khánh Linh',
                authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
                subtitle: 'Phú Mỹ Hưng, Quận 7',
                productName: 'Bình Hoa Nàng Thơ',
                rating: 5,
                comment: 'Hoa tươi cực kỳ lâu, sang ngày thứ 5 cánh hoa vẫn nở căng và thơm dịu cả phòng khách. Giao hàng đúng hẹn từng phút dù trời mưa. Chắc chắn sẽ gắn bó lâu dài!',
                photo: 'https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=600&q=80',
                date: 'Đã xác thực'
            }
        ];
        let reviewsList = safeGetStorage('latelier_reviews', DEFAULT_REVIEWS_DATA);
        
        let currentCategory = 'all';
        let promoDiscountRate = 0;
        let currentQuickViewProduct = null;
        let currentQuickViewSize = { size: 'S', extra: 0 };

        // 3. HIỆU ỨNG CÁNH HOA RƠI NHẸ NHÀNG TRÊN CANVAS
        let petalsEnabled = true;

        function initPetalsCanvas() {
            const canvas = document.getElementById('petalsCanvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');

            function resizeCanvas() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas);

            const petalColors = [
                'rgba(243, 198, 208, 0.45)',
                'rgba(200, 125, 101, 0.28)',
                'rgba(235, 220, 232, 0.48)'
            ];

            const petals = Array.from({ length: 24 }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: 5 + Math.random() * 6,
                speedY: 0.45 + Math.random() * 0.75,
                speedX: -0.3 + Math.random() * 0.6,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.025,
                color: petalColors[Math.floor(Math.random() * petalColors.length)]
            }));

            function animatePetals() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                if (petalsEnabled) {
                    petals.forEach(p => {
                        p.y += p.speedY;
                        p.x += p.speedX + Math.sin(p.angle) * 0.35;
                        p.angle += p.spin;

                        if (p.y > canvas.height + 15) {
                            p.y = -15;
                            p.x = Math.random() * canvas.width;
                        }
                        if (p.x > canvas.width + 15) p.x = -15;
                        if (p.x < -15) p.x = canvas.width + 15;

                        ctx.save();
                        ctx.translate(p.x, p.y);
                        ctx.rotate(p.angle);
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.moveTo(0, -p.size);
                        ctx.bezierCurveTo(p.size, -p.size, p.size, p.size, 0, p.size * 1.2);
                        ctx.bezierCurveTo(-p.size, p.size, -p.size, -p.size, 0, -p.size);
                        ctx.fill();
                        ctx.restore();
                    });
                }
                requestAnimationFrame(animatePetals);
            }
            animatePetals();
        }

        function togglePetalsEffect() {
            petalsEnabled = !petalsEnabled;
            document.getElementById('petalsStatusText').textContent = petalsEnabled ? 'Cánh hoa rơi: Bật' : 'Cánh hoa rơi: Tắt';
            showToast(petalsEnabled ? 'Đã bật hiệu ứng cánh hoa rơi lãng mạn' : 'Đã tạm tắt hiệu ứng cánh hoa rơi', 'info');
        }

        function formatVND(amount) {
            return amount.toLocaleString('vi-VN') + 'đ';
        }

        function showToast(message, type = 'success') {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            const bgClass = type === 'error' ? 'bg-burgundy text-white border border-goldLight' : (type === 'info' ? 'bg-botanical text-ivory border border-goldLight/50' : 'bg-botanical text-ivory border border-goldLight');
            const icon = type === 'error' ? 'fa-circle-exclamation text-goldLight' : 'fa-sparkles text-goldLight';
            
            toast.className = `${bgClass} px-4 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm pointer-events-auto fade-in`;
            toast.innerHTML = `<i class="fa-solid ${icon}"></i><span class="flex-1 leading-snug">${message}</span>`;
            
            container.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(10px)';
                toast.style.transition = 'all 0.3s ease';
                setTimeout(() => toast.remove(), 300);
            }, 3500);
        }

        // 4. HỆ THỐNG ĐĂNG NHẬP & TẠO TÀI KHOẢN BẰNG USERNAME
        function renderUserHeader() {
            const container = document.getElementById('userAccountArea');
            if (!container) return;
            const orderCount = orders.length;
            const wishCount = wishlist.length;

            if (currentUser) {
                container.innerHTML = `
                    <div class="relative group">
                        <button onclick="openProfileModal('info')" class="flex items-center gap-2 py-1.5 px-2.5 sm:px-3.5 rounded-full bg-white border border-gold/40 hover:border-botanical transition shadow-xs" title="Mở Trang cá nhân">
                            <img src="${currentUser.avatar}" onerror="this.src='https://placehold.co/150x150/5C1F33/F3C6D0?text=MM'" alt="${currentUser.name}" class="w-7 h-7 rounded-full object-cover border border-gold">
                            <span class="hidden md:inline text-xs font-semibold text-botanical max-w-[110px] truncate">${currentUser.name}</span>
                            <i class="fa-solid fa-chevron-down text-[10px] text-gold"></i>
                        </button>
                        <div class="hidden group-hover:block absolute right-0 mt-2 w-60 bg-white ornate-frame rounded-2xl shadow-2xl py-2 z-50 fade-in">
                            <div class="px-4 py-2.5 border-b border-gold/20 flex items-center gap-3">
                                <img src="${currentUser.avatar}" onerror="this.src='https://placehold.co/150x150/5C1F33/F3C6D0?text=MM'" alt="${currentUser.name}" class="w-10 h-10 rounded-full object-cover border border-gold shrink-0">
                                <div class="min-w-0">
                                    <p class="text-xs font-bold text-botanical truncate">${currentUser.name}</p>
                                    <p class="text-[11px] text-stone truncate">${currentUser.identifier}</p>
                                    <span class="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-botanical text-goldLight text-[10px] font-semibold">VIP • ${currentUser.provider}</span>
                                </div>
                            </div>
                            <button onclick="openProfileModal('info')" class="w-full text-left px-4 py-2.5 text-xs text-botanical hover:bg-ivory flex items-center gap-2.5 transition font-semibold">
                                <i class="fa-solid fa-user-pen text-gold w-4"></i> Trang cá nhân & Đổi ảnh
                            </button>
                            <button onclick="openProfileModal('orders')" class="w-full text-left px-4 py-2.5 text-xs text-botanical hover:bg-ivory flex items-center gap-2.5 transition">
                                <i class="fa-solid fa-box-open text-gold w-4"></i> Lịch sử đơn hàng (${orderCount})
                            </button>
                            <button onclick="openProfileModal('wishlist')" class="w-full text-left px-4 py-2.5 text-xs text-botanical hover:bg-ivory flex items-center gap-2.5 transition">
                                <i class="fa-solid fa-heart text-gold w-4"></i> Hoa yêu thích (${wishCount})
                            </button>
                            <div class="border-t border-gold/20 mt-1 pt-1">
                                <button onclick="logoutUser()" class="w-full text-left px-4 py-2.5 text-xs text-burgundy hover:bg-rose-50 flex items-center gap-2.5 transition font-medium">
                                    <i class="fa-solid fa-arrow-right-from-bracket w-4"></i> Đăng xuất
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                container.innerHTML = `
                    <button onclick="openAuthModal('login')" class="flex items-center gap-2 py-2 px-3.5 rounded-full bg-white hover:bg-ivoryDeep border border-gold/40 text-botanical text-xs font-semibold transition shadow-xs">
                        <i class="fa-regular fa-user text-gold"></i>
                        <span>Đăng nhập</span>
                    </button>
                `;
            }
        }

        function openAuthModal(tab = 'login') {
            const modal = document.getElementById('authModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            switchAuthTab(tab);
        }

        function closeAuthModal() {
            const modal = document.getElementById('authModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function enterAsGuest() {
            try {
                sessionStorage.setItem('latelier_guest_dismissed', 'true');
            } catch (e) {}
            closeAuthModal();
            showToast('Bạn đang khám phá với tư cách Khách. Hãy đăng nhập khi đặt hoa nhé!', 'info');
        }

        function switchAuthTab(tab) {
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            const tabLoginBtn = document.getElementById('tabLoginBtn');
            const tabRegisterBtn = document.getElementById('tabRegisterBtn');
            const authTitle = document.getElementById('authTitle');
            const authSubtitle = document.getElementById('authSubtitle');

            if (tab === 'login') {
                loginForm.classList.remove('hidden');
                registerForm.classList.add('hidden');
                tabLoginBtn.className = 'py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-botanical text-white shadow-sm';
                tabRegisterBtn.className = 'py-2 rounded-full text-xs sm:text-sm font-semibold transition text-botanical/70 hover:text-botanical';
                authTitle.textContent = 'Đăng Nhập';
                authSubtitle.textContent = 'Đăng nhập bằng Username hoặc tạo tài khoản mới';
            } else {
                loginForm.classList.add('hidden');
                registerForm.classList.remove('hidden');
                tabRegisterBtn.className = 'py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-botanical text-white shadow-sm';
                tabLoginBtn.className = 'py-2 rounded-full text-xs sm:text-sm font-semibold transition text-botanical/70 hover:text-botanical';
                authTitle.textContent = 'Tạo Tài Khoản Mới';
                authSubtitle.textContent = 'Nhập Username và Mật khẩu để đăng ký ngay';
            }
        }

        function handleUsernameLogin(e) {
            e.preventDefault();
            const username = document.getElementById('loginUsername').value.trim();
            const password = document.getElementById('loginPassword').value;

            if (username.length < 3) {
                showToast('Tên đăng nhập phải có ít nhất 3 ký tự!', 'error');
                return;
            }

            const existingUser = usersDB.find(u => u.username.toLowerCase() === username.toLowerCase());
            if (existingUser && existingUser.password !== password) {
                showToast('Mật khẩu chưa chính xác! Vui lòng thử lại.', 'error');
                return;
            }

            completeLogin({
                name: existingUser ? existingUser.username : username,
                identifier: '@' + username,
                provider: 'Thành viên',
                avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
            });
            document.getElementById('loginForm').reset();
        }

        function handleUsernameRegister(e) {
            e.preventDefault();
            const username = document.getElementById('regUsername').value.trim();
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('regConfirmPassword').value;

            if (username.length < 3) {
                showToast('Tên đăng nhập (Username) phải có ít nhất 3 ký tự!', 'error');
                document.getElementById('regUsername').focus();
                return;
            }
            if (password.length < 4) {
                showToast('Mật khẩu phải có ít nhất 4 ký tự!', 'error');
                document.getElementById('regPassword').focus();
                return;
            }
            if (password !== confirmPassword) {
                showToast('Mật khẩu nhập lại không khớp! Vui lòng nhập lại chính xác.', 'error');
                document.getElementById('regConfirmPassword').focus();
                return;
            }
            const isTaken = usersDB.some(u => u.username.toLowerCase() === username.toLowerCase());
            if (isTaken) {
                showToast('Tên đăng nhập này đã tồn tại, vui lòng chọn Username khác!', 'error');
                document.getElementById('regUsername').focus();
                return;
            }

            usersDB.push({ username, password });
            safeSetStorage('latelier_users_db', usersDB);

            completeLogin({
                name: username,
                identifier: '@' + username,
                provider: 'Thành viên mới',
                avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
            });
            document.getElementById('registerForm').reset();
            showToast(`Đăng ký thành công! Chào mừng ${username}, tặng bạn mã giảm 10%: HOA10`);
        }

        function completeLogin(userObj) {
            currentUser = userObj;
            safeSetStorage('latelier_user', currentUser);
            renderUserHeader();
            closeAuthModal();
            showToast(`Xin chào ${userObj.name}, chúc bạn chọn được tác phẩm hoa ưng ý!`);
        }

        function logoutUser() {
            currentUser = null;
            try { localStorage.removeItem('latelier_user'); } catch (e) {}
            renderUserHeader();
            showToast('Bạn đã đăng xuất khỏi tài khoản.', 'info');
        }

        // 4B. TRANG CÁ NHÂN (HỒ SƠ + LỊCH SỬ ĐƠN HÀNG + HOA YÊU THÍCH)
        let tempAvatarData = '';
        let pendingCancelOrderId = null;

        function openProfileModal(defaultTab = 'info') {
            if (!currentUser) {
                openAuthModal('login');
                showToast('Vui lòng đăng nhập để truy cập Trang cá nhân!', 'info');
                return;
            }
            tempAvatarData = currentUser.avatar;
            document.getElementById('profileAvatarPreview').src = currentUser.avatar;
            document.getElementById('profileDisplayUsername').textContent = currentUser.name;
            document.getElementById('profileDisplayId').textContent = `${currentUser.identifier} • ${currentUser.provider}`;
            document.getElementById('profileNameInput').value = currentUser.name;
            document.getElementById('profileAvatarUrlInput').value = currentUser.avatar.startsWith('http') ? currentUser.avatar : '';
            document.getElementById('avatarFileInput').value = '';

            updateAllOrderAndWishlistCounters();
            switchProfileTab(defaultTab);

            const modal = document.getElementById('profileModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeProfileModal() {
            pendingCancelOrderId = null;
            const modal = document.getElementById('profileModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function updateAllOrderAndWishlistCounters() {
            const ordCount = orders.length;
            const wishCount = wishlist.length;

            const ordCountEl = document.getElementById('profileTabOrdersCount');
            const wishCountEl = document.getElementById('profileTabWishlistCount');
            const statOrdEl = document.getElementById('profileStatOrders');
            const statWishEl = document.getElementById('profileStatWishlist');

            if (ordCountEl) ordCountEl.textContent = ordCount;
            if (wishCountEl) wishCountEl.textContent = wishCount;
            if (statOrdEl) statOrdEl.textContent = ordCount;
            if (statWishEl) statWishEl.textContent = wishCount;
        }

        function switchProfileTab(tabName) {
            const tabs = ['info', 'orders', 'wishlist'];
            tabs.forEach(t => {
                const btn = document.getElementById(`profileTabBtn-${t}`);
                const panel = document.getElementById(`profileTabPanel-${t}`);
                if (!btn || !panel) return;
                if (t === tabName) {
                    btn.className = 'profile-tab-btn px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition bg-botanical text-white shadow-xs flex items-center gap-1.5';
                    panel.classList.remove('hidden');
                } else {
                    btn.className = 'profile-tab-btn px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition bg-ivory text-botanical border border-gold/30 hover:bg-ivoryDeep flex items-center gap-1.5';
                    panel.classList.add('hidden');
                }
            });

            updateAllOrderAndWishlistCounters();
            if (tabName === 'orders') renderProfileOrdersTab();
            if (tabName === 'wishlist') renderProfileWishlistTab();
        }

        function renderProfileOrdersTab() {
            const container = document.getElementById('profileTabPanel-orders');
            if (!container) return;

            updateAllOrderAndWishlistCounters();

            if (orders.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-12 bg-white rounded-3xl border border-gold/25 space-y-3 fade-in">
                        <div class="w-14 h-14 mx-auto rounded-full bg-ivoryDeep text-gold flex items-center justify-center text-xl border border-gold/30">
                            <i class="fa-solid fa-box-open"></i>
                        </div>
                        <h4 class="font-serif text-2xl font-bold text-botanical">Lịch sử đơn hàng (0)</h4>
                        <p class="text-xs text-stone max-w-xs mx-auto">Hiện tại bạn không có đơn hàng nào. Hãy khám phá bộ sưu tập hoa tươi siêu bình dân của tiệm nhé!</p>
                        <button type="button" onclick="closeProfileModal()" class="px-6 py-2.5 rounded-full bg-botanical text-goldLight text-xs font-semibold hover:bg-botanicalLight transition">
                            Xem Bộ Sưu Tập Hoa
                        </button>
                    </div>
                `;
                return;
            }

            container.innerHTML = orders.map(ord => {
                const itemsHtml = (ord.items || []).map(item => `
                    <div class="flex items-center gap-3 py-2 border-b border-gold/10 last:border-b-0">
                        <img src="${item.image}" onerror="this.src='https://placehold.co/100x100/5C1F33/F3C6D0?text=Hoa'" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover border border-gold/25 shrink-0">
                        <div class="flex-1 min-w-0">
                            <p class="font-serif text-base font-bold text-botanical leading-tight truncate">${item.name}</p>
                            <p class="text-[11px] text-stone">Size ${item.size} × ${item.qty}${item.note ? ` • <span class="italic text-gold">"${item.note}"</span>` : ''}</p>
                        </div>
                        <span class="text-xs font-bold text-botanical shrink-0">${formatVND(item.unitPrice * item.qty)}</span>
                    </div>
                `).join('');

                const confirmCancelBox = pendingCancelOrderId === ord.orderId ? `
                    <div class="p-3 rounded-2xl bg-rose-50 border border-burgundy/30 flex flex-wrap items-center justify-between gap-2 text-xs fade-in">
                        <span class="text-burgundy font-medium"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Xác nhận hủy đơn <strong>#${ord.orderId}</strong>? Đơn hàng sẽ được gỡ bỏ hoàn toàn.</span>
                        <div class="flex items-center gap-2">
                            <button type="button" onclick="confirmCancelOrder('${ord.orderId}')" class="px-3.5 py-1.5 rounded-full bg-burgundy text-white font-semibold hover:brightness-110 transition">
                                Đồng ý hủy
                            </button>
                            <button type="button" onclick="dismissCancelOrderPrompt()" class="px-3 py-1.5 rounded-full bg-white text-botanical border border-gold/30 font-medium">
                                Giữ đơn
                            </button>
                        </div>
                    </div>
                ` : '';

                return `
                    <div class="p-4 sm:p-5 rounded-3xl bg-white border border-gold/30 shadow-xs space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gold/15">
                            <div>
                                <span class="font-bold text-xs text-botanical">Mã đơn: #${ord.orderId}</span>
                                <span class="text-[11px] text-stone block">${ord.date}</span>
                            </div>
                            <span class="px-3 py-1 rounded-full bg-botanical text-goldLight border border-gold/40 text-[11px] font-semibold">
                                <i class="fa-solid fa-sparkles mr-1"></i>${ord.status}
                            </span>
                        </div>

                        <div class="bg-ivory/70 rounded-2xl px-3.5 py-1.5 border border-gold/15">
                            ${itemsHtml}
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone bg-ivory/40 p-3 rounded-2xl">
                            <p><strong class="text-botanical">Người nhận:</strong> ${ord.receiver} (${ord.phone})</p>
                            <p><strong class="text-botanical">Khung giờ:</strong> ${ord.time}</p>
                            <p class="sm:col-span-2"><strong class="text-botanical">Địa chỉ:</strong> ${ord.address}</p>
                        </div>

                        ${confirmCancelBox}

                        ${ord.review ? `
                            <div class="p-3.5 rounded-2xl bg-gradient-to-r from-ivory via-white to-ivoryDeep border border-gold/35 space-y-1.5">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-[11px] font-bold text-botanical flex items-center gap-1.5">
                                        <i class="fa-solid fa-star text-gold"></i>
                                        <span>Cảm nhận của bạn (${ord.review.rating}/5 sao)</span>
                                    </span>
                                    <button type="button" onclick="openReviewModal('${ord.orderId}')" class="text-[11px] text-gold hover:underline font-semibold">
                                        Chỉnh sửa đánh giá
                                    </button>
                                </div>
                                <p class="text-xs text-charcoal/85 italic leading-relaxed">"${ord.review.comment}"</p>
                            </div>
                        ` : ''}

                        <div class="pt-2 border-t border-gold/15 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <span class="text-[11px] text-stone block">Tổng thanh toán</span>
                                <span class="font-serif text-xl font-bold text-botanical">${formatVND(ord.total)}</span>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <button type="button" onclick="openReviewModal('${ord.orderId}')" class="px-4 py-2 rounded-full bg-gradient-to-r from-goldDark to-gold hover:brightness-105 text-white border border-white/40 text-xs font-semibold transition shadow-xs flex items-center gap-1.5">
                                    <i class="fa-solid fa-star text-[11px]"></i>
                                    <span>${ord.review ? 'Sửa đánh giá' : 'Đánh giá & Cảm nhận'}</span>
                                </button>
                                <button type="button" onclick="reorderFromHistory('${ord.orderId}')" class="px-4 py-2 rounded-full bg-ivory hover:bg-botanical hover:text-white text-botanical border border-gold/40 text-xs font-semibold transition flex items-center gap-1.5">
                                    <i class="fa-solid fa-rotate-right text-[11px]"></i>
                                    <span>Đặt lại</span>
                                </button>
                                <button type="button" onclick="promptCancelOrder('${ord.orderId}')" class="px-4 py-2 rounded-full bg-rose-50 hover:bg-burgundy hover:text-white text-burgundy border border-burgundy/30 text-xs font-semibold transition flex items-center gap-1.5">
                                    <i class="fa-solid fa-trash-can text-[11px]"></i>
                                    <span>Hủy đơn hàng</span>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function promptCancelOrder(orderId) {
            pendingCancelOrderId = orderId;
            renderProfileOrdersTab();
        }

        function dismissCancelOrderPrompt() {
            pendingCancelOrderId = null;
            renderProfileOrdersTab();
        }

        function confirmCancelOrder(orderId) {
            // Xóa hoàn toàn đơn hàng đã hủy khỏi danh sách orders và lưu vào localStorage
            orders = orders.filter(o => o.orderId !== orderId);
            pendingCancelOrderId = null;
            safeSetStorage('latelier_orders', orders);

            // Đồng bộ lại tất cả bộ đếm về số thực tế (0 nếu không còn đơn nào)
            updateAllOrderAndWishlistCounters();
            renderUserHeader();
            renderProfileOrdersTab();

            showToast(`Đã hủy đơn hàng #${orderId}. Số đơn hàng hiện tại: ${orders.length}.`, 'info');
        }

        function reorderFromHistory(orderId) {
            const target = orders.find(o => o.orderId === orderId);
            if (!target || !target.items) return;
            target.items.forEach(item => {
                const product = FLOWERS_DATA.find(f => f.id === item.id);
                if (product) {
                    const extra = Math.max(0, item.unitPrice - product.price);
                    for (let i = 0; i < item.qty; i++) {
                        addToCart(item.id, item.size || 'S', extra, item.note || '');
                    }
                }
            });
            closeProfileModal();
            toggleCart(true);
            showToast(`Đã thêm lại các mẫu hoa từ đơn #${orderId} vào giỏ hoa!`);
        }

        function renderProfileWishlistTab() {
            const container = document.getElementById('profileTabPanel-wishlist');
            if (!container) return;

            updateAllOrderAndWishlistCounters();
            const wishedProducts = FLOWERS_DATA.filter(f => wishlist.includes(f.id));
            if (wishedProducts.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-12 bg-white rounded-3xl border border-gold/25 space-y-3">
                        <div class="w-14 h-14 mx-auto rounded-full bg-ivoryDeep text-gold flex items-center justify-center text-xl border border-gold/30">
                            <i class="fa-regular fa-heart"></i>
                        </div>
                        <h4 class="font-serif text-2xl font-bold text-botanical">Danh sách yêu thích (0)</h4>
                        <p class="text-xs text-stone max-w-xs mx-auto">Hãy nhấn biểu tượng trái tim trên các mẫu hoa bạn ưng ý để lưu lại tại đây nhé!</p>
                        <button type="button" onclick="closeProfileModal()" class="px-6 py-2.5 rounded-full bg-botanical text-goldLight text-xs font-semibold">
                            Khám Phá Mẫu Hoa
                        </button>
                    </div>
                `;
                return;
            }

            container.innerHTML = `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    ${wishedProducts.map(item => `
                        <div class="p-3.5 rounded-3xl bg-white border border-gold/30 shadow-xs flex flex-col justify-between gap-3">
                            <div class="flex items-center gap-3.5">
                                <img src="${item.image}" onerror="this.src='https://placehold.co/150x150/5C1F33/F3C6D0?text=Hoa'" alt="${item.name}" class="w-20 h-20 rounded-2xl object-cover border border-gold/25 shrink-0">
                                <div class="min-w-0 flex-1">
                                    <span class="text-[10px] uppercase tracking-wider text-gold font-semibold block">${item.categoryName}</span>
                                    <h4 class="font-serif text-lg font-bold text-botanical leading-snug line-clamp-2">${item.name}</h4>
                                    <span class="text-sm font-bold text-botanical block mt-1">${formatVND(item.price)}</span>
                                </div>
                            </div>
                            <div class="flex items-center gap-2 pt-2 border-t border-gold/15">
                                <button type="button" onclick="addToCart('${item.id}', 'S', 0, ''); closeProfileModal(); toggleCart(true);" class="flex-1 py-2 px-3 rounded-full bg-botanical hover:bg-botanicalLight text-goldLight text-xs font-semibold transition flex items-center justify-center gap-1.5">
                                    <i class="fa-solid fa-bag-shopping text-[11px]"></i>
                                    <span>Thêm vào giỏ hoa</span>
                                </button>
                                <button type="button" onclick="removeWishlistFromProfile('${item.id}')" class="py-2 px-3 rounded-full bg-rose-50 hover:bg-burgundy hover:text-white text-burgundy border border-burgundy/25 text-xs font-semibold transition" title="Bỏ yêu thích">
                                    <i class="fa-solid fa-heart-crack"></i>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        function removeWishlistFromProfile(id) {
            toggleWishlist(id);
            updateAllOrderAndWishlistCounters();
            renderProfileWishlistTab();
        }

        function selectPresetAvatar(url) {
            tempAvatarData = url;
            document.getElementById('profileAvatarPreview').src = url;
            document.getElementById('profileAvatarUrlInput').value = url;
        }

        function previewAvatarFromUrl(url) {
            const trimmed = url.trim();
            if (trimmed) {
                tempAvatarData = trimmed;
                document.getElementById('profileAvatarPreview').src = trimmed;
            }
        }

        function handleAvatarFileUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) {
                showToast('Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WEBP)!', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement('canvas');
                    const maxSize = 256;
                    let w = img.width;
                    let h = img.height;
                    if (w > h) {
                        if (w > maxSize) { h = Math.round(h * maxSize / w); w = maxSize; }
                    } else {
                        if (h > maxSize) { w = Math.round(w * maxSize / h); h = maxSize; }
                    }
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    tempAvatarData = canvas.toDataURL('image/jpeg', 0.85);
                    document.getElementById('profileAvatarPreview').src = tempAvatarData;
                    document.getElementById('profileAvatarUrlInput').value = '';
                    showToast('Đã tải ảnh đại diện lên thành công! Nhấn "Lưu Thay Đổi" để cập nhật.', 'info');
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }

        function saveUserProfile(e) {
            e.preventDefault();
            if (!currentUser) return;
            const newName = document.getElementById('profileNameInput').value.trim();
            if (newName.length < 2) {
                showToast('Tên hiển thị cần có ít nhất 2 ký tự!', 'error');
                return;
            }
            currentUser.name = newName;
            if (tempAvatarData) {
                currentUser.avatar = tempAvatarData;
            }
            safeSetStorage('latelier_user', currentUser);
            renderUserHeader();
            closeProfileModal();
            showToast('Đã cập nhật Trang cá nhân và ảnh đại diện thành công!');
        }

        // 5. HIỂN THỊ & LỌC SẢN PHẨM HOA
        function renderProducts(list) {
            const grid = document.getElementById('productGrid');
            const emptyState = document.getElementById('emptyProductState');

            if (list.length === 0) {
                grid.innerHTML = '';
                emptyState.classList.remove('hidden');
                return;
            }

            emptyState.classList.add('hidden');
            grid.innerHTML = list.map(flower => {
                const isWished = wishlist.includes(flower.id);
                return `
                    <div class="group bg-white/95 ornate-frame rounded-[1.75rem] overflow-hidden shadow-card hover:shadow-luxury transition-all duration-500 flex flex-col justify-between fade-in">
                        <div>
                            <div class="relative aspect-[4/5] overflow-hidden bg-ivoryDeep">
                                <img src="${flower.image}" 
                                     onerror="this.src='https://placehold.co/600x750/5C1F33/F3C6D0?text=Moc+Mien+Studio'"
                                     alt="${flower.name}" 
                                     onclick="openQuickView('${flower.id}')"
                                     class="w-full h-full object-cover group-hover:scale-105 transition duration-700 cursor-pointer">
                                
                                ${flower.badge ? `<span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-botanical/95 backdrop-blur-xs text-goldLight border border-goldLight/40 text-[10px] uppercase tracking-wider font-semibold shadow-sm">${flower.badge}</span>` : ''}
                                
                                <button onclick="toggleWishlist('${flower.id}')" 
                                        class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-botanical border border-gold/30 flex items-center justify-center shadow-sm transition"
                                        title="Yêu thích">
                                    <i class="${isWished ? 'fa-solid fa-heart text-gold' : 'fa-regular fa-heart'} text-sm"></i>
                                </button>

                                <div class="absolute inset-x-3 bottom-3 flex gap-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                                    <button onclick="openQuickView('${flower.id}')" class="flex-1 py-2.5 px-3 rounded-full bg-ivory/95 hover:bg-white text-botanical border border-gold/40 text-xs font-semibold shadow-md backdrop-blur-xs transition">
                                        Chi tiết & Size
                                    </button>
                                    <button onclick="addToCart('${flower.id}', 'S', 0, '')" class="w-10 h-10 rounded-full bg-gradient-to-r from-goldDark to-gold hover:brightness-105 text-white border border-white/40 flex items-center justify-center shadow-md transition" title="Thêm nhanh vào giỏ">
                                        <i class="fa-solid fa-plus text-xs"></i>
                                    </button>
                                </div>
                            </div>

                            <div class="p-5 space-y-1.5">
                                <div class="flex items-center justify-between text-[11px] text-gold font-medium">
                                    <span>${flower.categoryName}</span>
                                    <span class="text-stone">${flower.occasions.join(' • ')}</span>
                                </div>
                                <h3 onclick="openQuickView('${flower.id}')" class="font-serif text-xl sm:text-2xl text-botanical font-bold leading-snug cursor-pointer hover:text-gold transition">
                                    ${flower.name}
                                </h3>
                                <p class="text-xs text-stone line-clamp-2 leading-relaxed">${flower.description}</p>
                            </div>
                        </div>

                        <div class="px-5 pb-5 pt-2 flex items-center justify-between border-t border-gold/15">
                            <div>
                                <span class="text-[10px] uppercase tracking-wider text-stone block">Giá thiết kế</span>
                                <span class="text-base sm:text-lg font-bold text-botanical">${formatVND(flower.price)}</span>
                            </div>
                            <button onclick="addToCart('${flower.id}', 'S', 0, '')" class="px-4 py-2 rounded-full bg-botanical hover:bg-botanicalLight text-goldLight border border-gold/40 text-xs font-semibold transition shadow-xs">
                                + Giỏ hoa
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function filterCategory(cat) {
            currentCategory = cat;
            document.querySelectorAll('.cat-btn').forEach(btn => {
                if (btn.dataset.cat === cat) {
                    btn.className = 'cat-btn active px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition bg-botanical text-white border border-gold/40';
                } else {
                    btn.className = 'cat-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition bg-ivory text-botanical hover:bg-ivoryDeep border border-gold/25';
                }
            });
            applyFilters();
        }

        function quickSearchTag(tag) {
            document.getElementById('searchInput').value = tag;
            applyFilters();
        }

        function resetFilters() {
            currentCategory = 'all';
            document.getElementById('searchInput').value = '';
            document.getElementById('sortSelect').value = 'featured';
            filterCategory('all');
        }

        function applyFilters() {
            const keyword = document.getElementById('searchInput').value.toLowerCase().trim();
            const sortBy = document.getElementById('sortSelect').value;

            let filtered = FLOWERS_DATA.filter(item => {
                const matchCat = currentCategory === 'all' || item.category === currentCategory;
                const matchKeyword = !keyword ||
                    item.name.toLowerCase().includes(keyword) ||
                    item.description.toLowerCase().includes(keyword) ||
                    item.occasions.some(o => o.toLowerCase().includes(keyword));
                return matchCat && matchKeyword;
            });

            if (sortBy === 'price-asc') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortBy === 'price-desc') {
                filtered.sort((a, b) => b.price - a.price);
            }

            renderProducts(filtered);
        }

        // 6. QUICK VIEW CHI TIẾT SẢN PHẨM
        function openQuickView(id) {
            const flower = FLOWERS_DATA.find(f => f.id === id);
            if (!flower) return;

            currentQuickViewProduct = flower;
            currentQuickViewSize = { size: 'S', extra: 0 };

            document.getElementById('qvImage').src = flower.image;
            document.getElementById('qvBadge').textContent = flower.badge || 'Độc Bản';
            document.getElementById('qvCategory').textContent = flower.categoryName;
            document.getElementById('qvTitle').textContent = flower.name;
            document.getElementById('qvPrice').textContent = formatVND(flower.price);
            document.getElementById('qvDesc').textContent = flower.description;
            document.getElementById('qvMeaning').textContent = flower.meaning;
            document.getElementById('qvNote').value = '';

            selectQvSize('S', 0);

            document.getElementById('qvAddToCartBtn').onclick = () => {
                const note = document.getElementById('qvNote').value.trim();
                addToCart(flower.id, currentQuickViewSize.size, currentQuickViewSize.extra, note);
                closeQuickView();
            };

            const modal = document.getElementById('quickViewModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function selectQvSize(size, extra) {
            currentQuickViewSize = { size, extra };
            if (currentQuickViewProduct) {
                document.getElementById('qvPrice').textContent = formatVND(currentQuickViewProduct.price + extra);
            }
            document.querySelectorAll('.qv-size-btn').forEach((btn, idx) => {
                const sizes = ['S', 'M', 'L'];
                if (sizes[idx] === size) {
                    btn.className = 'qv-size-btn active py-2 px-2 rounded-xl border border-gold bg-botanical text-white text-xs font-medium text-center transition';
                } else {
                    btn.className = 'qv-size-btn py-2 px-2 rounded-xl border border-gold/30 bg-white text-botanical text-xs font-medium text-center transition';
                }
            });
        }

        function closeQuickView() {
            const modal = document.getElementById('quickViewModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // 7. VIDEO SHOWCASE & HD SHORT REEL ENGINE
        let lookbookPlayingAll = true;
        let reelElapsedSec = [0, 3.2, 6.5];
        const REEL_DURATION_SEC = 15;
        const preloadedSceneImages = {};

        let activeModalReelIndex = 0;
        let modalReelPlaying = true;
        let modalReelElapsed = 0;
        let lastFrameTimestamp = null;

        function preloadReelAssets() {
            VIDEOS_DATA.forEach((video, vIdx) => {
                preloadedSceneImages[vIdx] = video.scenes.map(scene => {
                    const img = new Image();
                    img.crossOrigin = 'anonymous';
                    img.src = scene.img;
                    return img;
                });
            });
        }

        function drawReelFrameToCanvas(canvas, videoIdx, elapsedSec, isModal = false) {
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            const targetW = isModal ? 720 : 540;
            const targetH = isModal ? 900 : 675;
            if (canvas.width !== targetW || canvas.height !== targetH) {
                canvas.width = targetW;
                canvas.height = targetH;
            }

            const video = VIDEOS_DATA[videoIdx];
            const scenes = video.scenes;
            const sceneLen = REEL_DURATION_SEC / scenes.length;
            const sceneIdx = Math.min(scenes.length - 1, Math.floor(elapsedSec / sceneLen));
            const nextSceneIdx = (sceneIdx + 1) % scenes.length;
            const localT = (elapsedSec % sceneLen) / sceneLen;

            const imgs = preloadedSceneImages[videoIdx] || [];
            const curImg = imgs[sceneIdx];
            const nextImg = imgs[nextSceneIdx];
            const curScene = scenes[sceneIdx];

            ctx.clearRect(0, 0, targetW, targetH);
            ctx.fillStyle = '#2B0D17';
            ctx.fillRect(0, 0, targetW, targetH);

            if (curImg && curImg.complete && curImg.naturalWidth > 0) {
                const zoom = curScene.zoomFrom + (curScene.zoomTo - curScene.zoomFrom) * localT;
                const offsetX = curScene.panX * localT;
                const offsetY = curScene.panY * localT;
                drawCoverImageWithTransform(ctx, curImg, targetW, targetH, zoom, offsetX, offsetY, 1);
            }

            if (localT > 0.82 && nextImg && nextImg.complete && nextImg.naturalWidth > 0) {
                const fadeAlpha = (localT - 0.82) / 0.18;
                const nextScene = scenes[nextSceneIdx];
                drawCoverImageWithTransform(ctx, nextImg, targetW, targetH, nextScene.zoomFrom, 0, 0, fadeAlpha);
            }

            for (let i = 0; i < 10; i++) {
                const px = ((i * 97 + elapsedSec * 18) % targetW);
                const py = targetH - ((i * 73 + elapsedSec * 28) % targetH);
                const r = 1.5 + (i % 3);
                ctx.fillStyle = `rgba(243, 198, 208, ${0.25 + (i % 4) * 0.1})`;
                ctx.beginPath();
                ctx.arc(px, py, r, 0, Math.PI * 2);
                ctx.fill();
            }

            if (!isModal) {
                const badgeEl = document.getElementById(`reelSceneBadge${videoIdx}`);
                const progEl = document.getElementById(`reelProgress${videoIdx}`);
                const capEl = document.getElementById(`reelCaption${videoIdx}`);
                if (badgeEl) badgeEl.textContent = `Cảnh ${sceneIdx + 1}/3`;
                if (progEl) progEl.style.width = `${(elapsedSec / REEL_DURATION_SEC) * 100}%`;
                if (capEl) capEl.textContent = curScene.caption;
            } else {
                const subEl = document.getElementById('vmSceneSubtitle');
                const vmProg = document.getElementById('vmProgressFill');
                const vmTime = document.getElementById('vmTimeLabel');
                if (subEl) subEl.textContent = curScene.caption;
                if (vmProg) vmProg.style.width = `${(elapsedSec / REEL_DURATION_SEC) * 100}%`;
                if (vmTime) {
                    const secStr = String(Math.floor(elapsedSec)).padStart(2, '0');
                    vmTime.textContent = `00:${secStr} / 00:15`;
                }
            }
        }

        function drawCoverImageWithTransform(ctx, img, w, h, zoom, offX, offY, alpha) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
            const imgRatio = img.naturalWidth / img.naturalHeight;
            const canvasRatio = w / h;
            let drawW, drawH;
            if (imgRatio > canvasRatio) {
                drawH = h;
                drawW = h * imgRatio;
            } else {
                drawW = w;
                drawH = w / imgRatio;
            }
            ctx.translate(w / 2 + offX, h / 2 + offY);
            ctx.scale(zoom, zoom);
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
            ctx.restore();
        }

        function startLookbookReelsLoop() {
            function tick(timestamp) {
                if (!lastFrameTimestamp) lastFrameTimestamp = timestamp;
                const dt = Math.min(0.1, (timestamp - lastFrameTimestamp) / 1000);
                lastFrameTimestamp = timestamp;

                for (let i = 0; i < 3; i++) {
                    if (lookbookPlayingAll) {
                        reelElapsedSec[i] = (reelElapsedSec[i] + dt) % REEL_DURATION_SEC;
                    }
                    const canvas = document.getElementById(`lookbookCanvas${i}`);
                    drawReelFrameToCanvas(canvas, i, reelElapsedSec[i], false);
                }

                const modal = document.getElementById('videoModal');
                if (modal && !modal.classList.contains('hidden')) {
                    if (modalReelPlaying) {
                        modalReelElapsed = (modalReelElapsed + dt) % REEL_DURATION_SEC;
                    }
                    const mCanvas = document.getElementById('modalReelCanvas');
                    drawReelFrameToCanvas(mCanvas, activeModalReelIndex, modalReelElapsed, true);
                }

                requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        }

        function initReliableHDVideos() {
            const heroVideo = document.getElementById('heroVideo');
            if (heroVideo) {
                heroVideo.play().catch(() => {});
            }
            preloadReelAssets();
            startLookbookReelsLoop();
        }

        function toggleHeroVideo() {
            const video = document.getElementById('heroVideo');
            const icon = document.getElementById('heroVideoIcon');
            if (!video || !icon) return;
            if (video.paused) {
                video.play().catch(() => {});
                icon.className = 'fa-solid fa-pause text-xs';
            } else {
                video.pause();
                icon.className = 'fa-solid fa-play text-xs';
            }
        }

        function toggleAllLookbookVideos() {
            const icon = document.getElementById('lookbookPlayAllIcon');
            const text = document.getElementById('lookbookPlayAllText');
            lookbookPlayingAll = !lookbookPlayingAll;

            if (icon && text) {
                icon.className = lookbookPlayingAll ? 'fa-solid fa-pause text-[11px]' : 'fa-solid fa-play text-[11px]';
                text.textContent = lookbookPlayingAll ? 'Tạm dừng tất cả' : 'Phát tất cả HD';
            }
            showToast(lookbookPlayingAll ? 'Đang phát 3 thước phim nghệ thuật HD' : 'Đã tạm dừng 3 thước phim', 'info');
        }

        function openVideoModal(index) {
            activeModalReelIndex = index;
            modalReelElapsed = 0;
            modalReelPlaying = true;

            const data = VIDEOS_DATA[index];
            const product = FLOWERS_DATA.find(f => f.id === data.productId);

            document.getElementById('vmTag').textContent = data.tag;
            document.getElementById('vmTitle').textContent = data.title;
            document.getElementById('vmStory').textContent = data.story;

            document.querySelectorAll('.vm-switch-btn').forEach((btn, idx) => {
                btn.className = idx === index
                    ? 'vm-switch-btn px-2.5 py-1 rounded-full bg-gold text-white font-bold transition text-[11px]'
                    : 'vm-switch-btn px-2.5 py-1 rounded-full bg-white/15 hover:bg-gold transition text-[11px]';
            });

            const playIcon = document.getElementById('vmPlayIcon');
            const playText = document.getElementById('vmPlayText');
            if (playIcon && playText) {
                playIcon.className = 'fa-solid fa-pause text-[10px]';
                playText.textContent = 'Tạm dừng';
            }

            if (product) {
                document.getElementById('vmProductImg').src = product.image;
                document.getElementById('vmProductName').textContent = product.name;
                document.getElementById('vmProductPrice').textContent = formatVND(product.price);
                document.getElementById('vmOrderProductBtn').onclick = () => {
                    closeVideoModal();
                    openQuickView(product.id);
                };
            }

            const modal = document.getElementById('videoModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function seekModalReel(e) {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            modalReelElapsed = ratio * REEL_DURATION_SEC;
        }

        function toggleModalVideoPlay() {
            modalReelPlaying = !modalReelPlaying;
            const icon = document.getElementById('vmPlayIcon');
            const text = document.getElementById('vmPlayText');
            if (modalReelPlaying) {
                icon.className = 'fa-solid fa-pause text-[10px]';
                text.textContent = 'Tạm dừng';
            } else {
                icon.className = 'fa-solid fa-play text-[10px]';
                text.textContent = 'Tiếp tục phát';
            }
        }

        function closeVideoModal() {
            modalReelPlaying = false;
            const modal = document.getElementById('videoModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // 8. YÊU THÍCH (WISHLIST)
        function toggleWishlist(id) {
            const idx = wishlist.indexOf(id);
            if (idx > -1) {
                wishlist.splice(idx, 1);
                showToast('Đã xóa khỏi danh sách yêu thích', 'info');
            } else {
                wishlist.push(id);
                showToast('Đã lưu tác phẩm vào danh sách yêu thích!');
            }
            safeSetStorage('latelier_wishlist', wishlist);
            updateBadges();
            applyFilters();
        }

        function openWishlistModal() {
            if (currentUser) {
                openProfileModal('wishlist');
                return;
            }
            document.getElementById('accountDataTitle').textContent = 'Tác Phẩm Hoa Yêu Thích';
            const body = document.getElementById('accountDataBody');
            
            const wishedProducts = FLOWERS_DATA.filter(f => wishlist.includes(f.id));
            if (wishedProducts.length === 0) {
                body.innerHTML = `<div class="text-center py-10 text-stone text-sm">Bạn chưa lưu mẫu hoa yêu thích nào. Hãy nhấn biểu tượng trái tim trên các bó hoa nhé!</div>`;
            } else {
                body.innerHTML = wishedProducts.map(item => `
                    <div class="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-gold/25">
                        <img src="${item.image}" class="w-16 h-16 rounded-xl object-cover border border-gold/30">
                        <div class="flex-1">
                            <h4 class="font-serif text-lg font-bold text-botanical">${item.name}</h4>
                            <span class="text-xs font-bold text-gold">${formatVND(item.price)}</span>
                        </div>
                        <button onclick="addToCart('${item.id}', 'S', 0, ''); closeAccountDataModal();" class="px-4 py-2 rounded-full bg-botanical text-white text-xs font-semibold">
                            + Giỏ hoa
                        </button>
                    </div>
                `).join('');
            }
            const modal = document.getElementById('accountDataModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        // 9. GIỎ HÀNG & THANH TOÁN
        function addToCart(productId, size = 'S', extraPrice = 0, note = '') {
            const product = FLOWERS_DATA.find(f => f.id === productId);
            if (!product) return;

            const cartItemKey = `${productId}-${size}-${note}`;
            const existing = cart.find(item => item.key === cartItemKey);

            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({
                    key: cartItemKey,
                    id: product.id,
                    name: product.name,
                    image: product.image,
                    size: size,
                    unitPrice: product.price + extraPrice,
                    note: note,
                    qty: 1
                });
            }

            saveCart();
            showToast(`Đã thêm "${product.name}" (Size ${size}) vào giỏ hoa!`);
        }

        function updateCartQty(index, delta) {
            cart[index].qty += delta;
            if (cart[index].qty <= 0) {
                cart.splice(index, 1);
            }
            saveCart();
        }

        function removeCartItem(index) {
            cart.splice(index, 1);
            saveCart();
        }

        function saveCart() {
            safeSetStorage('latelier_cart', cart);
            updateBadges();
            renderCart();
        }

        function updateBadges() {
            const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
            document.getElementById('cartBadge').textContent = totalQty;

            const wishBadge = document.getElementById('wishlistBadge');
            if (wishlist.length > 0) {
                wishBadge.textContent = wishlist.length;
                wishBadge.classList.remove('hidden');
            } else {
                wishBadge.classList.add('hidden');
            }
            updateAllOrderAndWishlistCounters();
            renderUserHeader();
        }

        function toggleCart(open) {
            const drawer = document.getElementById('cartDrawer');
            if (open) {
                renderCart();
                drawer.classList.remove('hidden');
            } else {
                drawer.classList.add('hidden');
            }
        }

        function renderCart() {
            const container = document.getElementById('cartItemsContainer');
            const footer = document.getElementById('cartFooter');

            if (cart.length === 0) {
                footer.classList.add('hidden');
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                        <div class="w-16 h-16 rounded-full bg-ivoryDeep border border-gold/30 flex items-center justify-center text-gold text-2xl">
                            <i class="fa-solid fa-bag-shopping"></i>
                        </div>
                        <h4 class="font-serif text-2xl text-botanical font-bold">Giỏ hoa đang trống</h4>
                        <p class="text-xs text-stone max-w-xs">Hãy chọn một tác phẩm hoa tinh tế để gửi trao yêu thương hôm nay.</p>
                        <button onclick="toggleCart(false)" class="mt-2 px-6 py-2.5 rounded-full bg-botanical text-white text-xs font-semibold">
                            Khám phá bộ sưu tập
                        </button>
                    </div>
                `;
                return;
            }

            footer.classList.remove('hidden');
            container.innerHTML = cart.map((item, idx) => `
                <div class="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-gold/25">
                    <img src="${item.image}" alt="${item.name}" class="w-20 h-20 rounded-xl object-cover border border-gold/20">
                    <div class="flex-1 min-w-0">
                        <div class="flex justify-between items-start gap-2">
                            <h4 class="font-serif text-lg font-bold text-botanical leading-tight truncate">${item.name}</h4>
                            <button onclick="removeCartItem(${idx})" class="text-stone hover:text-burgundy text-xs p-1"><i class="fa-solid fa-trash-can"></i></button>
                        </div>
                        <span class="text-[11px] text-stone block">Kích thước: Size ${item.size}</span>
                        ${item.note ? `<p class="text-[11px] text-gold italic truncate mt-0.5">"${item.note}"</p>` : ''}
                        
                        <div class="flex items-center justify-between mt-2.5">
                            <span class="text-xs font-bold text-botanical">${formatVND(item.unitPrice * item.qty)}</span>
                            <div class="flex items-center gap-2 bg-ivory rounded-full px-2 py-0.5 border border-gold/30">
                                <button onclick="updateCartQty(${idx}, -1)" class="w-5 h-5 text-xs text-botanical font-bold">-</button>
                                <span class="text-xs font-semibold w-4 text-center">${item.qty}</span>
                                <button onclick="updateCartQty(${idx}, 1)" class="w-5 h-5 text-xs text-botanical font-bold">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');

            const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
            const discount = Math.round(subtotal * promoDiscountRate);
            const total = subtotal - discount;

            document.getElementById('cartSubtotal').textContent = formatVND(subtotal);
            if (promoDiscountRate > 0) {
                document.getElementById('discountRow').classList.remove('hidden');
                document.getElementById('cartDiscount').textContent = '-' + formatVND(discount);
            } else {
                document.getElementById('discountRow').classList.add('hidden');
            }
            document.getElementById('cartTotal').textContent = formatVND(total);
        }

        function applyPromoCode() {
            const code = document.getElementById('promoCodeInput').value.trim().toUpperCase();
            if (code === 'HOA10') {
                promoDiscountRate = 0.10;
                renderCart();
                showToast('Áp dụng mã HOA10 thành công! Giảm 10% tổng đơn.');
            } else {
                showToast('Mã ưu đãi không hợp lệ. Thử nhập mã: HOA10', 'error');
            }
        }

        function proceedToCheckout() {
            if (!currentUser) {
                toggleCart(false);
                openAuthModal('login');
                showToast('Vui lòng đăng nhập tài khoản để tiến hành đặt hoa và lưu đơn hàng!', 'info');
                return;
            }
            toggleCart(false);
            
            const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
            const total = subtotal - Math.round(subtotal * promoDiscountRate);
            document.getElementById('chkFinalTotal').textContent = formatVND(total);
            document.getElementById('chkReceiverName').value = currentUser.name;

            const modal = document.getElementById('checkoutModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeCheckoutModal() {
            const modal = document.getElementById('checkoutModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function submitOrder(e) {
            e.preventDefault();
            const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
            const total = subtotal - Math.round(subtotal * promoDiscountRate);

            const newOrder = {
                orderId: 'LA-' + Math.floor(100000 + Math.random() * 900000),
                date: new Date().toLocaleString('vi-VN'),
                receiver: document.getElementById('chkReceiverName').value,
                phone: document.getElementById('chkReceiverPhone').value,
                address: document.getElementById('chkAddress').value,
                time: document.getElementById('chkDeliveryTime').value,
                payment: document.getElementById('chkPaymentMethod').value,
                items: [...cart],
                total: total,
                status: 'Nghệ nhân đang chế tác & chụp ảnh duyệt'
            };

            orders.unshift(newOrder);
            safeSetStorage('latelier_orders', orders);
            updateAllOrderAndWishlistCounters();

            cart = [];
            promoDiscountRate = 0;
            saveCart();
            closeCheckoutModal();

            showToast(`Đặt hoa thành công! Mã đơn #${newOrder.orderId}. Hãy chia sẻ cảm nhận mua hàng của bạn nhé!`);
            setTimeout(() => openReviewModal(newOrder.orderId), 650);
        }

        function openOrdersModal() {
            if (!currentUser) {
                openAuthModal('login');
                return;
            }
            openProfileModal('orders');
        }

        function closeAccountDataModal() {
            const modal = document.getElementById('accountDataModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function openCustomConsultModal() {
            showToast('Hotline Nghệ Nhân 24/7: 0909 888 666 — Sẵn sàng tư vấn thiết kế độc bản!', 'info');
        }

        function toggleMobileMenu() {
            document.getElementById('mobileMenu').classList.toggle('hidden');
        }

        // 10. HỆ THỐNG ĐÁNH GIÁ & NÊU CẢM NHẬN SAU KHI MUA HÀNG
        let currentReviewOrderId = null;
        let currentReviewRating = 5;
        let currentReviewPhotoData = '';

        const RATING_LABELS = {
            1: '1/5 Sao — Chưa hài lòng, tiệm xin ghi nhận để cải thiện',
            2: '2/5 Sao — Tạm ổn, cần chăm chút thêm',
            3: '3/5 Sao — Hài lòng với tác phẩm hoa',
            4: '4/5 Sao — Rất đẹp và chỉn chu, đáng trải nghiệm!',
            5: '5/5 Sao — Tuyệt vời, vượt ngoài mong đợi!'
        };

        function renderReviewsSection() {
            const grid = document.getElementById('reviewsGrid');
            const summaryEl = document.getElementById('totalReviewsSummary');
            if (!grid) return;

            if (summaryEl && reviewsList.length > 0) {
                const avg = (reviewsList.reduce((sum, r) => sum + (r.rating || 5), 0) / reviewsList.length).toFixed(2);
                summaryEl.innerHTML = `<i class="fa-solid fa-star text-gold"></i><span>${avg}/5 • ${reviewsList.length} cảm nhận xác thực từ khách đã mua</span>`;
            }

            grid.innerHTML = reviewsList.map(rev => {
                const starsHtml = Array.from({ length: 5 }, (_, idx) =>
                    `<i class="${idx < (rev.rating || 5) ? 'fa-solid fa-star text-gold' : 'fa-regular fa-star text-gold/40'}"></i>`
                ).join('');

                return `
                    <div class="bg-white/95 ornate-frame rounded-[1.75rem] p-6 shadow-card flex flex-col justify-between space-y-5 fade-in">
                        <div class="space-y-4">
                            <div class="flex items-center justify-between gap-2">
                                <div class="flex text-xs gap-1">${starsHtml}</div>
                                <span class="px-2.5 py-0.5 rounded-full bg-rose-50 text-botanical border border-gold/30 text-[10px] font-semibold">
                                    <i class="fa-solid fa-circle-check mr-1 text-gold"></i>Đã mua hàng
                                </span>
                            </div>

                            ${rev.productName ? `
                                <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivoryDeep/80 text-botanical text-[11px] font-medium max-w-full">
                                    <i class="fa-solid fa-spa text-gold text-[10px] shrink-0"></i>
                                    <span class="truncate">${rev.productName}</span>
                                </div>
                            ` : ''}

                            <p class="text-xs sm:text-sm text-charcoal/85 italic leading-relaxed">
                                "${rev.comment}"
                            </p>

                            ${rev.photo ? `
                                <div class="relative rounded-2xl overflow-hidden h-44 border border-gold/25">
                                    <img src="${rev.photo}" onerror="this.style.display='none'" alt="Ảnh thực tế khách nhận hoa" class="w-full h-full object-cover">
                                    <span class="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-md bg-burgundy/80 text-ivory text-[10px]">Ảnh thực tế khách gửi</span>
                                </div>
                            ` : ''}
                        </div>

                        <div class="flex items-center gap-3 pt-3 border-t border-gold/15">
                            <img src="${rev.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}" onerror="this.src='https://placehold.co/150x150/5C1F33/F3C6D0?text=KH'" alt="${rev.authorName}" class="w-10 h-10 rounded-full object-cover border border-gold shrink-0">
                            <div class="min-w-0">
                                <h4 class="font-serif text-lg font-bold text-botanical leading-none truncate">${rev.authorName}</h4>
                                <span class="text-[11px] text-stone block mt-0.5 truncate">${rev.subtitle || rev.date || 'Khách hàng thân thiết'}</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function openWriteReviewFromSection() {
            if (!currentUser) {
                openAuthModal('login');
                showToast('Vui lòng đăng nhập tài khoản đã mua hàng để viết cảm nhận!', 'info');
                return;
            }
            if (orders.length === 0) {
                showToast('Bạn chưa có đơn hàng nào. Hãy đặt một bó hoa xinh xắn để trải nghiệm và đánh giá nhé!', 'info');
                document.getElementById('bo-suu-tap').scrollIntoView({ behavior: 'smooth' });
                return;
            }
            openReviewModal(orders[0].orderId);
        }

        function openReviewModal(orderId) {
            if (orders.length === 0) {
                showToast('Không tìm thấy đơn hàng để đánh giá!', 'error');
                return;
            }

            const selectEl = document.getElementById('reviewOrderSelect');
            selectEl.innerHTML = orders.map(o => {
                const firstName = o.items && o.items[0] ? o.items[0].name : 'Đơn hoa nghệ thuật';
                const extraCount = o.items && o.items.length > 1 ? ` (+${o.items.length - 1} mẫu)` : '';
                return `<option value="${o.orderId}">#${o.orderId} — ${firstName}${extraCount} (${formatVND(o.total)})</option>`;
            }).join('');

            const targetId = orderId && orders.some(o => o.orderId === orderId) ? orderId : orders[0].orderId;
            selectEl.value = targetId;
            onReviewOrderSelectChange(targetId);

            const modal = document.getElementById('reviewModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function onReviewOrderSelectChange(orderId) {
            currentReviewOrderId = orderId;
            const ord = orders.find(o => o.orderId === orderId);
            if (!ord) return;

            const firstItem = ord.items && ord.items[0] ? ord.items[0] : null;
            document.getElementById('reviewOrderCodeBadge').textContent = `Mã đơn: #${ord.orderId} • ${ord.date}`;
            document.getElementById('reviewProductImg').src = firstItem ? firstItem.image : 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=300&q=80';
            document.getElementById('reviewProductTitle').textContent = firstItem ? firstItem.name : 'Tác phẩm hoa Mộc Miên Studio';
            document.getElementById('reviewOrderItemsSummary').textContent = (ord.items || []).map(i => `${i.name} (Size ${i.size} × ${i.qty})`).join(', ');

            if (ord.review) {
                setReviewRating(ord.review.rating || 5);
                document.getElementById('reviewCommentInput').value = ord.review.comment || '';
                currentReviewPhotoData = ord.review.photo || '';
            } else {
                setReviewRating(5);
                document.getElementById('reviewCommentInput').value = '';
                currentReviewPhotoData = firstItem ? firstItem.image : '';
            }

            updateReviewPhotoPreview();
        }

        function setReviewRating(star) {
            currentReviewRating = star;
            const stars = document.querySelectorAll('#reviewStarsGroup .review-star-btn');
            stars.forEach((btn, idx) => {
                if (idx < star) {
                    btn.innerHTML = '<i class="fa-solid fa-star"></i>';
                    btn.className = 'review-star-btn text-gold hover:scale-110 transition';
                } else {
                    btn.innerHTML = '<i class="fa-regular fa-star"></i>';
                    btn.className = 'review-star-btn text-gold/35 hover:scale-110 transition';
                }
            });
            const labelEl = document.getElementById('reviewRatingLabel');
            if (labelEl) labelEl.textContent = RATING_LABELS[star] || '';
        }

        function appendReviewQuickTag(text) {
            const textarea = document.getElementById('reviewCommentInput');
            if (!textarea) return;
            const current = textarea.value.trim();
            if (!current) {
                textarea.value = text;
            } else if (!current.includes(text)) {
                textarea.value = current + ' ' + text;
            }
            textarea.focus();
        }

        function handleReviewPhotoUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) {
                showToast('Vui lòng chọn tệp hình ảnh hợp lệ!', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement('canvas');
                    const maxSize = 640;
                    let w = img.width;
                    let h = img.height;
                    if (w > h) {
                        if (w > maxSize) { h = Math.round(h * maxSize / w); w = maxSize; }
                    } else {
                        if (h > maxSize) { w = Math.round(w * maxSize / h); h = maxSize; }
                    }
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    currentReviewPhotoData = canvas.toDataURL('image/jpeg', 0.82);
                    updateReviewPhotoPreview();
                    showToast('Đã đính kèm ảnh thực tế vào đánh giá!', 'info');
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }

        function updateReviewPhotoPreview() {
            const wrap = document.getElementById('reviewPhotoPreviewWrap');
            const img = document.getElementById('reviewPhotoPreviewImg');
            if (!wrap || !img) return;
            if (currentReviewPhotoData) {
                img.src = currentReviewPhotoData;
                wrap.classList.remove('hidden');
            } else {
                img.src = '';
                wrap.classList.add('hidden');
            }
        }

        function clearReviewPhoto() {
            currentReviewPhotoData = '';
            const input = document.getElementById('reviewPhotoInput');
            if (input) input.value = '';
            updateReviewPhotoPreview();
        }

        function closeReviewModal() {
            const modal = document.getElementById('reviewModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function submitOrderReview(e) {
            e.preventDefault();
            const ord = orders.find(o => o.orderId === currentReviewOrderId);
            if (!ord) return;

            const comment = document.getElementById('reviewCommentInput').value.trim();
            if (comment.length < 5) {
                showToast('Vui lòng nhập cảm nhận tối thiểu 5 ký tự!', 'error');
                return;
            }

            const firstItem = ord.items && ord.items[0] ? ord.items[0] : null;
            const productName = firstItem ? firstItem.name : 'Tác phẩm hoa Mộc Miên Studio';
            const authorName = currentUser ? currentUser.name : (ord.receiver || 'Khách hàng thân thiết');
            const authorAvatar = currentUser ? currentUser.avatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
            const reviewDate = new Date().toLocaleDateString('vi-VN');

            ord.review = {
                rating: currentReviewRating,
                comment: comment,
                photo: currentReviewPhotoData,
                date: reviewDate
            };
            safeSetStorage('latelier_orders', orders);

            const existingRevIdx = reviewsList.findIndex(r => r.orderId === ord.orderId);
            const reviewRecord = {
                id: 'rev-' + ord.orderId,
                orderId: ord.orderId,
                authorName: authorName,
                authorAvatar: authorAvatar,
                subtitle: `Đơn #${ord.orderId} • ${reviewDate}`,
                productName: productName,
                rating: currentReviewRating,
                comment: comment,
                photo: currentReviewPhotoData,
                date: reviewDate
            };

            if (existingRevIdx > -1) {
                reviewsList[existingRevIdx] = reviewRecord;
            } else {
                reviewsList.unshift(reviewRecord);
            }
            safeSetStorage('latelier_reviews', reviewsList);

            renderReviewsSection();
            closeReviewModal();
            showToast('Cảm ơn bạn đã gửi đánh giá & cảm nhận! Nhận xét của bạn đã được hiển thị công khai.');

            const profileModal = document.getElementById('profileModal');
            if (profileModal && !profileModal.classList.contains('hidden')) {
                renderProfileOrdersTab();
            } else {
                const reviewSection = document.getElementById('danh-gia-uy-tin');
                if (reviewSection) reviewSection.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // 11. KHỞI TẠO TRANG WEB
        window.onload = function() {
            initPetalsCanvas();
            initReliableHDVideos();
            renderUserHeader();
            renderProducts(FLOWERS_DATA);
            renderReviewsSection();
            updateBadges();

            let guestDismissed = false;
            try {
                guestDismissed = Boolean(sessionStorage.getItem('latelier_guest_dismissed'));
            } catch (e) {}

            if (!currentUser && !guestDismissed) {
                setTimeout(() => {
                    openAuthModal('login');
                }, 400);
            }
        };
