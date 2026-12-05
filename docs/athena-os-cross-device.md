# Athena OS across devices

The Athena OS landing page now pairs a genuine, disconnected Objectives capture with a labeled Android capture slot. The four-step example covers opening an objective, reviewing workspace records on a paired phone, inspecting work or eligible approvals, and returning to the web workspace. It does not depict a recorded handoff or live activity.

## Capability assessment

Source review covers the native Kotlin/Compose app, web client and canonical API in the Athena product repository at `298eb73`. **Implemented** means there is a first-party implementation in the reviewed source. **Experimental** means integration or deployment conditions still need end-to-end testing. **Unverified** means the reviewed evidence does not establish a native feature or an approved roadmap. This audit used local source and tests without connecting to a production workspace.

| Area | Status | Evidence and limits |
| --- | --- | --- |
| Common backend and workspace scope | Implemented | Android and web use the same canonical company, objective, workforce and workflow resources. Sharing requires the same API deployment and authorized company. Each client establishes its own session. |
| Command Center and objectives | Implemented | Native Home and Objectives read server records. Signed Android routes support creating, editing and transitioning objectives. The web client uses the canonical Objectives API. Foreground refresh provides updated data. Instant synchronization and offline handoff were not verified. |
| Teams and agent activity | Implemented | Native Workforce has a shared graph, agent inspection, status filters and recent activity. It does not establish parity with the full web administration interface. |
| Workflows and continued execution | Implemented for readback, experimental for device-independent execution claims | Android shows the canonical workflow list and detail and refreshes records in the foreground. It does not host the execution engine. Scheduling and continued execution depend on the specific backend workflow. Unattended operation after closing the Android app was not exercised. |
| Conversation, voice and memory | Implemented for conversation, experimental for voice handoff, unverified for native Memory Studio | Android lists canonical conversation records and supports typed chat and a signed voice runtime. Voice handoff and playback depend on the deployed runtime. The Workforce inspector exposes memory scope. A native Memory Studio or general cross-device memory management was not found. |
| Approvals | Implemented with eligibility requirements | The native inbox and signed decision route support approval and denial. Device trust, company scope, approval state and recent authentication apply. Some decisions require a separate reauthentication step. |
| Engineering and application development | Unverified as a native capability | Native objectives and workflow status let users inspect related work. The reviewed native shell does not expose a dedicated Engineering workspace. Starting and monitoring an engineering run from a phone was not verified. |
| Remote control and session continuity | Experimental | The backend routes registered commands with owner, company, session and capability checks. Some Mac actions use a governed provider and require approval. Android handles supported navigation and status. General remote-computer control, session transfer and broad device compatibility were not verified. |
| Notifications and background updates | Implemented behind configuration | Firebase push requires compatible Android and backend configuration. Foreground refresh remains available independently. Background real-time synchronization and delivery on a release build were not verified. |
| Companies and personal use | Implemented for companies and portfolio, unverified for workspace parity | Android provides a company selector and portfolio view. Full parity for separate personal and company workspaces was not established. |
| Authentication, permissions and local storage | Implemented in source | Android uses session checks and CSRF, a paired device with Android Keystore keys, encrypted local preferences and challenge-based reauthentication where required. The server checks session, owner and company scope for cross-device requests. Release deployments require HTTPS. These are control boundaries, separate from model-provider routing. |
| App distribution | Unverified | The release build is configurable. Public store availability and device eligibility have not been established. |

### Evidence locations

- Android client and native screens. `apps/android/README.md`, `app/src/main/java/com/alexa/commandcenter/network/AlexaApiClient.kt`, `ui/CommandCenterShell.kt`, `ui/AlexaViewModel.kt` and `repository/AlexaRepository.kt` under the Android app.
- Android protection and refresh. `security/SecureStorage.kt`, `security/AndroidBiometricIdentity.kt`, `config/AlexaEnvironment.kt` and `realtime/ForegroundSyncController.kt` under the Android app.
- Web and API. `apps/web/src/api.ts`, `apps/api/src/routes/objectives.ts`, `apps/api/src/routes/workflows.ts`, `apps/api/src/routes/devices.ts`, `apps/api/src/routes/cross-device.ts` and `apps/api/src/cross-device/service.ts`.

## Recommended Android polish

- Resolve the mixed **Monday OS** and **Athena** naming across the launcher, welcome screen, home-screen widget, and cross-device status text before recording. Keep package names and internal identifiers independent of display copy.
- Check the bottom bar at 320 dp and increased Android font sizes. It places four labels around a fixed center voice control. Confirm that Objectives and Workforce stay readable. If Engineering gets a dedicated entry, check its full label with the same settings.
- Fit Workforce to the available viewport on first load. The current chart uses a fixed four-column layout and a 460 dp canvas. Keep pinch and pan, add a fit reset and make the accessible list cover all relevant agents instead of the current eight visible entries.
- Capture the real user flow from a sanitized, paired device at release settings. Use a single test company and objective and record what requires foreground refresh or reauthentication.

## Media manifest

| Filename | Content | Preferred dimensions | Placement | Redact or exclude |
| --- | --- | --- | --- | --- |
| `objectives.webp` (in use) | Genuine disconnected web Objectives workspace, with the creation control visible | Existing 1006 × 489 | Desktop application frame, using the existing `objectives` slot | Account identifiers, private company or objective data, other browser tabs |
| `android-objectives.webp` (needed) | Native Objectives screen for the same sanitized example workspace, with one readable objective and status | 1080 × 2340 preferred, portrait 9:19.5. Retain the native aspect ratio if different | Primary phone. Set `osAndroid.primary` in `src/lib/athena-os-media.ts` and place the asset under `public/images/athena/os/` | Usernames, email, company identifiers, device codes, private tasks, tokens, infrastructure URLs and notifications |
| `android-workforce.webp` (optional alternative) | Native Workforce inspector with sample role, assignment and status | 1080 × 2340 preferred, portrait | Alternative for the same phone slot, if it makes the story clearer | Agent prompts, internal names, tool credentials and private activity |
| `athena-cross-device-review.mp4` (optional) | The same test objective on web and Android, followed by a workflow inspection and one safe approval review if eligible | Native resolution. 1920 × 1080 desktop and 1080 × 2340 Android if submitted separately | Review evidence first. The current section uses a single static phone capture. | Private conversations or notifications, authentication challenges, codes, account identifiers and production records |

## Verification

- Astro production build and Astro/TypeScript checks passed. All four website Worker tests passed.
- The focused Athena cross-device and objective API suite passed 41 tests. Android debug unit tests passed 21 tests.
- Hosted Chromium checks covered 320, 375, 390, 430, 768, 1024, 1440 and 1920 pixels. Checks included section order, mobile stacking, desktop overlap, readable content without JavaScript, the existing workflow player and capability controls, internal links, and reduced motion. Axe reported zero A/AA violations in the tested 390 px and 1440 px views.
- A release-device walkthrough and approved Android image remain open. No live Athena account, external action or production deployment was involved.
