/* battle-board.jsx — MTG-style playmat for the FF Card Game.
 * Layout (top → bottom):
 *   [Opp pile / HP / hand]
 *   [Opp Battlefield row]
 *   [Opp Materia Zone — resource cards tapped sideways]
 *   [Phase / Stack center bar]
 *   [Player Materia Zone]
 *   [Player Battlefield row]
 *   [Player Hand + HP + piles + End Turn]
 *
 * All cards rendered with <BoardCard> (which re-uses the .cv- CardView styles).
 */

const { useState, useMemo } = React;

/* ============================================================
 *  Mock data — pulled straight from the ff-card-game.jsx CARDS
 *  schema so the board sees the same fields the real game will.
 * ============================================================ */

const CARD_LIBRARY = {
  cloud: {
    id: 44, number: "044", name: "Cloud Strife",
    type: "Hero", element: "Lightning", game: "FF7", rarity: "Legendary",
    cp: 5, atk: 5, def: 2, hp: 9, materiaSlots: 5,
    ability: "Omnislash — Pay 3 Lightning CP: Deal 8 damage to any target, ignoring all DEF. Once per game.",
    flavor: '"Ex-SOLDIER. Mercenary. And whether he likes it or not — a hero."',
  },
  tifa: {
    id: 45, number: "045", name: "Tifa Lockhart",
    type: "Hero", element: "Fire", game: "FF7", rarity: "Rare",
    cp: 4, atk: 4, def: 2, hp: 8, materiaSlots: 4,
    ability: "Final Heaven — When Tifa would be destroyed, she first deals her ATK as damage to the attacker.",
    flavor: '"She fights with everything she believes in."',
  },
  aerith: {
    id: 46, number: "046", name: "Aerith Gainsborough",
    type: "Hero", element: "Holy", game: "FF7", rarity: "Legendary",
    cp: 4, atk: 2, def: 2, hp: 7, materiaSlots: 5,
    ability: "Great Gospel — Pay 2 Holy CP: Restore 4 HP to all your Heroes.",
    flavor: '"The planet spoke to her. She was the only one who truly listened."',
  },
  vincent: {
    id: 50, number: "050", name: "Vincent Valentine",
    type: "Hero", element: "Dark", game: "FF7", rarity: "Legendary",
    cp: 5, atk: 4, def: 2, hp: 8, materiaSlots: 3,
    ability: "Chaos Form — Pay 2 Dark CP: Gains +3 ATK; deal 5 to all enemies. Once per game.",
    flavor: '"His past knocked on the lid and waited patiently."',
  },
  bahamut: {
    id: 82, number: "082", name: "Bahamut",
    type: "Summon", element: "Dark", game: null, rarity: "Legendary",
    cp: 8, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Mega Flare — Deal 8 damage to ALL enemy cards AND the opponent Crystal.",
    flavor: '"King of Eidolons. One breath unmakes armies."',
  },
  ifrit: {
    id: 76, number: "076", name: "Ifrit",
    type: "Summon", element: "Fire", game: null, rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Hellfire — Deal 5 Fire damage to all enemy cards.",
    flavor: '"From ancient flames the Eikon answers."',
  },
  firaga: {
    id: 102, number: "102", name: "Firaga",
    type: "Spell", element: "Fire", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 5 Fire damage to target. Splash 3 to adjacent cards.",
    flavor: '"When Firaga erupts, there is no such thing as a bystander."',
  },
  curaga: {
    id: 115, number: "115", name: "Curaga",
    type: "Spell", element: "Holy", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Restore 7 HP to all your cards and 5 HP to your Crystal.",
    flavor: '"The greatest healers save everyone."',
  },
  mat_fire: {
    id: 1, number: "001", name: "Fire Materia Shard",
    type: "Materia", element: "Fire", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Fire CP each turn.",
    flavor: '"The first flame."',
  },
  mat_holy: {
    id: 26, number: "026", name: "Holy Materia Shard",
    type: "Materia", element: "Holy", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Holy CP each turn.",
    flavor: '"Alexander\'s first blessing."',
  },
  mat_light: {
    id: 11, number: "011", name: "Lightning Materia Shard",
    type: "Materia", element: "Lightning", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Lightning CP each turn.",
    flavor: '"Ramuh\'s judgment."',
  },
  mat_dark: {
    id: 21, number: "021", name: "Dark Materia Shard",
    type: "Materia", element: "Dark", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Dark CP each turn.",
    flavor: '"Shadow that refuses to be cast."',
  },
};

