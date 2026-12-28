
const catArea = document.getElementById("cat-area");

function createCat() {

    const cat = document.createElement("div");
    cat.className = "cat";

    cat.innerHTML = `
        <svg viewBox="0 0 120 120">

            <!-- 尾巴 -->
            <path d="M85 95 Q120 105 108 65"
                fill="none"
                stroke="#a68b70"
                stroke-width="12"
                stroke-linecap="round"/>

            <!-- 身體 -->
            <ellipse cx="60" cy="83"
                rx="28" ry="30"
                fill="#b49a7e"/>

            <!-- 頭與耳朵 -->
            <path d="M30 48
                     L28 12
                     L48 28
                     Q60 23 72 28
                     L92 12
                     L90 48
                     Q95 76 60 76
                     Q25 76 30 48Z"
                fill="#b49a7e"/>

            <!-- 額頭虎斑紋 -->
            <path d="M42 29 L50 44 L60 32
                     L70 44 L78 29"
                fill="none"
                stroke="#665344"
                stroke-width="4"/>

            <!-- 臉頰花紋 -->
            <path d="M30 48 L42 53
                     M30 59 L42 62
                     M90 48 L78 53
                     M90 59 L78 62"
                stroke="#665344"
                stroke-width="4"/>

            <!-- 身體花紋 -->
            <path d="M34 80 L46 85
                     M86 80 L74 85
                     M34 92 L46 97
                     M86 92 L74 97"
                stroke="#665344"
                stroke-width="4"/>

            <!-- 眼睛 -->
            <ellipse cx="45" cy="50"
                rx="7" ry="9" fill="#a8b875"/>

            <ellipse cx="75" cy="50"
                rx="7" ry="9" fill="#a8b875"/>

            <!-- 瞳孔 -->
            <ellipse cx="45" cy="50"
                rx="2" ry="7" fill="#292521"/>

            <ellipse cx="75" cy="50"
                rx="2" ry="7" fill="#292521"/>

            <!-- 鼻子 -->
            <path d="M54 61 L66 61 L60 67Z"
                fill="#c58b8b"/>

            <!-- 前掌 -->
            <ellipse cx="45" cy="108"
                rx="13" ry="7" fill="#b49a7e"/>

            <ellipse cx="75" cy="108"
                rx="13" ry="7" fill="#b49a7e"/>

        </svg>
    `;

    catArea.appendChild(cat);
}

createCat();

