/* Card Template — adapted to ff-card-game.jsx schema */
/* global React, ReactDOM */

const { useState, useRef } = React;

/* ---------- Schema dictionaries (from base game code) ---------- */
const ELEMENT_THEMES = {
  Fire:      { gradient: "linear-gradient(135deg, #ff4500, #8b0000)", accent: "#ff6633", emoji: "🔴", glow: "#ff5b1c" },
  Ice:       { gradient: "linear-gradient(135deg, #00cfff, #003399)", accent: "#00b4ff", emoji: "🔵", glow: "#3a8fff" },
  Lightning: { gradient: "linear-gradient(135deg, #ffd700, #7700cc)", accent: "#ffcc00", emoji: "🟡", glow: "#ffc83a" },
  Wind:      { gradient: "linear-gradient(135deg, #44ee55, #006622)", accent: "#33cc44", emoji: "🟢", glow: "#62d35a" },
  Dark:      { gradient: "linear-gradient(135deg, #9900cc, #110022)", accent: "#bb44ff", emoji: "🟣", glow: "#a865ff" },
  Holy:      { gradient: "linear-gradient(135deg, #fff8aa, #cc9900)", accent: "#ffdd00", emoji: "⚪", glow: "#ffe89a" },
  Neutral:   { gradient: "linear-gradient(135deg, #aaaaaa, #333333)", accent: "#888888", emoji: "⬛", glow: "#cccccc" },
};
const TYPE_COLORS = {
  Materia: "#555577", Hero: "#c8a000", Summon: "#9400d3", Spell: "#0066cc",
  Equipment: "#bb5500", Support: "#007733", Special: "#cc2200",
};
const RARITY_COLORS = {
  Common: "#888888", Uncommon: "#22aa22", Rare: "#3388ff", Legendary: "#ffd700",
};

const ALL_ELEMENTS = ["Fire","Ice","Lightning","Wind","Dark","Holy","Neutral"];
const ALL_TYPES = ["Materia","Hero","Summon","Spell","Equipment","Support","Special"];
const ALL_RARITIES = ["Common","Uncommon","Rare","Legendary"];
const ALL_GAMES = ["FF1","FF2","FF3","FF4","FF5","FF6","FF7","FF8","FF9","FF10","FF11","FF12","FF13","FF15","FF16"];

/* ---------- Editable inline ---------- */
function Editable({ value, onChange, className, multiline, style }) {
  return (
    <div
      className={className}
      contentEditable
      suppressContentEditableWarning
      style={style}
      onBlur={(e) => {
        const v = multiline ? e.currentTarget.innerText : e.currentTarget.innerText.replace(/\n/g, " ");
        if (v !== String(value)) onChange(v);
      }}
      spellCheck={false}
    >
      {value}
    </div>
  );
}

/* ---------- Materia socket (filled with element color when used in-game) ---------- */
function Socket({ filled, element, onClick, idx }) {
  const theme = element ? ELEMENT_THEMES[element] : null;
  return (
    <button type="button" className="socket" onClick={onClick} aria-label={`Slot ${idx + 1}`} title={filled ? `${element} Materia` : `Empty slot ${idx + 1}`}>
      <span className="socket-well">
        {filled && theme && (
          <>
            <span className="socket-glow" style={{ background: `radial-gradient(circle, ${theme.glow}cc 0%, transparent 70%)` }} />
            <span
              className="socket-gem"
              style={{
                background: `radial-gradient(circle at 35% 30%, #fff 0%, ${theme.accent} 55%, ${theme.gradient.match(/#[0-9a-f]+/gi)?.[1] || "#000"} 100%)`,
                boxShadow: `inset 0 -3px 6px rgba(0,0,0,.55), inset 0 2px 4px rgba(255,255,255,.7), 0 0 12px ${theme.glow}aa`,
              }}
            />
            <span className="socket-shine" />
          </>
        )}
      </span>
    </button>
  );
}

