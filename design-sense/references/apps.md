<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# App design

For native iOS and Android apps, React Native, Flutter and installable web apps. The visual craft in the other references still applies; this file covers what is different in an app. Sources are linked at the end (collected 19 December 2026); numbers and store rules are summarized from them or from common platform practice. Platforms change every year, so check the official page for anything that blocks a release.

For native apps, read the web items in the quality floor of `SKILL.md` as their native equivalents: accessibility labels and traits instead of semantic HTML, screen-reader focus order instead of `:focus-visible`, Dynamic Type or `sp` instead of the input font size.

## Decide first

1. **Platform:** iOS, Android, both, or web app. With one codebase for both, share brand, content and layout logic, but keep each platform's navigation, back behavior, pickers, dialogs, share sheet and icons.
2. **The core loop:** the one thing people open the app for. It is reachable from launch in zero or one tap.
3. **Context of use:** one hand, on the move, outdoors, interrupted, offline. Sessions are short, so the app resumes where the person left off.
4. **What must be native:** camera, maps, widgets, live activities, biometrics, background sync. It can rule out a pure web app.

## Navigation

| Pattern | Use for | Rules |
|---|---|---|
| **Tab bar / navigation bar** | 3-5 top-level destinations | Always visible, each tab keeps its own stack and scroll position. Short labels, one word if possible. Never disable or hide a tab; explain the empty state inside it. Actions are not tabs |
| **Stack (push)** | Going deeper into content | Title says where you are, back returns to exactly where you were |
| **Sheet** | A short side task that keeps context | Can be swiped down; ask before discarding typed input. No sheet on top of a sheet |
| **Full-screen modal** | A focused task with its own start and end (compose, checkout) | Clear Cancel and Done |
| **Rail or sidebar** | Tablets, foldables, desktop windows | Replaces the bottom bar; do not stretch a phone layout |
| **Drawer (hamburger)** | Rarely used sections only | Hidden destinations get used less; not for the core loop |

- **Back is sacred.** iOS: back button and edge swipe. Android: system back, with predictive back showing the destination; do not intercept it without need.
- **Deep links** from notifications, widgets and shares land on the right screen with a working back path.
- **Primary action** in the lower half, in thumb reach. Destructive actions away from it.

## Layout and screen sizes

- **Safe areas and edge-to-edge.** Content may scroll behind system bars; controls and text stay inside the insets, including notch or cutout, home indicator, gesture areas and keyboard. Android draws edge-to-edge by default for apps targeting SDK 35+.
- **Test the extremes:** smallest phone, largest phone, landscape if allowed, tablet or split screen, largest text size.
- **Android window width classes (dp):** compact < 600, medium 600-839, expanded 840-1199, large 1200-1599, extra large 1600+. Navigation bar on compact, rail from medium/expanded, two panes (list and detail) on expanded.
- **Keyboard:** the focused field and the submit button stay visible. Set the keyboard type, the return key label and autofill content types.
- **One scroll direction per screen.** A horizontal row shows a cut-off item so people know it scrolls.
- **Lists over card stacks.** Rows with a clear title, one line of support and a trailing value or chevron scan faster than big cards.

## Touch, gestures, feedback

| | Apple | Android |
|---|---|---|
| Control size | 44x44 pt (absolute minimum 28x28) | 48x48 dp |
| Body text | 17 pt default, 11 pt minimum | Material type roles, in `sp` |
| Spacing | about 12 pt around bordered controls, 24 pt around borderless ones | enough that targets do not overlap |

- **Every gesture has a visible alternative.** Swipe-to-delete also exists in a menu or edit mode.
- **Do not take system gestures** (edge swipes, home, notification shade).
- **Respond within 100 ms** with a pressed state; show skeletons for known layouts and keep old content on refresh.
- **Undo beats "Are you sure?".** Confirm only what cannot be undone, and name the thing in the button ("Delete project").
- **Haptics:** use system patterns for their documented meaning (success, warning, error, selection, impact), short, matched to the animation, not on every tap, and able to be turned off.

## Type, color, icons