/* ============================================================
 *  Mock match state
 * ============================================================ */

function makeInitialState() {
  return {
    player: {
      battlefield: [
        { uid: "p1", cardKey: "cloud",  socketed: ["Lightning","Fire", null, null, null], tapped: false, damage: 1 },
        { uid: "p2", cardKey: "tifa",   socketed: ["Fire","Fire","Holy", null], tapped: true,  damage: 0 },
        { uid: "p3", cardKey: "aerith", socketed: ["Holy","Holy", null, null, null], tapped: false, damage: 0 },
      ],
      materia: [
        { uid: "pm1", cardKey: "mat_light", tapped: true },
        { uid: "pm2", cardKey: "mat_light", tapped: true },
        { uid: "pm3", cardKey: "mat_fire",  tapped: false },
        { uid: "pm4", cardKey: "mat_holy",  tapped: false },
      ],
      hand: ["bahamut", "firaga", "curaga", "vincent", "mat_fire", "ifrit"],
      libraryCount: 27,
      graveyard: ["firaga"],
      cpPool: { Fire: 1, Holy: 1, Lightning: 0, Wind: 0, Dark: 0, Ice: 0, Neutral: 0 },
    },
    opponent: {
      battlefield: [
        { uid: "o1", cardKey: "vincent", socketed: ["Dark","Dark", null], tapped: false, damage: 0 },
        { uid: "o2", cardKey: "ifrit",   socketed: [], tapped: false, damage: 0 },
      ],
      materia: [
        { uid: "om1", cardKey: "mat_dark", tapped: false },
        { uid: "om2", cardKey: "mat_dark", tapped: false },
        { uid: "om3", cardKey: "mat_fire", tapped: true  },
      ],
      handCount: 5,
      libraryCount: 31,
      graveyard: ["firaga","curaga"],
    },
    stack: [], // cards currently resolving (mid-cast)
  };
}

/* ============================================================
 *  HUD pieces
 * ============================================================ */

