# RELEASE.md: ClaimAR publishing runbook and polish checklist

> The single source of truth for getting **ClaimAR** (this project, `soloPapAR.esproj`) published on
> the **SPECS developer portal** without rejection. `CLAUDE.md` explains how the game works,
> `KNOWN_ISSUES.md` tracks code defects, and this file tracks **everything between "the game works" and
> "the release is live"**. When an item is done, tick it and add a one-line note (date + what was
> verified). Don't delete it, because the history matters for the next release.
>
> **Last updated:** 2026-12-27 · **Target:** a beta release on developers.specs.com, lens page
> `https://developers.specs.com/lenses/apps/bec0c73b-8e8b-4b92-86fc-b75bb56fbb4f`

**Status key:** ⬜ to do · ✅ done · ⚠️ verify (believed done or true, not yet confirmed) · 🧑 developer decision

---

## 0. Where things stand (2026-12-27)

| Area | State |
|---|---|
| Lens Studio | Upgraded in place to **5.25.0** (`studioVersion` in the esproj). The old project is backed up at `BackUp/5.15.4.26022322.zip`. |
| Compile errors after upgrade | ✅ Fixed. SyncKit was **unpacked into `Assets/SpectaclesSyncKit.lspkg/`** and patched (see §6). |
| SPK build + upload | ✅ 1.0.1 exported and uploaded 2026-12-23. ✅ The 1.0.2 changes were exported and uploaded as **build 1.0.3** on 2026-12-27; the portal refused 1.0.2 as not higher than its highest build (§0.0.1). |
| Portal submission | 1.0.1 submitted 2026-12-23 and **rejected by QA** (reported 2026-12-25, §0.0). ✅ **1.0.3 submitted for review 2026-12-27.** ⬜ Awaiting the result; see §0.0.2 for what to do either way. |
| Store preview images | ✅ Three 1080×1440 (3:4) PNGs made (see §3.2). |
| Terms of Service + Privacy Policy | ✅ Written and reviewed in 3 critic rounds. ✅ Pasted into the portal as text (2026-12-23). ✅ Committed and **hosted on GitHub Pages** since 2026-12-25 (§4.1). ToS updated 2026-12-25 (§2: acceptance by mode selection) and 2026-12-27 (§5: the respawn wait); submitted with 1.0.3 (re-pasted or switched to the hosted URLs). |
| Lens-side compliance (start screen, demo object, GenAI flag, version) | ✅ **Done in 1.0.2** (committed `f0b6086a`, 2026-12-27), shipped as build 1.0.3; solo preview passed in Studio and on device (§0.0.1, §2). |
| Contacting Spectacles | ⬜ Deferred until the 1.0.3 review result (§0.1). |

### 0.0 1.0.1 rejected by QA (reported 2026-12-25)

QA's note: *"There are visual artifacts overlapping the main menu: the word 'Text' in green letters
appears in the upper-left corner, and a second white menu is visible over the main menu. When the game
starts, the white Chillah ghost appears. This is an element from the Sync Kit … its elements were not
removed."* Causes and fixes:

| Artifact | Cause | Fix |
|---|---|---|
| Green "Text", upper left | `Full Frame Region/TextOverlay` (the `uiText` debug HUD, green fill, placeholder "Text"). It was only blanked once the game loop started, so it showed over the menu. | ✅ Code: `PlayerVisuals.onAwake` blanks it and keeps its object disabled unless `showHUDText` is on. |
| "Second white menu" | The 25 minimap tiles + `PlayerArrow`, authored solid white (alpha 1). They're only recolored once the game loop runs. | ✅ Code: `PlayerVisuals.setGameHUDVisible(false)` first in `onAwake`; the first `updateMiniMapNetworked` draw reveals them already colored. |
| White ghost at game start | SyncKit demo `ColocatedWorld/EnableOnReady/Examples/Components/SyncTransform` (ghost mesh, scale 5), switched on by `SetEnabledOnReady`. | ✅ Lens Studio: the whole `Examples` subtree was deleted (§2.2). |

### 0.0.1 ClaimAR 1.0.2 resubmission, uploaded as build 1.0.3 (submitted 2026-12-27)

Every Lens-side item is done and was verified on disk; the preview pass passed in Studio and on the
developer's Spectacles (2026-12-27). The work below is called "1.0.2" throughout. At upload the portal
said *"The SPK version must be higher than the highest uploaded SPK version"*: it already held a build
at 1.0.2 (an earlier upload try). The exported 1.0.2 SPK itself checked out (manifest
`pkg_build_version 1.0.2`, `debug false`, `com.claimar.mylens`, no location permissions). The version was
bumped to **1.0.3** (esproj `packageVersion` and `Onboarding.LENS_VERSION`, no other change), re-exported
(manifest verified `1.0.3`) and submitted. **Lesson:** check the portal's Builds list before exporting,
and bump past the highest version listed there.

