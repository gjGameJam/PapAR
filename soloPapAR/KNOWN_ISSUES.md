# KNOWN_ISSUES.md — Defect & Tech-Debt Register

> Status-tracked companion to `CLAUDE.md`. `CLAUDE.md` documents **how the system works**
> (architecture, data flow, coordinate systems); this file tracks **what's still wrong or
> incomplete** and where to fix it.
>
> **Policy:** when an item is resolved, **remove it from this register** (git history keeps the
> detail) and mirror the change into the relevant `CLAUDE.md` section. This file lists only
> open/documented/missing work — no "resolved" archive, to keep it scannable.
>
> **Last updated:** 2026-11-25
> **Line numbers** are approximate and will drift — the file + symbol/function name is the
> durable anchor.

---

## Current status (resume point — 2026-11-25)

Branch `MVP2.0Build`, last commit `028f3227` (2026-11-15). All code below is committed. The
only uncommitted changes are documentation edits to `CLAUDE.md` and this file — commit them
before switching branches. No code has changed since `028f3227`; the 2026-11-25 session only
reviewed the open-items list and updated these docs.

**Last built**
- `c5db7e0b` — leaderboard (top 3 by claimed cells × 10, color square + white score, white
  outline on the local player's row, event-driven).
- `028f3227` — world cubes moved from networked Instantiator spawns to **local cubes drawn
  from the cell grid**; the position loop now starts from `SessionController.notifyOnReady`;
  the game's `Instantiator` scene object was deleted. Same commit: no default write on
  subscribe (`adoptDefaultIfAbsent`), deferred stake write re-reads the claim owner,
  self-ghost clause, `getDisplayVisualID` (a dying player keeps their color), own-echo
  diagnostic log, and leaderboard squares using the claim color **unchanged** (brightening
  was tried and removed — brown read as orange).

**Tested**
- The developer previewed after the local-cubes change and reported the functionality
  working, then confirmed again after deleting the Instantiator. Which individual scenarios
  were run was not recorded.

**Not yet measured (each decides whether a planned fix gets built)**
1. **Message burst on a big death/leave → NET-19.** Connected Lenses Monitor, a player with
   150+ cells dies, then one leaves. Look for dropped operations or a disconnect.
2. **Force-closed lens → NET-20.** Close one lens without leaving. Does the other device get
   the leave event and clear that player's cells and cubes?
3. **Two players enter one unclaimed cell at the same moment → NET-21.** After a few seconds,
   do both devices show the same owner? (Intended behaviour: either may win, but both devices
   must agree.)

**Accepted for now, by decision** — cube height comes from each viewer's own device, and a
late joiner builds every existing cube in one frame (TD-16).

**Optional cleanup** — TD-17 (unused parameters and stale comments left by the refactor).

**Open decisions (the developer's to make; none block the measurements above)**
1. Build the NET-19 paced teardown and the NET-20 heartbeat, or close them — decided by
   measurements 1 and 2.
2. Do the TD-17 cleanup or leave it (changing the death payload shape needs every client on
   the same build).
3. Tune TD-16 (one fixed cube height; cube creation spread over frames on join) or keep
   accepting it.
4. Publication: the new lens name (trademark blocker), whether to shrink the play area, and
   the onboarding/safety screen — see "Lens Publication" in `CLAUDE.md`. Also confirm in Lens
   Studio that the `Located At` component's `Location` field is empty: the
   `GameLocation.location` asset file is already gone from the repo (checked 2026-11-25), but
   the scene field itself was not inspected.
5. **V3 polygon overhaul vs this branch.** A grid→polygon redesign was specified on
   2026-08-12. Its docs (`V3_SPEC.md`, `V3_IMPLEMENTATION.md`) and its Phase 0 dead-code
   removal (`GridClaimer.ts`, `UnionFindLoopDetection.ts` deleted) exist **only on the `dev`
   branch** (commit `b75f6758`). `MVP2.0Build` has none of it: no V3 docs, both files still
   present (DEAD-1, DEAD-2 are open here). Undecided: whether V3 continues from `dev`, gets
   rebased onto this branch's work (leaderboard, local cubes), or is shelved. Until decided,
   treat this file and `CLAUDE.md` as authoritative for `MVP2.0Build` only.

**Developer preferences for this code** — event-driven, never polled; a plan is reviewed by a
critic before it is presented, and code changes are reviewed by a critic before hand-off.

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
| NET-2 | clientID `0` (null display name) collides with "unclaimed" | 🟡 | ⬜ Open |
| NET-5 | Death cloud cleanup best-effort for kills (leave residual closed by store sweep) | 🟡 | ⬜ Open |
| NET-6 | Redundant simultaneous death-cleanup writes | 🟡 | ⬜ Open |
| NET-19 | Cell-clear burst on a large death/leave vs the 350 msg / 5 s limit (unmeasured) | 🟠 | ⬜ Open |
| NET-20 | Hard-crashed player may never produce a leave event (unmeasured) | 🟠 | ⬜ Open |
| NET-21 | Two clients writing one cell at once: convergence unverified | 🟡 | ⬜ Open |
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
| TD-16 | Local cubes: height taken from each viewer; late joiner builds all cubes in one frame | 🟡 | 📝 Documented |
| TD-17 | Unused parameters and stale comments left by the local-cubes refactor | 🟡 | ⬜ Open |
| FEAT-1 | No kill on entering enemy **claimed** territory | — | ⬛ Missing |
| FEAT-3 | No kill feed / death announcement | — | ⬛ Missing |

---

## Open defects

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

### NET-19 — Cell-clear burst on a large death/leave vs the platform message limit
- **Sev:** 🟠 Medium (unmeasured) · **Location:** `Networker.deathPhaseCellSweep()`,
  `sweepStoreForDepartedClient()` / `healStoreCellsChunked()`.
- **Impact:** Snap documents 350 messages per 5 s per client; older docs say exceeding it
  disconnects. Whether realtime-store writes count toward it is undocumented. SyncKit sends
  one store put per changed property per frame with no batching or budget, so a death clears
  all of the victim's subscribed cells in one frame on **every** client (a 150-cell player =
  ~150 writes per client at once). The cube half of this burst is gone (cubes are local and
  send nothing); the cell half remains. Leave sweeps of unsubscribed keys are already paced
  (40 per 0.05 s), but that is still ~800 per second.
- **Decide by measuring:** status item 1 above. If nothing drops, close this.
- **Fix design if needed (paced teardown, reviewed by a critic, not built):** one queue for
  both sweeps — they enqueue `{id, key}` instead of writing, and one reusable
  `DelayedCallbackEvent` drains N per 0.1 s after a first synchronous chunk (so small deaths
  still clear in-frame). Rules: stake entries drain before claim entries (keeps the kill
  cell's clear ahead of the killer's 500 ms stake write) and the cell under a dead local
  player goes first; validity is re-checked at apply time in the order self (`!isAlive`) →
  leaver (`departedClients` and not present) → kill victim (`isRecentlyDead`), and an invalid
  entry is **removed**, never left to become valid later; the dedupe set is cleared on apply,
  skip and removal so re-sweeps can re-enqueue; apply re-reads the live value with the
  existing `currentValue` / `currentOrPendingValue` logic; each entry in its own try/catch
  with the timer re-armed in `finally`. Respawn must wait for the local player's own entries:
  at countdown zero, if any remain, hold the display at "1" (set the countdown to one tick —
  never negative, which would trigger the 3 s reset), capped at 10 s. Known effect: a very
  large territory stays visible on other clients for a few seconds while it drains.

### NET-20 — Hard-crashed player may never produce a leave event
- **Sev:** 🟠 Medium (unmeasured) · **Location:** `Networker` `onUserLeftSession` handler,
  `isClientPresent()`, `getLeaderboard()`.
- **Impact:** All leave cleanup (cell sweep, color-slot free, departed tracking, leaderboard
  filtering) hangs off `onUserLeftSession`. If a force-closed or crashed lens never produces
  that event, the player stays "present" for the rest of the session: their territory, cubes
  and leaderboard row stay frozen and their trail stays lethal.
- **Decide by measuring:** status item 2 above. If the event arrives, close this.
- **Fix design if needed (heartbeat, reviewed by a critic, not built):** RPC
  `'paparHeartbeat'`, payload `vec2(clientID, 0)`, `onlySendRemote`, every 5 s from one
  repeating `DelayedCallbackEvent` started at grid-ready. A present player unheard for 20 s is
  **hidden from the leaderboard only**; a heartbeat restores them. Cells, cubes and presence
  are deliberately untouched — a false positive on the full leave cleanup would erase a live
  player's territory. Details: set each id's baseline lazily (first tick that sees it); ignore
  id 0; never add heartbeat ids to `presentClientIDs`; if our own tick runs more than two
  intervals late (lens was suspended) reset all records; check "unresponsive" before the
  presence branch in `getLeaderboard` so it does not consume presence retries; clear the
  record on leave.

### NET-21 — Two clients writing one cell at once: convergence unverified
- **Sev:** 🟡 Low (unverified) · **Location:** cell `StorageProperty` writes
  (`Networker.updateCellValue()`); `recountClaimsFromStore()` is the existing safety net.
- **Impact:** When two clients write one cell with different owners inside a network round
  trip (e.g. both enter the same unclaimed cell), the intended result is that either may win
  but every device agrees. `SyncEntity` drops a property's own echo, and whether the platform
  echoes a client's own store write is undocumented — so the losing client may keep its own
  value locally and show a different owner (cube, minimap, score) until that cell is written
  again. The 3 s debounced recount corrects this only if the local store replica itself ends
  on the winning value.
- **Decide by measuring:** status item 3 above, with `showLogs` on in `Networker`. The store
  listener prints `OWN STORE ECHO #n` when an own write comes back. The deciding check is
  both devices showing the same owner a few seconds later.
- **Fix hint:** None client-side if the replicas genuinely diverge; it would need a
  tie-break carried in the cell value or a single writer.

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
  (~lines 146–156), which builds several strings on **every** cloud cell change and fires
  heavily during bulk conversion and remote updates. (`getMiniMapCells` now touches its 25
  cells only on a redraw, not every tick — see TD-10 — so it is no longer a per-tick offender.)
  Compounds with TD-10 (more subscribed cells → more `onAnyChange` string-building).
- **Fix hint:** Guard hot call sites with `if (this.showLogs) this.log(...)`, or change
  `log()` to accept a thunk (`log(() => "…")`) invoked only when enabled. The single biggest
  win is deleting the per-tick `getData()` call outright (TD-1), which removes both the
  useless read and its ~10 concatenations. Broader form of TD-1.

### TD-10 — Unbounded `gridCells` subscription + listener growth (churn fixed; ceiling remains)
- **Sev:** 🟡 Low · **Location:** `Networker.getCellProperty()` (~line 131), driven by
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
- **Sev:** 🟡 Low · **Location:** `Networker.updateCellValue()` (~line 318) —
  `description.includes("CONVERSION") || description.includes("INTERIOR")` selects
  `setValueImmediate` vs `setPendingValue`.
- **Cost:** The human-readable log label doubles as a control-flow switch. The F0–F5 change
  grew the writer set (`"DEATH CLEAR"`, `"GHOST CLEAR"`, `"GHOST STAKE CLEAR"`, `"HOME
  CLAIM"`, …) and each new writer silently inherits pending-mode because its label happens
  not to contain the magic substrings — nothing checks this at the call site, and renaming a
  label (e.g. `"STAKE→CLAIM CONVERSION"`) would silently change write semantics.
- **Fix hint:** Add an explicit parameter (`mode: "immediate" | "pending"` or a boolean)
  defaulting to pending; keep `description` for logging only.

### TD-16 — Local cubes: height taken from each viewer; late joiner builds all cubes in one frame
- **Sev:** 🟡 Low · **Status:** 📝 Documented (accepted by the developer for now) ·
  **Location:** `PlayerVisuals.cubeHeight()` / `setCellCubes()`;
  `Networker.seedClaimCounts()` / `refreshAllCubes()`.
- **Detail:** The local-cubes design itself is in and reported working (see Current status).
  Two behaviours were knowingly left as they are: **cube height is taken from the local
  viewer** (each client's own device height, minus `scale/6`, at the moment it draws the cube
  — not synced, so two viewers can see one cube at different heights, and a cube rebuilt on a
  color change can jump), and **a late joiner builds every existing cube at once** (the
  grid-ready seed instantiates them in one synchronous pass, up to 1600 cells, which may
  hitch).
- **Fix hint:** Height: use one fixed height for the session (e.g. captured once at
  grid-ready, or a constant relative to the colocated root) instead of the live device
  height. Join build: spread the seed's cube creation over several frames, or pool cubes.

### TD-17 — Unused parameters and stale comments left by the local-cubes refactor
- **Sev:** 🟡 Low · **Location:** `Networker.ts`, `LocationTracker.ts`.
- **Detail:** Still passed around but read by nothing: `visualIDHint` (the
  `handlePlayerDeath` parameter, the third component of the death payload, the hint resolved
  in `onUserLeftSession` and stored in `pendingDeathCleanups`, the `_hint` argument of
  `scheduleLeaveResweeps`) and `realWorldCoords` (threaded through `sendData`,
  `addStakedRegionToClaim` and both conversion chains). `LocationTracker`'s
  `this.clientID == null` tick guard can no longer trigger, and its comment still describes
  the removed Instantiator-ready callback. Several comments in `Networker.ts` still mention
  the removed visual sweeps (e.g. near the death RPC listener and
  `replayPendingDeathCleanups`).
- **Fix hint:** Remove the parameters and the guard, and correct the comments. Changing the
  death payload shape is safe only if every client runs the same build.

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
| Submission blockers (IP, safety, metadata) | "Lens Publication — Known Submission Blockers" |
