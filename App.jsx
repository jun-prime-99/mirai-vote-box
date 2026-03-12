import { useState } from "react";

const topics = [
  {
    id: 1,
    category: "税制",
    title: "消費税率をどうすべきか？",
    description: "あなたが望む消費税のあり方を選んでください。",
    icon: "💴",
    totalVotes: 12847,
    options: [
      { id: "a", label: "現状維持（10%）", impact: "医療・介護サービスを現水準で維持できる", votes: 3200, color: "#10b981" },
      { id: "b", label: "引き下げ（5%）", impact: "家計負担が減る一方、公共サービスが年間約5兆円削減", votes: 6100, color: "#06b6d4" },
      { id: "c", label: "廃止（0%）", impact: "消費活性化の一方、社会保障費に深刻な影響", votes: 3547, color: "#8b5cf6" },
    ],
  },
  {
    id: 2,
    category: "社会保障",
    title: "年金受給開始年齢をどうすべきか？",
    description: "少子高齢化の中での年金制度のあり方について意見を聞かせてください。",
    icon: "👴",
    totalVotes: 9234,
    options: [
      { id: "a", label: "現状維持（65歳〜）", impact: "制度の持続性に懸念、受給額の減少リスクあり", votes: 2800, color: "#10b981" },
      { id: "b", label: "引き下げ（60歳〜）", impact: "早期受給が可能になるが、月々の受給額が約30%減少", votes: 4100, color: "#06b6d4" },
      { id: "c", label: "引き上げ（70歳〜）", impact: "受給額が約42%増加、制度の財政安定に貢献", votes: 2334, color: "#f59e0b" },
    ],
  },
  {
    id: 3,
    category: "教育",
    title: "大学教育費の無償化範囲は？",
    description: "高等教育へのアクセス平等化についての意見を聞かせてください。",
    icon: "🎓",
    totalVotes: 7891,
    options: [
      { id: "a", label: "全員無償化", impact: "年間約4.5兆円の財政負担、教育格差を根本的に解消", votes: 4200, color: "#10b981" },
      { id: "b", label: "低所得世帯のみ", impact: "現行制度を拡充、年間約1兆円の追加財政負担", votes: 2900, color: "#06b6d4" },
      { id: "c", label: "現状維持", impact: "奨学金制度を継続、若者の債務問題は継続", votes: 791, color: "#ef4444" },
    ],
  },
];

const benefits = [
  { name: "高額療養費制度", amount: "月最大約8万円", category: "医療", icon: "🏥" },
  { name: "児童手当", amount: "月1.5万円（3歳未満）", category: "子育て", icon: "👶" },
  { name: "失業給付", amount: "賃金の50〜80%", category: "雇用", icon: "💼" },
  { name: "住宅ローン控除", amount: "年最大40万円", category: "住宅", icon: "🏠" },
  { name: "ふるさと納税", amount: "上限2,000円で返礼品", category: "節税", icon: "🎁" },
  { name: "iDeCo", amount: "所得控除で節税", category: "老後", icon: "📈" },
];

