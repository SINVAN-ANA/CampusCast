# CampusCast — Campus Event Display Manager

<p align="center">
  <strong>A lightweight, responsive dashboard for preparing campus event announcements and previewing them on digital screens.</strong>
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-Structure-orange">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-Styling-blue">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla-yellow">
  <img alt="Status" src="https://img.shields.io/badge/Project-Frontend%20Mini%20Project-success">
</p>

## 1. Overview

**CampusCast** is a frontend mini project that demonstrates how campus event information can be entered, previewed, and saved for a selected group of campus displays. It provides a dashboard, an event form, an interactive display preview, and selectable screen cards.

The project currently runs entirely in the browser. It is intended as a working UI demonstration rather than a connected campus-wide publishing system.

## 2. Key Features

| Feature | Description |
|---|---|
| Dashboard summary | Shows the number of sample screens, event status, and selected display group. |
| Event form | Accepts an event name, date, venue, display group, and content type. |
| Live preview | Updates the display preview when form values change. |
| Save event | Saves the current event details in browser `localStorage`. |
| Restore event | Loads the previously saved event when the page is reopened. |
| Screen selection | Selects Main Lobby, Auditorium, or Cafeteria for the preview. |
| Sample event | Fills the form with a sample Campus Music Night event. |
| Preview theme | Switches the preview between light and dark appearances. |
| Clear saved event | Resets the form and removes the saved event from local storage. |
| Responsive layout | Adapts the dashboard layout for smaller screens. |

## 3. Application Flow

The diagram below shows the main user journey through CampusCast.

```mermaid
flowchart TD
    A([Open CampusCast]) --> B[Dashboard]
    B --> C[Enter event details]
    C --> D[Live preview updates]
    D --> E{Choose an action}
    E -->|Save event| F[Validate required event name]
    F --> G[Save details to localStorage]
    G --> H[Update status and saved summary]
    E -->|Select a screen| I[Change display group]
    I --> D
    E -->|Use sample event| J[Fill sample details]
    J --> D
    E -->|Switch theme| K[Toggle preview theme]
    E -->|Clear saved event| L[Reset form and remove saved data]
    L --> D
```

## 4. How the Preview Works

The preview reflects the current form values:

- Event name appears as the main heading.
- Venue appears below the event name.
- Date is formatted for display, or shown as “To be announced”.
- Display group and content type appear as preview labels.
- Selecting a screen card changes the selected display group.
- The theme button toggles the preview's `dark-preview` CSS class.

## 5. Data Flow and Browser Storage

CampusCast stores one event object in the browser using the key `campusCastEvent`.

```mermaid
flowchart LR
    A[Event form] --> B[JavaScript event handler]
    B --> C[Create event details object]
    C --> D[JSON.stringify]
    D --> E[(Browser localStorage)]
    E -->|On next page load| F[JSON.parse]
    F --> G[Restore form fields]
    G --> H[Refresh live preview]
```

Example of the data shape stored by the application:

```json
{
  "name": "Campus Music Night",
  "date": "2026-12-18",
  "venue": "Main Auditorium",
  "group": "Auditorium",
  "content": "Event schedule"
}
```

The example above illustrates the structure used by the JavaScript. Actual saved values depend on what the user enters.

## 6. Technology Stack

| Technology | Role in the project |
|---|---|
| HTML5 | Defines the dashboard, form, preview, and screen cards. |
| CSS3 | Provides styling, grid layouts, colors, and responsive behavior. |
| Vanilla JavaScript | Handles form events, preview updates, screen selection, and theme switching. |
| DOM API | Reads and updates page elements. |
| Web Storage API | Persists the event object in the current browser. |
| JSON | Converts the event object to and from a storage string. |

## 7. Project Structure

```text
CampusCast/
├── index.html
├── style.css
├── script.js
├── README.md
└── redeem.md
```

- `index.html` — application structure and form elements.
- `style.css` — visual design, dashboard layout, preview styling, and mobile breakpoint.
- `script.js` — application interactions and local storage logic.
- `README.md` — project documentation.

## 8. Run Locally

There is no package installation or compilation step.

1. Clone or download this repository.
2. Keep `index.html`, `style.css`, and `script.js` together in the same directory.
3. Open `index.html` in a modern browser.

**Recommended:** Open the folder in Visual Studio Code and use the Live Server extension.

## 9. Usage Guide

1. Open the CampusCast dashboard.
2. Enter an event name. This field is required by the form.
3. Optionally select a date and enter a venue.
4. Choose a display group.
5. Choose the content type: Welcome slide, Event schedule, Speaker profile, or Announcement.
6. Review the live preview.
7. Click **Save event** to store the details in the browser.
8. Select a screen card to preview the event for that screen group.
9. Try **Use sample event** or switch the preview theme.
10. Click **Clear saved event** to remove the stored event and reset the form.

## 10. Current Scope and Limitations

- The dashboard displays three sample campus screens: Main Lobby, Auditorium, and Cafeteria.
- Only one event is saved at a time.
- Data is stored in the current browser's local storage.
- Data is not synchronized between devices or users.
- The project does not currently publish content to physical screens.
- There is no backend, database server, authentication, or administrator role.
- The event status represents the local save state; it is not a real publishing or approval status.

## 11. Possible Future Enhancements

- Backend API and database for shared event records.
- Admin login and role-based permissions.
- Multiple events with calendar-based scheduling.
- Event approval and publishing workflow.
- Poster and image upload support.
- Real-time synchronization with campus display devices.
- Screen availability monitoring and remote status updates.
- Event analytics, such as views and display duration.
- Search, filter, edit, and archive options for saved events.

## 12. Suggested Development Roadmap

```mermaid
flowchart TD
    A[Current frontend prototype] --> B[Add backend API]
    B --> C[Connect database]
    C --> D[Add admin authentication]
    D --> E[Support multiple scheduled events]
    E --> F[Integrate campus display devices]
    F --> G[Add analytics and monitoring]
```

## 13. Project Purpose

CampusCast demonstrates core frontend development concepts: semantic HTML, CSS layouts, responsive design, DOM manipulation, event listeners, form handling, JSON, and browser storage. It can be used as a foundation for a more complete campus communication and digital signage platform.

## 14. License

No license is included in the supplied project files. Add a `LICENSE` file and choose a license before granting others explicit reuse permissions.
