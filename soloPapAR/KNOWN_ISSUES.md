# KNOWN_ISSUES.md — Defect & Tech-Debt Register

> Status-tracked companion to `CLAUDE.md`. `CLAUDE.md` documents **how the system works**
> (architecture, data flow, coordinate systems); this file tracks **what's still wrong or
> incomplete** and where to fix it.
>
> **Policy:** when an item is resolved, **remove it from this register** (git history keeps the
> detail) and mirror the change into the relevant `CLAUDE.md` section. This file lists only
> open/documented/missing work — no "resolved" archive, to keep it scannable.
>
> **Last updated:** 2026-12-27
>
> **Release/publishing blockers** (start screen, demo object, GenAI flag, SPK, legal docs) are tracked in
> [`RELEASE.md`](./RELEASE.md), not here — this file stays focused on code defects.
> **Line numbers** are approximate and will drift — the file + symbol/function name is the
> durable anchor.

---

## How to use this file

- Every finding has a stable **ID**, a **severity**, a **status**, a **location**
  (file + symbol), the **impact**, a **repro/trigger**, and a **fix hint**.
- Severity reflects gameplay/data impact in realistic play, not just theoretical risk.
- ID prefixes group findings by category: `D#` (from the original audit's "Defects"
  numbering), `NET` (networking), `DEAD` (dead/broken code), `TD` (tech debt), `FEAT`
  (missing features). IDs are stable anchors — numbering gaps mean an item was fixed and
  removed.

**Severity:** 🔴 High · 🟠 Medium · 🟡 Low
**Status:** 📝 Documented (not fixed) · ⬜ Open · ⬛ Missing (design gap)

---

## Status summary

| ID | Title | Sev | Status |
|----|-------|-----|--------|
| NET-19 | Possible grid-origin mismatch: position read in device world space, cubes drawn in colocated space | 🟠 | 📝 Documented (unverified) |
| NET-2 | clientID `0` (null display name) collides with "unclaimed" | 🟡 | ⬜ Open |
| NET-5 | Death cloud cleanup best-effort for kills (leave residual closed by store sweep) | 🟡 | ⬜ Open |
| NET-6 | Redundant simultaneous death-cleanup writes | 🟡 | ⬜ Open |
| DEAD-1 | `GridClaimer` single-player pipeline dead; `updateMiniMap` colors latently broken | 🟡 | ⬜ Open |
| DEAD-2 | `UnionFindLoopDetection` empty stub component | 🟡 | ⬜ Open |
| DEAD-4 | Dead helpers `coordsToIndex` / `indexToCoords` / `lastIdx` | 🟡 | ⬜ Open |
| TD-1 | `getData()` called every tick for nothing (post-LOG) | 🟡 | ⬜ Open |
| TD-2 | FNV hash + coord conversion + constants duplicated across files | 🟡 | ⬜ Open |
| TD-5 | `Array(25).fill(vec2.zero())` shares one instance | 🟡 | ⬜ Open |
| TD-6 | `getCellDataReadOnly` has no cache TTL (unlike `getData`/`getMiniMapCells`) | 🟡 | ⬜ Open |
| TD-7 | Magic numbers (delays, TTL, `scale/6`) uncentralized | 🟡 | ⬜ Open |
| TD-8 | Non-strict TS: `map.has()`→`map.get()` deref without narrowing | 🟡 | ⬜ Open |
| TD-9 | Gated logging still builds the log string on every call (hot-path perf) | 🟡 | ⬜ Open |
| TD-10 | Unbounded `gridCells` subscription growth (churn fixed; 1600 ceiling remains) | 🟡 | ⬜ Open |
| TD-15 | `updateCellValue` write-mode dispatch by description substring (writer set now larger) | 🟡 | ⬜ Open |
| TD-16 | Local-cubes refactor untested on device; cube height + join-time build untuned | 🟠 | ⬜ Open |
| TD-17 | Leftovers from the local-cubes refactor (`visualIDHint`, `realWorldCoords`, dead `clientID == null` guard) | 🟡 | ⬜ Open |
| FEAT-1 | No kill on entering enemy **claimed** territory | — | ⬛ Missing |
| FEAT-3 | No kill feed / death announcement | — | ⬛ Missing |

