const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

const questionBank = {
  雑学: {
    かんたん: [
      { question: "日本の首都はどこ？", choices: ["大阪", "東京", "京都", "名古屋"], answer: 1 },
      { question: "1 + 1 は？", choices: ["1", "2", "3", "4"], answer: 1 },
      { question: "空の色は？", choices: ["赤", "緑", "青", "黄"], answer: 2 },
      { question: "犬の鳴き声は？", choices: ["ニャー", "モー", "ワン", "コケコッコー"], answer: 2 },
      { question: "1週間は何日？", choices: ["5日", "6日", "7日", "8日"], answer: 2 },
    ],
    ふつう: [
      { question: "世界で一番高い山は？", choices: ["K2", "マッターホルン", "エベレスト", "富士山"], answer: 2 },
      { question: "水の化学式は？", choices: ["CO2", "O2", "H2O", "NaCl"], answer: 2 },
      { question: "日本の国旗の色は？", choices: ["青と白", "赤と白", "緑と白", "黄と白"], answer: 1 },
      { question: "1ダースは何個？", choices: ["10個", "11個", "12個", "13個"], answer: 2 },
      { question: "太陽系で一番大きい惑星は？", choices: ["土星", "天王星", "海王星", "木星"], answer: 3 },
    ],
    むずかしい: [
      { question: "光の速さは秒速約何km？", choices: ["10万km", "20万km", "30万km", "40万km"], answer: 2 },
      { question: "DNAの二重らせん構造を発見したのは誰？", choices: ["アインシュタイン", "ワトソンとクリック", "ニュートン", "ダーウィン"], answer: 1 },
      { question: "元素記号「Au」は何？", choices: ["銀", "銅", "金", "鉄"], answer: 2 },
      { question: "人体で最も硬い組織は？", choices: ["骨", "爪", "エナメル質", "軟骨"], answer: 2 },
      { question: "地球の自転周期は約何時間？", choices: ["22時間", "23時間", "24時間", "25時間"], answer: 2 },
    ],
  },
  歴史: {
    かんたん: [
      { question: "日本で最初の元号は？", choices: ["明治", "昭和", "大化", "平安"], answer: 2 },
      { question: "織田信長の後を継いだのは誰？", choices: ["徳川家康", "豊臣秀吉", "武田信玄", "上杉謙信"], answer: 1 },
      { question: "江戸幕府を開いたのは？", choices: ["豊臣秀吉", "織田信長", "徳川家康", "足利尊氏"], answer: 2 },
      { question: "奈良の大仏が建てられた時代は？", choices: ["弥生時代", "奈良時代", "平安時代", "室町時代"], answer: 1 },
      { question: "日本で最初に金印を受けたのはどの国？", choices: ["邪馬台国", "奴国", "大和国", "出雲国"], answer: 1 },
    ],
    ふつう: [
      { question: "関ヶ原の戦いが起きた年は？", choices: ["1590年", "1600年", "1615年", "1635年"], answer: 1 },
      { question: "明治維新が起きた年は？", choices: ["1858年", "1868年", "1878年", "1888年"], answer: 1 },
      { question: "第二次世界大戦が終わった年は？", choices: ["1943年", "1944年", "1945年", "1946年"], answer: 2 },
      { question: "ペリーが浦賀に来航した年は？", choices: ["1843年", "1853年", "1863年", "1873年"], answer: 1 },
      { question: "日本国憲法が施行された年は？", choices: ["1945年", "1946年", "1947年", "1948年"], answer: 2 },
    ],
    むずかしい: [
      { question: "壬申の乱が起きた年は？", choices: ["662年", "672年", "682年", "692年"], answer: 1 },
      { question: "元寇（文永の役）が起きた年は？", choices: ["1274年", "1281年", "1268年", "1290年"], answer: 0 },
      { question: "応仁の乱が始まった年は？", choices: ["1457年", "1467年", "1477年", "1487年"], answer: 1 },
      { question: "日清戦争の講和条約は？", choices: ["ポーツマス条約", "下関条約", "南京条約", "天津条約"], answer: 1 },
      { question: "大政奉還が行われた年は？", choices: ["1865年", "1866年", "1867年", "1868年"], answer: 2 },
    ],
  },
  スポーツ: {
    かんたん: [
      { question: "サッカーのワールドカップは何年ごとに開催される？", choices: ["2年", "4年", "6年", "8年"], answer: 1 },
      { question: "野球で三振は英語で？", choices: ["Strike", "Out", "Strikeout", "Three"], answer: 2 },
      { question: "オリンピックのシンボルは何色の輪？", choices: ["4色", "5色", "6色", "7色"], answer: 1 },
      { question: "バスケットボールのゴールの高さは？", choices: ["2.5m", "3m", "3.05m", "3.5m"], answer: 2 },
      { question: "テニスで40対40のことを何という？", choices: ["デュース", "マッチポイント", "ブレイク", "ラブ"], answer: 0 },
    ],
    ふつう: [
      { question: "マラソンの距離は？", choices: ["40km", "41.195km", "42.195km", "43km"], answer: 2 },
      { question: "サッカーの試合時間は？", choices: ["80分", "90分", "100分", "120分"], answer: 1 },
      { question: "ラグビーのトライは何点？", choices: ["3点", "4点", "5点", "6点"], answer: 2 },
      { question: "水泳の自由形で最も速いのは？", choices: ["平泳ぎ", "背泳ぎ", "バタフライ", "クロール"], answer: 3 },
      { question: "卓球のサービスでボールを何cm以上上げる？", choices: ["10cm", "16cm", "20cm", "25cm"], answer: 1 },
    ],
    むずかしい: [
      { question: "テニスのグランドスラムでないのは？", choices: ["ウィンブルドン", "全米オープン", "マスターズ", "全仏オープン"], answer: 2 },
      { question: "野球の完全試合とは？", choices: ["無失点試合", "無安打試合", "一人も出塁させない", "ノーヒットノーラン"], answer: 2 },
      { question: "F1の最高速度記録は約何km/h？", choices: ["250km/h", "300km/h", "372km/h", "400km/h"], answer: 2 },
      { question: "オリンピックで金メダルに含まれる金の割合は？", choices: ["100%", "50%以上", "6g以上", "純金"], answer: 2 },
      { question: "サッカーPKの距離は？", choices: ["10m", "11m", "12m", "13m"], answer: 1 },
    ],
  },
  今週のニュース: {
    かんたん: [
      { question: "5月に現役引退を発表したテニス選手は？", choices: ["大坂なおみ", "錦織圭", "西岡良仁", "内山靖崇"], answer: 1 },
      { question: "カンヌ映画祭で日本人初の女優賞を受賞したのは？", choices: ["広瀬すず", "石原さとみ", "岡本多緒", "吉永小百合"], answer: 2 },
      { question: "5月に日経平均株価が史上初めて突破した水準は？", choices: ["5万円", "6万円", "7万円", "8万円"], answer: 1 },
      { question: "5月に劇場版が4作連続で興行100億円を突破した人気アニメは？", choices: ["ワンピース", "ドラゴンボール", "名探偵コナン", "鬼滅の刃"], answer: 2 },
      { question: "任天堂が5月に値上げを発表したゲーム機は？", choices: ["Switch Lite", "Switch 初代", "Switch 2", "ゲームボーイ"], answer: 2 },
    ],
    ふつう: [
      { question: "5月、日本企業初めて年間売上50兆円を突破した企業は？", choices: ["ソニー", "トヨタ自動車", "ソフトバンク", "パナソニック"], answer: 1 },
      { question: "5月の米中首脳会談が行われた都市は？", choices: ["上海", "香港", "北京", "深圳"], answer: 2 },
      { question: "子ども・子育て支援金の給与天引きが始まった時期は？", choices: ["4月支給分から", "5月支給分から", "6月支給分から", "来年1月から"], answer: 1 },
      { question: "任天堂 Switch 2 の定価はいくら？", choices: ["49,980円", "54,980円", "59,980円", "64,980円"], answer: 2 },
      { question: "5月に兵庫県で民家として初めて国宝に指定されたのは何件？", choices: ["1件", "2件", "3件", "4件"], answer: 1 },
    ],
    むずかしい: [
      { question: "2026年度の子ども・子育て支援金率は？", choices: ["0.12%", "0.18%", "0.23%", "0.36%"], answer: 2 },
      { question: "日経平均株価が6.3万円を突破したのは5月何日？", choices: ["5月5日", "5月7日", "5月10日", "5月15日"], answer: 1 },
      { question: "米中首脳会談で習近平が批判した日本の首相は？", choices: ["岸田文雄", "石破茂", "高市早苗", "菅義偉"], answer: 2 },
      { question: "Switch 2 の発売時点での販売台数は？", choices: ["1200万台", "1520万台", "1986万台", "2100万台"], answer: 2 },
      { question: "カンヌ映画祭女優賞を受賞した岡本多緒さん、日本人では何人目？", choices: ["2人目", "3人目", "5人目", "初めて"], answer: 3 },
    ],
  },
  エクセル関数: {
    かんたん: [
      { question: "セルの合計を求める関数は？", choices: ["AVERAGE", "COUNT", "SUM", "MAX"], answer: 2 },
      { question: "セルの平均を求める関数は？", choices: ["SUM", "AVERAGE", "MEDIAN", "MODE"], answer: 1 },
      { question: "セルの最大値を求める関数は？", choices: ["MIN", "MAX", "LARGE", "TOP"], answer: 1 },
      { question: "セルの最小値を求める関数は？", choices: ["MIN", "MAX", "SMALL", "LOW"], answer: 0 },
      { question: "セルの個数を数える関数は？", choices: ["SUM", "COUNT", "COUNTA", "NUM"], answer: 1 },
    ],
    ふつう: [
      { question: "条件に合うセルだけ合計する関数は？", choices: ["SUMIF", "COUNTIF", "AVERAGEIF", "IFSSUM"], answer: 0 },
      { question: "条件によって結果を分ける関数は？", choices: ["CHOOSE", "SWITCH", "IF", "CASE"], answer: 2 },
      { question: "文字列を検索して置換する関数は？", choices: ["FIND", "SEARCH", "REPLACE", "SUBSTITUTE"], answer: 3 },
      { question: "今日の日付を返す関数は？", choices: ["NOW()", "DATE()", "TODAY()", "TIME()"], answer: 2 },
      { question: "縦方向に検索して値を返す関数は？", choices: ["HLOOKUP", "VLOOKUP", "INDEX", "MATCH"], answer: 1 },
    ],
    むずかしい: [
      { question: "複数条件で合計する関数は？", choices: ["SUMIF", "SUMIFS", "SUMPRODUCT", "DSUM"], answer: 1 },
      { question: "行番号と列番号でセルの値を返す関数は？", choices: ["VLOOKUP", "HLOOKUP", "INDEX", "OFFSET"], answer: 2 },
      { question: "XLOOKUP の説明として正しいのは？", choices: ["横方向のみ検索", "縦横両方向を検索できる", "VLOOKUPと全く同じ", "数値のみ対応"], answer: 1 },
      { question: "配列の中で指定した値の順位を返す関数は？", choices: ["RANK", "MATCH", "LARGE", "ORDER"], answer: 1 },
      { question: "エラー時に別の値を返す関数は？", choices: ["IFERROR", "ISERROR", "ERROR.TYPE", "IFNA"], answer: 0 },
    ],
  },
};