| Item | State |
|---|---|
| QA artifacts (the three rows above) | ✅ Code: HUD hidden until the first minimap draw. ✅ Scene: `Examples` deleted, along with every SyncKit demo and the Instantiator. |
| Onboarding (§2.1) | ✅ `Onboarding.ts`: start-menu info (`InfoText`) and an 8 s game-start notice (`GameStartNotice`) on a top-level `Onboarding` object. Version `1.0.3` is shown and logged (was 1.0.2). |
| Scan-walk safety text | ✅ SyncKit `TextValues.ts` patch (§6). |
| Legal docs | ✅ Hosted on GitHub Pages (§4.1); ToS §2 says acceptance is by selecting Singleplayer/Multiplayer. |
| GenAI descriptor (§2.3) | ✅ `lensDescriptors: []`; it stayed off after a Lens Studio save. |
| SPK settings (§2.5) | ✅ `packageId: com.claimar.mylens`, `packageVersion: 1.0.3`. |
| Release flags / location audit (§2.6, §2.7) | ✅ Re-checked 2026-12-27. |
| Preview pass | ✅ All solo checks passed. Multiplayer checks (scan text on two devices) are still open, and so is NET-19. |
| Export + upload | ✅ Prod Signed SPK, the same `signing_key.pem` as 1.0.1, exported and uploaded as 1.0.3 (2026-12-27). |
| Portal text | ✅ Submitted with 1.0.3. Paste the release notes and reviewer test notes below. Re-paste the updated ToS (from `docs/terms.md`, or switch to the hosted URLs). The Privacy Policy is unchanged: 1.0.2 stores nothing new, and deleting the demo cube removes an undisclosed position stream. |
| Submit | ✅ Submitted for review 2026-12-27 (same channel and visibility as 1.0.1). |

**Release notes (1.0.2):**

> - The start menu now shows safety guidance, how-to-play instructions, the version number and links
>   to the Terms of Service and Privacy Policy, and a short safety notice appears when a game starts.
> - Removed leftover sample content that could appear over the main menu and when a game started.
> - The minimap and score now appear only once a game begins.
>
> Known issues: in multiplayer, a departed player's territory can take a few seconds to clear; after
> respawning, your color can change if another player took it while you were out.

**Reviewer test notes (1.0.2):**

> ClaimAR is a walking territory game. It needs no account, purchase or network setup.
>
> 1. Launch the Lens. The start menu shows safety guidance, how to play, the version and the
>    Terms/Privacy links above its buttons.
> 2. Pinch **Singleplayer** to test alone. (Multiplayer needs two or more devices in the same space:
>    the host scans the room, and the others join and align.) A short safety notice appears when the
>    game starts.
> 3. Use a large open area if possible. The game grid is made of 2 m × 2 m cells, and you start
>    on your own home cell. A minimap and an arrow show your surroundings; your score is in the top
>    left.
> 4. To claim territory, walk out of your territory (you leave a trail) and walk back in. The trail
>    and any area it encloses become yours. Even one cell out and back works, so this can be
>    tested in a space of about 4 m × 4 m.
> 5. You're eliminated if you cross your own trail, if another player crosses it, or if you
>    leave the 80 m × 80 m grid. You respawn after 3 seconds once you stand on open ground (the
>    screen says "Move to open ground" or "Return to the play area" until then).

**Design decisions and accepted residuals (2026-12-25):**
- No separate I Agree screen (fewer clicks). Selecting a mode is the acceptance step, which is weaker
  than a dedicated button but better than browsewrap.
- An invite joiner skips the start menu, so they see the full notice only at game start. The
  scan/align screens carry a short "walk slowly and watch your step" line.
- `PapAR` stays in the Pages URL; renaming the repo would change the URLs everywhere.
- GitHub Pages serves from branch `MVP2.0Build`: **don't delete or rename that branch** (or move
  Pages to `main` after merging).
- The `GameStartNotice` Screen Transform's bottom anchor (-1.25) sits below the screen edge, but the
  notice showed in full in preview. If the copy ever grows, raise it to about -0.95.

**Deferred past 1.0.3:**
- The NET-19 two-device grid-alignment test (§2.4). A solo reviewer can't hit it; test it before a public release.
- QR codes for the legal URLs, and shrinking the 80 m play area (that would also change the ToS §5 wording).
- Contacting Spectacles (§0.1), after the 1.0.3 result.

### 0.0.2 Next steps after the 1.0.3 result (start here in a new session)

**Where it stands:** 1.0.3 (the 1.0.2 work) was submitted 2026-12-27 and is in review. The code is on
`MVP2.0Build`. The next upload must be **1.0.4 or higher**, signed with the same `signing_key.pem`.

**If 1.0.3 is rejected (fix it):**
1. Record QA's exact wording and the date in a new §0.0.3, the way §0.0 records 1.0.1's rejection.
2. Map each finding to a cause before changing anything (scene objects: use `Scene.scene` on disk;
   code: CLAUDE.md). Check the regression risks first: QA flagged menu overlap last time, so look at
   `InfoText` and `GameStartNotice` (`Onboarding.ts`) and the HUD hiding (`PlayerVisuals.setGameHUDVisible`).
