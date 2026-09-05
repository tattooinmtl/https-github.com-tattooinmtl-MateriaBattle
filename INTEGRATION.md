# Integration guide

Drop these two files into your project alongside `ff-card-game.jsx`:

- **CardView.jsx** — the React component
- **CardView.css** — its stylesheet

## 1. Replace whatever currently renders a card

In `ff-card-game.jsx` (or wherever you map over `CARDS`), import and use:

```jsx
import CardView from "./CardView.jsx";
import "./CardView.css";

// inside your render:
{CARDS.map((card) => (
  <CardView key={card.id} card={card} />
))}
```

That's it for a static gallery.

## 2. Wire up live game state

When a card is on the field with materia socketed by the player, pass that state in:

```jsx
<CardView
  card={card}
  socketed={player.fieldState[card.id]?.sockets ?? []}   // (Element | null)[]
  onSocketClick={(slotIndex) => game.equipMateria(card.id, slotIndex)}
/>
```

`socketed[i]` is one of `"Fire" | "Ice" | "Lightning" | "Wind" | "Dark" | "Holy" | "Neutral" | null`.
If you omit `socketed` and `onSocketClick`, the component falls back to internal demo state (clicks cycle elements locally).

## 3. Card art

Pass `artUrl` once you have art assets:

```jsx
<CardView card={card} artUrl={`/art/${card.number}.png`} />
```

Without `artUrl`, the image area shows a striped placeholder labeled with the card type — fine for prototyping all 250 cards before art exists.

## 4. Editing cards (admin / deck builder)

```jsx
<CardView
  card={editingCard}
  editable
  onChange={(patch) => setEditingCard({ ...editingCard, ...patch })}
/>
```

Any text on the card becomes click-to-edit; numeric fields parse back to numbers.

## 5. Sharing the dictionaries

`CardView.jsx` re-exports `ELEMENT_THEMES`, `TYPE_COLORS`, and `RARITY_COLORS` so your filter UI can use them too — or delete those local copies and import from your own shared module instead.

## 6. Sizing & layout

The card is a fixed `360 × 580` block. Lay them out in a grid however you like:

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, 360px);
  gap: 24px;
  justify-content: center;
}
```

Or scale the whole thing down for thumbnails by wrapping in a container with `transform: scale(0.6)`.