- **Text styles, not fixed sizes:** Dynamic Type on iOS, `sp` and Material type roles on Android. Let people enlarge text to at least 200 %; rows stack and grow instead of truncating.
- **System font is a good default** in product screens; brand type fits headlines, numbers and onboarding.
- **Semantic color roles** with light, dark and increased contrast. Android dynamic color is optional: decide whether brand color or the user's wallpaper wins, and keep status colors fixed.
- **One icon family:** SF Symbols on Apple platforms, Material Symbols on Android. Icon-only buttons need an accessible name; unfamiliar icons need a visible label.
- **Liquid Glass (iOS 26 and later):** use system bars and controls and remove custom backgrounds behind them. Glass belongs to the navigation and control layer, not to content, and sparingly. Clear glass only over rich media, with a 35 % dark dim if the media is bright. Do not hand-build a fake glass effect. Check with Reduce Transparency on.
- **Material 3 Expressive:** use its components, shape scale and spring motion for hierarchy; one expressive moment per screen, not every element bouncing.

## First run, permissions, accounts

- **Value before signup.** Let people try the core loop first; ask for an account when something must be saved or synced.
- **Onboarding is short, skippable and learned by doing.** Teach a feature when it is first needed, not with five swipe pages. Do not show it again.
- **Ask for a permission in context**, at the moment the feature needs it, never a stack of dialogs at launch. A pre-permission screen has one button, "Continue" or "Next"; never a fake "Allow" or an imitation of the system dialog. A refusal leaves the app usable, with a path to Settings.
- **Android 13+:** notifications are off until the app asks for `POST_NOTIFICATIONS`.
- **Login:** offer passkeys and platform sign-in. On iOS, a third-party or social login requires an equivalent privacy-preserving option.
- **Account deletion** must be available in the app if accounts can be created there; Google Play also requires a web link.
- **Ratings:** the system review prompt only, after a success, never at launch.
- **Paywalls:** see the in-app subscription section in `references/patterns.md`. Price, period and renewal are visible next to the button.

## States an app must have

- First use (empty, with the first action), loading, partial, error with retry, **offline** (cached content, queued writes, visible sync state), permission denied, signed out or session expired, update required.
- Interruption: a phone call, backgrounding or process death does not lose typed input or position.
- Notifications: useful on their own, grouped, with per-category settings; no marketing without opt-in.

## Accessibility

- VoiceOver and TalkBack: every control has a name, role and value; reading order follows the layout; decorative images are hidden; custom gestures get accessibility actions.
- Text contrast at least 4.5:1 (3:1 for large or bold text), in both themes and over images.
- Respect Reduce Motion, Reduce Transparency, Bold Text, and increased contrast. Color is never the only signal.
- Check with Xcode's Accessibility Inspector or Android's Accessibility Scanner, then walk the core loop with the screen reader on.

## Localization

German and other languages run much longer than English: no fixed-width buttons or tab labels that only fit English. Use platform formatting for dates, numbers, currency and units. Support right-to-left if you ship to those languages (`references/unslop/` has RTL rules).

## Icon, launch and store

| Asset | Spec |
|---|---|
| Apple app icon (iOS, iPadOS, macOS) | 1024x1024 px, square layers, the system rounds and adds effects; no text |
| Android adaptive icon | foreground and background 108x108 dp, logo 48-66 dp inside the safe zone, plus a monochrome layer for themed icons |
| Google Play icon | 512x512 PNG, 32-bit (alpha allowed) |
| Google Play feature graphic | 1024x500 JPEG or 24-bit PNG, no alpha |
| Android splash icon | 288 dp in a 192 dp circle (with icon background: 240 dp in 160 dp); animation at most 1000 ms |
| App Store screenshots | 1-10 per device size, exact sizes from Apple's table (iPad 13": 2064x2752), show the app in use |
| Play phone screenshots | 2-8, sides 320-3840 px, long side at most 2.3x the short side |

- The launch screen looks like the first screen's empty shell, not an advertisement.
- The first two or three screenshots carry the pitch: one benefit each, readable at thumbnail size, real UI.
- App name at most 30 characters on the App Store.

## Installable web apps

- Manifest with `name` or `short_name`, `start_url`, `display: standalone` and 192 and 512 px icons (add a maskable one), served over HTTPS; set `theme-color`.
- `viewport-fit=cover` plus `env(safe-area-inset-*)` padding on bars and sheets; `100dvh` for the app shell.
- In standalone mode there is no browser back button: provide one. Offline shell through a service worker.
- It should feel like an app: no text selection flashes on buttons, no hover-only controls, `overscroll-behavior` set where pull gestures conflict.

## Building blocks per stack