3. A generic "violates our Guidelines" rejection gives no cause: then contact Spectacles (§0.1) and
   work down the residual list in CLAUDE.md → Lens Publication (play-area size, the I Agree screen,
   the NET-19 two-device test).
4. Fix, run the preview pass (solo in Studio + on device), bump to **1.0.4** in both the esproj and
   `Onboarding.LENS_VERSION`, export Prod Signed, upload, update the notes in §0.0.1, submit.

**If 1.0.3 passes (demo video or improvements):**
1. Record the approval date here, then decide public vs beta (§3.4).
2. **Demo video:** capture on Spectacles (the Spectacles app's capture, or the device's own recording)
   with two or more players for the full loop: claim, cut a trail, respawn. Show the start-menu safety
   copy, and film in a safe, open space. The listing's preview images (§3.2) can be refreshed from it.
3. **Improvements, in rough priority:**
   - Run the NET-19 two-device grid-alignment test (§2.4) before any public release.
   - Verify the local-cubes refactor on several devices (KNOWN_ISSUES TD-16).
   - Consider shrinking the 80 m play area (also changes ToS §5 and the start-menu copy).
   - QR codes for the legal URLs on the start menu.
   - The KNOWN_ISSUES register (NET-5 kill-ghosts, NET-2 null display name, TD-9/TD-17 cleanup) and
     the stretch features (kill feed, FEAT-3).
   - Every release: bump the version, keep `docs/privacy.md` in step with any data change (§4.4).

### 0.1 Reaching out to Spectacles (deferred until the 1.0.2 result)

**Channels:** the Spectacles developer community/Discord, the SPECS developer portal's support or
contact link, or the developer-relations contact who said to "publish via CLAD" and get a
publishing key. Use whichever the developer already talks to.

**What to tell them:**
- ClaimAR, lens page `https://developers.specs.com/lenses/apps/bec0c73b-8e8b-4b92-86fc-b75bb56fbb4f`,
  1.0.1 submitted for a **beta** release on 2026-12-23 and rejected by QA (SyncKit leftovers over the
  menu); 1.0.3 fixes that and adds start-menu safety/legal info.
- Built in **Lens Studio 5.25** and targets **Spectacles (2024)**. The 2024 hardware was only
  documented up to 5.15.4, so ask them to confirm a 5.25 build is fine on 2024 devices.
- The ToS and Privacy Policy were pasted into the portal as text and are also hosted at
  `https://gjgamejam.github.io/PapAR/terms.html` and `.../privacy.html`, which the Lens shows.
- It's a colocated **multiplayer** game. A reviewer playing alone gets single-player mode. Point
  them to the reviewer test notes (§3.3).