/* ---------- The Card ---------- */
function Card({ data, setData }) {
  const elTheme = ELEMENT_THEMES[data.element] || ELEMENT_THEMES.Neutral;
  const typeColor = TYPE_COLORS[data.type] || "#666";
  const rarityColor = RARITY_COLORS[data.rarity] || "#888";

  const isCreature = data.hp != null;
  const slotCount = data.materiaSlots || 0;

  // socketed[i] = element name or null. Local-only state for socketing in the prototype.
  const [socketed, setSocketed] = useState(() => Array(5).fill(null));
  const cycleSocket = (i) => {
    setSocketed((arr) => {
      const next = [...arr];
      const cur = next[i];
      const idx = cur == null ? 0 : ALL_ELEMENTS.indexOf(cur) + 1;
      next[i] = idx >= ALL_ELEMENTS.length ? null : ALL_ELEMENTS[idx];
      return next;
    });
  };

  return (
    <div className="card-wrap">
      <div className="card" style={{ "--rarity": rarityColor, "--accent": elTheme.accent }}>
        <div className="card-rim" />
        <div className="card-inner">

          {/* Top header strip — number + element emoji + name + game tag */}
          <div className="header">
            <span className="card-no">No. <Editable value={data.number} onChange={(v) => setData({ number: v })} className="card-no-input" /></span>
            <span className="el-badge" style={{ color: elTheme.accent }}>{elTheme.emoji}</span>
            <Editable value={data.name} onChange={(v) => setData({ name: v })} className="card-name" />
            {data.game && (
              <span className="game-tag" style={{ borderColor: rarityColor, color: rarityColor }}>
                <Editable value={data.game} onChange={(v) => setData({ game: v })} className="game-tag-input" />
              </span>
            )}
          </div>

          {/* Cost pip + type badge row */}
          <div className="meta-row">
            <div className="cp-pip" style={{ background: `radial-gradient(circle at 35% 30%, #fff, ${elTheme.accent} 55%, #000 130%)`, boxShadow: `inset 0 -3px 5px rgba(0,0,0,.55), inset 0 2px 3px rgba(255,255,255,.5), 0 0 0 2px rgba(0,0,0,.6), 0 0 10px ${elTheme.glow}aa` }}>
              <Editable value={data.cp} onChange={(v) => setData({ cp: parseInt(String(v).replace(/\D/g,""),10) || 0 })} className="cp-text" />
              <span className="cp-label">CP</span>
            </div>
            <div className="type-badge" style={{ background: typeColor, boxShadow: `inset 0 -2px 0 rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.2)` }}>
              <Editable value={data.type} onChange={(v) => setData({ type: v })} className="type-text" />
            </div>
            <div className="rarity-badge" style={{ color: rarityColor, borderColor: rarityColor }}>
              <Editable value={data.rarity} onChange={(v) => setData({ rarity: v })} className="rarity-text" />
            </div>
          </div>

          {/* Image area — colored by element gradient */}
          <div className="image-area">
            <div className="image-frame" style={{ background: elTheme.gradient }}>
              <image-slot
                id={`art-${data.id || data._k}`}
                shape="rect"
                placeholder={`${data.type} art`}
                style={{ width: "100%", height: "100%", display: "block" }}
              ></image-slot>
              <span className="corner tl" /><span className="corner tr" />
              <span className="corner bl" /><span className="corner br" />
              <span className="el-watermark" style={{ color: elTheme.accent }}>{elTheme.emoji}</span>
            </div>
          </div>

          {/* Element strip — between image and sockets */}
          <div className="element-strip" style={{ background: `linear-gradient(90deg, transparent, ${elTheme.accent}40, transparent)` }}>
            <span className="el-strip-glyph" style={{ background: elTheme.accent }} />
            <span className="el-strip-text" style={{ color: elTheme.accent }}>{data.element}</span>
            <span className="el-strip-glyph" style={{ background: elTheme.accent }} />
          </div>

          {/* Materia socket bar — only shown if materiaSlots > 0 */}
          {slotCount > 0 && (
            <div className="socket-bar">
              <div className="socket-label">Materia</div>
              <div className="socket-row">
                {Array.from({ length: slotCount }).map((_, i) => (
                  <Socket key={i} idx={i} filled={socketed[i] != null} element={socketed[i]} onClick={() => cycleSocket(i)} />
                ))}
              </div>
            </div>
          )}

          {/* GUI panel — ability + flavor + stats */}
          <div className="gui-panel">
            <div className="gui-panel-rim" style={{ background: `linear-gradient(90deg, transparent, ${elTheme.accent}88, transparent)` }} />
            <div className="gui-panel-inner">
              <Editable value={data.ability} onChange={(v) => setData({ ability: v })} className="ability-text" multiline />
              <div className="flavor-divider" />
              <Editable value={data.flavor} onChange={(v) => setData({ flavor: v })} className="flavor-text" multiline />
            </div>

            {isCreature && (
              <div className="stats-row">
                <Stat label="ATK" value={data.atk} color="#ff7e5b" onChange={(n) => setData({ atk: n })} />
                <span className="stat-sep" />
                <Stat label="DEF" value={data.def} color="#7eb6ff" onChange={(n) => setData({ def: n })} />
                <span className="stat-sep" />
                <Stat label="HP" value={data.hp} color="#7ee8a4" onChange={(n) => setData({ hp: n })} hp />
              </div>
            )}
          </div>

          {/* corner rivets */}
          <span className="rivet rivet-tl" /><span className="rivet rivet-tr" />
          <span className="rivet rivet-bl" /><span className="rivet rivet-br" />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, color, onChange, hp }) {
  return (
    <div className={"stat" + (hp ? " stat-hp" : "")}>
      <span className="stat-label" style={{ color }}>{label}</span>
      <Editable
        value={String(value ?? 0)}
        onChange={(v) => onChange(parseInt(String(v).replace(/\D/g,""),10) || 0)}
        className="stat-num"
        style={{ color }}
      />
    </div>
  );
}

