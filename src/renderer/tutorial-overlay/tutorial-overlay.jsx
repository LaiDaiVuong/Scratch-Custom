import React from 'react';
import ReactDOM from 'react-dom';
import styles from './tutorial-overlay.css';
import npcImg from './sao-viet.svg';

// ─── Helper: find element on screen by visible text with position constraints ─
function findByText (text, opts = {}) {
    const {
        minY = -Infinity,
        maxY = Infinity,
        minX = -Infinity,
        maxX = Infinity,
        maxWidth = 600,
        maxHeight = 120
    } = opts;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        if (node.textContent.trim() === text && node.parentElement) {
            let el = node.parentElement;
            for (let i = 0; i < 6 && el && el !== document.body; i++) {
                const r = el.getBoundingClientRect();
                if (
                    r.width >= 20 && r.height >= 12 &&
                    r.width <= maxWidth && r.height <= maxHeight &&
                    r.y >= minY && r.y <= maxY &&
                    r.x >= minX && r.x <= maxX
                ) {
                    return {rect: r, el: el};
                }
                el = el.parentElement;
            }
        }
    }
    return null;
}

function findByAria (label) {
    const els = document.querySelectorAll('[aria-label]');
    for (const el of els) {
        if (el.getAttribute('aria-label').toLowerCase().includes(label.toLowerCase())) {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) return {rect: r, el};
        }
    }
    return null;
}

function findByPlaceholder (placeholder) {
    const el = document.querySelector(`[placeholder="${placeholder}"]`);
    if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) return {rect: r, el};
    }
    return null;
}