**What to ask them:**
1. What is the expected review time for a beta, and where will the result show up?
2. 1.0.3 shows the ToS/PP URLs on the start menu and treats selecting a mode as acceptance (no
   separate "I Agree" button). Is that sufficient for Developer Terms §4(b) ("conspicuously linked
   from the Application")?
3. Is the 5.25 build OK on Spectacles 2024?
4. If it's rejected, will they say why? Their past rejections only gave the generic "violates our
   Guidelines" message (see CLAUDE.md → Lens Publication).

**After they reply:** record the answer and the date here. If another resubmission is needed, bump
the Build Version (and `Onboarding.LENS_VERSION`) and use the **same** `signing_key.pem` (§3.1).

**Draft message (edit freely):**
> Hi, I resubmitted **ClaimAR** (1.0.3) for a beta release (lens page linked below). It's a colocated
> multiplayer territory game built in Lens Studio 5.25 for Spectacles (2024). 1.0.3 removes the
> SyncKit sample content QA flagged in 1.0.1 and adds safety guidance and Terms/Privacy links on the
> start menu (selecting a mode is the acceptance step). A few questions: what's the typical review
> time for a beta? Is the start-menu link + mode-selection acceptance enough for the legal-docs
> requirement? And can you confirm a 5.25 build is supported on Spectacles 2024? Thanks!
> https://developers.specs.com/lenses/apps/bec0c73b-8e8b-4b92-86fc-b75bb56fbb4f

**Why the portal asks for legal docs:** Snap's docs say only a **Public** release needs a ToS and
Privacy Policy, and that an **Internal** release (users in your SPECS organization only) doesn't.
The developer reports that their beta release still requires them, so the docs are needed either
way. Once added, they apply to every version and channel of the Lens.

---

## 1. Platform facts the release depends on (verified from Snap sources, Dec 2026)

- **Spectacles 2024 vs Lens Studio 5.25.** Snap's docs said Spectacles (2024) is supported only up to
  Lens Studio **5.15.4**. CLAD and the SPECS portal SPK flow need 5.25+. ⚠️ **Verify on the
  developer's own Spectacles 2024 that a 5.25-built ClaimAR actually runs** before treating the
  release as shippable.
- **Age: 18+.** The Specs Terms of Service (§1a, eff. Dec 3 2026) and the Spectacles '24 User
  Agreement both require users to be 18+. Our ToS and Privacy Policy say 18+. The portal's
  content-rating *questions* decide the Lens rating (13+/16+/18+). Answer them truthfully, and pick
  18+ if the portal allows it.
- **SPECS Developer Terms §4(b)** (developers.specs.com/developer-terms, eff. Nov 16 2026):
  - The ToS and privacy policy must be "easily accessible and **conspicuously linked from the
    Application**". The Application includes the Lens, so a link in the store listing alone is
    not enough (see §2.1).
  - The privacy policy must **incorporate by reference and link the Specs Privacy Policy**
    (`https://www.snap.com/privacy/privacy-policy`).
  - The privacy policy must **accurately describe** what the Lens accesses, collects, stores and
    shares.
  - The developer "must not provide Specs with any personal data" without a separate agreement.
- **§4(c):** never encourage recording others without consent, and never tamper with or cover the
  capture LED. The penalty is a permanent ban.
- **§5(a)(f):** never imply Snap/Specs created, sponsors or endorses the Lens.
- **Submission Guidelines:**
  - No "Snap", "Snapchat", "Spectacles", "Bitmoji", Ghost logo or Spectacles logo in the Lens's own
    name, content or description.
  - No "encouragement of real-life risky behaviors … injury or death".
  - The content standard is a global 13+ community.
- **Publishing checklist:**
  - Show the **version number on launch** and log `Lens Opened: vX.X.X`.
  - **Add onboarding.**
  - On open, show visuals that indicate what to do.
  - Write release notes.
  - Write reviewer test notes.
- **SPK rejection causes:**
  - a debug (not Prod Signed) build;
  - a package ID that doesn't match the portal;
  - a build version that isn't higher than the last one;
  - a different signing key from earlier uploads;
  - no icon;
  - an SPK over 25 MB.
- **You can't publish a Lens that uses Experimental APIs.**
- **Connected Lens data:** Sync Kit data lasts only while at least one user is in the session.
  `Persist` realtime stores are deprecated (but SyncKit's own session store still uses one; see §5).
- **Sources:**
  - [Publishing a Lens](https://docs.lensstudio.com/publish/submit-and-review/publishing-lens)
  - [Submission Guidelines](https://docs.lensstudio.com/publish/submit-and-review/submission-guidelines)
  - [SPECS Developer Terms](https://developers.specs.com/developer-terms)
  - [Specs ToS](https://www.snap.com/specs/terms-of-service)
  - [Specs Supplemental Privacy Policy](https://values.snap.com/specs/supplemental-privacy-policy)
  - [Sync Kit user info](https://docs.lensstudio.com/develop/frameworks/sync-kit/user-information)
  - [Building Connected Lenses](https://docs.lensstudio.com/develop/capabilities/connected-lenses/building-connected-lenses)

---

## 2. Lens-side blockers: fix in Lens Studio before the next SPK

### 2.1 ✅ Start screen (onboarding + safety + legal links + version). **Highest priority**

> **1.0.2 decision (2026-12-25):** no separate I Agree screen. The info goes on SyncKit's start menu, selecting
> Singleplayer/Multiplayer is the acceptance step (ToS §2 updated), and a notice flashes at game start
> (`Onboarding.ts`). Shipped in 1.0.2 (§0.0.1). The original plan below is kept for history.

*(Pre-1.0.2 plan, kept for history.)* There was **no onboarding or safety screen**. The only intro UI is SyncKit's StartMenu
(Singleplayer/Multiplayer) and its scan tutorial. One start panel should satisfy four requirements
at once:

1. **Legal link (Developer Terms §4(b)).** Show both URLs in readable text, ideally with a QR code,
   because the Lens can't open a browser:
   - `https://gjgamejam.github.io/PapAR/terms.html`
   - `https://gjgamejam.github.io/PapAR/privacy.html`
2. **Acceptance.** An **"I Agree"** button that must be pressed before play. The ToS §2 text
   already reads: *"By tapping 'I Agree' on the ClaimAR start screen, or by using ClaimAR, you agree
   to these Terms."* Without the button, the release, assumption of risk and liability cap are
   weak "browsewrap", and courts often refuse to enforce browsewrap.
   - Suggested copy: *"ClaimAR is played on foot in the real world. Play only in a large, open,
     flat area clear of obstacles, traffic and water: the grid reaches ~40 m in every direction.
     Walk, don't run. The grid edge is not a safety boundary. By tapping I Agree you accept the
     Terms of Service and Privacy Policy at [URLs], including the assumption of risk, release, and
     limitation of liability."*
3. **Safety warning (Submission Guidelines: risky behavior).** The copy above covers it.
4. **Version number on launch.** Show e.g. `v1.0.2` on the panel, and `print("Lens Opened: v1.0.2")`
   in `onAwake`. Keep it equal to the SPK Build Version (§3.1).

- Also add a short **"how to play"** line or visual (the "visuals that indicate what to do" item).
- **In-Lens text must not say "Snap", "Snapchat", "Spectacles" or "Bitmoji".** Say "your glasses",
  not "your Spectacles".
- Implementation hints:
  - A screen-space panel under `Orthographic Camera > Full Frame Region`, like the leaderboard.
  - Gate `LocationTracker`'s loop start, or simply cover the view until the button is pressed.
  - Use a SIK `PinchButton`; SIK is already in the scene.
  - Persisting "already agreed" would need `PersistentStorageSystem`. That is a **new data store**,
    so update the Privacy Policy ("On-device information") if you add it. Showing the screen on
    every launch is simpler and needs no policy change.

### 2.2 ✅ Delete the live SyncKit demo object (done 2026-12-27: `Examples` deleted, and the Instantiator and every demo went with it)

- **Verified 2026-12-27:** `EnableOnReady` now has no children, and the scene has no `Instantiator`,
  `SessionControllerExample*`, `SyncTransform` or `SyncMaterial` objects. The notes below are the
  original finding.
- `ColocatedWorld [CONFIGURE_ME] / EnableOnReady / Examples / Components / SyncTransform` was
  **enabled**, and so were its parents.
- `SetEnabledOnReady` turns on `EnableOnReady` when the session is ready (`StartMenu` does it in
  single-player too).
- Result: every player sees a stray grabbable networked cube, which streams the host-relative
  position about 10×/s through a `Persistence.Session` SyncTransform.
- That contradicts the Privacy Policy, which doesn't disclose it, and looks like unfinished work to
  a reviewer.
- **Fix:** delete the whole `EnableOnReady/Examples` subtree in the Scene Hierarchy. Don't just
  disable it.
- **Also delete** the other template leftovers listed in `CLAUDE.md` → *Scene configuration
  reference*: `SessionControllerExampleTypescript`, both `SessionControllerExampleJavascript`,
  `InstantiatorExampleAuto`, the `SyncTransform` and `SyncMaterial` demo objects, and the unused
  `Instantiator` component.
- **Don't delete `EnableOnReady` itself** until you've checked that it has no game children.

### 2.3 ✅ Remove the false "Generative AI" descriptor (done 2026-12-27)

- `soloPapAR.esproj` → `metaInfo.lensDescriptors` held `GEN_AI_ICON`; it now reads `[]` and stayed that way after a Lens Studio save. ClaimAR uses no generative AI.
- Remove it in Project Settings (or delete the list entry so it reads `lensDescriptors: []`), then
  save.
- A wrong AI label can mislead reviewers and users.

### 2.4 ⚠️ Possible grid-origin mismatch between players (gameplay + safety text)

- Round-3 code review found:
  - `LocationTracker` reads the **camera's raw world position** (`LocationTracker.ts` ~L109), which
    is relative to *each device's own tracking start*.
  - `PlayerVisuals` places cubes in **ColocatedWorld local space** (`setLocalPosition` under the
    colocated root, ~L275–290, `spawnLocal`), which is relative to the *shared colocated anchor*.
  - Nothing converts one into the other.
- If the two frames differ, a player who joined later could:
  - claim different cells from the ones they see;
  - have an out-of-bounds line that doesn't match their visible grid.
- **Test:** host on device A, join on device B from a spot ~5–10 m away, then walk B onto a cube
  that A placed and check whether B's HUD grid coordinates match.
- **Fix if confirmed:** convert the camera world position into the colocated root's local space,
  e.g. `colocatedRoot.getTransform().getInvertedWorldTransform().multiplyPoint(worldPos)`, before
  `worldCoordsToGridPos`.
- Tracked as **NET-19** in `KNOWN_ISSUES.md`.
- The ToS §5 safety text was deliberately worded to hold either way ("centered on a starting point
  that is set when the game starts … look at where the grid actually appears").

### 2.5 ✅ Confirm SPK settings are saved in the project file (2026-12-27: `com.claimar.mylens`, `1.0.2`)

- *(Superseded 2026-12-27:)* the esproj showed empty `packageId`/`packageVersion` on 2026-12-22 and
  `1.0.0` later. It now has `packageId: com.claimar.mylens`, `packageVersion: 1.0.2`.
- Check Project Settings → Platform Settings → SPK Settings. Package ID must equal the portal's ID.
  Save with **Ctrl+S**, then confirm the esproj changed.
- If the next SPK doesn't carry the same Package ID, a **higher** Build Version and the **same
  signing key**, the portal rejects it.

### 2.6 ✅ / keep true: no location permission

- Location + Connected Lenses is an automatic rejection (see `CLAUDE.md` → Lens Publication).
- Audited 2026-12-22 and re-run 2026-12-27: no `require()` of location modules, no
  `ProcessedLocationModule|RawLocationModule|LocationService|DeviceLocationTrackingComponent` in
  `Assets/` or in the unzipped SIK package, and `LocatedAtComponent.Location` is empty.
- **Re-run this audit after any package update.**

### 2.7 ✅ / keep true: debug output off

- `showLogs: false` on all three game components, and `showHUDText: false` on PlayerVisuals (re-checked 2026-12-27; the `showLogs: true` lines in `Scene.scene` are only `ScriptInputsDefault` markers).
- `Onboarding`'s unconditional `print("Lens Opened: v…")` is intentional: the publishing checklist requires it.
- SyncKit log level is filtered (`logLevelFilter: 6`).
- With logs on, display names would print to the device log. That isn't shared, but keep logs off
  in release builds.

### 2.8 ⬜ Nice-to-have polish that lowers rejection risk

- **Solo-reviewer experience.** A reviewer will probably test alone. Make sure Singleplayer mode
  is obvious and playable, and say in the reviewer notes how to test (see §3.3).
- **Play-area size.** 80 m × 80 m is big for "safe, open area". Consider shrinking it for the beta
  (`Networker.height` / `unitsPerCell`). If you do, update the dimensions in ToS §5, the Privacy
  Policy (the 2 m cell size and the 40 m reach are quoted there) and the `Onboarding.ts` menu text
  ("about 40 m each way").
- **Remove "Paper.io"** from player-facing text. ✅ The lens name is now ClaimAR. A code comment at
  `Networker.ts` ~L1750 still mentions it; that's harmless but can go.

---

## 3. Portal submission steps (developers.specs.com)

### 3.1 Build and upload the SPK
1. Lens Studio 5.25 → Project Settings → Platform Settings → **SPK Settings**:
   - **Package ID:** must match the portal.
   - **Build Version:** increment it on every upload, and keep it equal to the version shown on
     the start screen.
   - **Signing Key:** `signing_key.pem`.
2. **File → Export Lens As… → "SPECS spk (Prod Signed)"**. Never upload a debug build.
3. Portal → Builds tab → upload → wait for **Validated**.

**Signing keys:**
- `signing_key.pem` and `spk_debug_key.pem` live in the project root and are **git-ignored** (the
  `.gitignore` has `/signing_key.pem` and `*.pem`).
- ⬜ **Back up `signing_key.pem` privately**, e.g. to a password manager. A different key is
  rejected on future uploads, so losing it locks you out of updating this Lens.
- Never commit, paste or log it. The same applies to any `SPECS_API_KEY`.

### 3.2 Store listing
- **Preview media:** at least 2 images, at least 1080×1440, 3:4. Done, in
  `C:\Users\Grant Benson\OneDrive\Pictures\Screenshots\ClaimAR store 1080x1440\`:
  - `ClaimAR_preview_1.png`: accepted.
  - `ClaimAR_preview_2.png`: accepted.
  - `ClaimAR_preview_3.png`: dark night scene, soft from a ~3.8× upscale, score cut off. Use it
    only if a third image is wanted.
  - For a future release, capture sharper, brighter, portrait-friendly in-game shots.
- **Description** (10+ chars). Avoid "Snap/Spectacles" and avoid "Paper.io". Mention playing safely
  in an open area.
- **Tags** (1–5), **category**, and **content rating questions** (aim for 18+; see §1).
- **Icon:** `icon.png` is in the project root and `iconHash` is set in the esproj.

### 3.3 Release metadata
- **Release notes:** what's in this beta, and known issues (for example, multiplayer cleanup is
  best-effort; see KNOWN_ISSUES).
- **Reviewer test notes.** Write these out. Suggested content:
  - how to start Singleplayer;
  - that you play by walking;
  - the 2 m cells;
  - how to close a loop (walk out of your territory and back);
  - that leaving the grid eliminates you, with a 3 s respawn on open ground;
  - that multiplayer needs 2 devices colocated by a scan;
  - that no account, purchase or network setup is needed.
- **Legal documents:** portal → the Lens's **Settings > Legal documents**. Either re-paste the
  updated text (`docs/terms.md` changed 2026-12-25 and 2026-12-27) or switch to the hosted URLs (§4). Wait for
  them to finish processing before you submit.

### 3.4 Submit
- Choose the channel (**Internal** for testing inside your org, or **Public**; visibility
  **Unlisted** = direct link only). Then **Submit for Review**.

---

## 4. Legal documents (Terms of Service + Privacy Policy)

**Files:** `C:\gtest\PapAR\PapAR\docs\terms.md` and `C:\gtest\PapAR\PapAR\docs\privacy.md`, at the
**repo root** `docs/` folder, *not* inside `soloPapAR/`. Each starts with Jekyll front matter so
GitHub Pages renders it.

**Hosted URLs (live since 2026-12-25):**
- `https://gjgamejam.github.io/PapAR/terms.html`
- `https://gjgamejam.github.io/PapAR/privacy.html`

These are written into both documents and into `Onboarding.ts` (`TERMS_URL` / `PRIVACY_URL`).

### 4.1 ✅ Publish them (pasted into the portal 2026-12-23; hosted on GitHub Pages from `MVP2.0Build` `/docs` since 2026-12-25)
1. Commit and push `docs/` on the working branch (`MVP2.0Build`), or on `main`.
2. GitHub → `gjGameJam/PapAR` → Settings → Pages → *Deploy from a branch* → the branch above,
   folder `/docs`. The repo is **public**, so the free tier works.
3. Open both URLs in a browser and confirm they render and the links work.
4. If the URL differs (another branch, a custom domain, or a renamed repo), update:
   - the four URLs inside `terms.md` and `privacy.md` (the [TERMS URL] spots in ToS §12 and §18,
     the Privacy Policy links in ToS §2 and §6);
   - the start screen (§2.1);
   - the portal.

### 4.2 How they were produced (for future edits)
- **ToS:** adapted from the **WordPress.com Terms of Service** by Automattic (CC BY-SA 4.0;
  [legalmattic](https://github.com/Automattic/legalmattic)). Because of ShareAlike, our ToS must
  **stay CC BY-SA 4.0** and keep the attribution footer.
- **Privacy Policy:** portions adapted from the **37signals/Basecamp** policy (CC BY 4.0;
  [basecamp/policies](https://github.com/basecamp/policies)). Keep its attribution footer.
- **Working drafts** (v1→v3) and the source templates are in the session scratchpad. They're
  temporary and not needed: `docs/` holds the finals.
- **Review history:** three rounds of independent critic agents:
  - R1: legal completeness; code fact-check.
  - R2: Snap platform compliance against the primary sources; North Carolina enforceability;
    Privacy Policy audit against the code.
  - R3: adversarial read as a Snap reviewer, a plaintiff's lawyer and an EU regulator; a code
    re-verification.
  - **Not reviewed by a licensed attorney.** Get one before a wide public release.

### 4.3 Key decisions baked into the text (don't undo without reason)
- **Developer and governing law:** Grant Benson, an individual. North Carolina law; venue in
  **Wake County, NC**; a small-claims carve-out; a 30-day informal-resolution step.
- **Deliberately left out:** arbitration, class waiver, jury waiver and a shortened limitations
  period. NC voids pre-dispute jury waivers (§ 22B-10) and generally voids shortened limitations
  periods, and consumer arbitration costs fall on the developer.
- **Safety clauses (ToS §5):**
  - an assumption of risk that explicitly covers *tracking and grid misalignment*;
  - a release of **ordinary negligence**, binding heirs and estate, that carves out gross
    negligence and willful or wanton misconduct (NC construes releases strictly);
  - a $50 cap that explicitly includes personal injury;
  - an EU/UK/CH consumer carve-out.
- **Age:** 18+, with an explicit "you confirm you are 18+".
- **Contact:** `grantjbenson@icloud.com`. The developer chose to make it public. A dedicated project
  address would keep a personal email off a public page; if you switch, replace it in both files.
- **Privacy framing:**
  - The developer receives no in-game data.
  - Snap is an independent controller.
  - Grant is the controller for what ClaimAR's code does, under GDPR Art. 6(1)(b) and (f).
  - No Art. 27 representative, because processing is occasional.
  - CCPA thresholds aren't met.
- **Open-source notices** (tween.js MIT; 1€ Filter BSD-3 © Inria) are reproduced at the end of the
  ToS, as BSD-3 requires.

### 4.4 ⚠️ Facts the documents assert: re-check whenever the code changes
If any of these stop being true, **update the docs first** (Developer Terms §4(b) requires
accuracy), then bump "Last Updated".

| Claim in docs | Where it's true in code |
|---|---|
| No network requests, analytics, ads, servers or GPS; no microphone, photos or video | no InternetModule/RemoteServiceModule/location/mic modules in `Assets/` or SIK |
| Display name → FNV-1a numeric player ID, on-device; the name isn't written to shared data | `LocationTracker.getDeterministicPlayerId`, `Networker.computeClientID` |
| Setup screens show display names | SyncKit `Mapping/src/Texts/TextValues.ts`, `ObjectLocator.ts`, `TeachingJoinedUserState.ts` |
| Leaderboard shows only colors and scores | `PlayerVisuals.setLeaderboardRow` |
| Position and facing read every frame; each new cell outside your territory written to shared data (2 m resolution) | `PlayerVisuals.onUpdate`, `LocationTracker` 0.1 s loop, `Networker.sendData` |
| Shared data = cells and color slots (session store, deleted when the last client leaves); eliminations and USER_ALIGNED are one-time messages | `new SyncEntity(this)` defaults to `Persistence.Session`; `playerDeathEvent`; `JoiningState.ts` |
| Host's room scan stored by Snap Location Cloud Storage; map reference kept in a **Persist** session store | `SessionController.ts` (~L76–87, 682, 770), `MappingState.ts` |
| Hand tracking only for buttons and hand/cursor visuals; mobile-app input supported | SIK interactors; no hand use in `GrantWork/Scripts` |
| On leave, the other clients clear your cells within seconds (+2 s / +8 s re-sweeps) | `Networker` `onUserLeftSession`, `sweepStoreForDepartedClient` |
| Grid 40×40 × 2 m (≈80 m, ~40 m each way); leaving the grid eliminates you; 3 s respawn on open ground | `Networker.height/unitsPerCell`, `killLocalPlayer`, `RESPAWN_FLOOR_S` |
| Single-player mode shares nothing | SyncKit `StartMenu.prepareOfflineMode` |
| No persistent on-device storage | no `PersistentStorageSystem` use (`Onboarding.ts` stores nothing); **adding any persisted flag means updating the Privacy Policy** |

---

## 5. Not a document problem, but worth knowing

- **Personal liability.** The ToS names Grant Benson personally. A single-member NC LLC is the real
  liability shield for a walking AR game. Consider forming one before any wide public release;
  the ToS assignment clause allows transferring the terms later. Check renter's or homeowner's
  insurance too.
- **The SyncKit session store uses deprecated `Persistence.Persist`** (`SessionController.ts`
  ~L682). It's disclosed in the Privacy Policy. If a future SyncKit drops it, re-check the
  disclosure.

---

## 6. Lens Studio 5.25 upgrade notes (so nobody re-breaks the build)

- **The upgrade was done in place**, with a backup at `BackUp/5.15.4.26022322.zip`.
- **Shaders:** `.ss_graph` became `.graphShader` (e.g. `Assets/GrantWork/Volumes/Shaders/P1claim.graphShader`).
- **New AI/CLAD scaffolding:** `.clad`, `.codex`, `.cursor`, `.mcp.json` and `AGENTS.md` were added.
- **SpectaclesSyncKit (old 0.14) is unpacked for editing** at `Assets/SpectaclesSyncKit.lspkg/`.
  It no longer lives under `Packages/`. It carries **local patches** for the 5.25 typings:
  - `Core/MockMultiplayerSession.ts`:
    - stub `getMultiplayerSupportInfo` and `leaveSession` on `MockConnectedLensModule`;
    - stub `getLobbyState`, `setLobbyState` and `getSafeSnapchatUser` on `MockMultiplayerSession`;
    - both are marked `// PapAR patch`.
  - Every edited SyncKit file carries `// PapAR patch` markers (the TextValues ones are tagged
    "(ClaimAR 1.0.2)"), so a grep for the marker finds every patch to re-apply after a SyncKit update.
  - `Core/StorageProperty.ts` `matArrayCompare`: `a[i] as any` cast, with no behavior change.
  - `Mapping/src/Texts/TextValues.ts` (ClaimAR 1.0.2): safety wording on the host scan tutorial and the
    scan/align hints. Existing strings were **edited, not added**, because the scan-failed notification has exactly 4 hint
    slots. `MAPPING_HINTS_P2[0]` also becomes the joiner's tutorial text (`EntryPointMain`).
  - **Don't re-import or "update" SyncKit** without re-applying these. Migrating to SyncKit 4.0
    (`SyncKit.lspkg`) is a separate project: the scene wiring and the game's use of SyncKit
    internals would break.
- **`Packages/`** now holds only `SpectaclesInteractionKit.lspkg`, a ZIP archive. Unzip it to a
  scratch folder to grep it.
- **`Trailbound/`** (repo root) is someone else's 5.25/CLAD remake. It is **not** ClaimAR, so don't
  publish it.

---

## 7. Final pre-submit checklist (copy into the release notes PR)

State for **1.0.2, shipped as build 1.0.3** (2026-12-27):

- [x] §2.1 Start screen: legal URLs and acceptance copy on the start menu, game-start notice, safety copy, version shown and logged, how-to-play text; no Snap trademarks in Lens text (1.0.2; QR codes deferred)
- [x] §2.2 `EnableOnReady/Examples` and every template leftover deleted, including the Instantiator (2026-12-27)
- [x] §2.3 `GEN_AI_ICON` removed from `lensDescriptors` (2026-12-27)
- [ ] §2.4 Grid-origin test on two devices (fix NET-19 if confirmed), deferred past 1.0.2
- [x] §2.5 Package ID / Build Version saved in the esproj: `com.claimar.mylens`, `1.0.3` (2026-12-27; 1.0.2 was already taken on the portal)
- [x] §2.6 Location audit re-run and clean (2026-12-27)
- [x] §2.7 `showLogs` / `showHUDText` off (2026-12-27)
- [x] §1 Lens runs on the developer's Spectacles 2024 when built with 5.25 (solo preview passed on device, 2026-12-27)
- [x] §3.1 Prod Signed SPK 1.0.3 uploaded and submitted (2026-12-27); keep `signing_key.pem` backed up privately
- [x] §4.1 `docs/` pushed, GitHub Pages enabled, both URLs open in a browser (2026-12-25)
- [x] §4.4 Every claim in the docs still true for this build (audited 2026-12-27); "Last Updated" set (ToS 2026-12-27, Privacy 2026-12-22, no data change since)
- [x] §3.2 Listing: ≥2 preview images, description, tags, category, content rating (done for 1.0.1)
- [x] §3.3 Release notes, reviewer test notes (§0.0.1), updated ToS re-pasted or URLs entered (submitted 2026-12-27)
- [x] §3.4 Channel/visibility chosen → Submitted for review 2026-12-27 (1.0.3)
