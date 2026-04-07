# MyNaksh — AI Astrologer Chat UI

A production-grade React Native chat interface built with Expo, featuring an AI astrologer conversation flow with swipe-to-reply, like/dislike feedback, and animated chip expansion.

---

## Steps to Run

### Prerequisites

- Node.js 18+
- Expo Go installed on your device ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Install & Start

```bash
# 1. Install dependencies
npm install

# 2. Start the Expo development server
npx expo start

# 3. In the terminal, press 'a' to open on Android
```

Then scan the QR code with:
- **Android** — Expo Go app
- **iOS** — Camera app

### Run on Emulator/Device (native build)

```bash
# Android
npx expo run:android

# iOS
npx expo run:ios
```

> **Note:** The Android keyboard fix (`softwareKeyboardLayoutMode: "resize"`) only takes effect in a native build (`npx expo run:android`), not Expo Go.

---

## Testing on Your Own Android Device — Wireless (No USB Cable)

Android 11+ supports fully wireless ADB pairing. Both your PC and phone must be on the **same Wi-Fi network**.

### Step 1 — Enable Wireless Debugging on your phone

1. Open **Settings → About Phone** and tap **Build Number** 7 times to unlock Developer Options
2. Go to **Settings → Developer Options**
3. Enable **Wireless Debugging**
4. Tap **Wireless Debugging** to open it — leave this screen open

### Step 2 — Pair once (first time only)

Inside the Wireless Debugging screen, tap **"Pair device with pairing code"**.

Your phone shows:
- A **pairing IP:port** (e.g. `192.168.1.5:37521`)
- A **6-digit pairing code** (e.g. `123456`)

On your PC, run:

```bash
adb pair 192.168.1.5:37521
# Enter the 6-digit code when prompted
```

You should see: `Successfully paired to 192.168.1.5:37521`

> Pairing only needs to be done **once**. After that you just connect.

### Step 3 — Connect every session

Back on the Wireless Debugging screen, note the **IP address and port** shown at the top (this is a different port from the pairing port, e.g. `192.168.1.5:42001`).

```bash
adb connect 192.168.1.5:42001
# Connected to 192.168.1.5:42001
```

Verify the device is visible:

```bash
adb devices
# List of devices attached
# 192.168.1.5:42001   device
```

### Step 4 — Run the app wirelessly

```bash
npx expo run:android
```

Expo will detect the wirelessly connected device and deploy directly to it — no cable needed.

### Troubleshooting

| Problem | Fix |
|---|---|
| `adb: error: failed to connect` | Make sure both devices are on the same Wi-Fi network |
| Port not visible on phone screen | Close and reopen the Wireless Debugging screen |
| Device shows `unauthorized` | Tap "Allow" on the phone when the RSA prompt appears |
| `adb devices` shows nothing after connect | Run `adb kill-server` then `adb start-server` and reconnect |

---

## Architecture Overview

### Reanimated 3

All animations run on the **UI thread** via Reanimated 3 shared values — zero JS bridge involvement during gesture or animation frames.

**Chat input keyboard avoidance** — `useSafeAreaInsets` provides the dynamic bottom inset so the input sits exactly above the system navigation bar on every device.

**AI feedback chip tray** — a single `useSharedValue` (`progress: 0 → 1`) drives both height and opacity via `interpolate`. One shared value = one source of truth, no state synchronisation bugs:

```ts
const chipTrayStyle = useAnimatedStyle(() => ({
  height: interpolate(progress.value, [0, 1], [0, 42]),
  opacity: progress.value,
}));
```

`Easing.out(Easing.cubic)` on expand and `Easing.in(Easing.cubic)` on collapse give a natural deceleration feel without any spring bounce.

**Swipe-to-reply** — `translateX` shared value is updated inside `.onUpdate()` on the UI thread. `withDelay(150, withTiming(0, { duration: 450 }))` holds the bubble at the trigger point briefly before snapping back, matching the WhatsApp reply feel.

---

### Gesture Handling

Gesture Handler v2 (`react-native-gesture-handler`) is used for all touch interactions.

**Swipe-to-reply** uses `Gesture.Pan()` composed with `Gesture.LongPress()` via `Gesture.Simultaneous()`:

```ts
Gesture.Pan()
  .activeOffsetX([10, 9999])   // only rightward swipes
  .failOffsetY([-10, 10])      // hand off vertical scrolls to FlatList
  .onUpdate((e) => {
    'worklet';
    if (actionFired.value || e.translationX <= 0) return;
    translateX.value = Math.min(e.translationX, MAX_SWIPE);
    if (translateX.value >= SWIPE_THRESHOLD) {
      actionFired.value = true;
      runOnJS(handleSwipeReply)();
      snapBack();               // triggers immediately at threshold, not on release
    }
  })
```

Key decisions:
- `activeOffsetX([10, 9999])` + `failOffsetY([-10, 10])` ensures the pan gesture does not compete with the FlatList scroll
- The reply action fires **at threshold crossing**, not on finger release — identical to WhatsApp behaviour
- `actionFired` shared value prevents double-triggering if the user keeps dragging past threshold
- `GestureHandlerRootView` wraps the entire app in `App.tsx` as required

---

### State Management — Redux Toolkit

Redux Toolkit (`@reduxjs/toolkit`) manages all chat state in a single `chatSlice`:

| State field | Purpose |
|---|---|
| `messages` | Full message list with sender, type, timestamp |
| `replyingTo` | The message currently being replied to |
| `isSessionEnded` | Controls end-chat overlay visibility |
| `sessionRating` | Star rating submitted at end of session |

Each message carries its own `feedbackType` (`'liked' \| 'disliked' \| null`) updated via the `setFeedback` action. The feedback chip selection (`selectedChip`) is intentionally kept as **local `useState`** inside `AIFeedbackRow` — it is ephemeral UI state that does not need to survive re-renders or be shared elsewhere.

Typed hooks (`useAppDispatch`, `useAppSelector`) wrap raw Redux hooks throughout the app — no component touches `useSelector` or `useDispatch` directly.

---

## Project Structure

```
src/
├── components/
│   ├── chat/          # MessageBubble, SwipeableMessage, AIFeedbackRow, ReactionBar
│   └── shared/        # Header, ChatInput, BalanceBanner
├── screens/           # ChatScreen (composes only — no business logic)
├── store/
│   └── slices/        # chatSlice.ts
├── theme/             # theme.ts — single source of truth for all colors, spacing, radius
├── types/             # chat.types.ts
├── hooks/             # useAppDispatch, useAppSelector
└── data/              # mockMessages.ts
```