// ─── Tutorial definitions ─────────────────────────────────────────────────────
const TUTORIALS = {
    save: [
        {
            key: 'intro',
            icon: '💾',
            title: 'Học cách lưu dự án',
            message: 'Chúng ta sẽ học từng bước để lưu dự án Scratch về máy tính. Đây là kỹ năng quan trọng nhất để không mất công sức!',
            spotlight: null
        },
        {
            key: 'file-menu',
            icon: '1️⃣',
            title: 'Nhấn vào "Tập tin"',
            message: 'Tìm nút "Tập tin" trên thanh menu ở trên cùng bên trái. Nhấn vào đó để mở menu file.',
            spotlight: {finder: () => findByText('Tập tin', {maxY: 70, maxHeight: 60, maxWidth: 200})},
            fallbackSpotlight: {x: 230, y: 32, width: 72, height: 32},
            arrowDir: 'up',
            interactive: true,
            autoClick: true
        },
        {
            key: 'save-option',
            icon: '2️⃣',
            title: 'Chọn "Lưu về máy tính"',
            message: 'Menu đã mở! Bây giờ tìm và nhấn vào "Lưu về máy tính" trong danh sách.',
            spotlight: {finder: () => findByText('Lưu về máy tính', {minY: 40, maxY: 400, maxHeight: 60})},
            fallbackSpotlight: {x: 220, y: 88, width: 200, height: 34},
            arrowDir: 'left',
            interactive: true,
            note: '💡 Nếu menu đã đóng, hãy nhấn "Tập tin" lại'
        },
        {
            key: 'dialog',
            icon: '3️⃣',
            title: 'Đặt tên và lưu file',
            message: 'Một hộp thoại lưu file sẽ xuất hiện. Gõ tên cho dự án (ví dụ: DuAn1.sb3) vào ô tên, chọn thư mục, rồi nhấn nút Save.',
            spotlight: null
        },
        {
            key: 'done',
            icon: '🎉',
            title: 'Xuất sắc! Bạn đã lưu được dự án!',
            message: 'File dự án sẽ được lưu với đuôi .sb3. Nhớ lưu thường xuyên nhé — đặc biệt sau mỗi thay đổi quan trọng!',
            spotlight: null,
            isDone: true
        }
    ],
    open: [
        {
            key: 'intro',
            icon: '📂',
            title: 'Học cách mở dự án đã lưu',
            message: 'Bạn đã lưu dự án rồi? Tuyệt! Bây giờ hãy học cách mở lại dự án cũ để tiếp tục làm việc.',
            spotlight: null
        },
        {
            key: 'file-menu',
            icon: '1️⃣',
            title: 'Nhấn vào "Tập tin"',
            message: 'Giống như lưu file, bắt đầu bằng cách nhấn vào "Tập tin" trên thanh menu trên cùng.',
            spotlight: {finder: () => findByText('Tập tin', {maxY: 70, maxHeight: 60, maxWidth: 200})},
            fallbackSpotlight: {x: 230, y: 32, width: 72, height: 32},
            arrowDir: 'up',
            interactive: true,
            autoClick: true
        },
        {
            key: 'open-option',
            icon: '2️⃣',
            title: 'Chọn "Mở từ máy tính"',
            message: 'Trong menu vừa mở, tìm và chọn "Mở từ máy tính" (hoặc "Load from your computer"). KHÔNG nhấp đúp vào file .sb3 nhé!',
            spotlight: {
                finder: () => findByText('Mở từ máy tính', {minY: 40, maxY: 400, maxHeight: 60}) || 
                              findByText('Load from your computer', {minY: 40, maxY: 400, maxHeight: 60})
            },
            fallbackSpotlight: {x: 220, y: 88, width: 200, height: 34},
            arrowDir: 'left',
            interactive: true,
            note: '💡 Nếu menu đã đóng, hãy nhấn "Tập tin" lại'
        },
        {
            key: 'file-picker',
            icon: '3️⃣',
            title: 'Chọn file .sb3 của bạn',
            message: 'Hộp thoại mở file xuất hiện. Điều hướng đến thư mục bạn đã lưu, chọn file có đuôi .sb3, rồi nhấn Open.',
            spotlight: null
        },
        {
            key: 'done',
            icon: '🎉',
            title: 'Hoàn thành! Dự án đã được mở!',
            message: 'Bạn đã biết cách mở dự án Scratch. Dự án sẽ tải lên y như lúc bạn lưu lại!',
            spotlight: null,
            isDone: true
        }
    ],
    'add-sprite': [
        {
            key: 'intro',
            icon: '🐱',
            title: 'Học cách thêm nhân vật',
            message: 'Nhân vật là đối tượng sẽ hoạt động trên sân khấu của bạn. Hãy xem cách thêm một nhân vật từ thư viện nhé!',
            spotlight: null
        },
        {
            key: 'click-sprite-btn',
            icon: '1️⃣',
            title: 'Nhấn vào "Chọn một nhân vật"',
            message: 'Tìm biểu tượng hình đầu mèo ở góc dưới bên phải màn hình và nhấn vào đó.',
            spotlight: {
                finder: () => findByAria('Chọn một nhân vật') || findByAria('Choose a Sprite')
            },
            fallbackSpotlight: {x: window.innerWidth - 140, y: window.innerHeight - 80, width: 60, height: 60},
            arrowDir: 'left',
            interactive: true
        },
        {
            key: 'done',
            icon: '🎉',
            title: 'Tuyệt vời!',
            message: 'Bây giờ thư viện nhân vật đã mở ra. Bạn có thể bấm chọn bất kỳ nhân vật nào bạn thích!',
            spotlight: null,
            isDone: true
        }
    ],
    'add-online-sprite': [
        {
            key: 'intro',
            icon: '🌐',
            title: 'Tìm kiếm nhân vật Online',
            message: 'Bạn muốn tìm những hình ảnh phong phú hơn trên mạng? Hãy dùng tính năng Tìm kiếm Online!',
            spotlight: null
        },
        {
            key: 'hover-sprite-btn',
            icon: '1️⃣',
            title: 'Rê chuột vào "Chọn một nhân vật"',
            message: 'Hãy RÊ CHUỘT (đừng bấm nhé) vào biểu tượng đầu mèo ở góc dưới bên phải để mở danh sách mở rộng.',
            spotlight: {
                finder: () => findByAria('Chọn một nhân vật') || findByAria('Choose a Sprite')
            },
            fallbackSpotlight: {x: window.innerWidth - 140, y: window.innerHeight - 80, width: 60, height: 60},
            arrowDir: 'left',
            interactive: true,
            simulate: 'hover'
        },
        {
            key: 'click-online-btn',
            icon: '2️⃣',
            title: 'Chọn "Tìm kiếm Online"',
            message: 'Trong danh sách vừa hiện ra, hãy bấm vào nút "Tìm kiếm Online".',
            spotlight: {
                finder: () => {
                    const imgs = document.querySelectorAll('img[src*="PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZp"]');
                    for (const img of imgs) {
                        const r = img.getBoundingClientRect();
                        if (r.width > 0 && r.height > 0) {
                            let el = img.parentElement;
                            for (let i = 0; i < 3 && el; i++) {
                                if (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') {
                                    return {rect: el.getBoundingClientRect(), el};
                                }
                                el = el.parentElement;
                            }
                            return {rect: r, el: img};
                        }
                    }
                    return null;
                }
            },
            fallbackSpotlight: {x: window.innerWidth - 140, y: window.innerHeight - 340, width: 50, height: 50},
            arrowDir: 'left',
            interactive: true
        },
        {
            key: 'type-search',
            icon: '3️⃣',
            title: 'Nhập từ khóa và Tìm kiếm',
            message: 'Hãy nhập từ khóa vào ô trống, sau đó bấm nút "Tìm kiếm" màu xanh để xuất kết quả.',
            spotlight: {
                finder: () => {
                    const input = findByPlaceholder('Nhập từ khóa...');
                    const btn = findByText('Tìm kiếm');
                    if (input && btn) {
                        const r1 = input.rect;
                        const r2 = btn.rect;
                        return {
                            rect: {
                                x: Math.min(r1.x, r2.x),
                                y: Math.min(r1.y, r2.y),
                                width: Math.max(r1.x + r1.width, r2.x + r2.width) - Math.min(r1.x, r2.x),
                                height: Math.max(r1.y + r1.height, r2.y + r2.height) - Math.min(r1.y, r2.y)
                            },
                            el: btn.el
                        };
                    }
                    return null;
                }
            },
            advanceArea: {
                finder: () => findByText('Tìm kiếm')
            },
            fallbackSpotlight: {x: window.innerWidth / 2 - 100, y: 150, width: 350, height: 40},
            arrowDir: 'up',
            interactive: true
        },
        {
            key: 'done',
            icon: '🎉',
            title: 'Tuyệt vời!',
            message: 'Bây giờ hình ảnh sẽ hiện ra, bạn chỉ cần bấm vào ảnh ưng ý để tải thẳng vào dự án Scratch của mình!',
            spotlight: null,
            isDone: true
        }
    ],
    'add-backdrop': [
        {
            key: 'intro',
            icon: '🖼️',
            title: 'Học cách thêm phông nền',
            message: 'Phông nền là cảnh phía sau nhân vật. Hãy xem cách thêm một phông nền từ thư viện nhé!',
            spotlight: null
        },
        {
            key: 'click-backdrop-btn',
            icon: '1️⃣',
            title: 'Nhấn vào "Chọn một phông nền"',
            message: 'Tìm biểu tượng hình bức tranh ở góc dưới cùng bên phải màn hình và nhấn vào đó.',
            spotlight: {
                finder: () => findByAria('Chọn một phông nền') || findByAria('Choose a Backdrop')
            },
            fallbackSpotlight: {x: window.innerWidth - 70, y: window.innerHeight - 80, width: 60, height: 60},
            arrowDir: 'right',
            interactive: true
        },
        {
            key: 'done',
            icon: '🎉',
            title: 'Tuyệt vời!',
            message: 'Thư viện phông nền đã mở ra. Bạn có thể bấm chọn bất kỳ phông nền nào bạn thích!',
            spotlight: null,
            isDone: true
        }
    ],
    'add-online-backdrop': [
        {
            key: 'intro',
            icon: '🌐',
            title: 'Tìm kiếm phông nền Online',
            message: 'Bạn muốn tìm những hình nền đẹp từ Internet? Hãy dùng tính năng Tìm kiếm Online!',
            spotlight: null
        },
        {
            key: 'hover-backdrop-btn',
            icon: '1️⃣',
            title: 'Rê chuột vào "Chọn một phông nền"',
            message: 'Hãy RÊ CHUỘT (đừng bấm nhé) vào biểu tượng bức tranh ở góc dưới cùng bên phải để mở danh sách mở rộng.',
            spotlight: {
                finder: () => findByAria('Chọn một phông nền') || findByAria('Choose a Backdrop')
            },
            fallbackSpotlight: {x: window.innerWidth - 70, y: window.innerHeight - 80, width: 60, height: 60},
            arrowDir: 'right',
            interactive: true,
            simulate: 'hover'
        },
        {
            key: 'click-online-btn',
            icon: '2️⃣',
            title: 'Chọn "Tìm kiếm Online"',
            message: 'Trong danh sách vừa hiện ra, hãy bấm vào nút "Tìm kiếm Online".',
            spotlight: {
                finder: () => {
                    const imgs = document.querySelectorAll('img[src*="PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZp"]');
                    let targetImg = null;
                    let maxX = -1;
                    for (const img of imgs) {
                        const r = img.getBoundingClientRect();
                        if (r.width > 0 && r.height > 0 && r.x > maxX) {
                            maxX = r.x;
                            targetImg = img;
                        }
                    }
                    if (targetImg) {
                        const r = targetImg.getBoundingClientRect();
                        let el = targetImg.parentElement;
                        for (let i = 0; i < 3 && el; i++) {
                            if (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') {
                                return {rect: el.getBoundingClientRect(), el};
                            }
                            el = el.parentElement;
                        }
                        return {rect: r, el: targetImg};
                    }
                    return null;
                }
            },
            fallbackSpotlight: {x: window.innerWidth - 70, y: window.innerHeight - 340, width: 50, height: 50},
            arrowDir: 'right',
            interactive: true
        },
        {
            key: 'type-search',
            icon: '3️⃣',
            title: 'Nhập từ khóa và Tìm kiếm',
            message: 'Hãy nhập từ khóa vào ô trống, sau đó bấm nút "Tìm kiếm" màu xanh để xuất kết quả.',
            spotlight: {
                finder: () => {
                    const input = findByPlaceholder('Nhập từ khóa...');
                    const btn = findByText('Tìm kiếm');
                    if (input && btn) {
                        const r1 = input.rect;
                        const r2 = btn.rect;
                        return {
                            rect: {
                                x: Math.min(r1.x, r2.x),
                                y: Math.min(r1.y, r2.y),
                                width: Math.max(r1.x + r1.width, r2.x + r2.width) - Math.min(r1.x, r2.x),
                                height: Math.max(r1.y + r1.height, r2.y + r2.height) - Math.min(r1.y, r2.y)
                            },
                            el: btn.el
                        };
                    }
                    return null;
                }
            },
            advanceArea: {
                finder: () => findByText('Tìm kiếm')
            },
            fallbackSpotlight: {x: window.innerWidth / 2 - 100, y: 150, width: 350, height: 40},
            arrowDir: 'up',
            interactive: true
        },
        {
            key: 'done',
            icon: '🎉',
            title: 'Tuyệt vời!',
            message: 'Bây giờ hình ảnh sẽ hiện ra, bạn chỉ cần bấm vào ảnh ưng ý để tải thẳng làm phông nền!',
            spotlight: null,
            isDone: true
        }
    ],
    'add-sound': [
        {
            key: 'intro',
            icon: '🔊',
            title: 'Khám phá Âm thanh',
            message: 'Hãy cùng tìm hiểu cách thêm âm thanh cho nhân vật của bạn nhé!',
            spotlight: null
        },
        {
            key: 'click-sound-tab',
            icon: '1️⃣',
            title: 'Chuyển sang thẻ Âm thanh',
            message: 'Nhấn vào thẻ "Âm thanh" (Sounds) ở góc trên bên trái màn hình.',
            spotlight: {
                finder: () => {
                    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
                    const tab = tabs.find(t => t.textContent.includes('Âm thanh') || t.textContent.includes('Sounds'));
                    if (tab) return {rect: tab.getBoundingClientRect(), el: tab};
                    return null;
                }
            },
            fallbackSpotlight: {x: 180, y: 10, width: 80, height: 40},
            arrowDir: 'up',
            interactive: true
        },
        {
            key: 'click-choose-sound',
            icon: '2️⃣',
            title: 'Mở thư viện Âm thanh',
            message: 'Nhấn vào biểu tượng chiếc loa (Chọn một âm thanh) ở góc dưới cùng bên trái để mở thư viện.',
            spotlight: {
                finder: () => findByAria('Chọn một âm thanh') || findByAria('Choose a Sound')
            },
            fallbackSpotlight: {x: 30, y: window.innerHeight - 80, width: 60, height: 60},
            arrowDir: 'left',
            interactive: true
        },
        {
            key: 'select-sound',
            icon: '👆',
            title: 'Chọn một âm thanh',
            message: 'Hãy bấm vào âm thanh đầu tiên trong danh sách (phần hình vuông, KHÔNG bấm vào nút Play nhỏ) để tải âm thanh đó về.',
            spotlight: {
                finder: () => {
                    const item = document.querySelector('[class*="library-item_library-item_"]');
                    return item ? {rect: item.getBoundingClientRect(), el: item} : null;
                }
            },
            fallbackSpotlight: {x: 100, y: 150, width: 100, height: 100},
            arrowDir: 'left',
            interactive: true
        },
        {
            key: 'play-sound',
            icon: '▶️',
            title: 'Nghe thử âm thanh',
            message: 'Tuyệt vời! Bây giờ hãy bấm vào nút Phát (màu tím) nằm bên dưới đồ thị sóng âm để nghe thử.',
            spotlight: {
                finder: () => {
                    if (document.querySelector('[class*="modal_modal-overlay_"]')) return null;
                    const btn = document.querySelector('[class*="sound-editor_round-button"]');
                    return btn ? {rect: btn.getBoundingClientRect(), el: btn} : null;
                }
            },
            fallbackSpotlight: {x: window.innerWidth / 2 - 30, y: window.innerHeight / 2, width: 60, height: 60},
            arrowDir: 'left',
            interactive: true
        },
        {
            key: 'delete-sound',
            icon: '🗑️',
            title: 'Xóa âm thanh',
            message: 'Nếu không thích, bạn có thể xóa nó. Nhấn vào dấu ✖ (hoặc biểu tượng thùng rác) ở góc phải của ô âm thanh.',
            spotlight: {
                finder: () => {
                    const btns = document.querySelectorAll('[class*="delete-button_delete-button"]');
                    if (btns.length > 0) return {rect: btns[0].getBoundingClientRect(), el: btns[0]};
                    return null;
                }
            },
            fallbackSpotlight: {x: 200, y: 100, width: 30, height: 30},
            arrowDir: 'left',
            interactive: true
        },
        {
            key: 'done',
            icon: '🎉',
            title: 'Hoàn thành!',
            message: 'Bạn đã nắm được cách thêm, nghe thử và xóa âm thanh rồi đấy! Bạn có thể tiếp tục tự do khám phá.',
            spotlight: null,
            isDone: true
        }
    ],
    'code-sprite': [
        {
            key: 'intro',
            icon: '🧩',
            title: 'Lập trình cho nhân vật',
            message: 'Bây giờ chúng ta sẽ học cách ghép các khối lệnh để làm cho nhân vật hoạt động nhé!',
            spotlight: null
        },
        {
            key: 'select-sprite',
            icon: '1️⃣',
            title: 'Chọn một nhân vật',
            message: 'Trước tiên, hãy chắc chắn rằng bạn đã chọn nhân vật ở khu vực nhân vật (dưới cùng bên phải).',
            spotlight: {
                finder: () => {
                    const sprite = document.querySelector('[class*="sprite-selector-item_sprite-selector-item_"]');
                    return sprite ? {rect: sprite.getBoundingClientRect(), el: sprite} : null;
                }
            },
            fallbackSpotlight: {x: window.innerWidth - 300, y: window.innerHeight - 150, width: 80, height: 80},
            arrowDir: 'down',
            interactive: true
        },
        {
            key: 'select-category',
            icon: '2️⃣',
            title: 'Chọn nhóm lệnh Sự kiện',
            message: 'Nhấn vào nhóm lệnh "Sự kiện" (hình tròn màu vàng) ở cột ngoài cùng bên trái.',
            spotlight: {
                finder: () => {
                    const obj = findByText('Sự kiện') || findByText('Events');
                    if (obj && obj.el) {
                        let btn = obj.el;
                        for (let i = 0; i < 5 && btn && btn !== document.body; i++) {
                            const r = btn.getBoundingClientRect();
                            if (r.height >= 50 && r.height <= 80 && r.width >= 50 && r.width <= 80) {
                                return { rect: {x: r.x + 12, y: r.y + 16, width: r.width - 24, height: r.height - 32}, el: btn };
                            }
                            btn = btn.parentElement;
                        }
                        // Fallback padded rect if container not found
                        const r = obj.rect;
                        return { rect: {x: Math.max(0, r.x), y: Math.max(0, r.y - 25), width: r.width, height: r.height + 25}, el: obj.el };
                    }
                    return null;
                }
            },
            fallbackSpotlight: {x: 20, y: 200, width: 60, height: 40},
            arrowDir: 'left',
            interactive: true
        },
        {
            key: 'drag-flag',
            icon: '3️⃣',
            title: 'Kéo khối lệnh Sự kiện',
            message: 'Kéo khối lệnh "khi bấm vào lá cờ xanh" từ danh sách và thả vào khu vực lập trình (khoảng trắng rộng lớn bên phải).',
            spotlight: {
                expandOnDrag: true,
                finder: (isDragging) => {
                    if (isDragging) {
                        const el = document.querySelector('.injectionDiv') || document.querySelector('.blocklySvg');
                        return el ? {rect: el.getBoundingClientRect(), el} : null;
                    } else {
                        const flyout = document.querySelector('.blocklyFlyout');
                        return flyout ? {rect: flyout.getBoundingClientRect(), el: flyout} : null;
                    }
                }
            },
            fallbackSpotlight: {x: 100, y: 200, width: 250, height: 400},
            arrowDir: 'left',
            interactive: false
        },
        {
            key: 'select-looks',
            icon: '4️⃣',
            title: 'Chọn nhóm lệnh Hiển thị',
            message: 'Tuyệt vời! Tiếp theo, nhấn vào nhóm lệnh "Hiển thị" (hình tròn màu tím).',
            spotlight: {
                finder: () => {
                    const obj = findByText('Hiển thị') || findByText('Looks');
                    if (obj && obj.el) {
                        let btn = obj.el;
                        for (let i = 0; i < 5 && btn && btn !== document.body; i++) {
                            const r = btn.getBoundingClientRect();
                            if (r.height >= 50 && r.height <= 80 && r.width >= 50 && r.width <= 80) {
                                return { rect: {x: r.x + 12, y: r.y + 16, width: r.width - 24, height: r.height - 32}, el: btn };
                            }
                            btn = btn.parentElement;
                        }
                        // Fallback padded rect if container not found
                        const r = obj.rect;
                        return { rect: {x: Math.max(0, r.x), y: Math.max(0, r.y - 25), width: r.width, height: r.height + 25}, el: obj.el };
                    }
                    return null;
                }
            },

            fallbackSpotlight: {x: 20, y: 100, width: 60, height: 40},
            arrowDir: 'left',
            interactive: true
        },
        {
            key: 'drag-say',
            icon: '5️⃣',
            title: 'Kéo khối lệnh Hiển thị',
            message: 'Kéo khối lệnh "nói Xin chào! trong 2 giây" và ghép nối nó vào dưới khối lệnh sự kiện lúc nãy.',
            spotlight: {
                expandOnDrag: true,
                finder: (isDragging) => {
                    if (isDragging) {
                        const el = document.querySelector('.injectionDiv') || document.querySelector('.blocklySvg');
                        return el ? {rect: el.getBoundingClientRect(), el} : null;
                    } else {
                        const flyout = document.querySelector('.blocklyFlyout');
                        return flyout ? {rect: flyout.getBoundingClientRect(), el: flyout} : null;
                    }
                }
            },
            fallbackSpotlight: {x: 100, y: 100, width: 250, height: 400},
            arrowDir: 'left',
            interactive: false
        },
        {
            key: 'done',
            icon: '🎉',
            title: 'Hoàn thành!',
            message: 'Bạn đã viết xong chương trình đầu tiên! Hãy nhấn vào lá cờ xanh ở trên cùng để xem nhân vật hoạt động nhé.',
            spotlight: null,
            isDone: true
        }
    ]
};

