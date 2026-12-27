import {SessionController} from "SpectaclesSyncKit.lspkg/Core/SessionController"

// Keep equal to the SPK Build Version (Project Settings > Platform Settings > SPK Settings).
// Bump both together on every upload (RELEASE.md §3.1).
export const LENS_VERSION = "1.0.3"

// Must match the hosted docs and the URLs written inside docs/terms.md + docs/privacy.md (RELEASE.md §4).
export const TERMS_URL = "gjgamejam.github.io/PapAR/terms.html"
export const PRIVACY_URL = "gjgamejam.github.io/PapAR/privacy.html"

// Player-facing text. Never say "Snap", "Snapchat", "Spectacles" or "Bitmoji" here (Submission
// Guidelines), and never "Paper.io" (trademark). Facts quoted here (40 m reach) must stay true:
// Networker.height/unitsPerCell. Plain ASCII on purpose so every glyph exists in the font.

// Shown on SyncKit's start menu, above the Singleplayer / Multiplayer buttons. Selecting either
// button is the acceptance step; the wording must stay in step with docs/terms.md §2.
const MENU_COPY =
    "ClaimAR  v" + LENS_VERSION + "\n" +
    "PLAY SAFELY: only in a large, open, flat area clear of obstacles, traffic and water. The grid " +
    "reaches about 40 m each way from where the game starts. Walk, don't run.\n" +
    "HOW TO PLAY: walk out of your territory and back in to claim the area your trail encloses. " +
    "If anyone crosses your trail, including you, you're out.\n" +
    "By selecting Singleplayer or Multiplayer you confirm you are 18 or older and accept the Terms " +
    "of Service and Privacy Policy, including the assumption of risk, release and limitation of " +
    "liability:\n" +
    TERMS_URL + "    " + PRIVACY_URL

// Flashed when the game starts (SessionController ready). Reaches every player, including one who
// launched straight into multiplayer from an invite: SyncKit's StartMenu skips itself then, so that
// player never sees MENU_COPY.
const NOTICE_COPY =
    "Play safely: stay in a large, open area and walk, don't run.\n" +
    "The grid edge is not a safety boundary.\n" +
    "ClaimAR v" + LENS_VERSION + ". By playing you accept the Terms and Privacy Policy:\n" +
    TERMS_URL + "\n" +
    PRIVACY_URL

/**
 * ClaimAR onboarding, with no extra clicks:
 *  1. Menu info: safety, how to play, version and legal links written into a world-space Text placed
 *     on SyncKit's StartMenu, above its buttons. Picking a mode is the acceptance step. The Text is a
 *     child of the StartMenu, so it moves, shows and hides with the menu (including when the menu
 *     comes back after a connection failure).
 *  2. Game-start notice: a screen-space Text shown for `noticeSeconds` once the session is ready.
 *
 * Also logs the version on launch (publishing checklist). Stores nothing, so the Privacy Policy's
 * "no persistent on-device storage" stays true.
 *
 * Put this component on its own top-level object, NOT under the StartMenu: the StartMenu gets
 * disabled when a mode is picked, and a disabled script's delayed callback would never hide the notice.
 */
@component
export class Onboarding extends BaseScriptComponent {
    @input
    @allowUndefined
    @hint("World-space Text under 'StartMenu [CUSTOMIZE_ME]', above the mode buttons")
    menuInfoText: Text

    @input
    @allowUndefined
    @hint("Screen-space Text for the game-start notice (e.g. a copy of RespawnCountdownText, placed low on screen)")
    gameStartNotice: Text

    @input("float", "72.0")
    @hint("Width in cm of the menu info text area")
    menuTextWidth: number

    @input("float", "26.0")
    @hint("Height in cm of the menu info text area")
    menuTextHeight: number

    @input("float", "8.0")
    @hint("Seconds the game-start notice stays up")
    noticeSeconds: number

    onAwake() {
        // Required by the publishing checklist: log the version on launch.
        print("Lens Opened: v" + LENS_VERSION)

        try {
            this.layoutMenuText()
        } catch (e) {
            print("Onboarding: menu text setup failed: " + e)
        }

        this.hideNotice()
        SessionController.getInstance().notifyOnReady(() => this.showNotice())
    }

    private layoutMenuText() {
        if (!this.menuInfoText) {
            print("Onboarding CONFIG ERROR: menuInfoText is not assigned; the menu shows no safety/legal info")
            return
        }
        const w = this.menuTextWidth / 2
        const h = this.menuTextHeight / 2
        const t = this.menuInfoText
        t.text = MENU_COPY
        t.layoutRect = Rect.create(-w, w, -h, h) // local units; ignored if the Text has a ScreenTransform
        t.horizontalOverflow = HorizontalOverflow.Wrap
        t.verticalOverflow = VerticalOverflow.Shrink
        t.horizontalAlignment = HorizontalAlignment.Left
        t.verticalAlignment = VerticalAlignment.Center
    }

    private showNotice() {
        if (!this.gameStartNotice) {
            print("Onboarding CONFIG ERROR: gameStartNotice is not assigned; no game-start notice")
            return
        }
        try {
            const n = this.gameStartNotice
            // Wrap inside the box and shrink to fit it, whatever the Text was authored with: the
            // URL lines are long, and an overflowing line is cut off at the screen edge.
            n.horizontalOverflow = HorizontalOverflow.Wrap
            n.verticalOverflow = VerticalOverflow.Shrink
            n.horizontalAlignment = HorizontalAlignment.Center
            n.text = NOTICE_COPY
            n.getSceneObject().enabled = true
            const hide = this.createEvent("DelayedCallbackEvent")
            hide.bind(() => this.hideNotice())
            hide.reset(this.noticeSeconds)
        } catch (e) {
            print("Onboarding: showing the notice failed: " + e)
        }
    }

    private hideNotice() {
        if (!this.gameStartNotice) return
        this.gameStartNotice.text = ""
        this.gameStartNotice.getSceneObject().enabled = false
    }
}
