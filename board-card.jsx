/* board-card.jsx — battlefield/hand version of CardView, sized for board play.
 * Uses the same .cv- styles, but with sizing + state overlays appropriate for
 * a card on the battlefield (tap rotation, current HP / damage, face-down).
 *
 * Loaded via babel-standalone, so we use globals (no ES imports).
 */

const ELEMENT_THEMES_B = {
  Fire:      { gradient: "linear-gradient(135deg, #ff4500, #8b0000)", accent: "#ff6633", emoji: "🔴", glow: "#ff5b1c" },
  Ice:       { gradient: "linear-gradient(135deg, #00cfff, #003399)", accent: "#00b4ff", emoji: "🔵", glow: "#3a8fff" },
  Lightning: { gradient: "linear-gradient(135deg, #ffd700, #7700cc)", accent: "#ffcc00", emoji: "🟡", glow: "#ffc83a" },
  Wind:      { gradient: "linear-gradient(135deg, #44ee55, #006622)", accent: "#33cc44", emoji: "🟢", glow: "#62d35a" },
  Dark:      { gradient: "linear-gradient(135deg, #9900cc, #110022)", accent: "#bb44ff", emoji: "🟣", glow: "#a865ff" },
  Holy:      { gradient: "linear-gradient(135deg, #fff8aa, #cc9900)", accent: "#ffdd00", emoji: "⚪", glow: "#ffe89a" },
  Neutral:   { gradient: "linear-gradient(135deg, #aaaaaa, #333333)", accent: "#888888", emoji: "⬛", glow: "#cccccc" },
};
const TYPE_COLORS_B = {
  Materia: "#555577", Hero: "#c8a000", Summon: "#9400d3", Spell: "#0066cc",
  Equipment: "#bb5500", Support: "#007733", Special: "#cc2200",
};
const RARITY_COLORS_B = {
  Common: "#888888", Uncommon: "#22aa22", Rare: "#3388ff", Legendary: "#ffd700",
};

/* Card back used for opponent hand and library piles */
function CardBack({ scale = 1, style }) {
  return (
    <div className="bc-back" style={{ "--bc-scale": scale, ...style }}>
      <div className="bc-back-rim">
      <div className="bc-back-inner">
        <div className="bc-back-mark">
          <svg viewBox="0 0 60 60" width="60%" height="60%">
            <polygon points="30,4 56,30 30,56 4,30" fill="none" stroke="#d9b265" strokeWidth="1.5"/>
            <polygon points="30,14 46,30 30,46 14,30" fill="none" stroke="#d9b265" strokeWidth="1"/>
            <circle cx="30" cy="30" r="3" fill="#d9b265"/>
          </svg>
        </div>
      </div>
      </div>
    </div>
  );
}

/* Mini battle-field version of CardView. Re-uses .cv- styles but scaled.
 * Adds: tap rotation, current HP overlay vs max HP, click handler. */