// ─── Curtain spotlight (4 divs around the hole) ───────────────────────────────
function Curtains ({rect, padding = 14}) {
    if (!rect) {
        return (
            <div
                style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(0,0,0,0.82)',
                    pointerEvents: 'all'
                }}
            />
        );
    }
    const x = Math.max(0, rect.x - padding);
    const y = Math.max(0, rect.y - padding);
    const w = rect.width + padding * 2;
    const h = rect.height + padding * 2;
    const dark = 'rgba(0,0,0,0.82)';
    return (
        <>
            {/* Top */}
            <div style={{position:'fixed',top:0,left:0,right:0,height:y,background:dark,pointerEvents:'all'}} />
            {/* Bottom */}
            <div style={{position:'fixed',top:y+h,left:0,right:0,bottom:0,background:dark,pointerEvents:'all'}} />
            {/* Left */}
            <div style={{position:'fixed',top:y,left:0,width:x,height:h,background:dark,pointerEvents:'all'}} />
            {/* Right */}
            <div style={{position:'fixed',top:y,left:x+w,right:0,height:h,background:dark,pointerEvents:'all'}} />
        </>
    );
}

// ─── Arrow component ──────────────────────────────────────────────────────────
function Arrow ({rect, dir, padding = 14}) {
    if (!rect || !dir) return null;
    const cx = rect.x + rect.width / 2;
    const cy = rect.y + rect.height / 2;
    const style = {position: 'fixed', zIndex: 100002, pointerEvents: 'none'};

    if (dir === 'up') {
        // Arrow pointing UP from below the spotlight
        style.left = cx - 16;
        style.top = rect.y + rect.height + padding + 2;
        return <div className={`${styles.arrow} ${styles.arrowUp}`} style={style} />;
    }
    if (dir === 'left') {
        // Arrow pointing LEFT from right of spotlight
        style.left = rect.x + rect.width + padding + 2;
        style.top = cy - 16;
        return <div className={`${styles.arrow} ${styles.arrowLeft}`} style={style} />;
    }
    if (dir === 'right') {
        // Arrow pointing RIGHT from left of spotlight
        style.left = rect.x - padding - 2 - 26; // arrow width is roughly 26
        style.top = cy - 16;
        return <div className={`${styles.arrow} ${styles.arrowRight}`} style={style} />;
    }
    return null;
}

