// --- 捲動縮放動畫邏輯 (Intersection Observer) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15 // 元素有 15% 進入畫面時觸發
});

const elementsToAnimate = document.querySelectorAll('.animate-zoom');
elementsToAnimate.forEach((el) => observer.observe(el));

// --- 24節氣無限輪播邏輯 ---
const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// 動態取得一個項目移動的距離 (項目寬度 160px + gap 30px = 190px)
const getItemWidth = () => {
    const item = document.querySelector('.solar-item');
    return item.offsetWidth + 30;
};

let isAnimating = false; // 防止連點造成動畫錯亂

nextBtn.addEventListener('click', () => {
    if (isAnimating) return;
    isAnimating = true;

    const step = getItemWidth();

    // 設定動畫過渡並向左移動
    track.style.transition = 'transform 0.4s ease-in-out';
    track.style.transform = `translateX(-${step}px)`;

    // 動畫結束後，將第一個元素搬到最後面，並歸零位置
    setTimeout(() => {
        track.style.transition = 'none';
        track.appendChild(track.firstElementChild); // 頭搬到尾
        track.style.transform = 'translateX(0)';
        isAnimating = false;
    }, 400);
});

prevBtn.addEventListener('click', () => {
    if (isAnimating) return;
    isAnimating = true;

    const step = getItemWidth();

    // 往左滑：先瞬間把最後一個元素搬到最前面，並把軌道往左推
    track.style.transition = 'none';
    track.prepend(track.lastElementChild); // 尾搬到頭
    track.style.transform = `translateX(-${step}px)`;

    // 強制重繪後，啟動動畫滑回原位
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            track.style.transition = 'transform 0.4s ease-in-out';
            track.style.transform = 'translateX(0)';

            setTimeout(() => {
                isAnimating = false;
            }, 400);
        });
    });
});