const mockResults = {
  age: [
    { label: "20代", a: 45, b: 35, c: 20 },
    { label: "30代", a: 30, b: 50, c: 20 },
    { label: "40代", a: 35, b: 40, c: 25 },
    { label: "50代以上", a: 55, b: 25, c: 20 },
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [voted, setVoted] = useState({});
  const [showResult, setShowResult] = useState(null);
  const [userProfile] = useState({ plan: "free", name: "ゲスト" });

  const handleVote = (topicId, optionId) => {
    setVoted((prev) => ({ ...prev, [topicId]: optionId }));
    setShowResult(topicId);
  };

  const getPct = (votes, total) => Math.round((votes / total) * 100);

  return (
    <div style={{ fontFamily: "'Hiragino Sans', 'Yu Gothic', sans-serif", background: "#f0faf8", minHeight: "100vh", maxWidth: 430, margin: "0 auto", position: "relative", overflow: "hidden" }}>
      {/* Sidebar */}
      {sidebarOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50 }}>
          <div onClick={() => setSidebarOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 280, background: "#fff", padding: 24, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#10b981,#06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🗳️</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{userProfile.name}</div>
                <div style={{ fontSize: 12, color: "#10b981", fontWeight: 600 }}>無料プラン</div>
              </div>
            </div>
            {[
              { icon: "👤", label: "マイページ" },
              { icon: "⚙️", label: "設定" },
              { icon: "🏢", label: "法人向けページ 🔒", locked: true },
              { icon: "📊", label: "詳細分析ダッシュボード 🔒", locked: true },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 12, background: item.locked ? "#f9fafb" : "#f0faf8", color: item.locked ? "#9ca3af" : "#111", cursor: "pointer", fontWeight: 500 }}>
                <span>{item.icon}</span>
                <span style={{ fontSize: 14 }}>{item.label}</span>
              </div>
            ))}
            <div style={{ marginTop: "auto", padding: "16px", background: "linear-gradient(135deg,#10b981,#06b6d4)", borderRadius: 16, color: "#fff", textAlign: "center", cursor: "pointer" }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>プレミアムにアップグレード</div>
              <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>都道府県・職業別データを閲覧</div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#10b981,#06b6d4)", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={() => setSidebarOpen(true)} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 10, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff", fontSize: 18 }}>☰</button>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>🗳️</span>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 18, letterSpacing: "-0.5px" }}>未来投票箱</span>
        </div>
        <div style={{ width: 38 }} />
      </div>

      {/* Content */}
      <div style={{ padding: "0 0 100px" }}>

        {/* HOME TAB */}
        {activeTab === "home" && (
          <div>
            {/* Hero */}
            <div style={{ margin: 20, padding: "24px 20px", background: "linear-gradient(135deg,#ecfdf5,#e0f7fa)", borderRadius: 20, border: "1px solid #a7f3d0" }}>
              <div style={{ fontSize: 13, color: "#065f46", fontWeight: 600, marginBottom: 6 }}>あなたの声を社会へ</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#064e3b", lineHeight: 1.3, marginBottom: 12 }}>安心・匿名で<br />社会制度に投票しよう</div>
              <div style={{ display: "flex", gap: 8 }}>
                {["🔒 匿名OK", "📊 結果公開", "🎯 制度を選ぶ"].map((t) => (
                  <div key={t} style={{ fontSize: 11, fontWeight: 600, color: "#10b981", background: "#d1fae5", padding: "4px 10px", borderRadius: 20 }}>{t}</div>
                ))}
              </div>
            </div>

            {/* Topics */}
            <div style={{ padding: "0 20px" }}>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12, color: "#064e3b" }}>📋 投票トピック一覧</div>
              {topics.map((topic) => (
                <div key={topic.id} onClick={() => { setSelectedTopic(topic); setActiveTab("vote"); }} style={{ background: "#fff", borderRadius: 18, padding: "18px 20px", marginBottom: 14, boxShadow: "0 2px 12px rgba(16,185,129,0.08)", cursor: "pointer", border: "1px solid #e6f7f2", transition: "transform 0.1s" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 20 }}>{topic.icon}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "#10b981", background: "#d1fae5", padding: "2px 10px", borderRadius: 20 }}>{topic.category}</span>
                        {voted[topic.id] && <span style={{ fontSize: 11, fontWeight: 700, color: "#06b6d4", background: "#e0f7fa", padding: "2px 10px", borderRadius: 20 }}>✅ 投票済</span>}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 15, color: "#064e3b", marginBottom: 6 }}>{topic.title}</div>
                      <div style={{ fontSize: 12, color: "#6b7280" }}>{topic.totalVotes.toLocaleString()}票 参加済み</div>
                    </div>
                    <div style={{ color: "#10b981", fontSize: 20 }}>›</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VOTE TAB */}
        {activeTab === "vote" && selectedTopic && (
          <div style={{ padding: 20 }}>
            <button onClick={() => setActiveTab("home")} style={{ background: "none", border: "none", color: "#10b981", fontWeight: 600, fontSize: 14, cursor: "pointer", marginBottom: 16, display: "flex", alignItems: "center", gap: 4 }}>‹ 一覧に戻る</button>

            <div style={{ background: "#fff", borderRadius: 20, padding: 24, boxShadow: "0 2px 16px rgba(16,185,129,0.1)", marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 28 }}>{selectedTopic.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#10b981", background: "#d1fae5", padding: "3px 12px", borderRadius: 20 }}>{selectedTopic.category}</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 18, color: "#064e3b", marginBottom: 8 }}>{selectedTopic.title}</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>{selectedTopic.description}</div>
            </div>

            {!voted[selectedTopic.id] ? (
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#064e3b", marginBottom: 12 }}>選択肢を選んでください</div>
                {selectedTopic.options.map((opt) => (
                  <div key={opt.id} onClick={() => handleVote(selectedTopic.id, opt.id)} style={{ background: "#fff", borderRadius: 16, padding: "18px 20px", marginBottom: 12, border: "2px solid #e6f7f2", cursor: "pointer", transition: "all 0.2s" }}>
                    <div style={{ fontWeight: 700, color: "#064e3b", marginBottom: 6 }}>{opt.label}</div>
                    <div style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>📌 {opt.impact}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div style={{ background: "#d1fae5", borderRadius: 14, padding: "12px 18px", marginBottom: 20, textAlign: "center", fontWeight: 700, color: "#065f46" }}>✅ 投票ありがとうございました！</div>

                <div style={{ fontWeight: 700, fontSize: 14, color: "#064e3b", marginBottom: 16 }}>📊 みんなの投票結果</div>
                {selectedTopic.options.map((opt) => {
                  const pct = getPct(opt.votes, selectedTopic.totalVotes);
                  const isVoted = voted[selectedTopic.id] === opt.id;
                  return (
                    <div key={opt.id} style={{ background: "#fff", borderRadius: 14, padding: "16px 18px", marginBottom: 12, border: isVoted ? `2px solid ${opt.color}` : "2px solid #f0faf8" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: "#064e3b" }}>{opt.label} {isVoted && "✅"}</div>
                        <div style={{ fontWeight: 800, color: opt.color, fontSize: 16 }}>{pct}%</div>
                      </div>
                      <div style={{ background: "#f0faf8", borderRadius: 8, height: 10, overflow: "hidden" }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: opt.color, borderRadius: 8, transition: "width 1s" }} />
                      </div>
                      <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>{opt.votes.toLocaleString()}票</div>
                    </div>
                  );
                })}

                <div style={{ background: "#fff", borderRadius: 16, padding: 20, marginTop: 20 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#064e3b", marginBottom: 4 }}>👥 年代別の結果</div>
                  <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 14 }}>※無料プランでは年代・性別まで閲覧可能</div>
                  {mockResults.age.map((row) => (
                    <div key={row.label} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 4 }}>{row.label}</div>
                      <div style={{ display: "flex", borderRadius: 8, overflow: "hidden", height: 22 }}>
                        {selectedTopic.options.map((opt, i) => {
                          const pct = [row.a, row.b, row.c][i];
                          return <div key={opt.id} style={{ width: `${pct}%`, background: opt.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff", fontWeight: 700 }}>{pct > 15 ? `${pct}%` : ""}</div>;
                        })}
                      </div>
                    </div>
                  ))}
                  <div style={{ marginTop: 16, background: "linear-gradient(135deg,#10b981,#06b6d4)", borderRadius: 12, padding: "14px 18px", textAlign: "center", cursor: "pointer" }}>
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>🔓 都道府県・職業別データを見る</div>
                    <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, marginTop: 2 }}>プレミアムプランにアップグレード</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* RESULTS TAB */}
        {activeTab === "results" && (
          <div style={{ padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, color: "#064e3b" }}>📊 みんなの投票結果</div>
            {topics.map((topic) => (
              <div key={topic.id} style={{ background: "#fff", borderRadius: 18, padding: "18px 20px", marginBottom: 14, boxShadow: "0 2px 12px rgba(16,185,129,0.08)", border: "1px solid #e6f7f2" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span>{topic.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "#064e3b" }}>{topic.title}</span>
                </div>
                {topic.options.map((opt) => {
                  const pct = getPct(opt.votes, topic.totalVotes);
                  return (
                    <div key={opt.id} style={{ marginBottom: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                        <span style={{ color: "#374151" }}>{opt.label}</span>
                        <span style={{ fontWeight: 700, color: opt.color }}>{pct}%</span>
                      </div>
                      <div style={{ background: "#f0faf8", borderRadius: 6, height: 8 }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: opt.color, borderRadius: 6 }} />
                      </div>
                    </div>
                  );
                })}
                <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 8 }}>総投票数: {topic.totalVotes.toLocaleString()}票</div>
              </div>
            ))}
          </div>
        )}

        {/* BENEFITS TAB */}
        {activeTab === "benefits" && (
          <div style={{ padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6, color: "#064e3b" }}>💰 国からもらえるお金一覧</div>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 20 }}>知らないと損する制度をチェックしよう</div>
            {benefits.map((b) => (
              <div key={b.name} style={{ background: "#fff", borderRadius: 16, padding: "16px 20px", marginBottom: 12, boxShadow: "0 2px 12px rgba(16,185,129,0.06)", border: "1px solid #e6f7f2", display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ fontSize: 32 }}>{b.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#064e3b" }}>{b.name}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#10b981", background: "#d1fae5", padding: "2px 10px", borderRadius: 20 }}>{b.category}</div>
                  </div>
                  <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>{b.amount}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Tab Bar */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#fff", borderTop: "1px solid #e6f7f2", display: "flex", padding: "10px 0 20px", zIndex: 20 }}>
        {[
          { id: "home", icon: "🏠", label: "ホーム" },
          { id: "results", icon: "📊", label: "投票結果" },
          { id: "benefits", icon: "💰", label: "もらえるお金" },
        ].map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ flex: 1, border: "none", background: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <span style={{ fontSize: 22 }}>{tab.icon}</span>
            <span style={{ fontSize: 10, fontWeight: activeTab === tab.id ? 700 : 500, color: activeTab === tab.id ? "#10b981" : "#9ca3af" }}>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
