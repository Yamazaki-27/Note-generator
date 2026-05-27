import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import "./App.css";

const socket = io("https://game260527.onrender.com");

export default function App() {
  const [phase, setPhase] = useState("login"); // login | waiting | playing | result
  const [name, setName] = useState("");
  const [isHost, setIsHost] = useState(false);
  const [players, setPlayers] = useState([]);
  const [question, setQuestion] = useState(null);
  const [selected, setSelected] = useState(null);
  const [answerResult, setAnswerResult] = useState(null);
  const [questionEnd, setQuestionEnd] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [genre, setGenre] = useState("雑学");
  const [level, setLevel] = useState("ふつう");
  const [timeLimit, setTimeLimit] = useState(20);
  const [timeLeft, setTimeLeft] = useState(null);

  const GENRES = ["雑学", "歴史", "スポーツ", "エクセル関数", "今週のニュース"];
  const LEVELS = ["かんたん", "ふつう", "むずかしい"];
  const TIME_OPTIONS = [10, 20, 30];

  useEffect(() => {
    socket.on("joined", (data) => {
      setIsHost(data.isHost);
      setGenre(data.genre);
      setLevel(data.level);
      setTimeLimit(data.timeLimit);
      setPhase("waiting");
    });
    socket.on("settingsChanged", ({ genre, level, timeLimit }) => {
      setGenre(genre);
      setLevel(level);
      setTimeLimit(timeLimit);
    });
    socket.on("gameStarted", ({ genre, level, timeLimit }) => {
      setGenre(genre);
      setLevel(level);
      setTimeLimit(timeLimit);
    });
    socket.on("players", setPlayers);
    socket.on("question", (q) => {
      setQuestion(q);
      setSelected(null);
      setAnswerResult(null);
      setQuestionEnd(null);
      setTimeLeft(q.timeLimit);
      setPhase("playing");
    });
    socket.on("answerResult", (r) => setAnswerResult(r));
    socket.on("questionEnd", (r) => setQuestionEnd(r));
    socket.on("gameEnd", (r) => {
      setLeaderboard(r.leaderboard);
      setPhase("result");
    });
    socket.on("gameReset", () => {
      setPhase("waiting");
      setQuestion(null);
      setSelected(null);
      setAnswerResult(null);
      setQuestionEnd(null);
      setLeaderboard([]);
    });
    return () => socket.removeAllListeners();
  }, []);

  // カウントダウン
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0 || selected !== null || questionEnd !== null) return;
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, selected, questionEnd]);

  const join = () => {
    if (name.trim()) socket.emit("join", name.trim());
  };

  const answer = (i) => {
    if (selected !== null) return;
    setSelected(i);
    socket.emit("answer", i);
  };

  const changeSettings = (newGenre, newLevel, newTimeLimit) => {
    socket.emit("changeSettings", {
      genre: newGenre,
      level: newLevel,
      timeLimit: newTimeLimit
    });
  };

  if (phase === "login") {
    return (
      <div className="screen center">
        <h1>🎯 チームクイズ</h1>
        <input
          placeholder="名前を入力"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && join()}
        />
        <button onClick={join}>参加する</button>
      </div>
    );
  }

  if (phase === "waiting") {
    return (
      <div className="screen center">
        <h2>参加者一覧</h2>
        <ul className="player-list">
          {players.map((p) => (
            <li key={p.id}>{p.name} {p.id === socket.id ? "（あなた）" : ""}</li>
          ))}
        </ul>

        <div className="settings-box">
          <div className="settings-row">
            <span className="settings-label">ジャンル</span>
            <div className="settings-btns">
              {GENRES.map((g) => (
                <button
                  key={g}
                  className={`tag-btn ${genre === g ? "active" : ""}`}
                  onClick={() => isHost && changeSettings(g, level, timeLimit)}
                  disabled={!isHost}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <span className="settings-label">レベル</span>
            <div className="settings-btns">
              {LEVELS.map((l) => (
                <button
                  key={l}
                  className={`tag-btn ${level === l ? "active" : ""} ${l}`}
                  onClick={() => isHost && changeSettings(genre, l, timeLimit)}
                  disabled={!isHost}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <span className="settings-label">時間</span>
            <div className="settings-btns">
              {TIME_OPTIONS.map((t) => (
                <button
                  key={t}
                  className={`tag-btn ${timeLimit === t ? "active" : ""}`}
                  onClick={() => isHost && changeSettings(genre, level, t)}
                  disabled={!isHost}
                >
                  {t}秒
                </button>
              ))}
            </div>
          </div>
        </div>

        {isHost ? (
          <button className="start-btn" onClick={() => socket.emit("startGame")}>
            ゲームスタート！
          </button>
        ) : (
          <p className="waiting-msg">ホストの設定・スタートを待っています…</p>
        )}
      </div>
    );
  }

  if (phase === "playing") {
    return (
      <div className="screen">
        <div className="question-header">
          <span>Q{question.index + 1} / {question.total}</span>
          <span className={`timer ${timeLeft <= 5 ? "danger" : ""}`}>{timeLeft}秒</span>
        </div>
        <div className="timer-bar-wrap">
          <div
            className="timer-bar"
            style={{ width: `${(timeLeft / question.timeLimit) * 100}%`, background: timeLeft <= 5 ? "#f44336" : "#6c63ff" }}
          />
        </div>
        <h2 className="question-text">{question.question}</h2>
        <div className="choices">
          {question.choices.map((c, i) => {
            let cls = "choice";
            if (selected !== null) {
              if (questionEnd) {
                if (i === questionEnd.correctAnswer) cls += " correct";
                else if (i === selected) cls += " wrong";
              } else {
                if (i === selected) cls += " selected";
              }
            }
            return (
              <button key={i} className={cls} onClick={() => answer(i)}>
                {c}
              </button>
            );
          })}
        </div>
        {answerResult && !questionEnd && (
          <p className={`result-msg ${answerResult.correct ? "ok" : "ng"}`}>
            {answerResult.correct ? `⭕ 正解！ +${answerResult.scored}点` : "❌ 不正解…"}
          </p>
        )}
        {questionEnd && (
          <div className="mid-leaderboard">
            <h3>中間ランキング</h3>
            {questionEnd.leaderboard.map((p, i) => (
              <div key={p.id} className="rank-row">
                <span>{i + 1}位</span>
                <span>{p.name}</span>
                <span>{p.score}点</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (phase === "result") {
    return (
      <div className="screen center">
        <h2>🏆 最終結果</h2>
        {leaderboard.map((p, i) => (
          <div key={p.id} className="rank-row final">
            <span>{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}位`}</span>
            <span>{p.name}</span>
            <span>{p.score}点</span>
          </div>
        ))}
        {isHost && (
          <button className="start-btn" onClick={() => socket.emit("resetGame")}>
            もう一度遊ぶ
          </button>
        )}
      </div>
    );
  }
}
