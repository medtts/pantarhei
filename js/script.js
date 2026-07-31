
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================================================
    // ダッシュボードの数値をカウントアップ
    // ==========================================================================
    const dashboardCards = document.querySelectorAll('.dashboard-grid .card');
    
    dashboardCards.forEach(card => {
        const valueElement = card.querySelector('.value');
        const targetText = valueElement.textContent; // 元の文字（例: 「12分43秒」や「─63℃」）
        
        // 数値の部分だけを抽出してアニメーションさせる設定
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    let count = 0;
                    const duration = 40; // カウントアップの実行回数
                    
                    const interval = setInterval(() => {
                        // ランダムな英数字や記号をガシャガシャ表示してサイバー感を出す
                        valueElement.textContent = targetText.replace(/[0-9]/g, () => Math.floor(Math.random() * 10));
                        count++;
                        
                        if (count >= duration) {
                            clearInterval(interval);
                            valueElement.textContent = targetText; // 最後に正しい数値に戻す
                        }
                    }, 30); // 30ミリ秒ごとに書き換え
                    
                    observer.unobserve(card);
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(card);
    });
});


// document.addEventListener("DOMContentLoaded", () => {
//     // 監視対象のセクションをすべて指定
//     const sections = document.querySelectorAll('.mission-section, .roadmap-section, .dashboard-section, .vision-section, .risk-section, .requirements-section, .theseus-section, .investor-section');
    
//     const observerOptions = {
//         root: null, // 画面（ビューポート）を基準にする
//         /* 
//            「0px 0px -20% 0px」にすることで、画面の底から「20%」上がった位置に
//            見えない境界線（トリガーライン）を引き、そこに要素の頭が触れた瞬間に起動します。
//         */
//         rootMargin: "0px 0px -40% 0px", 
//         threshold: 0 // 要素の頭（1ピクセル目）がラインに触れたら即実行
//     };

//     const sectionObserver = new IntersectionObserver((entries, observer) => {
//         entries.forEach(entry => {
//             // 要素の頭が指定位置に到達したら
//             if (entry.isIntersecting) {
//                 // クラスを付与して、CSSのアニメーションを一気に起動（すべて表示）
//                 entry.target.classList.add('is-revealed');
//                 // 一度表示したら、何度もパチパチしないように監視を解除
//                 observer.unobserve(entry.target);
//             }
//         });
//     }, observerOptions);

//     // すべてのセクションの監視を開始
//     sections.forEach(section => {
//         sectionObserver.observe(section);
//     });
// });
document.addEventListener("DOMContentLoaded", () => {
    // 監視対象のセクションをすべて指定
    const sections = document.querySelectorAll('.mission-section, .roadmap-section, .dashboard-section, .vision-section, .risk-section, .requirements-section, .theseus-section, .investor-section');
    
    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -40% 0px", 
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // すべてのセクションの監視を開始
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    /* 
      【追加】ロード画面が明けたとき、すでに画面内にあるセクションを強制的に光らせる（または
      ロード画面が完全に消えるミリ秒に合わせて setTimeout の時間を調整してください）
    */
    setTimeout(() => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            // セクションの頭が画面の高さ（window.innerHeight）より上にある＝すでに画面内（または通過済み）
            if (rect.top < window.innerHeight * 0.8) {
                section.classList.add('is-revealed');
                sectionObserver.unobserve(section);
            }
        });
    }, 500); // ロード画面が消える大体の時間（ミリ秒）に合わせて調整してください
});


/////////////////////////////////////////////////////////////////////
const bg = document.getElementById('target-bg');

        window.addEventListener('mousemove', (e) => {
            // 画面のサイズを取得
            const width = window.innerWidth;
            const height = window.innerHeight;

            // マウスの基準位置を画面の中心（0, 0）にし、-0.5 〜 0.5 の範囲に変換
            const mouseX = (e.clientX / width) - 0.5;
            const mouseY = (e.clientY / height) - 0.5;

            /* 動かす最大範囲（ピクセル）
               ※画面幅いっぱいにしているため、あまり大きく動かすと画像の端（白地）が見えてしまいます。
               もしもっと大きく動かしたい場合は、CSSの `.bg-image` の `width`, `height` を 120% にし、
               `top`, `left` を -10% に広げてください。
            */
            const moveRangeX = 30; // 横方向の移動量
            const moveRangeY = 20; // 縦方向の移動量

            // 平行移動（translate）の値を計算
            const moveX = mouseX * moveRangeX;
            const moveY = mouseY * moveRangeY;

            // 画像を動かす
            bg.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

// ==========================================================================
// スクロール
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    const toTopBtn = document.getElementById('to-top-btn');
    const header = document.getElementById('header');
    const logo = document.getElementById('logo');
    const nav = document.getElementById('btn-nav-apply');

    if(hero && toTopBtn) {
        window.addEventListener('scroll', () => {
            const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
            const scrollPosition = window.scrollY;

            if(scrollPosition > heroBottom) {
                toTopBtn.classList.add('is-active');
                header.classList.add('is-active');
                logo.classList.add('is-active');
                nav.classList.add('is-active');
            }else{
                toTopBtn.classList.remove('is-active');
                header.classList.remove('is-active');
                logo.classList.remove('is-active');
                nav.classList.remove('is-active');
            }
        });

        toTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
// ==========================================================================
// タイピング
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    const typingTextEl = document.getElementById('typing-text');
    const introLoader = document.getElementById('intro-loader');
    const glassEl = document.querySelector('.glass');

    // 表示したいテキスト
    const message = "[INITIALIZING: PROJECT_PANTA_RHEI...]\n[LOADING MARS HABITATION DATA...]";
    let charIndex = 0;

    // 1文字ずつタイピング表示する関数
    function typeText() {
        if (charIndex < message.length) {
            typingTextEl.textContent += message.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 40); // 文字が出現するスピード（ミリ秒）
        } else {
            // すべての文字が表示し終わったあとの処理
            setTimeout(() => {
                // 1. ローダーをフェードアウト
                introLoader.classList.add('is-loaded');

                // 2. ローダーが消えたタイミングで .glass のアニメーションを開始
                setTimeout(() => {
                    if (glassEl) {
                        glassEl.classList.add('is-animate');
                    }
                }, 400); // ローダーのフェードアウト途中に開始
            }, 600); // すべて表示されたあとに停止しておく時間
        }
    }

    // タイピング開始
    typeText();
});

// ==========================================================================
// ハンバーガーメニューの開閉制御
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const spMenu = document.getElementById('sp-menu');
    const spLinks = document.querySelectorAll('.sp-link');

    const closeMenu = () => {
        if (hamburger && spMenu) {
            hamburger.classList.remove('is-active');
            spMenu.classList.remove('is-active');
            document.body.style.overflow = '';
        }
    };

    if (hamburger && spMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = spMenu.classList.toggle('is-active');
            hamburger.classList.toggle('is-active', isOpen);
            document.body.classList.toggle('menu-open', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        spLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }
});