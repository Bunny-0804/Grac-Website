# Frontend Architecture & Flow

This document specifies the structure, routing, and component architecture for the Club Website Frontend, aligning with the backend APIs.

## Theme & Constraints
- **Theme**: Liquid Glass (semi-transparent elements with backdrop-filters over a deep background).
- **Background/Base**: `rgba(0, 6, 18, 0.85)`
- **Accent**: `#0B84BA`
- **File Structure**: Strictly follow `/client/src/components`, `/client/src/pages`, `/client/src/styles`, `/client/src/assets`.

## Application Layout

### 1. Public Pages
- **HomePage (`/`)**: Displays `HeroShowCase`, about the club. Links to Login and Apply.
- **Apply Page (`/apply`)**: Form to submit application details (`POST /apply`).
- **LoginPage (`/login`)**: Authentication form (`POST /SignIn`).

### 2. Dashboard Shell (`/dashboard`)
- **Hideable Sidebar**: A quick-access sidebar that can be toggled hidden.
- **Main Scrollable Content**: The main view is a continuous, scrollable section containing widgets and panels for different features. Users can navigate features entirely by scrolling the main page, making the sidebar optional but convenient for quick jumps.

### 3. Role-Based Profile Section (`/dashboard/profile`)
Instead of completely separate panels, the core functional access is managed through a comprehensive **Profile Section**.
- **Members**: View their personal `MemberProjects`, held `StudentResources`, and basic member details.
- **Leads**: Additional access to update project statuses, manage task assignments.
- **Admins**: The profile section expands to include Admin specific roles:
  - Manage member roles (`SetRole`) and statuses (`SetStatus`).
  - Manage applicants (`AdmitMember`, `DeleteApplicant`).
  - Resource assignment and retrieval.
  - Approve Upload Requests.

### 4. Main Scrollable Features (Inside Dashboard)
- **Projects & Tasks Section**: Lists `ActiveProjects`. Interactive components allow requesting task assignment or uploading task attachments.
- **Events Section**: Highlights upcoming `ActiveEvents`.
- **Discussion Board Section**: View top/latest posts, filter by tags, view comments, and create new posts.
- **Resources Section**: View club's `AvailableResources`.

## API Integration Overview
The frontend will communicate with the backend using standard `fetch` or a lightweight wrapper, ensuring JWTs are included in cookies/headers. We will strictly use the request/response payloads defined in `documentation/server api documentation.txt`.