function Crystal({ value, label, side }) {
  return (
    <div className={`crystal crystal-${side}`}>
      <svg viewBox="0 0 64 80" width="64" height="80" className="crystal-svg">
        <defs>
          <linearGradient id={`cg-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cfeaff" />
            <stop offset="55%" stopColor="#3a8fd6" />
            <stop offset="100%" stopColor="#0a2a55" />
          </linearGradient>
        </defs>
        <polygon points="32,2 60,30 50,70 14,70 4,30" fill={`url(#cg-${side})`} stroke="#d9b265" strokeWidth="1.5"/>
        <polygon points="32,2 50,70 14,70" fill="rgba(255,255,255,.15)" />
        <polyline points="32,2 32,70" stroke="rgba(255,255,255,.4)" strokeWidth=".5" fill="none"/>
      </svg>
      <div className="crystal-info">
        <div className="crystal-label">{label}</div>
        <div className="crystal-hp">{value}</div>
      </div>
    </div>
  );
}

function PileStack({ label, count, isLibrary }) {
  return (
    <div className="pile">
      <div className="pile-stack">
        {[...Array(Math.min(4, Math.max(1, count)))].map((_, i) => (
          <div key={i} className={"pile-card" + (isLibrary ? " pile-back" : " pile-empty")} style={{ transform: `translate(${i*1.5}px, ${-i*1.5}px)` }}>
            {isLibrary && (
              <svg viewBox="0 0 60 60" width="38" height="38" style={{opacity: .8}}>
                <polygon points="30,4 56,30 30,56 4,30" fill="none" stroke="#d9b265" strokeWidth="1.5"/>
                <circle cx="30" cy="30" r="3" fill="#d9b265"/>
              </svg>
            )}
            {!isLibrary && count > 0 && <span className="pile-count-mark">⚱</span>}
          </div>
        ))}
      </div>
      <div className="pile-label">{label}<span className="pile-count">{count}</span></div>
    </div>
  );
}

function CpPool({ pool }) {
  const ELS = ["Fire","Ice","Lightning","Wind","Dark","Holy","Neutral"];
  return (
    <div className="cp-pool">
      <div className="cp-pool-label">CP POOL</div>
      <div className="cp-pool-row">
        {ELS.map((el) => {
          const theme = ELEMENT_THEMES_B[el];
          const v = pool[el] || 0;
          return (
            <div key={el} className={"cp-pip-mini" + (v === 0 ? " cp-empty" : "")} title={`${el}: ${v}`}>
              <span className="cp-pip-gem" style={{ background: v > 0 ? `radial-gradient(circle at 35% 30%, #fff, ${theme.accent} 55%, #000 130%)` : "#1a1822",
                                                     boxShadow: v > 0 ? `inset 0 -2px 4px rgba(0,0,0,.6), inset 0 1px 2px rgba(255,255,255,.5), 0 0 8px ${theme.glow}aa` : "inset 0 2px 3px rgba(0,0,0,.6)" }} />
              <span className="cp-pip-val">{v}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PhaseBar({ turn, phase, active, onAdvancePhase, onEndTurn }) {
  const phases = ["Draw","Materia","Main","Combat","End"];
  return (
    <div className="phase-bar">
      <div className="phase-turn">
        <div className="phase-turn-lbl">TURN</div>
        <div className="phase-turn-n">{turn}</div>
      </div>
      <div className="phase-track">
        {phases.map((p) => (
          <button key={p} type="button"
            className={"phase-pip" + (p === phase ? " phase-pip-active" : "")}
            onClick={onAdvancePhase}>
            <span className="phase-pip-dot" />
            {p}
          </button>
        ))}
      </div>
      <div className={"phase-active " + (active === "player" ? "phase-active-you" : "phase-active-opp")}>
        {active === "player" ? "YOUR TURN" : "OPPONENT"}
      </div>
      <button type="button" className="end-turn-btn" onClick={onEndTurn}>
        End Turn ▸
      </button>
    </div>
  );
}

/* ============================================================
 *  Materia row — like MTG lands, tappable
 * ============================================================ */

function MateriaRow({ cards, onTap, side }) {
  return (
    <div className={"materia-row materia-row-" + side}>
      <div className="zone-label">MATERIA ZONE</div>
      <div className="materia-cards">
        {cards.map((m) => {
          const card = CARD_LIBRARY[m.cardKey];
          const theme = ELEMENT_THEMES_B[card.element];
          return (
            <div key={m.uid}
                 className={"materia-card" + (m.tapped ? " mat-tapped" : "")}
                 onClick={() => onTap && onTap(m.uid)}
                 title={card.name + (m.tapped ? " (tapped)" : "")}
            >
              <div className="materia-rim" style={{ borderColor: theme.accent }}>
                <div className="materia-gem-wrap">
                  <div className="materia-gem"
                       style={{
                         background: `radial-gradient(circle at 35% 30%, #fff, ${theme.accent} 55%, ${theme.glow} 110%)`,
                         boxShadow: `inset 0 -4px 8px rgba(0,0,0,.55), inset 0 2px 5px rgba(255,255,255,.7), 0 0 16px ${theme.glow}aa`,
                       }}>
                    <span className="materia-gem-shine" />
                  </div>
                </div>
                <div className="materia-name" style={{ color: theme.accent }}>{card.element}</div>
              </div>
            </div>
          );
        })}
        {/* empty slot indicator */}
        {cards.length < 8 && <div className="materia-empty">＋</div>}
      </div>
    </div>
  );
}

/* ============================================================
 *  Battlefield row
 * ============================================================ */

function Battlefield({ slots, side, onCardClick, onTap, selectedUid }) {
  return (
    <div className={"battlefield battlefield-" + side}>
      <div className="zone-label">{side === "opponent" ? "OPPONENT BATTLEFIELD" : "YOUR BATTLEFIELD"}</div>
      <div className="battlefield-cards">
        {slots.map((s) => {
          const card = CARD_LIBRARY[s.cardKey];
          return (
            <div key={s.uid} className="bf-slot">
              <BoardCard
                card={card}
                scale={0.30}
                socketed={s.socketed || []}
                tapped={s.tapped}
                damage={s.damage || 0}
                selected={selectedUid === s.uid}
                onClick={(e) => {
                  if (e.shiftKey) onTap && onTap(s.uid);
                  else onCardClick && onCardClick(s);
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
 *  Hand (player face-up, opponent face-down)
 * ============================================================ */

function PlayerHand({ hand, fan, onCardClick }) {
  const n = hand.length;
  return (
    <div className="player-hand">
      <div className="player-hand-track">
        {hand.map((key, i) => {
          const card = CARD_LIBRARY[key];
          const mid = (n - 1) / 2;
          const offset = i - mid;
          const angle = fan ? offset * 4 : 0;
          const yLift = fan ? Math.abs(offset) * 6 : 0;
          return (
            <div
              key={i}
              className="hand-card"
              style={{
                transform: `rotate(${angle}deg) translateY(${yLift}px)`,
                zIndex: 10 + i,
              }}
              onClick={() => onCardClick && onCardClick(card)}
            >
              <BoardCard card={card} scale={0.31} socketed={[]} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OpponentHand({ count }) {
  return (
    <div className="opp-hand">
      {[...Array(count)].map((_, i) => {
        const mid = (count - 1) / 2;
        const off = i - mid;
        return (
          <div key={i} className="opp-hand-card" style={{ transform: `rotate(${off * -4}deg) translateY(${Math.abs(off) * 6}px)`, zIndex: 10 + i }}>
            <CardBack scale={0.20} />
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================
 *  Card detail focus overlay (click a card to inspect full size)
 * ============================================================ */

function CardFocus({ card, onClose }) {
  if (!card) return null;
  return (
    <div className="focus-overlay" onClick={onClose}>
      <div className="focus-card" onClick={(e) => e.stopPropagation()}>
        <BoardCard card={card} scale={1.0} socketed={[]} />
        <button className="focus-close" onClick={onClose}>✕</button>
      </div>
    </div>
  );
}

/* ============================================================
 *  Main BattleBoard
 * ============================================================ */

function BattleBoard() {
  const [tweaks, setTweak] = window.useTweaks
    ? window.useTweaks(window.TWEAK_DEFAULTS)
    : [window.TWEAK_DEFAULTS, () => {}];
  const [state, setState] = useState(makeInitialState);
  const [focusCard, setFocusCard] = useState(null);
  const [selectedUid, setSelectedUid] = useState(null);

  const tapBattlefield = (uid, side) => {
    setState((s) => {
      const arr = s[side].battlefield.map((c) => c.uid === uid ? { ...c, tapped: !c.tapped } : c);
      return { ...s, [side]: { ...s[side], battlefield: arr } };
    });
  };
  const tapMateria = (uid, side) => {
    setState((s) => {
      const arr = s[side].materia.map((c) => c.uid === uid ? { ...c, tapped: !c.tapped } : c);
      return { ...s, [side]: { ...s[side], materia: arr } };
    });
  };

  const PHASES = ["Draw","Materia","Main","Combat","End"];
  const advancePhase = () => {
    const i = PHASES.indexOf(tweaks.phase);
    setTweak("phase", PHASES[(i + 1) % PHASES.length]);
  };
  const endTurn = () => {
    setTweak({
      turn: tweaks.turn + 1,
      phase: "Draw",
      activePlayer: tweaks.activePlayer === "player" ? "opponent" : "player",
    });
  };

  return (
    <div className="board">
      {/* ============ Top: Opponent HUD ============ */}
      <div className="hud hud-opp">
        <Crystal value={tweaks.opponentCrystal} label={tweaks.opponentName.toUpperCase()} side="opp" />
        <OpponentHand count={state.opponent.handCount} />
        <div className="pile-stack-wrap">
          <PileStack label="Graveyard" count={state.opponent.graveyard.length} isLibrary={false} />
          <PileStack label="Deck" count={state.opponent.libraryCount} isLibrary={true} />
        </div>
      </div>

      {/* ============ Opponent Battlefield ============ */}
      <Battlefield
        slots={state.opponent.battlefield}
        side="opponent"
        onCardClick={(s) => setFocusCard(CARD_LIBRARY[s.cardKey])}
        onTap={(uid) => tapBattlefield(uid, "opponent")}
        selectedUid={null}
      />

      {/* ============ Opponent Materia Zone ============ */}
      <MateriaRow
        cards={state.opponent.materia}
        side="opponent"
        onTap={(uid) => tapMateria(uid, "opponent")}
      />

      {/* ============ Center: Phase / Stack ============ */}
      <PhaseBar
        turn={tweaks.turn}
        phase={tweaks.phase}
        active={tweaks.activePlayer}
        onAdvancePhase={advancePhase}
        onEndTurn={endTurn}
      />

      {/* ============ Player Materia Zone ============ */}
      <MateriaRow
        cards={state.player.materia}
        side="player"
        onTap={(uid) => tapMateria(uid, "player")}
      />

      {/* ============ Player Battlefield ============ */}
      <Battlefield
        slots={state.player.battlefield}
        side="player"
        onCardClick={(s) => setFocusCard(CARD_LIBRARY[s.cardKey])}
        onTap={(uid) => tapBattlefield(uid, "player")}
        selectedUid={selectedUid}
      />

      {/* ============ Bottom: Player HUD + Hand ============ */}
      <div className="hud hud-you">
        <div className="hud-you-left">
          <Crystal value={tweaks.playerCrystal} label={tweaks.playerName.toUpperCase()} side="you" />
          {tweaks.showCpPool && <CpPool pool={state.player.cpPool} />}
        </div>
        <PlayerHand
          hand={state.player.hand}
          fan={tweaks.fanHand}
          onCardClick={(c) => setFocusCard(c)}
        />
        <div className="pile-stack-wrap">
          <PileStack label="Graveyard" count={state.player.graveyard.length} isLibrary={false} />
          <PileStack label="Deck" count={state.player.libraryCount} isLibrary={true} />
        </div>
      </div>

      <CardFocus card={focusCard} onClose={() => setFocusCard(null)} />

      {window.TweaksPanel && (
        <window.TweaksPanel title="Match Tweaks">
          <window.TweakSection title="Players">
            <window.TweakText label="Your name" value={tweaks.playerName} onChange={(v) => setTweak("playerName", v)} />
            <window.TweakText label="Opponent" value={tweaks.opponentName} onChange={(v) => setTweak("opponentName", v)} />
            <window.TweakNumber label="Your Crystal" value={tweaks.playerCrystal} min={0} max={99} onChange={(v) => setTweak("playerCrystal", v)} />
            <window.TweakNumber label="Opp Crystal" value={tweaks.opponentCrystal} min={0} max={99} onChange={(v) => setTweak("opponentCrystal", v)} />
          </window.TweakSection>
          <window.TweakSection title="Match state">
            <window.TweakNumber label="Turn" value={tweaks.turn} min={1} max={99} onChange={(v) => setTweak("turn", v)} />
            <window.TweakSelect label="Phase" value={tweaks.phase} options={PHASES} onChange={(v) => setTweak("phase", v)} />
            <window.TweakRadio label="Active" value={tweaks.activePlayer} options={[{value:"player",label:"You"},{value:"opponent",label:"Opp"}]} onChange={(v) => setTweak("activePlayer", v)} />
          </window.TweakSection>
          <window.TweakSection title="Display">
            <window.TweakToggle label="Fan hand" value={tweaks.fanHand} onChange={(v) => setTweak("fanHand", v)} />
            <window.TweakToggle label="Show CP pool" value={tweaks.showCpPool} onChange={(v) => setTweak("showCpPool", v)} />
          </window.TweakSection>
          <window.TweakSection title="Hints">
            <div className="twk-hint">Click any card to inspect full size.</div>
            <div className="twk-hint">Shift+click a card on the field to tap/untap.</div>
            <div className="twk-hint">Click a materia gem to tap it for CP.</div>
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<BattleBoard />);

/* ============================================================
 *  Styles
 * ============================================================ */
const css = `
.board {
  position: relative;
  width: 1600px; height: 1000px;
  display: grid;
  grid-template-rows:
    120px   /* opp hud   */
    200px   /* opp field */
    95px    /* opp matr  */
    80px    /* phase bar */
    95px    /* you matr  */
    200px   /* you field */
    210px;  /* you hud   */
  background-image:
    radial-gradient(ellipse 60% 50% at 50% 50%, rgba(217,178,101,.07) 0%, transparent 60%),
    linear-gradient(180deg, rgba(170,40,40,.06) 0 120px, transparent 120px 790px, rgba(40,120,200,.06) 790px 1000px);
}

/* shared zone label */
.zone-label {
  position: absolute;
  left: 12px; top: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 9px;
  letter-spacing: .18em;
  color: rgba(217,178,101,.6);
}

/* HUD rows (top/bottom) */
.hud {
  display: grid;
  grid-template-columns: 240px 1fr 200px;
  align-items: center;
  padding: 12px 24px;
  gap: 16px;
  background:
    linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.15));
  border-bottom: 1px solid rgba(217,178,101,.18);
  position: relative;
}
.hud-opp { border-bottom: 1px solid rgba(217,178,101,.25); }
.hud-you {
  grid-template-columns: 320px 1fr 200px;
  border-top: 1px solid rgba(217,178,101,.25);
  border-bottom: none;
  background: linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,.55));
}
.hud-you-left { display: flex; align-items: center; gap: 16px; }

/* Crystal life total */
.crystal {
  display: flex; align-items: center; gap: 12px;
}
.crystal-svg { filter: drop-shadow(0 0 12px rgba(126,200,255,.5)); flex-shrink: 0; }
.crystal-info { display: flex; flex-direction: column; gap: 2px; }
.crystal-label {
  font-family: 'JetBrains Mono', monospace; font-size: 9px;
  letter-spacing: .18em; color: #9aa3b8;
}
.crystal-hp {
  font-family: 'Cinzel', serif; font-weight: 700;
  font-size: 32px; color: #f4e4b8;
  text-shadow: 0 0 12px rgba(217,178,101,.5);
  line-height: 1;
}

/* Piles (deck + graveyard) */
.pile-stack-wrap {
  display: flex; align-items: flex-end; justify-content: flex-end;
  gap: 18px;
}
.pile {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
}
.pile-stack {
  position: relative; width: 60px; height: 90px;
}
.pile-card {
  position: absolute; width: 60px; height: 90px;
  border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
}
.pile-back {
  background: radial-gradient(circle at 50% 50%, #1a2244 0%, #060a18 70%);
  border: 1px solid rgba(217,178,101,.5);
  box-shadow: inset 0 0 0 2px rgba(217,178,101,.15), inset 0 0 12px rgba(0,0,0,.6);
}
.pile-empty {
  background: linear-gradient(180deg, rgba(60,30,40,.6), rgba(20,10,15,.8));
  border: 1px dashed rgba(217,178,101,.3);
  color: rgba(217,178,101,.5);
  font-size: 22px;
}
.pile-label {
  font-family: 'JetBrains Mono', monospace; font-size: 9px;
  letter-spacing: .14em; color: #9aa3b8;
  display: flex; align-items: center; gap: 6px;
}
.pile-count {
  background: rgba(217,178,101,.18);
  color: #f4e4b8;
  padding: 2px 6px;
  border-radius: 8px;
  font-weight: 600;
}

/* CP Pool */
.cp-pool {
  background: rgba(0,0,0,.4);
  border: 1px solid rgba(217,178,101,.25);
  border-radius: 8px;
  padding: 6px 10px;
}
.cp-pool-label {
  font-family: 'JetBrains Mono', monospace; font-size: 8px;
  letter-spacing: .18em; color: #9aa3b8;
  margin-bottom: 4px;
}
.cp-pool-row { display: flex; gap: 6px; }
.cp-pip-mini {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
}
.cp-pip-gem {
  width: 18px; height: 18px; border-radius: 50%;
}
.cp-pip-val {
  font-family: 'Cinzel', serif; font-weight: 700; font-size: 11px;
  color: #ece1c4; line-height: 1;
}
.cp-empty .cp-pip-val { color: #555; }

/* Opponent hand */
.opp-hand {
  display: flex; align-items: center; justify-content: center;
  height: 100%;
  position: relative;
}
.opp-hand-card {
  margin: 0 -6px;
  transition: transform .2s ease;
  position: relative;
}
.opp-hand-card:hover { transform: translateY(-4px) scale(1.05) !important; z-index: 100 !important; }

/* Battlefield */
.battlefield {
  position: relative;
  padding: 18px 24px 6px 24px;
  display: flex; align-items: center;
  background: linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,.05));
  border-bottom: 1px solid rgba(217,178,101,.08);
}
.battlefield-opponent {
  background: linear-gradient(180deg, rgba(120,30,30,.10), rgba(0,0,0,.05));
}
.battlefield-player {
  background: linear-gradient(180deg, rgba(0,0,0,.05), rgba(30,90,150,.10));
}
.battlefield-cards {
  display: flex;
  gap: 28px;
  align-items: center;
  width: 100%;
  height: 100%;
  padding-left: 110px;
}
.bf-slot {
  position: relative;
  display: inline-block;
}
.bf-slot .bc-host:hover {
  filter: brightness(1.12);
  z-index: 50;
}

/* Materia row */
.materia-row {
  position: relative;
  padding: 10px 24px;
  background: linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.15));
  border-bottom: 1px solid rgba(217,178,101,.08);
  display: flex; align-items: center;
}
.materia-cards {
  display: flex;
  gap: 10px;
  padding-left: 80px;
  align-items: center;
}
.materia-card {
  width: 64px; height: 80px;
  transition: transform .2s ease;
  cursor: pointer;
}
.materia-card:hover { transform: translateY(-3px); }
.materia-card.mat-tapped { transform: rotate(90deg); filter: brightness(0.55) saturate(0.6); }
.materia-card.mat-tapped:hover { transform: rotate(90deg) translateX(-3px); }
.materia-rim {
  width: 100%; height: 100%;
  background: radial-gradient(ellipse at center, #0e1330, #050817);
  border: 2px solid;
  border-radius: 6px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 4px;
  box-shadow: inset 0 0 16px rgba(0,0,0,.5), 0 4px 10px rgba(0,0,0,.5);
}
.materia-gem-wrap {
  width: 38px; height: 38px;
  display: flex; align-items: center; justify-content: center;
  background: radial-gradient(circle at 50% 50%, #0a0d18 0%, #050409 80%);
  border-radius: 50%;
  box-shadow: inset 0 3px 6px rgba(0,0,0,.85), inset 0 -1px 0 rgba(255,255,255,.06);
}
.materia-gem {
  width: 26px; height: 26px;
  border-radius: 50%;
  position: relative;
}
.materia-gem-shine {
  position: absolute;
  width: 8px; height: 5px;
  border-radius: 50%;
  background: rgba(255,255,255,.7);
  filter: blur(1px);
  top: 5px; left: 7px;
}
.materia-name {
  font-family: 'Cinzel', serif;
  font-size: 8px; font-weight: 600;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.materia-empty {
  width: 64px; height: 80px;
  border: 1px dashed rgba(217,178,101,.3);
  border-radius: 6px;
  color: rgba(217,178,101,.4);
  display: flex; align-items: center; justify-content: center;
  font-size: 24px;
  font-weight: 200;
}

/* Phase bar */
.phase-bar {
  position: relative;
  display: grid;
  grid-template-columns: 90px 1fr 130px 130px;
  align-items: center;
  gap: 20px;
  padding: 0 24px;
  background:
    linear-gradient(180deg, rgba(217,178,101,.10) 0%, rgba(0,0,0,.55) 50%, rgba(217,178,101,.10) 100%);
  border-top: 1px solid rgba(217,178,101,.4);
  border-bottom: 1px solid rgba(217,178,101,.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.08), inset 0 -1px 0 rgba(255,255,255,.05);
}
.phase-turn {
  display: flex; align-items: baseline; gap: 8px;
  font-family: 'Cinzel', serif;
}
.phase-turn-lbl {
  font-family: 'JetBrains Mono', monospace; font-size: 10px;
  color: #9aa3b8; letter-spacing: .2em;
}
.phase-turn-n {
  font-size: 32px; font-weight: 700;
  color: #f4e4b8;
  text-shadow: 0 0 12px rgba(217,178,101,.6);
}
.phase-track {
  display: flex; gap: 6px;
  justify-content: center;
}
.phase-pip {
  appearance: none; background: transparent; border: 1px solid rgba(217,178,101,.2);
  color: #9aa3b8;
  padding: 6px 14px;
  border-radius: 16px;
  font-family: 'Cinzel', serif; font-size: 11px;
  letter-spacing: .15em; text-transform: uppercase;
  display: flex; align-items: center; gap: 6px;
  cursor: pointer; transition: all .15s ease;
}
.phase-pip:hover { color: #ece1c4; border-color: rgba(217,178,101,.45); }
.phase-pip-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: rgba(217,178,101,.3);
}
.phase-pip-active {
  background: linear-gradient(180deg, rgba(217,178,101,.25), rgba(217,178,101,.05));
  border-color: #d9b265;
  color: #f4e4b8;
  box-shadow: 0 0 16px rgba(217,178,101,.35);
}
.phase-pip-active .phase-pip-dot {
  background: #f4e4b8;
  box-shadow: 0 0 8px #d9b265;
}
.phase-active {
  font-family: 'Cinzel', serif; font-weight: 700;
  font-size: 13px; letter-spacing: .15em;
  text-align: center;
  padding: 6px 10px;
  border-radius: 4px;
}
.phase-active-you {
  background: linear-gradient(180deg, rgba(126,232,164,.2), rgba(126,232,164,.05));
  color: #b8f0c8;
  border: 1px solid rgba(126,232,164,.5);
}
.phase-active-opp {
  background: linear-gradient(180deg, rgba(255,126,91,.2), rgba(255,126,91,.05));
  color: #ffb098;
  border: 1px solid rgba(255,126,91,.5);
}
.end-turn-btn {
  appearance: none;
  background: linear-gradient(180deg, #d9b265, #8a6a2c);
  color: #1c1408;
  font-family: 'Cinzel', serif;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: .14em;
  text-transform: uppercase;
  padding: 10px 16px;
  border: 1px solid #5a4421;
  border-radius: 4px;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.4), inset 0 -2px 4px rgba(0,0,0,.3), 0 4px 8px rgba(0,0,0,.5);
  transition: all .15s ease;
}
.end-turn-btn:hover {
  background: linear-gradient(180deg, #f4e4b8, #d9b265);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.5), inset 0 -2px 4px rgba(0,0,0,.2), 0 6px 12px rgba(0,0,0,.6), 0 0 16px rgba(217,178,101,.4);
}
.end-turn-btn:active { transform: translateY(1px); }

/* Player hand */
.player-hand {
  display: flex; align-items: flex-end; justify-content: center;
  height: 100%;
  position: relative;
}
.player-hand-track {
  display: flex;
  gap: 0;
  align-items: flex-end;
  padding-bottom: 4px;
}
.hand-card {
  margin: 0 -36px;
  transition: transform .25s cubic-bezier(.2,.8,.3,1), z-index 0s .25s;
  transform-origin: center bottom;
  cursor: pointer;
  position: relative;
}
.hand-card:hover {
  transform: translateY(-50px) scale(1.18) rotate(0deg) !important;
  z-index: 200 !important;
  transition: transform .2s cubic-bezier(.2,.8,.3,1), z-index 0s;
}

/* Focus overlay */
.focus-overlay {
  position: absolute; inset: 0;
  background: rgba(0,0,0,.75);
  backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center;
  z-index: 500;
  animation: focus-in .2s ease;
}
@keyframes focus-in { from { opacity: 0; } to { opacity: 1; } }
.focus-card {
  position: relative;
}
.focus-close {
  position: absolute;
  top: -16px; right: -16px;
  width: 36px; height: 36px;
  border-radius: 50%;
  background: linear-gradient(180deg, #d9b265, #8a6a2c);
  color: #1c1408;
  border: 2px solid #1c1408;
  font-family: 'Cinzel', serif;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0,0,0,.6);
}

/* Tweaks hint text */
.twk-hint {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: #9aa3b8;
  padding: 4px 0;
  letter-spacing: .04em;
}
`;
const styleEl = document.createElement("style");
styleEl.textContent = css;
document.head.appendChild(styleEl);