/* ---------- Sample variations using real schema entries ---------- */
function sampleCards() {
  return [
    {
      _k: "a", id: 44, number: "044", name: "Cloud Strife",
      type: "Hero", element: "Lightning", game: "FF7", rarity: "Legendary",
      cp: 5, atk: 5, def: 2, hp: 9, materiaSlots: 5,
      ability: "Omnislash — Pay 3 Lightning CP: Deal 8 damage to any target, ignoring all DEF. Once per game.",
      flavor: '"Ex-SOLDIER. Mercenary. And whether he likes it or not — a hero."',
    },
    {
      _k: "b", id: 82, number: "082", name: "Bahamut",
      type: "Summon", element: "Dark", game: null, rarity: "Legendary",
      cp: 8, atk: null, def: null, hp: null, materiaSlots: 0,
      ability: "Mega Flare — Deal 8 damage to ALL enemy cards AND the opponent Crystal simultaneously. Ignores all DEF.",
      flavor: '"King of Eidolons. One breath unmakes armies."',
    },
    {
      _k: "c", id: 1, number: "001", name: "Fire Materia Shard",
      type: "Materia", element: "Fire", game: null, rarity: "Common",
      cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
      ability: "Resource — Play to your Materia Zone. Provides 1 Fire CP each turn.",
      flavor: '"The first flame. Ifrit\'s eternal hunger made solid."',
    },
  ];
}

