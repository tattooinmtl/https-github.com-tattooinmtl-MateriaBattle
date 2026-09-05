/* CardView.jsx — drop-in card renderer for the FF Card Game project.
 *
 * Usage (parent component):
 *
 *   import CardView from "./CardView.jsx";
 *   import "./CardView.css";
 *
 *   <CardView
 *     card={cardData}                       // any object matching the CARDS schema
 *     socketed={["Fire", null, "Ice", null, null]}  // optional, length up to card.materiaSlots
 *     onSocketClick={(i) => ...}            // optional, called when player clicks slot i
 *     editable={false}                      // optional, makes text contentEditable
 *     onChange={(patch) => ...}             // optional, fired on contentEditable blur
 *     artUrl={"/art/cloud.png"}             // optional; otherwise renders a placeholder
 *   />
 *
 * Schema fields used (all from CARDS in ff-card-game.jsx):
 *   id, number, name, type, element, game, rarity,
 *   cp, atk, def, hp, materiaSlots, ability, flavor
 */

import { useState } from "react";

/* ============================================================
 *   Local copies of the visual dictionaries.
 *   If you prefer to import these from the base file, delete
 *   these consts and import { ELEMENT_THEMES, TYPE_COLORS,
 *   RARITY_COLORS } from your shared module.
 * ============================================================ */

export const ELEMENT_THEMES = {
  Fire:      { gradient: "linear-gradient(135deg, #ff4500, #8b0000)", accent: "#ff6633", emoji: "🔴", glow: "#ff5b1c" },
  Ice:       { gradient: "linear-gradient(135deg, #00cfff, #003399)", accent: "#00b4ff", emoji: "🔵", glow: "#3a8fff" },
  Lightning: { gradient: "linear-gradient(135deg, #ffd700, #7700cc)", accent: "#ffcc00", emoji: "🟡", glow: "#ffc83a" },
  Wind:      { gradient: "linear-gradient(135deg, #44ee55, #006622)", accent: "#33cc44", emoji: "🟢", glow: "#62d35a" },
  Dark:      { gradient: "linear-gradient(135deg, #9900cc, #110022)", accent: "#bb44ff", emoji: "🟣", glow: "#a865ff" },
  Holy:      { gradient: "linear-gradient(135deg, #fff8aa, #cc9900)", accent: "#ffdd00", emoji: "⚪", glow: "#ffe89a" },
  Neutral:   { gradient: "linear-gradient(135deg, #aaaaaa, #333333)", accent: "#888888", emoji: "⬛", glow: "#cccccc" },
};

export const TYPE_COLORS = {
  Materia: "#555577", Hero: "#c8a000", Summon: "#9400d3", Spell: "#0066cc",
  Equipment: "#bb5500", Support: "#007733", Special: "#cc2200",
};

export const RARITY_COLORS = {
  Common: "#888888", Uncommon: "#22aa22", Rare: "#3388ff", Legendary: "#ffd700",
};

/* ============================================================ */

function Editable({ value, onChange, className, multiline, style, editable }) {
  if (!editable) {
    return <div className={className} style={style}>{value}</div>;
  }
  return (
    <div
      className={className}
      contentEditable
      suppressContentEditableWarning
      style={style}
      onBlur={(e) => {
        const v = multiline
          ? e.currentTarget.innerText
          : e.currentTarget.innerText.replace(/\n/g, " ");
        if (v !== String(value)) onChange(v);
      }}
      spellCheck={false}
    >
      {value}
    </div>
  );
}

function Socket({ filled, element, onClick, idx }) {
  const theme = element ? ELEMENT_THEMES[element] : null;
  return (
    <button
      type="button"
      className="cv-socket"
      onClick={onClick}
      aria-label={`Slot ${idx + 1}${filled ? `: ${element}` : ""}`}
      title={filled ? `${element} Materia` : `Empty slot ${idx + 1}`}
    >
      <span className="cv-socket-well">
        {filled && theme && (
          <>
            <span
              className="cv-socket-glow"
              style={{ background: `radial-gradient(circle, ${theme.glow}cc 0%, transparent 70%)` }}
            />
            <span
              className="cv-socket-gem"
              style={{
                background: `radial-gradient(circle at 35% 30%, #fff 0%, ${theme.accent} 55%, #000 130%)`,
                boxShadow: `inset 0 -3px 6px rgba(0,0,0,.55), inset 0 2px 4px rgba(255,255,255,.7), 0 0 12px ${theme.glow}aa`,
              }}
            />
            <span className="cv-socket-shine" />
          </>
        )}
      </span>
    </button>
  );
}

function Stat({ label, value, color, onChange, hp, editable }) {
  return (
    <div className={"cv-stat" + (hp ? " cv-stat-hp" : "")}>
      <span className="cv-stat-label" style={{ color }}>{label}</span>
      <Editable
        value={String(value ?? 0)}
        editable={editable}
        onChange={(v) => onChange(parseInt(String(v).replace(/\D/g, ""), 10) || 0)}
        className="cv-stat-num"
        style={{ color }}
      />
    </div>
  );
}

