import { useState } from "react";

const initialPlayers = [
  { id: "1", name: "Messi", likes: 0, dislikes: 0 },
  { id: "2", name: "Ronaldo", likes: 0, dislikes: 0 },
  { id: "3", name: "Luis Díaz", likes: 0, dislikes: 0 },
  { id: "4", name: "Neymar", likes: 0, dislikes: 0 },
  { id: "5", name: "Mbappé", likes: 0, dislikes: 0 },
  { id: "6", name: "Vinicius", likes: 0, dislikes: 0 },
  { id: "7", name: "Yamine Lamal", likes: 0, dislikes: 0 },
  { id: "8", name: "Valverde", likes: 0, dislikes: 0 },
  { id: "9", name: "Harry Kane", likes: 0, dislikes: 0 },
  { id: "10", name: "Rodallega", likes: 0, dislikes: 0 },
  { id: "11", name: "James Rodríguez", likes: 0, dislikes: 0 },
  { id: "12", name: "Haaland", likes: 0, dislikes: 0 },
];

export default function App() {
  const [players, setPlayers] = useState(initialPlayers);
  const [pressed, setPressed] = useState({});

  const totalLikes = players.reduce((sum, p) => sum + p.likes, 0);
  const totalDislikes = players.reduce((sum, p) => sum + p.dislikes, 0);
  const totalVotes = totalLikes + totalDislikes;

  function giveLike(id) {
    setPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  }

  function giveDislike(id) {
    setPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, dislikes: p.dislikes + 1 } : p))
    );
  }

  function handlePress(key) {
    setPressed((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => setPressed((prev) => ({ ...prev, [key]: false })), 150);
  }

  return (
    <div style={s.safeArea}>
      <div style={s.outerContainer}>
        <div style={s.phoneFrame}>
          <div style={s.phoneTop} />
          <div style={s.phoneScreen}>
            <p style={s.title}>El mejor jugador del mundo</p>
            <p style={s.subtitle}>Vota por tus favoritos</p>

            <div style={s.counterBox}>
              <div style={s.counterItem}>
                <span style={s.counterNumber}>{totalLikes}</span>
                <span style={s.counterLabel}>Likes</span>
              </div>
              <div style={s.counterDivider} />
              <div style={s.counterItem}>
                <span style={s.counterNumber}>{totalDislikes}</span>
                <span style={s.counterLabel}>Dislikes</span>
              </div>
              <div style={s.counterDivider} />
              <div style={s.counterItem}>
                <span style={s.counterNumber}>{totalVotes}</span>
                <span style={s.counterLabel}>Votos</span>
              </div>
            </div>

            <div style={s.list}>
              {players.map((item) => {
                const likeKey = `like-${item.id}`;
                const dislikeKey = `dislike-${item.id}`;
                return (
                  <div key={item.id} style={s.card}>
                    <div style={s.playerInfo}>
                      <span style={s.playerEmoji}>⚽</span>
                      <div>
                        <p style={s.playerName}>{item.name}</p>
                        <p style={s.playerVotes}>
                          👍 {item.likes} likes | 👎 {item.dislikes} dislikes
                        </p>
                      </div>
                    </div>
                    <div style={s.buttonsContainer}>
                      <button
                        onClick={() => { giveLike(item.id); handlePress(likeKey); }}
                        style={{
                          ...s.button,
                          ...s.likeButton,
                          ...(pressed[likeKey] ? s.buttonPressed : {}),
                        }}
                      >
                        👍 Like
                      </button>
                      <button
                        onClick={() => { giveDislike(item.id); handlePress(dislikeKey); }}
                        style={{
                          ...s.button,
                          ...s.dislikeButton,
                          ...(pressed[dislikeKey] ? s.buttonPressed : {}),
                        }}
                      >
                        👎 Dislike
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={s.homeBar} />
        </div>
      </div>
    </div>
  );
}

const s = {
  safeArea: {
    minHeight: "100vh",
    backgroundColor: "#101827",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  outerContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  phoneFrame: {
    width: 360,
    height: 700,
    borderRadius: 56,
    backgroundColor: "#111827",
    padding: 14,
    boxShadow: "0 22px 60px rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
  },
  phoneTop: {
    width: 120,
    height: 6,
    backgroundColor: "#4b5563",
    borderRadius: 999,
    alignSelf: "center",
    marginBottom: 14,
  },
  phoneScreen: {
    flex: 1,
    borderRadius: 40,
    backgroundColor: "#f8fafc",
    padding: 20,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  title: {
    fontSize: 22,
    fontWeight: 800,
    color: "#0f172a",
    textAlign: "center",
    margin: "0 0 4px 0",
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    textAlign: "center",
    margin: "0 0 16px 0",
  },
  counterBox: {
    backgroundColor: "#1e293b",
    borderRadius: 20,
    padding: "14px 18px",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    border: "1px solid #334155",
    flexShrink: 0,
  },
  counterItem: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  counterNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#38bdf8",
  },
  counterLabel: {
    fontSize: 12,
    color: "#cbd5e1",
    marginTop: 4,
  },
  counterDivider: {
    width: 1,
    height: 42,
    backgroundColor: "#475569",
  },
  list: {
    overflowY: "auto",
    flex: 1,
    paddingBottom: 8,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  playerInfo: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  playerEmoji: {
    fontSize: 30,
  },
  playerName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
    margin: 0,
  },
  playerVotes: {
    color: "#64748b",
    marginTop: 2,
    fontSize: 13,
    margin: 0,
  },
  buttonsContainer: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 14,
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: 15,
    color: "white",
    transition: "opacity 0.15s, transform 0.15s",
  },
  likeButton: {
    backgroundColor: "#22c55e",
  },
  dislikeButton: {
    backgroundColor: "#ef4444",
  },
  buttonPressed: {
    opacity: 0.7,
    transform: "scale(0.96)",
  },
  homeBar: {
    width: 80,
    height: 6,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 999,
    alignSelf: "center",
    marginTop: 12,
  },
};