// ─── Spotlight ring ───────────────────────────────────────────────────────────
function SpotlightRing ({rect, padding = 14}) {
    if (!rect) return null;
    return (
        <div
            className={styles.spotlightRing}
            style={{
                position: 'fixed',
                left: rect.x - padding,
                top: rect.y - padding,
                width: rect.width + padding * 2,
                height: rect.height + padding * 2,
                zIndex: 100001,
                pointerEvents: 'none'
            }}
        />
    );
}

// ─── Tooltip card ─────────────────────────────────────────────────────────────
function TooltipCard ({step, stepIndex, total, onNext, onSkip, spotlightRect}) {
    const PAD = 16;
    const TOOLTIP_W = 310;
    let pos = {};

    if (spotlightRect) {
        const r = spotlightRect;
        if (step.arrowDir === 'up') {
            // Below the spotlight
            pos = {
                left: Math.max(PAD, Math.min(r.x + r.width / 2 - TOOLTIP_W / 2, window.innerWidth - TOOLTIP_W - PAD)),
                top: r.y + r.height + 28 + 14
            };
        } else if (step.arrowDir === 'left') {
            // Right of spotlight
            pos = {
                left: r.x + r.width + 28 + 14,
                top: Math.max(PAD, r.y + r.height / 2 - 90)
            };
        } else if (step.arrowDir === 'right') {
            // Left of spotlight
            pos = {
                left: Math.max(PAD, r.x - TOOLTIP_W - 28 - 14),
                top: Math.max(PAD, r.y + r.height / 2 - 90)
            };
        } else {
            pos = {
                left: '50%',
                top: '50%',
                transform: 'translate(-50%,-50%)'
            };
        }
    } else {
        pos = {
            left: '50%',
            top: '50%',
            transform: 'translate(-50%,-50%)'
        };
    }

    let npcSide = 'left';
    if (step.arrowDir === 'left') {
        npcSide = 'right';
    } else if (step.arrowDir === 'right') {
        npcSide = 'left';
    } else {
        npcSide = (typeof pos.left === 'number' && pos.left < 150) ? 'right' : 'left';
    }

    return (
        <div
            className={styles.tooltipCard}
            style={{position: 'fixed', width: TOOLTIP_W, zIndex: 100003, ...pos}}
        >
            <img 
                src={npcImg} 
                style={{
                    position: 'absolute',
                    bottom: '-10px',
                    [npcSide]: '-100px',
                    height: '160px',
                    pointerEvents: 'none',
                    zIndex: -1,
                    filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))'
                }} 
            />
            {/* Progress bar */}
            <div className={styles.progressTrack}>
                <div
                    className={styles.progressFill}
                    style={{width: `${((stepIndex + 1) / total) * 100}%`}}
                />
            </div>

            <div className={styles.tooltipBody}>
                <div className={styles.stepMeta}>
                    <span className={styles.stepIcon}>{step.icon}</span>
                    <span className={styles.stepCounter}>Bước {stepIndex + 1}/{total}</span>
                </div>
                <h3 className={styles.tooltipTitle}>{step.title}</h3>
                <p className={styles.tooltipMsg}>{step.message}</p>
                {step.note && <div className={styles.tooltipNote}>{step.note}</div>}

                <div className={styles.tooltipActions}>
                    {!step.isDone && (
                        <button className={styles.skipBtn} onClick={onSkip}>Bỏ qua</button>
                    )}
                    <button
                        className={step.isDone ? styles.doneBtn : styles.nextBtn}
                        onClick={onNext}
                    >
                        {step.isDone ? '✅ Hoàn thành!' : 'Tiếp theo →'}
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Main TutorialOverlay component ──────────────────────────────────────────
class TutorialOverlay extends React.Component {
    constructor (props) {
        super(props);
        this.state = {
            stepIndex: 0,
            spotlightRect: null,
            spotlightEl: null
        };
        this.handleNext = this.handleNext.bind(this);
        this.handleResize = this.handleResize.bind(this);
        this.handleGlobalClick = this.handleGlobalClick.bind(this);
        this.handleGlobalMouseOver = this.handleGlobalMouseOver.bind(this);
        this.handleGlobalMouseDown = this.handleGlobalMouseDown.bind(this);
        this.handleGlobalMouseUp = this.handleGlobalMouseUp.bind(this);
        this._pollTimer = null;
        this._actionTriggeredForStep = -1;
    }

