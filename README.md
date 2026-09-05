# MateriaBattle - Final Fantasy Card Game

A fully-featured digital card game inspired by Final Fantasy, built with React, TailwindCSS, and modern web technologies.

## Features

### Game Modes
- **Single Player**: Battle against AI opponents with varying difficulty
- **Multiplayer** (Coming Soon): Real-time matchmaking using WebSockets

### Economy System
- **Crystals**: Earn crystals from winning/losing matches
  - Win: +50 crystals
  - Loss: +10 crystals (consolation)
  - Daily Bonus: +100 crystals
- **Store**: Purchase card packs with crystals
  - Basic Pack: 100 crystals (5 cards)
  - Premium Pack: 250 crystals (7 cards)
  - Legendary Pack: 500 crystals (9 cards, guaranteed epic+)
- **Betting System**: Wager crystals before matches for higher rewards

### Collection & Deck Building
- **Card Collection**: Track all owned cards with filtering by element
- **Deck Builder**: Create custom decks with up to 20 cards
- **Starter Decks**: Pre-built elemental decks available

### Gameplay
- **Board System**: 5-slot board for unit placement
- **Turn-Based Combat**: Draw, Main, Battle, End phases
- **Card Elements**: Fire, Ice, Lightning, Earth, Wind, Water, Holy, Dark
- **Rarity Tiers**: Common, Uncommon, Rare, Epic, Legendary

### Visual & Audio
- **Animations**: Card draw, play, attack, damage, pack opening
- **Responsive Design**: Works on desktop and mobile
- **Custom Themes**: FF-inspired color palette and glass morphism UI

## Tech Stack

- **Frontend**: React 18+, Vite, TailwindCSS
- **State Management**: Zustand with persistence
- **Routing**: React Router v7
- **Animations**: Framer Motion
- **Drag & Drop**: @dnd-kit
- **Future**: Socket.io for multiplayer, Node.js backend

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server
The app runs on `http://localhost:3000` by default.

## Project Structure

```
/workspace
├── src/
│   ├── components/       # React components
│   │   ├── App.jsx       # Main app with routing
│   │   ├── MainMenu.jsx  # Home screen
│   │   ├── GameBoard.jsx # Battle interface
│   │   ├── Card.jsx      # Card display component
│   │   ├── Collection.jsx # Card collection viewer
│   │   ├── Decks.jsx     # Deck builder
│   │   ├── Store.jsx     # Card shop
│   │   ├── Settings.jsx  # User settings
│   │   └── PackOpening.jsx # Pack opening animation
│   ├── data/
│   │   └── cards.js      # Card database (250+ cards)
│   ├── store/
│   │   └── gameStore.js  # Zustand state management
│   ├── utils/            # Helper functions
│   ├── assets/           # Images, sounds
│   ├── index.css         # Global styles + Tailwind
│   └── main.jsx          # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Card Database

The game includes iconic characters and summons from across the Final Fantasy series:

- **FF1**: Warrior of Light, Garland, Bahamut
- **FF4**: Cecil, Kain, Golbez
- **FF5**: Bartz, Exdeath
- **FF6**: Terra, Kefka, Locke
- **FF7**: Cloud, Sephiroth, Tifa, Aerith, Barret
- **FF8**: Squall, Rinoa, Ultimecia
- **FF9**: Zidane, Kuja
- **FF10**: Tidus, Yuna, Auron, Wakka, Lulu
- **Classic Monsters**: Chocobo, Moogle, Bomb, Cactuar, Tonberry, Malboro
- **Summons**: Ifrit, Shiva, Ramuh, Titan, Leviathan, Odin, Phoenix, Alexander

## Game Rules

### Match Setup
- Each player starts with 20 HP
- Draw 5 cards initially
- Gain 1 crystal per turn (max 10)
- First player to reduce opponent's HP to 0 wins

### Card Types
- **Units**: Attack and defend on the board
- **Spells**: One-time effects
- **Support**: Ongoing buffs and abilities

### Turn Phases
1. **Draw**: Draw a card
2. **Main**: Play cards from hand
3. **Battle**: Attack with units
4. **End**: Pass turn to opponent

## Future Enhancements

- [ ] Multiplayer with WebSocket backend
- [ ] Enhanced AI with difficulty levels
- [ ] More cards from all FF games
- [ ] Card artwork integration
- [ ] Sound effects and music
- [ ] Tournament mode
- [ ] Achievement system
- [ ] Social features (friends, chat)
- [ ] Mobile app version

## License

This is a fan-made project. All Final Fantasy characters and assets are property of Square Enix.

## Credits

Built with ❤️ by the MateriaBattle team
