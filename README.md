# Frontend — Collaborative Meeting & Coding Workspace

React + TypeScript SPA for a real-time collaboration platform: dashboard, meeting rooms with live code editing, whiteboard, chat, video calls, private room access control, and user management.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Routing & Pages](#routing--pages)
- [Authentication Flow](#authentication-flow)
- [Dashboard](#dashboard)
- [Room Management](#room-management)
- [Meeting Room Features](#meeting-room-features)
- [Private Rooms](#private-rooms)
- [Redux & API Layer](#redux--api-layer)
- [Socket & Real-Time Hooks](#socket--real-time-hooks)
- [Settings & Admin](#settings--admin)
- [Dark Mode](#dark-mode)
- [Build & Deploy](#build--deploy)
- [Known Limitations](#known-limitations)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| UI | React 19, TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| State | Redux Toolkit + RTK Query |
| Real-time | Socket.IO Client |
| Code editor | Monaco Editor (`@monaco-editor/react`) |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Animation | Framer Motion |

---

## Project Structure

```
frontend/
├── src/
│   ├── main.tsx                 # App entry, Redux Provider, Toaster
│   ├── App.tsx                  # Session bootstrap on page load
│   ├── Routes.tsx               # Auth-gated routing
│   ├── store.ts                 # Redux store
│   ├── index.css                # Tailwind + dark mode variables
│   ├── API/
│   │   └── main.api.ts          # RTK Query base API + token refresh
│   ├── redux/services/
│   │   ├── auth/                # Auth slice + API endpoints
│   │   ├── room/                # Room + dashboard API
│   │   └── meeting/             # Messages, sessions, code execution
│   ├── socket/
│   │   └── socket.ts            # Socket.IO singleton client
│   ├── hooks/
│   │   ├── useMeetingSocket.ts  # Meeting real-time events
│   │   ├── useWebRTC.ts         # Peer-to-peer video/audio
│   │   └── useSidebar.tsx       # Sidebar layout hook
│   ├── context/
│   │   └── SidebarContext.tsx   # Sidebar open/collapse state
│   ├── layout/
│   │   ├── AppLayout.tsx        # Sidebar + header shell
│   │   ├── AppSidebar.tsx       # Navigation menu
│   │   └── AppHeader.tsx        # Top bar + dark mode toggle
│   ├── pages/
│   │   ├── dashboard/           # Workspace dashboard
│   │   ├── meeting/             # Full-screen meeting room
│   │   ├── login/               # Login page
│   │   ├── signup/              # Registration
│   │   ├── verification/        # Email activation
│   │   ├── settings/            # Profile, password, sessions
│   │   └── users/               # Admin user management
│   ├── components/
│   │   ├── meeting/             # Meeting UI components
│   │   ├── room/                # Create / join / instant meeting forms
│   │   ├── InputField.tsx       # Shared form input
│   │   ├── SelectField.tsx      # Shared select
│   │   ├── StatusInput.tsx      # Public/private toggle
│   │   └── model.tsx            # Modal wrapper
│   └── types/
│       ├── meeting.ts           # Meeting-related TypeScript types
│       └── user.ts              # User types
├── vite.config.ts
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Backend server running (see `../backendserver/README.md`)

### Installation

```bash
cd frontend
npm install
```

### Environment

Create `.env` in `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
VITE_SOCKET_URL=http://localhost:3000
```

> Match ports to your backend `PORT`. If `VITE_SOCKET_URL` is omitted, it is derived from `VITE_API_BASE_URL` by removing `/api/v1`.

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot module replacement.

### Production build

```bash
npm run build
npm run preview
```

---

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_API_BASE_URL` | Yes | — | REST API base URL |
| `VITE_SOCKET_URL` | No | Derived from API URL | Socket.IO server URL |

All Vite env vars must be prefixed with `VITE_`.

---

## Routing & Pages

Routes are split by authentication state in `Routes.tsx`.

### Public routes (logged out)

| Path | Page | Description |
|------|------|-------------|
| `/login` | Login | Email + password login |
| `/signup` | Sign Up | Register new account |
| `/verification` | Verification | Email activation code |
| `/` | Redirect | → `/login` |
| `*` | Redirect | → `/login` |

### Protected routes (logged in)

| Path | Page | Layout | Description |
|------|------|--------|-------------|
| `/dashboard` | Dashboard | App layout | Stats, recent rooms, quick actions |
| `/settings` | Settings | App layout | Profile, password, sessions |
| `/users` | Users | App layout | Admin user list (role_id = 1 only) |
| `/room/:id` | Meeting | Full screen | Live meeting room |
| `/` | Redirect | — | → `/dashboard` |
| `/login`, `/signup`, etc. | Redirect | — | → `/dashboard` |
| `*` | Redirect | — | → `/dashboard` |

### Page refresh behavior

On refresh, `App.tsx` restores the session via `GET /auth/profile` (cookie-based) and shows a loading screen until auth is resolved. The current URL (e.g. `/room/room_123`) is preserved after session restore.

---

## Authentication Flow

### Sign up

1. User fills form on `/signup` (full name, username, email, password, optional profile picture)
2. `POST /auth/register` → activation token stored in `sessionStorage`
3. Redirect to `/verification`
4. User enters 4-digit code → `POST /auth/activate-user`
5. Redirect to `/login`

### Login

1. Email + password on `/login`
2. `POST /auth/login` → Redux `userLogin` with access token + user
3. Redirect to `/dashboard`

### Session persistence

| Mechanism | Details |
|-----------|---------|
| Access token | Stored in Redux memory (`auth.token`) |
| Refresh token | HTTP-only cookie (managed by backend) |
| Page refresh | `App.tsx` calls profile API; RTK Query auto-refreshes on 401 |
| Logout | `POST /auth/logout` → clears Redux + cookie → `/login` |

### Roles

| role_id | Role | Extra access |
|---------|------|--------------|
| `1` | Admin | Users page in sidebar |
| `2` | User | Dashboard + Settings (default on signup) |

---

## Dashboard

**Route:** `/dashboard`  
**API:** `GET /room/dashboard` via `useGetDashboardQuery()`

### Stats cards

| Card | Data source |
|------|-------------|
| Total Rooms | User-visible room count |
| Active Meetings | Sessions with no end time |
| Completed Sessions | Ended sessions |
| Total Participants | Participants in active meetings |

### Recent Rooms table

- Room name (lock icon if private)
- Active participant count
- Created date (Today / Yesterday / relative)
- Status badge: **Active** or **Completed**
- Click row → navigate to `/room/{room_id}`

### Quick Actions (modals)

| Action | Component | Result |
|--------|-----------|--------|
| Create Room | `CreateRoomForm` | Creates room → opens meeting |
| Join Room | `JoinRoomForm` | Validates room ID → opens meeting |
| Start Instant Meeting | `InstantMeeting` | Quick-create room → opens meeting |

### Recent Activities

Timeline of recent messages across visible rooms with user name, action text, and relative time.

---

## Room Management

### Create room (`components/room/CreateRoom.tsx`)

| Field | Type | Notes |
|-------|------|-------|
| Room name | text | Required |
| Description | text | Optional |
| Room type | select | Frontend Interview, React Study Group, DSA Practice, etc. |
| Privacy | toggle | Public or Private |

On success: `POST /room/create-room` → toast → navigate to `/room/{room_id}`.

### Join room (`components/room/JoinRoom.tsx`)

1. Enter room ID
2. Validates via `GET /room/get-room/:id`
3. Shows notice if room is private
4. Navigates to `/room/{room_id}`

### Instant meeting (`components/room/InstantMeeting.tsx`)

Same as create room with a streamlined “start now” flow from the dashboard.

### Room types (`components/room/helper.ts`)

Predefined options: Frontend Interview, React Study Group, Daily Standup, System Design Mock, DSA Practice, etc.

---

## Meeting Room Features

**Route:** `/room/:id` (full-screen, no sidebar)

### Header

- Room name, ID, type, creator, created time
- Meeting timer (elapsed since session start)
- Invite link copy (`{origin}/room/{roomId}`)
- Leave / End Meeting buttons (host can end)

### Code editor

- **Monaco Editor** with syntax highlighting
- **Languages:** JavaScript, Python, Java, C++, Go, Rust
- Real-time sync via Socket.IO `code_change`
- Remote cursor labels for other participants
- **Save:** Ctrl+S or manual save → `POST /code-snapshot`
- **Auto-save:** every 10 seconds
- **Run code:** `POST /code/execute` → output panel (stdout, stderr, compile output, time, memory)

### Whiteboard

- Canvas tools: pen, rectangle, circle, arrow, text, eraser
- Color and line width controls
- Real-time sync: `whiteboard_draw`, `whiteboard_clear`, `whiteboard_state`
- Saved to session on meeting end

### Chat

- Message history loaded via `GET /messages/:roomId`
- Live messages via Socket.IO `send_message` / `receive_message`
- Typing indicators
- Sidebar tab alongside Participants

### Participants panel

- Avatar, name, host badge
- Online status, hand raised, mic muted, speaking indicator
- Live updates via `participants_list` socket event

### Video & audio (WebRTC)

- Opt-in **Enable Media** (off by default)
- Local + remote video tiles in `VideoGrid`
- Mic mute / camera off toggles
- Raise / lower hand
- Mesh WebRTC with Google STUN servers
- Signaling via Socket.IO (`webrtc_offer`, `webrtc_answer`, `ice_candidate`)
- Speaking detection via Web Audio API

### Bottom toolbar

| Control | Action |
|---------|--------|
| Code / Whiteboard | Switch main view |
| Mic | Toggle microphone |
| Camera | Toggle camera |
| Hand | Raise / lower hand |
| Run | Execute code |
| Media | Enable / disable video call |

### Session lifecycle

1. On room access: `POST /session/start`
2. Timer runs from `started_at`
3. Host **End Meeting:** `POST /session/end` + socket `meeting_end`
4. All participants redirected to dashboard
5. Read-only mode when session has ended

### Output console

Collapsible panel showing Judge0 execution results below the code editor.

---

## Private Rooms

### Creating a private room

Toggle **Privacy Configuration** to Private when creating a room. `is_private: true` is sent to the API.

### Joining as a non-host

1. User opens `/room/{room_id}` (via join form or invite link)
2. Socket emits `join_room` → server responds with `join_pending`
3. UI shows **“Waiting for host approval”** screen with cancel option
4. Session and meeting features are blocked until approved

### Host approval UI

When someone requests access, the host sees a **Join Requests** panel at the top of the meeting with:

| Button | Socket event | Result |
|--------|--------------|--------|
| **Allow** | `approve_join` | Guest enters the meeting |
| **Deny** | `deny_join` | Guest sees error and returns to dashboard |

### Approved guest

Receives `join_approved` → full meeting UI loads → session starts.

### Public rooms

Non-host users enter the meeting immediately with no approval step.

---

## Redux & API Layer

### Store (`store.ts`)

```ts
reducers: { api: apiSlice, auth: authSlice }
middleware: RTK Query middleware
```

### Auth slice (`redux/services/auth/authSlice.ts`)

| State | Type | Description |
|-------|------|-------------|
| `token` | string | JWT access token |
| `user` | object | Logged-in user profile |
| `isAuthenticated` | boolean | Auth gate for routes |

| Action | Effect |
|--------|--------|
| `userLogin` | Set token + user + authenticated |
| `userLogout` | Clear all auth state |
| `userRegistration` | Store activation token |

### Base API (`API/main.api.ts`)

- `fetchBaseQuery` with `credentials: "include"`
- Attaches `Authorization: Bearer {token}` header
- **401 handler:** calls `POST /auth/refresh-token`, retries request, or logs out

### Room API (`redux/services/room/roomApi.ts`)

| Hook | Endpoint | Purpose |
|------|----------|---------|
| `useCreateRoomMutation` | `POST /room/create-room` | Create room |
| `useUpdateRoomMutation` | `PUT /room/update-room/:id` | Update room |
| `useGetByIdQuery` | `GET /room/get-room/:id` | Room details |
| `useLazyGetByIdQuery` | `GET /room/get-room/:id` | Lazy fetch (join validation) |
| `useGetDashboardQuery` | `GET /room/dashboard` | Dashboard data |
| `useGetAllRoomsQuery` | `GET /room/get-all-rooms` | Room list |

### Meeting API (`redux/services/meeting/meetingApi.ts`)

| Hook | Endpoint | Purpose |
|------|----------|---------|
| `useGetMessagesQuery` | `GET /messages/:roomId` | Chat history |
| `useSendMessageMutation` | `POST /messages` | Send message (REST) |
| `useGetCodeSnapshotQuery` | `GET /code-snapshot/:roomId` | Load saved code |
| `useSaveCodeSnapshotMutation` | `POST /code-snapshot` | Save code |
| `useStartSessionMutation` | `POST /session/start` | Start meeting |
| `useEndSessionMutation` | `POST /session/end` | End meeting |
| `useGetSessionQuery` | `GET /session/:roomId` | Session state |
| `useExecuteCodeMutation` | `POST /code/execute` | Run code |

### Auth API (`redux/services/auth/authApi.ts`)

| Hook | Endpoint |
|------|----------|
| `useRegisterUserMutation` | `POST /auth/register` |
| `useActivateUserMutation` | `POST /auth/activate-user` |
| `useLoginUserMutation` | `POST /auth/login` |
| `useLogoutUserMutation` | `POST /auth/logout` |
| `useGetProfileQuery` | `GET /auth/profile` |
| `useUpdateProfileMutation` | `PUT /auth/profile` |
| `useChangePasswordMutation` | `PUT /auth/change-password` |
| `useGetSessionsQuery` | `GET /auth/sessions` |
| `useLogoutAllMutation` | `POST /auth/logout-all` |
| `useGetAllUsersQuery` | `GET /auth/users` |
| `useDeleteUserMutation` | `DELETE /auth/users/:id` |

---

## Socket & Real-Time Hooks

### Socket client (`socket/socket.ts`)

```ts
getSocket(token)   // Singleton Socket.IO connection
disconnectSocket() // Cleanup on meeting unmount
```

Connects with `auth: { token }` and transports `websocket` + `polling`.

### `useMeetingSocket` hook

Manages all meeting real-time state and events.

**Emitted:** `join_room`, `leave_room`, `send_message`, `code_change`, `cursor_move`, `whiteboard_draw`, `whiteboard_clear`, `typing`, `stop_typing`, `raise_hand`, `lower_hand`, `media_state`, `approve_join`, `deny_join`

**Listened:** `participants_list`, `receive_message`, `code_change`, `cursor_move`, `whiteboard_*`, `meeting_end`, `join_pending`, `join_approved`, `join_denied`, `join_request`, `typing`, `error`

**Returns:**

| Value | Description |
|-------|-------------|
| `participants` | Current room participants |
| `messages` | Chat messages |
| `typingList` | Users currently typing |
| `remoteCursors` | Other users' cursor positions |
| `joinStatus` | `idle` \| `pending` \| `joined` \| `denied` |
| `joinRequests` | Pending requests (host) |
| `approveJoin` / `denyJoin` | Host actions |
| `sendMessage`, `emitCodeChange`, etc. | Action emitters |

### `useWebRTC` hook

- Creates peer connections for mesh video/audio
- Handles offer/answer/ICE via socket signaling
- `getUserMedia` when media is enabled
- Speaking detection via audio analyser
- Returns `localStream`, `remoteStreams`

---

## Settings & Admin

### Settings (`/settings`)

| Tab | Features |
|-----|----------|
| Profile | View user info from Redux |
| Change Password | `PUT /auth/change-password` with validation |
| Sessions | List active devices; logout all → `/login` |

### Users admin (`/users`) — Admin only

- Visible in sidebar when `user.role_id === 1`
- Lists all users via `GET /auth/users`
- Edit user modal (profile / role update)
- Delete user (modal available; UI may be partially wired)

---

## Dark Mode

- Tailwind v4 custom variant: `@custom-variant dark (&:where(.dark, .dark *))`
- Toggle in `AppHeader` adds/removes `dark` class on `<html>`
- CSS variables in `index.css` for background, text, borders, sidebar
- Used across dashboard, settings, layout, and modals
- **Meeting page** uses fixed dark theme (`bg-gray-950`) regardless of toggle
- **Auth pages** use dark gradient backgrounds
- Theme preference is **not persisted** to `localStorage` (resets on refresh)

---

## Build & Deploy

```bash
# Type-check + production bundle
npm run build

# Preview production build locally
npm run preview

# Lint
npm run lint
```

Output directory: `dist/`

### Production checklist

- Set `VITE_API_BASE_URL` and `VITE_SOCKET_URL` to production backend URLs
- Ensure backend CORS allows your frontend origin
- Serve `dist/` via any static host (Nginx, Vercel, Netlify, etc.)

---

## Component Reference

### Meeting components (`components/meeting/`)

| Component | Purpose |
|-----------|---------|
| `Header.tsx` | Room info, timer, invite, leave/end |
| `JoinRequestPanel.tsx` | Host approve/deny private join requests |
| `CodeEditor.tsx` | Monaco editor + remote cursors |
| `LanguageSelector.tsx` | Programming language picker |
| `Whiteboard.tsx` | Collaborative canvas |
| `Chat.tsx` | Message list + input |
| `ChatMessage.tsx` | Single message bubble |
| `Participants.tsx` | Participant list |
| `VideoGrid.tsx` | WebRTC video tiles |
| `BottomToolbar.tsx` | Meeting controls |
| `OutputConsole.tsx` | Code execution output |
| `MeetingTimer.tsx` | Elapsed time display |
| `InviteButton.tsx` | Copy invite link |

### Shared UI

| Component | Purpose |
|-----------|---------|
| `InputField.tsx` | Styled text input with icon |
| `SelectField.tsx` | Styled dropdown |
| `StatusInput.tsx` | Public / Private toggle |
| `model.tsx` | Modal dialog wrapper |
| `deleteMode.tsx` | Confirm delete dialog |

---

## Types (`types/meeting.ts`)

| Type | Purpose |
|------|---------|
| `Participant` | Meeting participant with media flags |
| `ChatMessage` | Chat message with sender info |
| `RoomDetails` | Room metadata |
| `SessionData` | Meeting session state |
| `WhiteboardAction` | Whiteboard stroke/shape data |
| `RemoteCursor` | Collaborative cursor position |
| `CodeExecutionResult` | Judge0 output |
| `SupportedLanguage` | Editor language union |
| `DEFAULT_CODE` | Starter templates per language |

---

## Known Limitations

- Access token lives in Redux memory only; persistence relies on refresh cookie + profile bootstrap
- Private room approval state is server in-memory (lost on backend restart)
- Dark mode toggle does not persist across page reloads
- Meeting page does not follow global light/dark theme toggle
- `InstantMeeting` and `CreateRoom` share nearly identical logic
- `pages/room-detailed-page` exists but is not registered in routes
- Three.js dependencies are installed but unused in active UI

---

## Related

Backend API documentation: `../backendserver/README.md`
