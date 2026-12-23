---
title: ClaimAR Privacy Policy
---

# ClaimAR Privacy Policy

*Last Updated: December 22, 2026*

ClaimAR is a free multiplayer augmented-reality game for Snap Spectacles, made by one independent developer, Grant Benson ("we," "us," "our"). This policy explains what information ClaimAR accesses and uses, what it shares with Snap and with the other players in your session, what we (the developer) receive, and your choices.

**The short version:** ClaimAR runs on your Spectacles and on Snap's platform. It has no servers of its own and no analytics, advertising, or cross-site tracking. To run the multiplayer game, it shares limited game information with the other players in your session through Snap's Connected Lenses service, as described below. **We, the developer, do not receive or store the in-game information described in this policy, and we never sell personal information.** We receive information about you only if you give it to us, for example by joining the beta or emailing us.

ClaimAR is currently a beta; see "Changes and questions" for how we handle updates to this policy.

## Contents

- [Snap's role and Snap's privacy policies](#snaps-role-and-snaps-privacy-policies)
- [What ClaimAR uses and why](#what-claimar-uses-and-why)
- [What other players can see](#what-other-players-can-see)
- [What we receive](#what-we-receive)
- [What we do not do](#what-we-do-not-do)
- [How long information is kept](#how-long-information-is-kept)
- [Legal roles and basis (EEA, UK, and Switzerland)](#legal-roles-and-basis-eea-uk-and-switzerland)
- [Your rights and choices](#your-rights-and-choices)
- [Age requirement](#age-requirement)
- [Security](#security)
- [International users](#international-users)
- [Changes and questions](#changes-and-questions)

## Snap's role and Snap's privacy policies

ClaimAR is a "Lens," an app that runs on Spectacles, Snap OS, and your Snap / Specs account. It uses Snap's Connected Lenses service for multiplayer, Snap's colocation and Location Cloud Storage services so that everyone sees the game in the same place, and Snap's Spectacles Sync Kit and Spectacles Interaction Kit, toolkits made by Snap that are built into ClaimAR. Specs Inc. and Snap Inc. ("Snap") operate Spectacles and these services. Snap collects and processes information when you use Spectacles (for example, about your device, your movements, your hands, and the physical space around you) as its own controller, and is responsible for that processing.

**The [Specs Privacy Policy](https://www.snap.com/privacy/privacy-policy) (Snap's privacy policy, which covers Specs), including the [Specs Supplemental Privacy Policy](https://values.snap.com/specs/supplemental-privacy-policy), is incorporated into this policy by reference.** Please read them, along with Snap's [Consumer Health Data Privacy Notice for Specs](https://values.snap.com/specs/chd-privacy-policy), to understand what Snap collects when you use Spectacles and your choices about it.

The rest of this policy describes what ClaimAR's own code, including the Snap toolkits built into it, accesses, uses, and shares.

## What ClaimAR uses and why

### Your display name and Snap-assigned IDs

- **What:** When you join a session, Snap's Connected Lenses service gives ClaimAR the display name on your Snap account (for example, your Snapchat display name), plus a Snap-assigned user ID and a connection ID for your current session. ClaimAR does not use any other account information, such as your username, Bitmoji, birthday, or contacts.
- **How ClaimAR uses them:** On your device, ClaimAR turns your display name into a numeric player ID so the game can tell players apart and keep track of whose territory is whose. Your player ID is the same every time you play under the same display name. Because it is calculated from your display name, anyone who knows your display name could work out your player ID, so treat it as a nickname-like identifier, not as anonymous. The Sync Kit uses the user and connection IDs to run the session (for example, to know who joined, who left, and who set up the session). Snap's platform also tells other players' devices which participant sent each game update or message. ClaimAR does not write your display name or your Snap user or connection IDs into the shared game data. It does write your player ID, as described under "Shared game data."
- **Where your name shows:** ClaimAR's session setup screens (built with Snap's Spectacles Sync Kit) show participants' display names to each other, for example "Wait for [name] to set things up." The in-game leaderboard shows only colors and scores, not names.

### Your movement and position within the play area

- **What:** The Spectacles track how you move through the space around you and which way you are facing. ClaimAR reads your position (relative to a starting point set when the game starts, not your geographic location) and which way you are facing continuously, every frame.
- **How ClaimAR uses it:** To work out which 2-meter grid cell you're standing in, draw the game around you, turn the minimap arrow, and decide when you claim territory, leave a trail, or leave the play area.
- **What's shared:** ClaimAR does not send your exact position or which way you're facing. But each time you walk into a new grid cell, the game records that cell as part of your trail or territory in the shared session data. So **other players can see roughly where you are (to the nearest 2 meters) whenever you walk outside your own territory, and the path you've walked there, which becomes your territory when you close a loop.**

### Shared game data

- **What:** For each player ID in the session: the grid cells claimed or marked as trail, and the player's color. Eliminations (which player ID was eliminated, by which player ID, and their color) and a notice when a player finishes lining up with the session are sent as one-time messages.
- **Where it's stored:** Cells and colors are synced between players' devices through Snap's Connected Lenses service, which stores them for the session so every player's game stays in sync. One-time messages are delivered, not stored. Scores are calculated on each device from this data.
- **Why:** This is how the multiplayer game works.

### Session setup and your surroundings

To let everyone in a session see the game in the same place, ClaimAR uses Snap's colocation system. The person who starts a session scans the surrounding space with the Spectacles' cameras and sensors. At ClaimAR's request, Snap's platform creates a spatial map from that scan, stores it with Snap's Location Cloud Storage service, and shares it with the other players' devices, which scan their own surroundings to line up with it. ClaimAR also keeps a reference to that map, and the status of the session setup, in a session store hosted by Snap. **We cannot access the map**, and Snap processes it under the Snap policies linked above.

### Hands and controls

ClaimAR uses Snap's Spectacles Interaction Kit so you can press on-screen buttons, for example in the session setup menu, with your hands or with the Spectacles mobile app. Snap OS tracks your hand position and gestures on your device for this. ClaimAR uses this only to detect button presses and to show your hands and a cursor on your own display. It does not store or share hand data and does not use it to identify you.

### Camera, microphone, and location

- ClaimAR does not take photos, record video, or record audio, and it does not use your microphone. The Spectacles' cameras and sensors are used by Snap OS for tracking and by Snap's colocation system, as described above. (If you capture photos or video with your Spectacles' own capture feature while playing, those captures may show other players or their display names on the setup screens.)
- ClaimAR does not use GPS or ask for your geographic location. It works only with positions relative to the session's starting point.

## What other players can see

When you play with others in a session, they can see:

- your display name (on the session setup screens);
- your color, territory, trail, score, and eliminations; and
- roughly where you are (to the nearest 2-meter cell) whenever you're outside your own territory, through your trail.

If you play in single-player mode, nothing is shared with other players.

ClaimAR is played in person, so other players can also see you. Play only with people you're comfortable sharing this with.

## What we receive

We do not receive the in-game information described above. We may receive:

- **Beta sign-up details.** If you join the beta through us, the name, Snap username, or email address you give us. We use these only to manage beta access and contact testers about the beta, and we keep them until the beta ends or you ask us to delete them, whichever comes first.
- **Messages you send us.** If you email us (for example, with feedback, a bug report, or a privacy question), whatever you choose to include, along with your email address. We use it only to read and reply to your message and to fix problems or improve ClaimAR. We keep messages for up to 12 months after the conversation ends, or until the beta ends, whichever is later, unless you ask us to delete them sooner.
- **Aggregate statistics from Snap.** Snap's developer portal may show us aggregated statistics about the Lens, such as how often it is opened, which Snap provides to developers in aggregated form.

We don't share this information with anyone unless the law requires us to. Email providers process messages under their own privacy policies.

## What we do not do

- We do not receive or store your in-game information, run servers, or use analytics, crash reporting, advertising, or cross-site tracking in ClaimAR. ClaimAR contains no third-party software other than Snap's own toolkits (which include open-source components, such as tween.js and the 1€ Filter).
- We do not sell or rent personal information, share it for targeted advertising, or use it to build profiles.
- We do not respond to "Do Not Track" browser signals, because ClaimAR does no cross-site tracking.
- ClaimAR does not use cookies. This policy is published as a simple web page; the hosting provider of this page may log basic technical information, such as IP addresses, when you visit it, under its own privacy policy.

## How long information is kept

- **Shared game data** is set to be deleted by Snap's platform when the last player leaves the session. ClaimAR does not save or use it after the session ends.
- **Session setup maps, and the session's reference to them,** may be kept by Snap after the session ends (for example, so players can rejoin) under Snap's retention practices.
- **On-device information** (your position, which way you're facing, and your player ID) is not saved by ClaimAR after you close the Lens.
- **Beta sign-up details and emails** are kept as described in "What we receive," and we will delete them on request unless we need to keep them for legal reasons.

## Legal roles and basis (EEA, UK, and Switzerland)

For the processing ClaimAR's own code performs (described above), Grant Benson is the controller. Snap processes information on its platform, including storing shared game data and session maps, as an independent controller under its own policies.

- **Legal basis:** We rely on performance of a contract (Article 6(1)(b) GDPR / UK GDPR) to run the game you choose to play, and on our legitimate interests (Article 6(1)(f)) to manage the beta, reply to messages, and improve ClaimAR.
- **Recipients:** Snap, and the other players in your session.
- **Transfers:** We are located in the United States; information you send us is processed there. Snap's transfers are described in Snap's policies.
- You can object to processing based on legitimate interests (see "Your rights and choices").
- Because our processing is occasional and does not involve special categories of data, we have not appointed a representative in the EU or UK (Article 27(2) GDPR / UK GDPR).

## Your rights and choices

Depending on where you live (for example, under the EU or UK General Data Protection Regulation, or under some U.S. state laws), you may have rights to access, correct, delete, or receive a copy of your personal information, to object to or restrict its processing, and to complain to a data protection authority.

- **Information Snap holds** (your account, Connected Lens session data, colocation maps, and the sensor data Snap collects) is controlled by Snap. To exercise your rights over it, use Snap's privacy tools or contact Snap as described in the Snap policies linked above.
- **Information we hold** is limited to what's described in "What we receive." Contact us at [grantjbenson@icloud.com](mailto:grantjbenson@icloud.com) to ask about, correct, or delete it. We will respond within 30 days and won't treat you differently for asking.
- **Your choices in the game:** you choose whether to play, which sessions you join, and when to leave. When you leave a session, the other players' games normally clear your territory and trail within a few seconds. If your device disconnects without Snap reporting it, they may remain until the session ends.

## Age requirement

ClaimAR is intended only for adults: you must be 18 or older to use it. It is not directed to children, and we do not knowingly collect personal information from anyone under 18. If you believe someone under 18 has sent us personal information, contact us and we will delete it.

## Security

ClaimAR has no servers, and we keep no database of player information. Shared game data and session maps are protected by Snap's security measures. Keep in mind that every player in a session can read the shared game data and, through the game, change it. No system is perfectly secure.

## International users

ClaimAR is developed in the United States. Information processed by Snap's services is handled as described in Snap's policies, which may involve transfers to other countries. If you send us information, it will be processed in the United States.

## Changes and questions

We may update this policy, for example if ClaimAR's features change or for legal reasons. When we do, we'll update the "Last Updated" date above, and for significant changes we'll make reasonable efforts to give additional notice, for example in the Lens's release notes. If ClaimAR ever starts collecting information that this policy says it doesn't, we'll update this policy first.

Questions or requests? Contact Grant Benson at [grantjbenson@icloud.com](mailto:grantjbenson@icloud.com).

---

*Portions of this policy are adapted from the [37signals / Basecamp Privacy Policy](https://github.com/basecamp/policies) by 37signals LLC, used under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/). Changes were made.*
