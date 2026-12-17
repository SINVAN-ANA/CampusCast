# CampusCast
CampusCast
CampusCast is a simple, responsive frontend mini project for managing basic campus event announcements and previewing how they could appear on campus display screens.
Features
- Event dashboard with a summary of available screens, event status, and selected display group.
- Create an event using an event name, date, venue, display group, and content type.
- Live preview that updates as event details are entered.
- Browser storage to save an event using localStorage and restore it when the page is reopened.
- Campus screen selection for Main Lobby, Auditorium, and Cafeteria.
- Sample event button to populate the form with example details.
- Light/dark preview toggle for the display preview.
- Responsive layout that adapts for smaller screens.
Project Structure
CampusCast/
├── index.html   # Page structure and event dashboard
├── style.css    # Layout, styling, and responsive design
├── script.js    # Preview updates, interactions, and local storage
└── redeem.md    # Project documentation
Getting Started
No package installation or build process is required. This project uses plain HTML, CSS, and JavaScript.
1. Download or clone this repository.
2. Keep index.html, style.css, and script.js in the same folder.
3. Open index.html in a modern web browser.
You can also run the project with a local development server, such as the Live Server extension in Visual Studio Code.
How to Use
1. Open the dashboard.
2. Enter an event name. The event name is required.
3. Optionally choose an event date and enter a venue.
4. Select a display group and the type of content to show.
5. Check the live preview as you edit the form.
6. Select Save event to store the event in the current browser.
7. Use the campus screen cards to switch the preview to a specific screen group.
8. Select Use sample event to try the interface with example information.
9. Select Switch to dark preview to change the preview appearance.
10. Select Clear saved event to remove the saved event and reset the form.
Technologies Used
- HTML5 — page structure and form elements.
- CSS3 — dashboard layout, styling, and responsive behavior.
- JavaScript (Vanilla) — form handling, live preview, screen selection, theme toggle, and browser storage.
- Web Storage API (localStorage) — saves event details locally in the browser.
Data Storage and Limitations
- Event details are stored in the browser's local storage under the key campusCastEvent.
- The saved event is local to the browser and device being used; it is not uploaded to a server or shared with other campus screens.
- The current project is a frontend demonstration. It does not include user authentication, a backend database, or actual integration with physical campus display hardware.
- The dashboard shows three sample screen locations: Main Lobby, Auditorium, and Cafeteria.
Future Improvements
- Add a backend and database for shared event management.
- Add administrator login and role-based access.
- Support multiple events and scheduling.
- Connect to real campus displays.
- Add image and poster uploads.
- Add event approval and publishing workflows.
License
No license is specified in the supplied project files. Add a LICENSE file if you want to make the repository's reuse terms explicit.
