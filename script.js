
let categories = [
  "總類",
  "哲學類",
  "宗教類",
  "科學類",
  "應用科學類",
  "社會科學類",
  "史地類",
  "世界史地類",
  "語言文學類",
  "藝術類"
];

// 細部分類資料
let details = [
  [
    "特藏",
    "目錄學／文獻學",
    "圖書資訊學／檔案學",
    "國學",
    "普通類書／普通百科全書",
    "連續性出版品／期刊",
    "普通會社／博物館學",
    "普通論叢",
    "普通叢書",
    "群經"
  ],
  [
    "哲學總論",
    "思想／學術",
    "中國哲學",
    "東方哲學",
    "西洋哲學",
    "邏輯學",
    "形上學",
    "心理學",
    "美學",
    "倫理學"
  ],
  [
    "宗教總論",
    "宗教學",
    "佛教",
    "道教",
    "基督教",
    "伊斯蘭教",
    "猶太教",
    "其他宗教",
    "神話",
    "術數／迷信"
  ],
  [
    "科學總論",
    "數學",
    "天文學",
    "物理學",
    "化學",
    "地球科學／地質學",
    "生物科學",
    "植物學",
    "動物學",
    "人類學"
  ],
  [
    "應用科學總論",
    "醫藥",
    "家政",
    "農業",
    "工程",
    "礦冶",
    "化學工程",
    "製造",
    "商業／各種營業",
    "商業／經營學"
  ],
  [
    "社會科學總論",
    "統計",
    "教育",
    "禮俗",
    "社會學",
    "經濟",
    "財政",
    "政治",
    "法律",
    "軍事"
  ],
  [
    "史地總論",
    "中國通史",
    "中國斷代史",
    "中國文化史",
    "中國外交史",
    "中國史料",
    "中國地理",
    "中國地方志",
    "中國地理類志",
    "中國遊記"
  ],
  [
    "",
    "世界史地",
    "海洋志",
    "亞洲史地",
    "歐洲史地",
    "美洲史地",
    "非洲史地",
    "大洋洲史地",
    "傳記",
    "文物考古"
  ],
  [
    "語言學總論",
    "文學總論",
    "中國文學",
    "中國文學總集",
    "中國文學別集",
    "中國各種文學",
    "東方文學",
    "西洋文學",
    "其他各國文學",
    "新聞學"
  ],
  [
    "藝術總論",
    "音樂",
    "建築藝術",
    "雕塑",
    "繪畫／書法",
    "攝影／電腦藝術",
    "應用美術",
    "技藝",
    "戲劇",
    "遊藝及休閒活動"
  ]
];

// 顯示細部分類
function showCategory(n) {
  document.getElementById("categoryTitle").innerText =
    categories[n];

  let content = "";

  for (let i = 0; i < 10; i++) {
    let code = String(n * 100 + i * 10).padStart(3, "0");

    if (details[n][i] != "") {
      content = content + "<p>" + code +
        "　" + details[n][i] + "</p>";
    }
  }

  document.getElementById("categoryList").innerHTML =
    content;
}

// 查詢分類號
function searchNumber() {
  let number = document.getElementById("number").value.trim();

  if (!/^\d{3}(\.\d+)?$/.test(number)) {
    document.getElementById("result").innerText =
      "請輸入正確的三位數分類號，例如080或857.7。";
    return;
  }

  let first = Number(number[0]);
  let second = Number(number[1]);

  let detail = details[first][second];

  if (detail == "") {
    detail = "此簡表未列出細分類";
  }

  document.getElementById("result").innerText =
    "查詢結果：" + categories[first] +
    "－" + detail;
}

// 預設顯示總類
showCategory(0);