let gameState = {
  phase: "waiting",
  players: {},
  currentQuestion: 0,
  answers: {},
  genre: "雑学",
  level: "ふつう",
  timeLimit: 20,
  activeQuestions: [],
  questionStartTime: null
};

let questionTimer = null;

function resetGame() {
  if (questionTimer) { clearTimeout(questionTimer); questionTimer = null; }
  const players = {};
  Object.entries(gameState.players).forEach(([id, p]) => {
    players[id] = { name: p.name, score: 0, isHost: p.isHost };
  });
  gameState = {
    phase: "waiting",
    players,
    currentQuestion: 0,
    answers: {},
    genre: "雑学",
    level: "ふつう",
    timeLimit: 20,
    activeQuestions: [],
    questionStartTime: null
  };
}

function getLeaderboard() {
  return Object.entries(gameState.players)
    .map(([id, p]) => ({ id, name: p.name, score: p.score }))
    .sort((a, b) => b.score - a.score);
}

io.on("connection", (socket) => {
  console.log("接続:", socket.id);

  // 参加
  socket.on("join", (name) => {
    gameState.players[socket.id] = { name, score: 0, isHost: false };

    // 最初の参加者がホスト
    if (Object.keys(gameState.players).length === 1) {
      gameState.players[socket.id].isHost = true;
    }

    socket.emit("joined", {
      isHost: gameState.players[socket.id].isHost,
      phase: gameState.phase,
      genre: gameState.genre,
      level: gameState.level,
      timeLimit: gameState.timeLimit
    });
    io.emit("players", getLeaderboard());
  });

  // ジャンル・レベル・タイマー変更（ホストのみ）
  socket.on("changeSettings", ({ genre, level, timeLimit }) => {
    if (!gameState.players[socket.id]?.isHost) return;
    if (questionBank[genre]?.[level]) {
      gameState.genre = genre;
      gameState.level = level;
      if ([10, 20, 30].includes(timeLimit)) gameState.timeLimit = timeLimit;
      io.emit("settingsChanged", { genre, level, timeLimit: gameState.timeLimit });
    }
  });

  // ゲーム開始（ホストのみ）
  socket.on("startGame", () => {
    if (!gameState.players[socket.id]?.isHost) return;
    gameState.phase = "playing";
    gameState.currentQuestion = 0;
    gameState.answers = {};
    gameState.activeQuestions = [...questionBank[gameState.genre][gameState.level]];
    Object.keys(gameState.players).forEach(id => {
      gameState.players[id].score = 0;
    });
    io.emit("gameStarted", { genre: gameState.genre, level: gameState.level, timeLimit: gameState.timeLimit });
    sendQuestion();
  });

  // 回答
  socket.on("answer", (choiceIndex) => {
    if (gameState.phase !== "playing") return;
    if (gameState.answers[socket.id] !== undefined) return;

    const q = gameState.activeQuestions[gameState.currentQuestion];
    const correct = choiceIndex === q.answer;
    gameState.answers[socket.id] = choiceIndex;

    let scored = 0;
    if (correct) {
      const elapsed = (Date.now() - gameState.questionStartTime) / 1000;
      scored = Math.max(50, Math.round(100 - (elapsed / gameState.timeLimit) * 50));
      gameState.players[socket.id].score += scored;
    }

    socket.emit("answerResult", { correct, scored });

    // 全員回答したら次へ
    const playerIds = Object.keys(gameState.players);
    const answeredIds = Object.keys(gameState.answers);
    if (playerIds.every(id => answeredIds.includes(id))) {
      if (questionTimer) { clearTimeout(questionTimer); questionTimer = null; }
      setTimeout(nextQuestion, 1500);
    }
  });

  // リセット（ホストのみ）
  socket.on("resetGame", () => {
    if (!gameState.players[socket.id]?.isHost) return;
    resetGame();
    io.emit("gameReset");
  });

  socket.on("disconnect", () => {
    console.log("切断:", socket.id);
    const wasHost = gameState.players[socket.id]?.isHost;
    delete gameState.players[socket.id];
    delete gameState.answers[socket.id];

    // ホストが抜けたら次の人がホストに
    if (wasHost) {
      const ids = Object.keys(gameState.players);
      if (ids.length > 0) gameState.players[ids[0]].isHost = true;
    }
    io.emit("players", getLeaderboard());
  });
});

function sendQuestion() {
  if (questionTimer) { clearTimeout(questionTimer); questionTimer = null; }
  const q = gameState.activeQuestions[gameState.currentQuestion];
  gameState.answers = {};
  gameState.questionStartTime = Date.now();

  io.emit("question", {
    index: gameState.currentQuestion,
    total: gameState.activeQuestions.length,
    question: q.question,
    choices: q.choices,
    timeLimit: gameState.timeLimit
  });

  questionTimer = setTimeout(() => {
    questionTimer = null;
    nextQuestion();
  }, gameState.timeLimit * 1000);
}

function nextQuestion() {
  if (questionTimer) { clearTimeout(questionTimer); questionTimer = null; }
  const q = gameState.activeQuestions[gameState.currentQuestion];
  io.emit("questionEnd", {
    correctAnswer: q.answer,
    leaderboard: getLeaderboard()
  });

  gameState.currentQuestion++;
  if (gameState.currentQuestion < gameState.activeQuestions.length) {
    setTimeout(sendQuestion, 3000);
  } else {
    gameState.phase = "result";
    setTimeout(() => {
      io.emit("gameEnd", { leaderboard: getLeaderboard() });
    }, 3000);
  }
}

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`サーバー起動: http://localhost:${PORT}`);
});
