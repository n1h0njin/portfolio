// 1. 準備

// HTMLの中から、キャンバスと左カラムを探してくる
const canvas = document.getElementById("stars");
const profile = document.querySelector(".profile");

// キャンバスに2Dで絵を描くための道具（ペンのようなもの）
const ctx = canvas.getContext("2d");

// キャンバスの幅と高さを入れておく変数
let width = 0;
let height = 0;

// キャンバスの大きさを、左カラムの大きさに合わせる関数
function resize() {
    // 高解像度の画面（スマホやMacなど）でも、ぼけずに描くための倍率
    const dpr = window.devicePixelRatio || 1;

    width = profile.clientWidth;
    height = profile.clientHeight;

    // 実際に描く画素数は倍率をかけて増やし、座標は元のサイズのまま扱えるようにする
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resize(); // 最初に1回実行
window.addEventListener("resize", resize); //画面のサイズが変わったら、もう一度実行


// 2. 星を作る
const STAR_COUNT = 60; // 星の数
const LINK_DISTANCE = 100; // この距離（px）より近い星同士を線でつなぐ
const MOUSE_RADIUS = 150; // マウスからこの距離以内の線を明るくする

// マウスの位置。最初は画面のはるか外に置いておく（＝どの線も明るくならない）
const mouse = { x: -9999, y: -9999};

// 左カラムの上でマウスが動いたら、位置を記録する
profile.addEventListener("mousemove", (event) => {
    const rect = profile.getBoundingClientRect(); // 左カラムの画面上の位置
    mouse.x = event.clientX - rect.left; // 画面全体の座標を、左カラムの中の座標に変換
    mouse.y = event.clientY - rect.top;
});

// マウスが左カラムから出たら、また画面の外に戻す
profile.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
});

const stars = []; // 星を入れておく配列

for (let i =0; i < STAR_COUNT; i++) {
    stars.push({
        x: Math.random() * width, // 横の位置（0~幅のどこか）
        y: Math.random() * height, // 縦の位置（0~高さのどこか）
        r: Math.random() * 1.2 + 0.6, // 半径（0.6~1.8のどこか）
        vx: (Math.random() - 0.5) * 0.3, // 横の速さ（-0.15~0.15）
        vy: (Math.random() - 0.5) * 0.3, // 縦の速さ（-0.15~0.15）
    });
}



// 3. 星を描く

function draw() {
    // 前に書いたものを全部消す
    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
        // 速さの分だけ位置をずらす
        star.x += star.vx;
        star.y += star.vy;

        // 端に当たったら、向きを反対にする（跳ね返る）
        if (star.x < 0 || star.x > width) star.vx *= -1;
        if (star.y < 0 || star.y > height) star.vy *= -1;

        ctx.beginPath();

        ctx.beginPath(); // 新しく描き始める
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2); // 円の形を作る
        ctx.fillStyle = "rgba(255, 248, 239, 0.8)"; // 塗る色（少し透けた白）
        ctx.fill();
    }

    // 近い星同士を線でつなぐ
    for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
            const a = stars[i];
            const b = stars[j];

            // 2つの星の距離を測る（三平方の定理）
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distance = Math.hypot(dx, dy);

            // 近ければ線を引く
            if (distance < LINK_DISTANCE) {
                let alpha = (1 - distance / LINK_DISTANCE) * 0.35;

                // 線の真ん中の点と、マウスとの距離を測る
                const midX = (a.x + b.x) / 2;
                const midY = (a.y + b.y) / 2;
                const mouseDistance = Math.hypot(midX - mouse.x, midY - mouse.y);

                // マウスの近くの線はぐっと明るくする（0~0.9）
                if (mouseDistance < MOUSE_RADIUS) {
                    alpha = (1 - distance / LINK_DISTANCE) * 0.9;
                }

                ctx.beginPath();
                ctx.moveTo(a.x, a.y); // 星aにペンを置く
                ctx.lineTo(b.x, b.y); // 星bまで線を引く
                ctx.strokeStyle = `rgba(232, 176, 74, ${alpha})`; // 金色
                ctx.lineWidth = 1;
                ctx.stroke(); // 線を描く
            }
        }
    }

    // 次の画面の描き替えのタイミングで、もう一度 draw を呼ぶ
    requestAnimationFrame(draw);
}

// 「アニメーションを減らす」設定の人には、動かさずに1回だけ描く
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
    stars.forEach((star) => { star.vx = 0; star.vy = 0; });
}

draw();