export default function CardView({
  card,
  socketed,
  onSocketClick,
  editable = false,
  onChange,
  artUrl,
}) {
  const elTheme = ELEMENT_THEMES[card.element] || ELEMENT_THEMES.Neutral;
  const typeColor = TYPE_COLORS[card.type] || "#666";
  const rarityColor = RARITY_COLORS[card.rarity] || "#888";

  const isCreature = card.hp != null;
  const slotCount = card.materiaSlots || 0;

  // Fall back to internal socket state if no parent state was provided.
  const [localSockets, setLocalSockets] = useState(() => Array(5).fill(null));
  const sockets = socketed || localSockets;
  const handleSocket = (i) => {
    if (onSocketClick) return onSocketClick(i);
    setLocalSockets((arr) => {
      const next = [...arr];
      const order = ["Fire", "Ice", "Lightning", "Wind", "Dark", "Holy", "Neutral", null];
      const idx = order.indexOf(next[i]);
      next[i] = order[(idx + 1) % order.length];
      return next;
    });
  };

  const patch = (p) => onChange && onChange(p);

  return (
    <div className="cv-wrap">
      <div className="cv-card" style={{ "--rarity": rarityColor, "--accent": elTheme.accent }}>
        <div className="cv-rim" />
        <div className="cv-inner">

          {/* Header */}
          <div className="cv-header">
            <span className="cv-no">No.&nbsp;
              <Editable value={card.number} editable={editable} onChange={(v) => patch({ number: v })} className="cv-no-input" />
            </span>
            <span className="cv-el-badge" style={{ color: elTheme.accent }}>{elTheme.emoji}</span>
            <Editable value={card.name} editable={editable} onChange={(v) => patch({ name: v })} className="cv-name" />
            {card.game && (
              <span className="cv-game-tag" style={{ borderColor: rarityColor, color: rarityColor }}>
                <Editable value={card.game} editable={editable} onChange={(v) => patch({ game: v })} className="cv-game-input" />
              </span>
            )}
          </div>

          {/* Cost / Type / Rarity */}
          <div className="cv-meta-row">
            <div
              className="cv-cp-pip"
              style={{
                background: `radial-gradient(circle at 35% 30%, #fff, ${elTheme.accent} 55%, #000 130%)`,
                boxShadow: `inset 0 -3px 5px rgba(0,0,0,.55), inset 0 2px 3px rgba(255,255,255,.5), 0 0 0 2px rgba(0,0,0,.6), 0 0 10px ${elTheme.glow}aa`,
              }}
            >
              <Editable
                value={card.cp}
                editable={editable}
                onChange={(v) => patch({ cp: parseInt(String(v).replace(/\D/g, ""), 10) || 0 })}
                className="cv-cp-text"
              />
              <span className="cv-cp-label">CP</span>
            </div>
            <div className="cv-type-badge" style={{ background: typeColor }}>
              <Editable value={card.type} editable={editable} onChange={(v) => patch({ type: v })} className="cv-type-text" />
            </div>
            <div className="cv-rarity-badge" style={{ color: rarityColor, borderColor: rarityColor }}>
              <Editable value={card.rarity} editable={editable} onChange={(v) => patch({ rarity: v })} className="cv-rarity-text" />
            </div>
          </div>

          {/* Image */}
          <div className="cv-image-area">
            <div className="cv-image-frame" style={{ background: elTheme.gradient }}>
              {artUrl ? (
                <img src={artUrl} alt={card.name} className="cv-art" />
              ) : (
                <div className="cv-art-placeholder">
                  <span>{card.type}</span>
                </div>
              )}
              <span className="cv-corner cv-tl" /><span className="cv-corner cv-tr" />
              <span className="cv-corner cv-bl" /><span className="cv-corner cv-br" />
              <span className="cv-watermark" style={{ color: elTheme.accent }}>{elTheme.emoji}</span>
            </div>
          </div>

          {/* Element strip */}
          <div className="cv-element-strip" style={{ background: `linear-gradient(90deg, transparent, ${elTheme.accent}40, transparent)` }}>
            <span className="cv-strip-glyph" style={{ background: elTheme.accent }} />
            <span className="cv-strip-text" style={{ color: elTheme.accent }}>{card.element}</span>
            <span className="cv-strip-glyph" style={{ background: elTheme.accent }} />
          </div>

          {/* Sockets */}
          {slotCount > 0 && (
            <div className="cv-socket-bar">
              <div className="cv-socket-label">Materia</div>
              <div className="cv-socket-row">
                {Array.from({ length: slotCount }).map((_, i) => (
                  <Socket
                    key={i}
                    idx={i}
                    filled={sockets[i] != null}
                    element={sockets[i]}
                    onClick={() => handleSocket(i)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* GUI panel */}
          <div className="cv-gui">
            <div className="cv-gui-rim" style={{ background: `linear-gradient(90deg, transparent, ${elTheme.accent}88, transparent)` }} />
            <div className="cv-gui-inner">
              <Editable value={card.ability} editable={editable} onChange={(v) => patch({ ability: v })} className="cv-ability" multiline />
              <div className="cv-flavor-divider" />
              <Editable value={card.flavor} editable={editable} onChange={(v) => patch({ flavor: v })} className="cv-flavor" multiline />
            </div>

            {isCreature && (
              <div className="cv-stats-row">
                <Stat label="ATK" value={card.atk} color="#ff7e5b" editable={editable} onChange={(n) => patch({ atk: n })} />
                <span className="cv-stat-sep" />
                <Stat label="DEF" value={card.def} color="#7eb6ff" editable={editable} onChange={(n) => patch({ def: n })} />
                <span className="cv-stat-sep" />
                <Stat label="HP"  value={card.hp}  color="#7ee8a4" editable={editable} hp onChange={(n) => patch({ hp: n })} />
              </div>
            )}
          </div>

          {/* Rivets */}
          <span className="cv-rivet cv-r-tl" /><span className="cv-rivet cv-r-tr" />
          <span className="cv-rivet cv-r-bl" /><span className="cv-rivet cv-r-br" />
        </div>
      </div>
    </div>
  );
}
