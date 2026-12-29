
const catArea = document.getElementById("cat-area");

// 隨機選取陣列中的一個項目
function weightedPick(array) {
    const totalWeight = array.reduce(
        (sum, item) => sum + item.weight, 0
    );

    let random = Math.random() * totalWeight;

    for (const item of array) {
        random -= item.weight;

        if (random < 0) {
            return item;
        }
    }

    return array[array.length - 1];
}

    return array[Math.floor(Math.random() * array.length)];
}

// 毛色組合

const coatColors = [
    {
        name: "奶油色",
        base: "#eddbc0",
        stripe: "#c5a47c",
        weight: 1,
        blackPaws: false,
        specialTail: "white"
    },
    {
        name: "銀灰色",
        base: "#b5b5b5",
        stripe: "#626262",
        weight: 1,
        blackPaws: true,
        specialTail: "black"
    },
    {
        name: "橘色",
        base: "#e5ae68",
        stripe: "#b66b30",
        weight: 2,
        blackPaws: false,
        specialTail: "white"
    },
    {
        name: "棕色",
        base: "#b49a7e",
        stripe: "#665344",
        weight: 2,
        blackPaws: true,
        specialTail: "black"
    },
    {
        name: "深棕色",
        base: "#8c7560",
        stripe: "#45372c",
        weight: 3,
        blackPaws: true,
        specialTail: "black"
    }
];


// 眼睛顏色
const eyeColors = [
    "#83a875",
    "#a8b875",
    "#d6c16b",
    "#c89542"
];

// 身體花紋

const patterns = [
    {
        name: "魚骨紋",
        weight: 3,
        path: `M34 80 L46 85
               M86 80 L74 85
               M34 92 L46 97
               M86 92 L74 97`
    },
    {
        name: "古典紋",
        weight: 1,
        path: `M35 78 Q58 77 48 94
               Q38 105 36 90
               M85 78 Q62 77 72 94
               Q82 105 84 90`
    },
    {
        name: "斑點紋",
        weight: 1,
        path: `M38 80 h3
               M45 92 h3
               M79 80 h3
               M72 92 h3
               M38 100 h3
               M79 100 h3`
    }
];


function createCat() {

    // 隨機決定虎斑外觀
    
// 隨機決定虎斑外觀
const coat = weightedPick(coatColors);
const eyes = randomPick(eyeColors);
const pattern = weightedPick(patterns);

// 下巴顏色
const chin = weightedPick([
    { name: "原色", color: coat.base, weight: 5 },
    { name: "白色", color: "#fffaf3", weight: 3 },
    { name: "奶油色", color: "#f0dfba", weight: 2 }
]);

// 襪子顏色
const pawOptions = [
    { name: "原色", color: coat.base, weight: 7 },
    { name: "白色", color: "#fffaf3", weight: 3 }
];

// 只有特定毛色可以生成黑襪子
if (coat.blackPaws) {
    pawOptions.push({
        name: "黑色",
        color: "#302b28",
        weight: 3
    });
}

const paws = weightedPick(pawOptions);
    const coat = randomPick(coatColors);
    const eyes = randomPick(eyeColors);
    const pattern = randomPick(patterns);

    const whiteChin = Math.random() < 0.3;
    const whitePaws = Math.random() < 0.3;

    const cat = document.createElement("div");
    cat.className = "cat";

    cat.innerHTML = `
        <svg viewBox="0 0 120 120">

            
            <!-- 尾巴底色 -->
            <path d="M85 95 Q120 105 108 65"
                fill="none"
                stroke="${coat.base}"
                stroke-width="12"
                stroke-linecap="round"/>
            
            <!-- 尾巴環紋 -->
            <path d="M98 94 L105 101
                     M106 82 L116 84"
                stroke="${coat.stripe}"
                stroke-width="4"/>
            
            <!-- 尾尖 -->
            <path d="M110.16 71.22 Q109.44 69.8 108 65"
                fill="none"
                stroke="${tail.color}"
                stroke-width="12"
                stroke-linecap="round"/>


            <!-- 身體 -->
            <ellipse cx="60" cy="83"
                rx="28" ry="30"
                fill="${coat.base}"/>

            <!-- 身體花紋 -->
            <path d="${pattern.path}"
                fill="none"
                stroke="${coat.stripe}"
                stroke-width="4"
                stroke-linecap="round"/>

            <!-- 頭與耳朵 -->
            <path d="M30 48
                     L28 12
                     L48 28
                     Q60 23 72 28
                     L92 12
                     L90 48
                     Q95 76 60 76
                     Q25 76 30 48Z"
                fill="${coat.base}"/>

            <!-- 額頭虎斑紋 -->
            <path d="M42 29 L50 44 L60 32
                     L70 44 L78 29"
                fill="none"
                stroke="${coat.stripe}"
                stroke-width="4"/>

            <!-- 臉頰花紋 -->
            <path d="M30 48 L42 53
                     M30 59 L42 62
                     M90 48 L78 53
                     M90 59 L78 62"
                stroke="${coat.stripe}"
                stroke-width="4"/>
        
            <!-- 下巴 -->
            <ellipse cx="60" cy="67"
                rx="14" ry="8"
                fill="${chin.color}"/>

            <!-- 眼睛 -->
            <ellipse cx="45" cy="50"
                rx="7" ry="9" fill="${eyes}"/>

            <ellipse cx="75" cy="50"
                rx="7" ry="9" fill="${eyes}"/>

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
                rx="13" ry="7"
                fill="${paws.color}"/>

            <ellipse cx="75" cy="108"
                rx="13" ry="7"
                fill="${paws.color}"/>

        </svg>
    `;

    catArea.appendChild(cat);
}

for (let i = 0; i < 500; i++) {
    createCat();
}
// 隨機決定虎斑外觀
const coat = weightedPick(coatColors);
const eyes = randomPick(eyeColors);
const pattern = weightedPick(patterns);

// 下巴顏色
const chin = weightedPick([
    { name: "原色", color: coat.base, weight: 5 },
    { name: "白色", color: "#fffaf3", weight: 3 },
    { name: "奶油色", color: "#f0dfba", weight: 2 }
]);

// 襪子顏色
const pawOptions = [
    { name: "原色", color: coat.base, weight: 7 },
    { name: "白色", color: "#fffaf3", weight: 3 }
];

// 只有特定毛色可以生成黑襪子
if (coat.blackPaws) {
    pawOptions.push({
        name: "黑色",
        color: "#302b28",
        weight: 3
    });
}

const paws = weightedPick(pawOptions);


// 尾尖顏色選項
const tailOptions = [
    {
        name: "原色",
        color: coat.base,
        weight: 8
    }
];

if (coat.specialTail === "black") {
    tailOptions.push({
        name: "黑色",
        color: "#302b28",
        weight: 2
    });
}

if (coat.specialTail === "white") {
    tailOptions.push({
        name: "白色",
        color: "#fffaf3",
        weight: 2
    });
}

const tail = weightedPick(tailOptions);

);