---

## Open defects

### NET-19 — Possible grid-origin mismatch between devices (unverified)

- **Severity:** 🟠 Medium (gameplay + affects the safety wording in `../docs/terms.md` §5) · **Status:** 📝 Documented, needs a two-device test
- **Location:** `LocationTracker.getDeviceTrackerPosition` (reads `playerTracker.getTransform().getWorldPosition()` — device/camera world space) vs `PlayerVisuals.spawnLocal`/`getCubeParent` (cubes positioned with `setLocalPosition` under the `ColocatedWorld` LocatedAt root — shared colocated space). Nothing converts between the two frames.
- **Impact:** if a device's world origin differs from the colocated root's frame (likely for a player who joins a session from a different spot than the host), that player's computed grid cell — and therefore their stakes, claims, out-of-bounds line and the 80 m boundary — would not line up with the cubes they and others see.
- **Repro:** host on device A; join on device B starting 5–10 m away; walk B onto a cube A placed and compare B's HUD grid coords (`showHUDText`) to the cube's cell; also check where B gets the out-of-bounds kill vs A's grid edge.
- **Fix hint:** before `worldCoordsToGridPos`, convert into the colocated root's local space, e.g. `const root = SessionController.getInstance().getLocatedAtComponent().getSceneObject(); const local = root.getTransform().getInvertedWorldTransform().multiplyPoint(worldPos);` — apply the same conversion to the yaw used by the minimap arrow if the root is rotated. Re-check `cubeHeight` (uses raw device y) too. If fixed, the ToS/Privacy wording ("centered on a starting point set when the game starts") stays accurate.


### NET-2 — clientID `0` collides with the "unclaimed" sentinel
- **Sev:** 🟡 Low · **Location:** `LocationTracker.getDeterministicPlayerId()` returns `0`
  for a null display name; cell `.x/.y === 0` means unclaimed/unstaked.
- **Impact:** A player who joins with a null display name has `clientID = 0`, so their own
  claims read as "unclaimed" in `sendData`'s decision tree — they perpetually re-stake their
  own territory and never trigger loop closure. All *death* paths are now ID-0-guarded
  (`handlePlayerDeath` drops a 0-ID death outright — a 0-ID cell sweep would component-match
  every lazily-subscribed cell and wipe the session's territory; the death-RPC listener,
  `killLocalPlayer`, and `onUserLeftSession` mirror the guard). The **join** path is still
  unguarded.
- **Fix hint:** Map a 0 hash to a non-zero fallback, or reject/replace null display names.