    componentDidMount () {
        window.addEventListener('resize', this.handleResize);
        window.addEventListener('click', this.handleGlobalClick, true);
        window.addEventListener('mouseover', this.handleGlobalMouseOver, true);
        window.addEventListener('mousedown', this.handleGlobalMouseDown, true);
        window.addEventListener('mouseup', this.handleGlobalMouseUp, true);
        window.addEventListener('pointerdown', this.handleGlobalMouseDown, true);
        window.addEventListener('pointerup', this.handleGlobalMouseUp, true);
        this.startPolling(0);
    }

    componentWillUnmount () {
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('click', this.handleGlobalClick, true);
        window.removeEventListener('mouseover', this.handleGlobalMouseOver, true);
        window.removeEventListener('mousedown', this.handleGlobalMouseDown, true);
        window.removeEventListener('mouseup', this.handleGlobalMouseUp, true);
        window.removeEventListener('pointerdown', this.handleGlobalMouseDown, true);
        window.removeEventListener('pointerup', this.handleGlobalMouseUp, true);
        this.stopPolling();
    }

    handleGlobalMouseDown (e) {
        this._mouseDownPos = {x: e.clientX, y: e.clientY};
        this.setState({isDragging: true}, () => this.updateSpotlight(this.state.stepIndex));
    }