function BoardCard({
  card,
  scale = 1,
  socketed = [],
  tapped = false,
  damage = 0,
  selected = false,
  onClick,
  style,
}) {
  const elTheme = ELEMENT_THEMES_B[card.element] || ELEMENT_THEMES_B.Neutral;
  const typeColor = TYPE_COLORS_B[card.type] || "#666";
  const rarityColor = RARITY_COLORS_B[card.rarity] || "#888";
  const isCreature = card.hp != null;
  const slotCount = card.materiaSlots || 0;
  const curHp = isCreature ? Math.max(0, card.hp - damage) : null;

  return (
    <div
      className={"bc-host" + (tapped ? " bc-tapped" : "") + (selected ? " bc-selected" : "")}
      style={{ "--bc-scale": scale, ...style }}
      onClick={onClick}
    >
      <div className="cv-wrap">
        <div className="cv-card" style={{ "--rarity": rarityColor, "--accent": elTheme.accent }}>
          <div className="cv-rim" />
          <div className="cv-inner">

            {/* Header */}
            <div className="cv-header">
              <span className="cv-no">No.&nbsp;<span className="cv-no-input">{card.number}</span></span>
              <span className="cv-el-badge" style={{ color: elTheme.accent }}>{elTheme.emoji}</span>
              <span className="cv-name">{card.name}</span>
              {card.game && (
                <span className="cv-game-tag" style={{ borderColor: rarityColor, color: rarityColor }}>
                  <span className="cv-game-input">{card.game}</span>
                </span>
              )}
            </div>

            {/* Meta */}
            <div className="cv-meta-row">
              <div
                className="cv-cp-pip"
                style={{
                  background: `radial-gradient(circle at 35% 30%, #fff, ${elTheme.accent} 55%, #000 130%)`,
                  boxShadow: `inset 0 -3px 5px rgba(0,0,0,.55), inset 0 2px 3px rgba(255,255,255,.5), 0 0 0 2px rgba(0,0,0,.6), 0 0 10px ${elTheme.glow}aa`,
                }}
              >
                <span className="cv-cp-text">{card.cp}</span>
                <span className="cv-cp-label">CP</span>
              </div>
              <div className="cv-type-badge" style={{ background: typeColor }}>
                <span className="cv-type-text">{card.type}</span>
              </div>
              <div className="cv-rarity-badge" style={{ color: rarityColor, borderColor: rarityColor }}>
                <span className="cv-rarity-text">{card.rarity}</span>
              </div>
            </div>

            {/* Image */}
            <div className="cv-image-area">
              <div className="cv-image-frame" style={{ background: elTheme.gradient }}>
                <div className="cv-art-placeholder"><span>{card.type}</span></div>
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
                  {Array.from({ length: slotCount }).map((_, i) => {
                    const filledEl = socketed[i];
                    const theme = filledEl ? ELEMENT_THEMES_B[filledEl] : null;
                    return (
                      <span key={i} className="cv-socket">
                        <span className="cv-socket-well">
                          {theme && (
                            <>
                              <span className="cv-socket-glow" style={{ background: `radial-gradient(circle, ${theme.glow}cc 0%, transparent 70%)` }} />
                              <span
                                className="cv-socket-gem"
                                style={{
                                  background: `radial-gradient(circle at 35% 30%, #fff, ${theme.accent} 55%, #000 130%)`,
                                  boxShadow: `inset 0 -3px 6px rgba(0,0,0,.55), inset 0 2px 4px rgba(255,255,255,.7), 0 0 12px ${theme.glow}aa`,
                                }}
                              />
                              <span className="cv-socket-shine" />
                            </>
                          )}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* GUI panel */}
            <div className="cv-gui">
              <div className="cv-gui-rim" style={{ background: `linear-gradient(90deg, transparent, ${elTheme.accent}88, transparent)` }} />
              <div className="cv-gui-inner">
                <div className="cv-ability">{card.ability}</div>
                <div className="cv-flavor-divider" />
                <div className="cv-flavor">{card.flavor}</div>
              </div>

              {isCreature && (
                <div className="cv-stats-row">
                  <div className="cv-stat">
                    <span className="cv-stat-label" style={{ color: "#ff7e5b" }}>ATK</span>
                    <span className="cv-stat-num" style={{ color: "#ff7e5b" }}>{card.atk}</span>
                  </div>
                  <span className="cv-stat-sep" />
                  <div className="cv-stat">
                    <span className="cv-stat-label" style={{ color: "#7eb6ff" }}>DEF</span>
                    <span className="cv-stat-num" style={{ color: "#7eb6ff" }}>{card.def}</span>
                  </div>
                  <span className="cv-stat-sep" />
                  <div className="cv-stat cv-stat-hp">
                    <span className="cv-stat-label" style={{ color: "#7ee8a4" }}>HP</span>
                    <span className="cv-stat-num" style={{ color: damage > 0 ? "#ff7e5b" : "#7ee8a4" }}>
                      {curHp}{damage > 0 && <span className="bc-hp-max">/{card.hp}</span>}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <span className="cv-rivet cv-r-tl" /><span className="cv-rivet cv-r-tr" />
            <span className="cv-rivet cv-r-bl" /><span className="cv-rivet cv-r-br" />
          </div>
        </div>
      </div>

      {/* Damage badge overlay */}
      {isCreature && damage > 0 && (
        <div className="bc-damage-badge">−{damage}</div>
      )}
    </div>
  );
}

Object.assign(window, { BoardCard, CardBack, ELEMENT_THEMES_B, TYPE_COLORS_B, RARITY_COLORS_B });

/* Inject board-card scaling + overlays into the page */
const bcCss = `
/* Host is sized to the SCALED dimensions so layout boxes around it
   are correct. The .cv-wrap inside is the full 360x580 card, centered
   and scaled. Tapped state rotates that inner wrap around its own
   center — visually rotated, but layout box stays the same width. */
.bc-host {
  position: relative;
  display: inline-block;
  width: calc(360px * var(--bc-scale, 1));
  height: calc(580px * var(--bc-scale, 1));
  transition: filter .2s ease, width .25s ease;
  cursor: pointer;
  vertical-align: top;
}
.bc-host.bc-tapped {
  /* When rotated 90deg, the visible footprint is 580 wide × 360 tall.
     Widen the layout box so neighbors don't overlap. */
  width: calc(580px * var(--bc-scale, 1));
  height: calc(360px * var(--bc-scale, 1));
}
.bc-host > .cv-wrap {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%) scale(var(--bc-scale, 1));
  transform-origin: 50% 50%;
  transition: transform .25s cubic-bezier(.2,.8,.3,1);
}
.bc-host.bc-tapped > .cv-wrap {
  transform: translate(-50%, -50%) scale(var(--bc-scale, 1)) rotate(90deg);
  filter: brightness(0.75) saturate(0.7);
}
.bc-host.bc-selected .cv-card {
  box-shadow: 0 0 0 3px #ffd966, 0 0 24px rgba(255,217,102,.6);
}
.bc-damage-badge {
  position: absolute;
  top: -8px; right: -8px;
  width: 38px; height: 38px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ff9a7d, #a01a0a 70%, #4a0500 110%);
  color: #fff;
  font-family: 'Cinzel', serif;
  font-weight: 700;
  font-size: 16px;
  display: flex; align-items: center; justify-content: center;
  box-shadow: inset 0 -2px 4px rgba(0,0,0,.6), inset 0 2px 3px rgba(255,255,255,.4), 0 0 0 2px rgba(0,0,0,.6), 0 0 14px rgba(255,90,40,.7);
  z-index: 5;
}
.bc-hp-max {
  font-size: 14px;
  color: #9aa3b8;
  font-weight: 500;
  margin-left: 1px;
}

/* Card back — same sizing strategy as .bc-host */
.bc-back {
  position: relative;
  display: inline-block;
  width: calc(360px * var(--bc-scale, 1));
  height: calc(580px * var(--bc-scale, 1));
  vertical-align: top;
}
.bc-back > .bc-back-rim {
  position: absolute;
  top: 50%; left: 50%;
  width: 360px; height: 580px;
  transform: translate(-50%, -50%) scale(var(--bc-scale, 1));
  transform-origin: 50% 50%;
  inset: auto;
}
.bc-back-rim {
  border-radius: 16px;
  background: linear-gradient(155deg, #1a1d2e 0%, #0a0d1a 60%, #1a1d2e 100%);
  padding: 1.5px;
  box-shadow: inset 0 0 0 1.5px rgba(217,178,101,.5);
}
.bc-back-inner {
  position: absolute; inset: 6px;
  border-radius: 11px;
  background:
    radial-gradient(circle at 50% 50%, #1a2244 0%, #060a18 70%),
    linear-gradient(135deg, #141a30, #0a0d1a);
  display: flex; align-items: center; justify-content: center;
  box-shadow: inset 0 0 0 1px rgba(217,178,101,.3), inset 0 0 40px rgba(0,0,0,.6);
  overflow: hidden;
}
.bc-back-inner::before {
  content: ""; position: absolute; inset: 12px;
  border: 1px solid rgba(217,178,101,.2);
  border-radius: 6px;
  pointer-events: none;
}
.bc-back-inner::after {
  content: ""; position: absolute; inset: 0;
  background:
    repeating-linear-gradient(45deg, rgba(217,178,101,.04) 0 2px, transparent 2px 18px),
    repeating-linear-gradient(-45deg, rgba(217,178,101,.04) 0 2px, transparent 2px 18px);
  pointer-events: none;
}
.bc-back-mark {
  position: relative;
  width: 200px; height: 200px;
  display: flex; align-items: center; justify-content: center;
  filter: drop-shadow(0 0 18px rgba(217,178,101,.4));
}
.bc-back-mark::before, .bc-back-mark::after {
  content: ""; position: absolute; inset: 0;
  border: 1px solid rgba(217,178,101,.35); border-radius: 50%;
}
.bc-back-mark::after { inset: 18px; opacity: .6; }
`;
const bcStyleEl = document.createElement('style');
bcStyleEl.textContent = bcCss;
document.head.appendChild(bcStyleEl);