| Need | SwiftUI | Jetpack Compose | React Native / Flutter |
|---|---|---|---|
| Tabs | `TabView` | `NavigationBar`, `NavigationSuiteScaffold` | native tabs (Expo Router) / `NavigationBar`, `CupertinoTabBar` |
| Stack | `NavigationStack` | Navigation component | native stack / `Navigator` |
| Sheet | `.sheet`, `presentationDetents` | `ModalBottomSheet` | native form sheet / `showModalBottomSheet` |

Prefer components that render the platform's own controls over look-alikes drawn in JavaScript or Dart.

## Starting points by app type

| App | Navigation and home | Where to be distinctive |
|---|---|---|
| Habit, tracker, journal | Today list first, history second | The one-tap log and its feedback |
| Banking, budget | Balance and recent activity | Calm number typography, clear categories |
| Social, community | Feed, create, inbox, profile | Content layout and the create flow |
| Marketplace, shop | Search and browse, cart reachable | Product photography, filters |
| Booking, services | Next appointment or search | The date and slot picker |
| Messaging | Conversation list | Composer and message grouping |
| Fitness, outdoor | Start button and live screen | Huge glanceable numbers, outdoor contrast |
| Media, learning | Continue where you left off | Artwork, player, progress |
| Utility | The tool itself, no tabs | Speed, widgets, shortcuts |

## App-specific generic tells

| Tell | Instead |
|---|---|
| "Good morning, Alex 👋" header with avatar and bell | The next thing to do |
| Grid of equal stat cards and a ring chart on home | The one number that changes a decision |
| Floating glass tab bar with a raised center "+" button by default | The platform bar; a primary button where the action belongs |
| Three swipeable onboarding illustrations | Start in the product with one inline hint |
| Website in a phone: hamburger, footer links, centered marketing hero | Tabs, stack, lists, native controls |
| iOS switches and back chevrons on Android, or the reverse | Each platform's controls |
| Custom date picker, alert or share menu | The system one |

## Test on a device

Simulator screenshots show layout, not feel. On a real phone: one-handed use of the core loop, outdoors brightness, slow network and airplane mode, largest text, screen reader, dark mode, keyboard open on every form, rotate and background mid-task. `scripts/audit.js` only measures web pages.

Walk an app by hand with the inventory and table from `workflow.md`. For every screen, sheet, alert, menu and permission state:

| Look at | iOS | Android |
|---|---|---|
| Light and dark | yes | yes, also with a changed wallpaper if colors are dynamic |
| Large text | an accessibility size of Dynamic Type | `font_scale` 1.3 and 2.0 |
| Reduced motion | cross-fade instead of slide and zoom | animator scale off |
| Small and large device | smallest supported iPhone, iPad if supported | compact phone, unfolded or tablet |
| Going back | edge swipe from every pushed screen | predictive back from every screen, sheet and dialog |
| Keyboard open | field and main action visible | the same, with IME insets |

Write down device settings before you change them and restore them afterwards.

## Sources and reference libraries

**Platform guidance**
- Apple Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines (tab bars, layout, accessibility, onboarding, privacy, materials, haptics, app icons, typography)
- Adopting Liquid Glass: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- Apple Design Resources (UI kits): https://developer.apple.com/design/resources/
- Android mobile design: https://developer.android.com/design/ui/mobile
- Material 3: https://m3.material.io (navigation bar: https://m3.material.io/components/navigation-bar/guidelines)
- Android: accessibility https://developer.android.com/guide/topics/ui/accessibility/apps, edge-to-edge https://developer.android.com/develop/ui/views/layout/edge-to-edge, predictive back https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture, window size classes https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes, notification permission https://developer.android.com/develop/ui/views/notifications/notification-permission, adaptive icons https://developer.android.com/develop/ui/views/launch/icon_design_adaptive, splash screen https://developer.android.com/develop/ui/views/launch/splash-screen

**Store rules**
- App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- App Store screenshot specifications: https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications
- Google Play preview assets: https://support.google.com/googleplay/android-developer/answer/9866151
- Google Play account deletion: https://support.google.com/googleplay/android-developer/answer/13327111

**Web apps**
- Install criteria: https://web.dev/articles/install-criteria
- Safe-area variables: https://developer.mozilla.org/en-US/docs/Web/CSS/env

**Real apps to study** (look at the flow you are building in three or four of them; take the logic, never the brand)
- Mobbin (screens and flows from shipped apps): https://mobbin.com
- Page Flows (recorded user flows): https://pageflows.com
- ScreensDesign (onboarding and paywall recordings): https://screensdesign.com
- Apple Design Awards 2026, for example Moonlitt and Tide Guide: https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/