    handleGlobalMouseUp (e) {
        const wasDragging = this.state.isDragging;
        if (!wasDragging) return; // Prevent double firing from pointerup and mouseup

        const dist = this._mouseDownPos && e.clientX !== undefined ? Math.hypot(e.clientX - this._mouseDownPos.x, e.clientY - this._mouseDownPos.y) : 0;
        this.setState({isDragging: false}, () => {
            this.updateSpotlight(this.state.stepIndex);
            const steps = TUTORIALS[this.props.tutorialKey];
            const step = steps ? steps[this.state.stepIndex] : null;
            // Auto advance if it's a drag step and we dragged a block into workspace
            if (step && step.spotlight && step.spotlight.expandOnDrag && dist > 20) {
                setTimeout(() => this.handleNext(true), 500);
            }
        });
    }

    handleGlobalMouseOver (e) {
        if (!this.state.spotlightRect) return;
        if (this._actionTriggeredForStep === this.state.stepIndex) return;

        const steps = TUTORIALS[this.props.tutorialKey];
        const step = steps[this.state.stepIndex];
        if (!step || !step.interactive || step.simulate !== 'hover') return;

        const { x, y, width, height } = this.state.spotlightRect;
        const pad = 14;
        
        if (
            e.clientX >= x - pad &&
            e.clientX <= x + width + pad &&
            e.clientY >= y - pad &&
            e.clientY <= y + height + pad
        ) {
            this._actionTriggeredForStep = this.state.stepIndex;
            setTimeout(() => {
                this.handleNext(true); // advance
            }, 300); // slight delay so hover finishes triggering UI
        }
    }