### NET-5 — Death cloud cleanup is best-effort for KILLS (leave residual closed by store sweep)
- **Sev:** 🟡 Low · **Location:** `Networker.handlePlayerDeath()` Phase 3 — iterates only
  `gridCells` (cells this device has `getCellProperty`'d).
- **Impact (narrowed again):** **The leave residual is closed.** On a leave, every remaining
  client also runs `sweepStoreForDepartedClient` (immediately, at the +2 s/+8 s re-sweeps, and
  from the join-window replay) — a full `currentStore.getAllKeys()` enumeration that
  per-component-clears every *unsubscribed* `cell_` key naming the leaver directly in the
  cloud store (`putVec2`, chunk-paced). The store itself is healed, so cells of a player who
  left before a client joined no longer exist as ghosts for that late joiner; the
  seed-check/interceptors remain as second-line defense. The durable residual is
  **kill-ghosts**: a killed-but-still-connected player's old-life cells in never-subscribed
  regions — indistinguishable from their new life's cells (same clientID), so neither the
  ghost predicate nor a full-store sweep can safely clear a present client's values (a late
  sweep would erase the respawned life's claims); they converge only via the victim's own
  death sweep, which can't reach cells no client re-touches. World cubes are drawn from the
  cell values, so a kill-ghost cell also shows as a stale cube. Also residual (vanishingly
  narrow): every remaining client disconnects before any sweep completes while the session
  store persists for a later joiner.
- **Fix hint:** The kill residual needs authoritative server-side ownership or a
  life-generation tag in the cell value (so old-life writes are distinguishable); no safe
  client-side purge exists for a present client's cells.

### NET-6 — Redundant simultaneous death-cleanup writes
- **Sev:** 🟡 Low · **Location:** `Networker.handlePlayerDeath()` runs on every remaining
  client (via RPC and `onUserLeftSession`); `interceptGhostCellWrite` /
  `interceptGhostSlotWrite` run on every client that sees a ghost write.
- **Impact:** Each remaining client independently writes the same per-component clear
  (`vec2(x === ID ? 0 : x, y === ID ? 0 : y)` — zeroes only the dead player's own claim/stake,
  preserving another player's value in the cell) to the same cells — idempotent but
  O(remaining players × dead player's subscribed cells) redundant traffic. The ghost
  interceptors (recently-dead / departed clears) are a **documented, accepted instance of the
  same class**: every client that receives a ghost write issues the same clear. Bounded — the
  SDK's `equalsCheck` suppresses identity writes and the recently-dead window is 2 s. The
  leave-path **store sweep** (`sweepStoreForDepartedClient`, NET-5) is a further accepted
  instance: every remaining client collects and heals, but reads are local, writes are
  read-gated + changed-only + re-validated per chunk, and chunk pacing staggers duplicates
  (later clients re-read zeros and skip) — duplicates possible only inside the RTT window.
- **Fix hint:** Elect a single cleaner (e.g., lowest clientID present) or rely on the killer
  only. (Deliberately not done for the store sweep: election needs agreement on the present
  set at the exact moment it's churning, and an elected cleaner can itself leave mid-sweep.)

---

## Dead / broken code

### DEAD-1 — `GridClaimer` single-player pipeline is dead; `updateMiniMap` colors latently broken
- **Sev:** 🟡 Low · **Location:** `GridClaimer.ts` (whole component's runtime path);
  `PlayerVisuals.updateMiniMap()` / `renderMiniMapCell()` / `getCellColor()` /
  `createUICell()`.
- **Detail:** `GridClaimer` is no longer wired into the scene — its import/usage in
  `LocationTracker` is commented out and `updatePos()` (the only caller of `updateMiniMap`, via
  `GridClaimer.ts`) is never invoked — so this entire local-`SparseGrid` render path is
  unreachable. `Networker` + `updateMiniMapNetworked` superseded it. If ever re-enabled, `getCellColor`
  returns 0–255 `vec4`s (e.g. `new vec4(255,0,0,0.5)`) where shaders expect 0–1 — it would
  render fully clipped. `SparseGrid` and `CellState` are still legitimately imported/used and
  should stay. `PlayerVisuals.createWorldClaimVolume` / `createWorldStakeVolume` /
  `DestroyAllClaims` / `DestroyAllStakes` are now empty no-op stubs kept only so this file
  compiles; they go when it does.
- **Fix hint:** Delete the dead render methods and the `GridClaimer` component's game logic,
  keeping `SparseGrid`/`CellState` if still needed, or drop `GridClaimer` from the scene.

### DEAD-2 — `UnionFindLoopDetection` empty stub
- **Sev:** 🟡 Low · **Location:** `UnionFindLoopDetection.ts` — `LoopDetection` compiles to a
  no-op `BaseScriptComponent`; its whole body is commented out (abandoned in favor of the
  flood-fill in `Networker.findAndFillEnclosedRegion()`).
- **Fix hint:** Delete the file (and detach from the scene if attached).

### DEAD-4 — Dead helpers `coordsToIndex` / `indexToCoords` / `lastIdx`
- **Sev:** 🟡 Low · **Location:** `Networker.ts` — `lastIdx`, `coordsToIndex()`,
  `indexToCoords()`. Never called (the grid is a keyed `Map`, not a flat index).
- **Fix hint:** Remove.

---

## Tech debt / antipractices

### TD-1 — `getData()` is called every tick for nothing
- **Sev:** 🟡 Low · **Location:** `LocationTracker` position loop calls
  `Networker.getData(clientID, x, y)` every 0.1 s (alive branch). Its return value's only
  consumer is a `this.log(...)` (gated off by default), and its `ID` parameter is used only
  inside log statements (never functionally). So the call is pure per-tick overhead when
  logging is off.
- **Fix hint:** Delete the per-tick `getData` call (and the log-only `ID` param), or keep it
  only inside an `if (showLogs)` guard.

### TD-2 — Duplicated hash / coordinate conversion / constants
- **Sev:** 🟡 Low · **Location:** FNV-1a hash in both
  `LocationTracker.getDeterministicPlayerId` and `Networker.computeClientID`;
  `worldCoordsToGridPos` in `LocationTracker` + `GridClaimer` and `gridPosToWorldCoords` in
  `Networker` + `GridClaimer` (each pair duplicated, not all three files); `unitsPerCell = 200`
  in all three grid files, `gridRadius = 20` as a literal in `LocationTracker` / `GridClaimer`
  (derived as `height / 2` in `Networker`), `height = 40` only in `Networker`.
- **Risk:** Any change must be made in 2–3 places; silent divergence.
- **Fix hint:** Extract a shared `GridMath`/`PlayerId` util module.

### TD-5 — `Array(25).fill(vec2.zero())` shares one instance
- **Sev:** 🟡 Low · **Location:** `Networker.getMiniMapCells()` not-ready return — all
  25 slots reference the same `vec2`. Harmless today (read-only), a latent aliasing bug if a
  consumer ever mutates a cell.
- **Fix hint:** `Array.from({length:25}, () => vec2.zero())`.

### TD-6 — `getCellDataReadOnly` has no cache TTL
- **Sev:** 🟡 Low · **Location:** `Networker.getCellDataReadOnly()` returns any
  `localCellState` entry regardless of age, unlike `getData`/`getMiniMapCells` (5 s TTL).
  Callers: `Networker.isLegalSpawnCell` (the shared spawn-legality rule — consumed by the
  respawn countdown while dead, safe because `localCellState` is cleared on death, and by
  `sendData`'s `firstClaim` gate at join, safe because a fresh session's cache holds only our
  own/healed writes) and `Networker.findAndFillEnclosedRegion` (the flood-fill barrier check,
  runs while alive during a conversion — safe because it reads cells this life just wrote).
  All currently safe, but the inconsistent contract will mislead future callers.
- **Fix hint:** Apply the same 5 s TTL, or document the intentional difference at the call
  site.

### TD-7 — Magic numbers uncentralized
- **Sev:** 🟡 Low · **Location:** conversion delay `0.04`, interior delay `0.05`, delayed
  stake `0.5`, cache TTL `5000`, visual drop `scale/6`, poll `0.10`, respawn `3.0`/`0.10`.
  Scattered as literals.
- **Fix hint:** Promote to named constants (some already are in `CLAUDE.md`'s constants
  table — mirror them in code).

### TD-8 — Non-strict TS `map.has()`→`map.get()` deref
- **Sev:** 🟡 Low · **Location:** e.g. `Networker.sendData()` builds `currentCellValue` via
  `localCellState.has(k) ? localCellState.get(k) : …`, then dereferences `.x/.y`. `get()` is
  typed `vec2 | undefined`; only safe because strict null checks are off.
- **Fix hint:** Bind the `get()` result to a local and null-check it (works regardless of TS
  strictness).

### TD-9 — Gated logging still builds the log string on every call (hot-path perf)
- **Sev:** 🟡 Low · **Location:** `log(msg: string)` in `Networker`, `LocationTracker`, and
  `PlayerVisuals` (plus raw `print()` calls in `GridClaimer`). The `showLogs` check lives
  *inside* `log()`, so every `this.log("…" + a + "…" + b)` fully evaluates and concatenates
  its string argument **before** the call — the guard only suppresses the `print()`, not the
  string construction.
- **Risk / impact:** On the 10 Hz position loop this is per-tick allocation/CPU on a
  memory- and CPU-constrained Spectacles device even with `showLogs = false`. Worst
  offenders: `getData()` (~10 concatenations, called *every* tick — see TD-1);
  `sendData()`; and the per-cell `onAnyChange` listener registered in `getCellProperty`
  (in `getCellProperty`, ~line 371), which builds several strings on **every** cloud cell change and fires
  heavily during bulk conversion and remote updates. (`getMiniMapCells` now touches its 25
  cells only on a redraw, not every tick — see TD-10 — so it is no longer a per-tick offender.)
  Compounds with TD-10 (more subscribed cells → more `onAnyChange` string-building).
- **Fix hint:** Guard hot call sites with `if (this.showLogs) this.log(...)`, or change
  `log()` to accept a thunk (`log(() => "…")`) invoked only when enabled. The single biggest
  win is deleting the per-tick `getData()` call outright (TD-1), which removes both the
  useless read and its ~10 concatenations. Broader form of TD-1.

### TD-10 — Unbounded `gridCells` subscription + listener growth (churn fixed; ceiling remains)
- **Sev:** 🟡 Low · **Location:** `Networker.getCellProperty()` (~line 349), driven by
  `getMiniMapCells()`.
- **Churn now fixed:** the minimap is event-driven (`shouldRedrawMiniMap` gate in
  `LocationTracker`), so `getMiniMapCells` → `getCellProperty` no longer runs every tick — it
  runs only on a redraw (window shift or a windowed cell change). New cells are therefore
  subscribed at most once per cell-*entry*, not 10×/second. This was the item's own recommended
  fix ("subscribe only on actual cell entry rather than for every ±2 look").
- **Residual (ceiling unchanged):** the first touch of a cell still creates a `StorageProperty`
  + cloud subscription + `onAnyChange` listener that is **never removed** (no supported
  un-subscribe in SyncKit), so a player traversing much of the 40×40 arena still accretes
  toward the ~1600-cell ceiling over a long session — just far more slowly. Distinct from NET-5
  (stale *cloud values*); this is about local subscription/listener cost.
- **Fix hint (residual only):** reuse a fixed pool of 25 properties keyed to the visible window,
  or accept the finite 1600 ceiling. Measure on-device (frame time, memory) before investing.


### TD-15 — `updateCellValue` write-mode dispatch by description substring
- **Sev:** 🟡 Low · **Location:** `Networker.updateCellValue()` (~line 456) —
  `description.includes("CONVERSION") || description.includes("INTERIOR")` selects
  `setValueImmediate` vs `setPendingValue`.
- **Cost:** The human-readable log label doubles as a control-flow switch. The F0–F5 change
  grew the writer set (`"DEATH CLEAR"`, `"GHOST CLEAR"`, `"GHOST STAKE CLEAR"`, `"HOME
  CLAIM"`, …) and each new writer silently inherits pending-mode because its label happens
  not to contain the magic substrings — nothing checks this at the call site, and renaming a
  label (e.g. `"STAKE→CLAIM CONVERSION"`) would silently change write semantics.
- **Fix hint:** Add an explicit parameter (`mode: "immediate" | "pending"` or a boolean)
  defaulting to pending; keep `description` for logging only.

### TD-16 — Local-cubes refactor untested on device; cube height + join-time build untuned
- **Sev:** 🟠 Medium · **Location:** `Networker.noteCell()` / `drawCellCubes()` /
  `refreshAllCubes()` / `clearDeferredStakes()`; `PlayerVisuals.setCellCubes()` /
  `spawnLocal()` / `cubeHeight()`.
- **Detail:** World cubes (claim cube, stake cube, stake pillar) are no longer networked
  Instantiator spawns; each client draws them locally from the synced cell grid. This
  replaced the whole networked-visual cleanup machinery, but the new path has **not yet
  been verified in a multi-device session**.
  Two behaviours are accepted for now and not yet tuned: **cube height is taken from the
  local viewer** (each client's own device height, minus `scale/6`, at the moment it draws
  the cube — not synced, so viewers can disagree), and **a late joiner builds every existing
  cube at once** (the grid-ready seed instantiates them in one synchronous pass, up to 1600
  cells).
- **Fix hint:** Run a two-device session (join, stake, convert, kill, leave, late join) and
  confirm the cubes match the minimap on both devices; then decide whether height needs a
  shared reference and whether the join-time build needs batching.

### TD-17: Leftovers from the local-cubes refactor
- **Sev:** 🟡 Low · **Location:** `Networker.handlePlayerDeath(ID, visualIDHint?)`, the third
  component of the `playerDeathEvent` payload, the hint resolved in `onUserLeftSession` and
  stored in `pendingDeathCleanups`; `realWorldCoords`, threaded through `sendData`,
  `addStakedRegionToClaim` and both conversion chains; the `this.clientID == null` early return
  in `LocationTracker`'s tick.
- **Detail:** Nothing reads `visualIDHint` or `realWorldCoords` any more (they served the
  networked-cube sweep and spawn height), and the `clientID` guard can no longer trigger since the
  loop is started by the single `notifyOnReady` callback. Several `Networker.ts` comments still
  describe the removed visual sweeps.
- **Fix hint:** Remove the dead parameters and guard. Keep sending the payload's third component
  until every client in a session runs the new build (an old client may still read it), or
  simply leave the payload shape as is.

---

## Missing features (design gaps, not defects)

- **FEAT-1 — Kill on entering enemy claimed territory:** `sendData` only kills the owner of a
  **stake trail**; stepping into an enemy **claim** just stakes over it. To add: in the
  `else` branch, `if (claimedBy !== 0 && claimedBy !== ID)` fire a `playerDeathEvent` for the
  entering player.
- **FEAT-3 — Kill feed / death announcement:** deaths only `this.log`. The
  `playerDeathEvent` payload already carries `vec3(deadPlayerID, killerID, victimVisualID)`
  (`killerID === deadPlayerID` ⇒ self-collision — a documented, intended mechanic, see
  `CLAUDE.md`'s `sendData` decision tree — voluntary leave, or out-of-bounds death; the
  payload is still ambiguous between those three causes and needs a distinct cause flag
  before a kill feed can label them).

---

## Cross-reference to `CLAUDE.md` (functionality context)

| Topic | `CLAUDE.md` section |
|-------|---------------------|
| Position loop, respawn countdown, out-of-bounds death, IDs | "Script Architecture → `LocationTracker.ts`" |
| Cell format, `sendData` decision tree, death handling, respawn, bounds | "`Networker.ts`" |
| Stake→claim conversion, interior fill | "Stake → claim conversion pipeline" / "Interior fill algorithm" |
| `currentValue` vs `currentOrPendingValue` gotcha | "Networking Architecture → Reading lazily-subscribed properties" |
| World cubes (local, drawn from the cell grid), minimap, arrow, HUD, respawn text | "`PlayerVisuals.ts`" |
| Player identity, color cycling | "Player Identity & Color Cycling" |
| Full open-issue prose | "Known Incomplete Areas" |
| Submission blockers (IP, safety, metadata) | "Lens Publication — Known Submission Blockers" (current release state: `RELEASE.md` §0) |
| Start-menu info, game-start notice, version | "`Onboarding.ts`" |
