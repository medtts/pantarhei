
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================================================
    // 演出B：ダッシュボードの数値をガシャガシャ動かしてカウントアップ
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


document.addEventListener("DOMContentLoaded", () => {
    // 監視対象のセクションをすべて指定
    const sections = document.querySelectorAll('.mission-section, .roadmap-section, .dashboard-section, .vision-section, .risk-section, .requirements-section, .theseus-section, .investor-section');
    
    const observerOptions = {
        root: null, // 画面（ビューポート）を基準にする
        /* ★ここが重要！
           「0px 0px -20% 0px」にすることで、画面の底から「20%」上がった位置に
           見えない境界線（トリガーライン）を引き、そこに要素の頭が触れた瞬間に起動します。
        */
        rootMargin: "0px 0px -40% 0px", 
        threshold: 0 // 要素の頭（1ピクセル目）がラインに触れたら即実行
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 要素の頭が指定位置に到達したら
            if (entry.isIntersecting) {
                // クラスを付与して、CSSのアニメーションを一気に起動（すべて表示）
                entry.target.classList.add('is-revealed');
                // 一度表示したら、何度もパチパチしないように監視を解除
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // すべてのセクションの監視を開始
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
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