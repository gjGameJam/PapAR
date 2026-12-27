# ClaimAR

**ClaimAR** is a walking territory game for AR glasses. A grid of 2 m × 2 m cells is laid over the real
world. You claim ground by walking out of your territory and back in, and the loop you walk becomes
yours. Play alone, or with friends in the same space, each in your own color.

It's built in **Lens Studio 5.25** with **TypeScript** and published on the SPECS developer portal.
The project lives in [`soloPapAR/`](./soloPapAR) (the folder keeps the game's old working name).

> ⚠️ **Play safely.** You play ClaimAR on foot, in a real place. Only play in a large, open, flat area
> clear of obstacles, traffic and water. The grid reaches about 40 m in every direction from where the
> game starts. **Walk, don't run**, and remember that the edge of the grid is a game rule, not a
> safety boundary. See the [Terms of Service](https://gjgamejam.github.io/PapAR/terms.html), §5.

---

## Starting a game

1. Launch the Lens. The start menu shows safety guidance, how to play, the version and links to
   the Terms of Service and Privacy Policy.
2. Pinch **Singleplayer** to play alone, or **Multiplayer** to play with others. Selecting either one
   means you accept the Terms and Privacy Policy.
   - **Multiplayer:** one player (the host) scans the room. Everyone else joins and aligns their
     view with the host's starting position, so all players share one grid in the same physical
     space.
3. A short safety notice appears, and the game starts where you stand: that cell is your **home**.

## What you see

- **The world:** cubes mark claimed cells. A fainter, see-through cube with a thin pillar marks a cell
  on someone's trail.
- **Minimap** (5 × 5 cells around you): each square shows who claims that cell, and a small dot on a
  square means someone's trail is on it. The arrow is you, pointing where you're facing.
- **Scoreboard** (top left): a colored square and a score for each of the top three players. Your own
  row has a white outline, and it appears even when you aren't in the top three. Every claimed cell is
  worth **10 points**.

---

## How to play

### Legend

The diagrams below use these symbols. Colors match players 1 and 2 in the game.

| Symbol | Meaning |
|:---:|---|
| ⬜ | Open ground (unclaimed) |
| 🟩 | **Your** territory (claimed cells) |
| 🟨 | **Your** trail (cells you've walked through outside your territory) |
| 🟦 | A **rival's** territory |
| 🟧 | A **rival's** trail |
| 🙂 | You |
| 😈 | A rival |
| ⬛ | Outside the grid |

Up to five players get their own colors: green/yellow, blue/orange, dark red/magenta, purple/lavender,
and olive. A sixth player shares a color with someone.

### 1. Claim land by walking a loop

You start on a single home cell. Walk out of your territory and you leave a trail behind you.

```
⬜⬜⬜⬜⬜
⬜⬜⬜⬜⬜
⬜⬜⬜⬜⬜
⬜🙂⬜⬜⬜     ← you start on your home cell (🟩 under you)
```

Every cell you walk through outside your territory becomes part of your trail. Here you walked up,
right and back down:

```
⬜⬜⬜⬜⬜
⬜🟨🟨🟨⬜
⬜🟨⬜🟨⬜
⬜🟩🙂🟨⬜     ← you're on the last trail cell, one step from home
```

Step back into your territory. Your trail, and everything it encloses, becomes yours.

```
⬜⬜⬜⬜⬜
⬜🟩🟩🟩⬜
⬜🟩🟩🟩⬜     ← the middle cell was enclosed, so it's yours too
⬜🙂🟩🟩⬜
```

Bigger loops claim more ground. Even one step out and back works: that one cell becomes yours.

### 2. Your trail is your weak spot

While you're outside your territory, **anyone who steps on your trail eliminates you**, and that
includes you.

**A rival cuts your trail.** The rival walks onto one of your trail cells:

```
⬜⬜⬜⬜⬜              ⬜⬜⬜⬜⬜
⬜🟨🟨🟨⬜              ⬜⬜⬜⬜⬜
⬜🟨⬜🟨😈    ──▶     ⬜⬜⬜😈⬜     ← you're out; all your land and trail vanish
⬜🟩🙂🟨⬜              ⬜⬜⬜⬜⬜
```

**You cross your own trail.** You walked up, over and back down, then stepped left onto your own
trail:

```
⬜⬜🟨🟨⬜              ⬜⬜⬜⬜⬜
⬜⬜🟨🟨⬜              ⬜⬜⬜⬜⬜
⬜⬜🟨🙂⬜    ──▶     ⬜⬜🙂⬜⬜     ← you stepped onto your own trail: you're out
⬜⬜🟩⬜⬜              ⬜⬜⬜⬜⬜
```

Once you're back inside your own territory, your trail turns into land and you're safe again.

### 3. Cut a rival's trail to knock them out

It works the other way too. Step on a rival's trail and **they** are eliminated. All of their
territory and trail disappears, and the cell you stepped on becomes part of your trail. Here you
step left onto the 🟧:

```
🟦🟦🟧⬜⬜              ⬜⬜⬜⬜⬜
🟦🟦🟧⬜⬜              ⬜⬜⬜⬜⬜
⬜⬜🟧🙂🟩    ──▶     ⬜⬜🙂🟨🟩     ← the rival is out; now loop back home
⬜⬜⬜🟨🟩              ⬜⬜⬜🟨🟩
```

If a rival's trail runs into **your** territory and you step on it there, the rival is out **and** your
own trail closes into land at the same moment.

### 4. Take a rival's land

Walking into a rival's territory is safe. Your trail can run over their land, and any of their cells
your loop covers or encloses become yours when you close the loop. (In the game a trail cell over
someone's land keeps their color, with your trail on top.) Losing land doesn't eliminate the rival.

```
⬜🟨🟨🟨⬜              ⬜🟩🟩🟩⬜
⬜🟨🟦🟨⬜              ⬜🟩🟩🟩⬜
⬜🟨🟦🙂⬜    ──▶     ⬜🟩🟩🟩⬜     ← the enclosed 🟦 cells are now yours
⬜🟩🟩🟩⬜              ⬜🟩🟩🙂⬜
```

### 5. Stay inside the grid

The grid is 40 × 40 cells, about **80 m × 80 m**, centered where the game started. Walking off it
eliminates you.

```
⬛⬛⬛⬛⬛
⬛⬜⬜⬜⬜
⬛⬜🟩🟩⬜
⬛🙂🟨🟨⬜     ← one more step left onto ⬛ and you're out
```

The edge is only a game rule. Never cross into an unsafe area just to stay in play.

### 6. Coming back after you're out

When you're eliminated the screen shows **"You died!"**, and you rejoin after a **3-second
countdown** with a new home cell where you're standing. The countdown only runs while you stand on
open ground inside the grid:

| Where you're standing | What the screen says |
|---|---|
| ⬜ open ground inside the grid | "Respawning in 3… 2… 1" |
| 🟦🟧🟩 anyone's land or trail | "Move to open ground" (the countdown waits) |
| ⬛ outside the grid | "Return to the play area" (the countdown waits) |

You usually keep your color when you come back. It can change if another player took it while you
were out.

### Rules at a glance

| What happens | Result |
|---|---|
| Walk out of your territory | You leave a trail |
| Walk back into your territory | Your trail and everything it encloses become yours |
| Someone (anyone, including you) steps on your trail | **You're out** |
| You step on a rival's trail | **They're out**, and their land and trail disappear |
| You enter a rival's land | Safe. Enclose it with your trail to take it |
| You leave the grid | **You're out** |
| You're out | Rejoin after 3 s on open ground inside the grid |
| A player leaves the session | Their land and trail are cleared for everyone |

---

## For developers

- Open [`soloPapAR/soloPapAR.esproj`](./soloPapAR/soloPapAR.esproj) in **Lens Studio 5.25**, then preview
  in the editor or on a device. There's no command-line build.
- This repo uses **Git LFS** for Lens Studio assets, so install it before cloning.
- All game logic is TypeScript in `soloPapAR/Assets/GrantWork/Scripts/`. SpectaclesSyncKit
  (networking) is unpacked in `soloPapAR/Assets/SpectaclesSyncKit.lspkg/` and carries local patches
  marked `PapAR patch`.

| Document | What it covers |
|---|---|
| [`soloPapAR/CLAUDE.md`](./soloPapAR/CLAUDE.md) | How the game works: architecture, networking, data flow |
| [`soloPapAR/KNOWN_ISSUES.md`](./soloPapAR/KNOWN_ISSUES.md) | Open defects and tech debt |
| [`soloPapAR/RELEASE.md`](./soloPapAR/RELEASE.md) | Publishing runbook and release status |
| [`docs/terms.md`](./docs/terms.md), [`docs/privacy.md`](./docs/privacy.md) | Terms of Service and Privacy Policy, published with GitHub Pages |

**Legal:** [Terms of Service](https://gjgamejam.github.io/PapAR/terms.html) ·
[Privacy Policy](https://gjgamejam.github.io/PapAR/privacy.html) · [License](./LICENSE.md)

### Other folders

- [`Trailbound/`](./Trailbound): a separate, from-scratch territory-game project with its own
  README.
- `antiNausea/`: a separate experimental Lens Studio project.
- `docs/`: the hosted legal documents. GitHub Pages serves this folder from the `MVP2.0Build`
  branch.