/* ---------- App ---------- */
function App() {
  const [tweaks, setTweak] = window.useTweaks
    ? window.useTweaks(window.TWEAK_DEFAULTS)
    : [window.TWEAK_DEFAULTS, () => {}];

  const [cards, setCards] = useState(() => sampleCards());
  // Card A is the tweakable one
  const cardA = { ...tweaks, _k: "a" };
  const setCardA = (patch) => setTweak(patch);
  const setCardN = (i) => (patch) => setCards((arr) => arr.map((c, j) => i === j ? { ...c, ...patch } : c));

  return (
    <>
      <div className="stage">
        <Card data={cardA} setData={setCardA} />
        <Card data={cards[1]} setData={setCardN(1)} />
        <Card data={cards[2]} setData={setCardN(2)} />
      </div>

      {window.TweaksPanel && (
        <window.TweaksPanel title="Card Tweaks">
          <window.TweakSection title="Identity">
            <window.TweakText label="Name" value={tweaks.name} onChange={(v) => setTweak("name", v)} />
            <window.TweakText label="Number" value={tweaks.number} onChange={(v) => setTweak("number", v)} />
            <window.TweakSelect label="Type" value={tweaks.type} onChange={(v) => setTweak("type", v)} options={ALL_TYPES} />
            <window.TweakSelect label="Element" value={tweaks.element} onChange={(v) => setTweak("element", v)} options={ALL_ELEMENTS} />
            <window.TweakSelect label="Rarity" value={tweaks.rarity} onChange={(v) => setTweak("rarity", v)} options={ALL_RARITIES} />
            <window.TweakSelect label="Game" value={tweaks.game || "—"} onChange={(v) => setTweak("game", v === "—" ? null : v)} options={["—", ...ALL_GAMES]} />
          </window.TweakSection>
          <window.TweakSection title="Cost & Stats">
            <window.TweakNumber label="CP cost" value={tweaks.cp} min={0} max={20} onChange={(v) => setTweak("cp", v)} />
            <window.TweakNumber label="ATK" value={tweaks.atk ?? 0} min={0} max={99} onChange={(v) => setTweak("atk", v)} />
            <window.TweakNumber label="DEF" value={tweaks.def ?? 0} min={0} max={99} onChange={(v) => setTweak("def", v)} />
            <window.TweakNumber label="HP"  value={tweaks.hp  ?? 0} min={0} max={99} onChange={(v) => setTweak("hp",  v)} />
            <window.TweakRow label="Has stats">
              <input type="checkbox" checked={tweaks.hp != null}
                onChange={(e) => setTweak({ hp: e.target.checked ? (tweaks.hp ?? 5) : null,
                                             atk: e.target.checked ? (tweaks.atk ?? 3) : null,
                                             def: e.target.checked ? (tweaks.def ?? 2) : null })} />
            </window.TweakRow>
          </window.TweakSection>
          <window.TweakSection title="Materia slots">
            <window.TweakSlider label="Slots" value={tweaks.materiaSlots} min={0} max={5} step={1} onChange={(v) => setTweak("materiaSlots", v)} />
          </window.TweakSection>
          <window.TweakSection title="Text">
            <window.TweakRow label="Ability">
              <textarea className="twk-field" rows={3} style={{ resize: "vertical", fontFamily: "inherit" }}
                value={tweaks.ability} onChange={(e) => setTweak("ability", e.target.value)} />
            </window.TweakRow>
            <window.TweakRow label="Flavor">
              <textarea className="twk-field" rows={2} style={{ resize: "vertical", fontFamily: "inherit" }}
                value={tweaks.flavor} onChange={(e) => setTweak("flavor", e.target.value)} />
            </window.TweakRow>
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("card-root")).render(<App />);

/* ---------- styles ---------- */
const css = `
.stage { display: flex; gap: 48px; align-items: center; justify-content: center; flex-wrap: wrap; }
.card-wrap { filter: drop-shadow(0 30px 40px rgba(0,0,0,.55)) drop-shadow(0 8px 12px rgba(0,0,0,.4)); }
.card {
  position: relative; width: 360px; height: 580px;
  border-radius: 16px; padding: 6px; box-sizing: border-box;
  background:
    linear-gradient(155deg, color-mix(in srgb, var(--accent) 14%, #1a2244) 0%, #0c1228 60%, color-mix(in srgb, var(--rarity) 18%, #1a2244) 100%);
}
.card-rim {
  position: absolute; inset: 2px; border-radius: 14px;
  padding: 1.5px;
  background: linear-gradient(180deg, var(--rarity) 0%, color-mix(in srgb, var(--rarity) 35%, #2a1d08) 50%, var(--rarity) 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none; opacity: .85;
}
.card-inner {
  position: relative; width: 100%; height: 100%;
  border-radius: 11px;
  background: linear-gradient(180deg, #0e1330 0%, #050817 100%);
  display: flex; flex-direction: column; overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.04), inset 0 0 30px rgba(0,0,0,.35);
}

/* Header */
.header {
  display: flex; align-items: center; gap: 6px;
  padding: 8px 12px 6px 12px;
  border-bottom: 1px solid rgba(0,0,0,.45);
  background: linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,0) 100%);
}
.card-no {
  font-family: 'JetBrains Mono', monospace; font-size: 9px;
  color: #9aa3b8; letter-spacing: .08em;
  display: flex; align-items: center; gap: 3px;
}
.card-no-input { display: inline; outline: none; }
.el-badge { font-size: 12px; }
.card-name {
  flex: 1;
  font-family: 'Cinzel', serif; font-weight: 600;
  font-size: 16px; letter-spacing: .03em;
  color: #f4e4b8; outline: none;
  text-shadow: 0 1px 0 rgba(0,0,0,.6);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.game-tag {
  font-family: 'JetBrains Mono', monospace; font-size: 9px;
  border: 1px solid; padding: 2px 5px; border-radius: 3px;
  letter-spacing: .08em;
}
.game-tag-input { outline: none; }

/* Meta row: cost + type + rarity */
.meta-row {
  display: flex; align-items: center; gap: 8px;
  padding: 6px 12px;
  background: linear-gradient(180deg, rgba(0,0,0,.4) 0%, rgba(0,0,0,.15) 100%);
  border-bottom: 1px solid rgba(0,0,0,.4);
}
.cp-pip {
  width: 38px; height: 38px; border-radius: 50%;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  flex-shrink: 0; line-height: 1;
}
.cp-text {
  font-family: 'Cinzel', serif; font-weight: 700; font-size: 16px;
  color: #1c1408; outline: none;
  text-shadow: 0 1px 0 rgba(255,255,255,.3);
}
.cp-label {
  font-family: 'JetBrains Mono', monospace; font-size: 7px;
  color: #1c1408; opacity: .7; letter-spacing: .1em;
}
.type-badge {
  font-family: 'Cinzel', serif; font-weight: 600; font-size: 10px;
  letter-spacing: .12em; text-transform: uppercase;
  color: white; padding: 5px 10px; border-radius: 3px;
  flex: 1; text-align: center;
}
.type-text { outline: none; }
.rarity-badge {
  font-family: 'JetBrains Mono', monospace; font-size: 9px;
  letter-spacing: .1em; text-transform: uppercase;
  border: 1px solid; padding: 4px 6px; border-radius: 3px;
}
.rarity-text { outline: none; }

/* Image */
.image-area { padding: 8px 10px 4px 10px; }
.image-frame {
  position: relative; width: 100%; aspect-ratio: 1 / 1;
  border-radius: 4px; overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.7), inset 0 0 0 3px rgba(255,255,255,.18), inset 0 0 0 4px rgba(0,0,0,.6), 0 6px 16px rgba(0,0,0,.5);
}
.image-frame image-slot {
  position: absolute; inset: 0;
  --is-bg: transparent;
  --is-stripe: rgba(255,255,255,.08);
}
.corner { position: absolute; width: 18px; height: 18px; border: 1px solid rgba(255,255,255,.7); pointer-events: none; opacity: .85; }
.corner.tl { top: 4px; left: 4px; border-right: none; border-bottom: none; }
.corner.tr { top: 4px; right: 4px; border-left: none; border-bottom: none; }
.corner.bl { bottom: 4px; left: 4px; border-right: none; border-top: none; }
.corner.br { bottom: 4px; right: 4px; border-left: none; border-top: none; }
.el-watermark {
  position: absolute; bottom: 8px; right: 10px;
  font-size: 18px; opacity: .55; pointer-events: none;
  filter: drop-shadow(0 1px 2px rgba(0,0,0,.7));
}

/* Element strip */
.element-strip {
  display: flex; align-items: center; justify-content: center; gap: 10px;
  padding: 4px 14px;
  border-top: 1px solid rgba(0,0,0,.5);
  border-bottom: 1px solid rgba(0,0,0,.5);
}
.el-strip-glyph { width: 5px; height: 5px; transform: rotate(45deg); display: inline-block; opacity: .9; }
.el-strip-text {
  font-family: 'Cinzel', serif; font-size: 10px; font-weight: 600;
  letter-spacing: .2em; text-transform: uppercase;
}

/* Sockets */
.socket-bar {
  padding: 8px 12px;
  border-bottom: 1px solid rgba(0,0,0,.5);
  background: linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.12));
}
.socket-label {
  font-family: 'JetBrains Mono', monospace; font-size: 8px;
  color: #9aa3b8; letter-spacing: .14em; text-transform: uppercase;
  text-align: center; margin-bottom: 4px;
}
.socket-row { display: flex; align-items: center; justify-content: center; gap: 6px; }
.socket { appearance: none; background: none; border: 0; padding: 0; cursor: pointer; }
.socket-well {
  position: relative; width: 30px; height: 30px; border-radius: 50%;
  background: radial-gradient(circle at 50% 35%, #1a1822 0%, #050409 80%);
  box-shadow: inset 0 3px 5px rgba(0,0,0,.85), inset 0 -1px 0 rgba(255,255,255,.05),
    0 0 0 1.5px rgba(0,0,0,.7), 0 0 0 2.5px rgba(217,178,101,.4);
  display: flex; align-items: center; justify-content: center;
  transition: transform .12s ease;
}
.socket:hover .socket-well { transform: translateY(-1px) scale(1.06); }
.socket:active .socket-well { transform: scale(.94); }
.socket-gem { position: absolute; width: 20px; height: 20px; border-radius: 50%; }
.socket-glow { position: absolute; width: 48px; height: 48px; border-radius: 50%; filter: blur(4px); pointer-events: none; }
.socket-shine { position: absolute; width: 6px; height: 4px; border-radius: 50%; background: rgba(255,255,255,.7); filter: blur(1px); top: 6px; left: 8px; pointer-events: none; }

/* GUI panel */
.gui-panel {
  position: relative; flex: 1 1 auto;
  display: flex; flex-direction: column;
  padding: 0 10px;
  background: linear-gradient(180deg, #0f1530 0%, #060a1c 100%);
  color: #ece1c4;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
}
.gui-panel-rim { position: absolute; top: 0; left: 14px; right: 14px; height: 1px; opacity: .8; }
.gui-panel-inner { flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 8px 4px 4px 4px; }
.ability-text {
  font-family: 'Crimson Text', 'Cormorant Garamond', serif;
  font-size: 13px; line-height: 1.34; text-wrap: pretty;
  outline: none; white-space: pre-wrap; color: #ece1c4;
}
.flavor-divider {
  height: 1px; margin: 2px 8px;
  background: linear-gradient(90deg, transparent, rgba(217,178,101,.4), transparent);
}
.flavor-text {
  font-family: 'Crimson Text', 'Cormorant Garamond', serif; font-style: italic;
  font-size: 11.5px; line-height: 1.32; text-wrap: pretty;
  color: #a9986a; outline: none; white-space: pre-wrap;
}

/* Stats */
.stats-row {
  display: flex; align-items: stretch; justify-content: center; gap: 14px;
  padding: 6px 10px 8px 10px;
  border-top: 1px solid rgba(0,0,0,.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
  background: linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,.5));
}
.stat { display: flex; flex-direction: column; align-items: center; gap: 0; flex: 1; }
.stat-label {
  font-family: 'JetBrains Mono', monospace; font-size: 8px;
  letter-spacing: .18em; font-weight: 700; opacity: .85;
}
.stat-num {
  font-family: 'Cinzel', serif; font-weight: 700; font-size: 22px;
  outline: none; text-shadow: 0 1px 0 rgba(0,0,0,.6);
  line-height: 1.1;
}
.stat-hp .stat-num { font-size: 26px; }
.stat-sep { width: 1px; background: rgba(217,178,101,.3); }

/* Rivets */
.rivet {
  position: absolute; width: 5px; height: 5px; border-radius: 50%;
  background: var(--rarity);
  box-shadow: inset 0 -1px 1px rgba(0,0,0,.6), inset 0 1px 1px rgba(255,255,255,.4), 0 0 2px rgba(0,0,0,.7);
}
.rivet-tl { top: 8px; left: 8px; } .rivet-tr { top: 8px; right: 8px; }
.rivet-bl { bottom: 8px; left: 8px; } .rivet-br { bottom: 8px; right: 8px; }
`;
const styleEl = document.createElement("style");
styleEl.textContent = css;
document.head.appendChild(styleEl);