    handleGlobalClick (e) {
        if (!this.state.spotlightRect) return;
        if (this._actionTriggeredForStep === this.state.stepIndex) return;

        const steps = TUTORIALS[this.props.tutorialKey];
        const step = steps[this.state.stepIndex];
        if (!step || !step.interactive) return;

        let { x, y, width, height } = this.state.spotlightRect;
        
        if (step.advanceArea && step.advanceArea.finder) {
            const adv = step.advanceArea.finder();
            if (adv && adv.rect) {
                x = adv.rect.x;
                y = adv.rect.y;
                width = adv.rect.width;
                height = adv.rect.height;
            }
        }

        const pad = 14;
        
        // If user clicked inside the spotlight
        if (
            e.clientX >= x - pad &&
            e.clientX <= x + width + pad &&
            e.clientY >= y - pad &&
            e.clientY <= y + height + pad
        ) {
            this._actionTriggeredForStep = this.state.stepIndex;
            // Let the actual click propagate, then advance step
            setTimeout(() => {
                this.handleNext(true); // true = user manually clicked, skip auto-click
            }, 100);
        }
    }

    handleResize () {
        this.updateSpotlight(this.state.stepIndex);
    }

    startPolling (stepIndex) {
        this.stopPolling();
        this.updateSpotlight(stepIndex);
        // Poll every 400ms to catch dynamically opened menus
        this._pollTimer = setInterval(() => this.updateSpotlight(this.state.stepIndex), 400);
    }

    stopPolling () {
        if (this._pollTimer) {
            clearInterval(this._pollTimer);
            this._pollTimer = null;
        }
    }

    updateSpotlight (stepIndex) {
        const steps = TUTORIALS[this.props.tutorialKey];
        if (!steps) return;
        const step = steps[stepIndex];
        if (!step) return;

        let rect = null;
        let el = null;
        if (step.spotlight && step.spotlight.finder) {
            try { 
                const res = step.spotlight.finder(step.spotlight.expandOnDrag ? this.state.isDragging : false); 
                if (res) {
                    rect = res.rect;
                    el = res.el;
                }
            } catch (e) {}
        }
        if (!rect && step.fallbackSpotlight) {
            rect = step.fallbackSpotlight;
        }
        this.setState({spotlightRect: rect, spotlightEl: el});
    }

    handleNext (userAlreadyClicked = false) {
        // If event object is passed from onClick, treat it as not manually clicked
        if (userAlreadyClicked && typeof userAlreadyClicked !== 'boolean') {
            userAlreadyClicked = false;
        }

        const steps = TUTORIALS[this.props.tutorialKey];
        const step = steps[this.state.stepIndex];

        // Auto-click if user clicked the "Next" button in the tooltip instead of the actual element
        if (!userAlreadyClicked && step && step.interactive && this.state.spotlightEl) {
            try {
                const el = this.state.spotlightEl;
                if (step.simulate === 'hover') {
                    el.dispatchEvent(new MouseEvent('mouseenter', {bubbles: true, cancelable: true}));
                    el.dispatchEvent(new MouseEvent('mouseover', {bubbles: true, cancelable: true}));
                } else {
                    const rect = el.getBoundingClientRect();
                    const cx = rect.x + rect.width / 2;
                    const cy = rect.y + rect.height / 2;
                    const evtOpts = {bubbles: true, cancelable: true, clientX: cx, clientY: cy, button: 0};
                    el.dispatchEvent(new MouseEvent('mousedown', evtOpts));
                    try { el.dispatchEvent(new PointerEvent('pointerdown', evtOpts)); } catch(e){}
                    el.dispatchEvent(new MouseEvent('mouseup', evtOpts));
                    try { el.dispatchEvent(new PointerEvent('pointerup', evtOpts)); } catch(e){}
                    el.click();
                }
            } catch (e) {}
        }

        const nextIndex = this.state.stepIndex + 1;
        if (!steps || nextIndex >= steps.length) {
            this.props.onClose();
            return;
        }
        this.setState({stepIndex: nextIndex, spotlightRect: null, spotlightEl: null});
        this.startPolling(nextIndex);
    }

    render () {
        const {tutorialKey, onClose} = this.props;
        const steps = TUTORIALS[tutorialKey];
        if (!steps) return null;
        const {stepIndex, spotlightRect} = this.state;
        const step = steps[stepIndex];
        if (!step) return null;

        return ReactDOM.createPortal(
            <div className={styles.root}>
                {/* Dark curtain with spotlight hole */}
                <Curtains rect={spotlightRect} />

                {/* Pulsing ring around spotlight */}
                <SpotlightRing rect={spotlightRect} />

                {/* Arrow */}
                {step.interactive && (
                    <Arrow rect={spotlightRect} dir={step.arrowDir} />
                )}

                {/* Tooltip card */}
                <TooltipCard
                    step={step}
                    stepIndex={stepIndex}
                    total={steps.length}
                    spotlightRect={spotlightRect}
                    onNext={step.isDone ? onClose : this.handleNext}
                    onSkip={onClose}
                />
            </div>,
            document.body
        );
    }
}

export default TutorialOverlay;
