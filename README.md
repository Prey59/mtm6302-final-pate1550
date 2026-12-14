# STH Lash Co.

**MTM6302 – Web Development III | Final Project**

**Developer:** Patel Prey

- **Live website:** https://prey59.github.io/mtm6302-final-pate1550/
- **GitHub repository:** https://github.com/Prey59/mtm6302-final-pate1550

> **Project role:** STH Lash Co. is the project assigned to me as the developer. My separate client project idea is called **LifeOS**.

## Purpose

STH Lash Co. is a lash studio website designed to help clients explore lash services, compare prices and durations, request appointments, contact the studio, and share reviews.

The application uses HTML, CSS, and vanilla JavaScript.

## Features

- **F1 – Services and Pricing:** Displays lash services, prices, and appointment durations.
- **F2 – Appointment Requests:** Allows users to select a service, enter their details, submit appointment requests, and view saved requests.
- **F3 – Contact Form:** Allows users to submit an inquiry with input validation and confirmation feedback.
- **F4 – Customer Reviews:** Allows users to submit reviews with a rating from 1 to 5 stars and view saved reviews.

## Setup and Usage

No installation or build process is required.

1. Open `index.html` in a browser, or run the project using VS Code Live Server.
2. Browse the available lash services.
3. Select a service and complete the appointment request form.
4. Submit the form to see the confirmation and saved request.
5. Use the contact form to submit an inquiry.
6. Submit a customer review using the rating and review form.
7. Use the clear buttons to remove saved appointment requests or reviews.

## Data and Local Storage

Service names and prices are based on the client brief. Service descriptions were drafted during development.

Users provide their own appointment details and reviews. The application does not use an external API.

Appointments and reviews are saved in the browser using the project-specific Local Storage key:

`sthLashCo.appData.v1`

The application uses `JSON.stringify()` to save data and `JSON.parse()` to restore it. It checks whether saved data exists before attempting to parse it.

Saved information is restored when the user refreshes the page. Users can clear appointment requests or reviews separately after confirming the action. The application removes only its own storage key when both lists are empty.

Contact form messages are not stored or emailed.

## Technical Summary

The following JavaScript concepts are demonstrated in `script.js`:

| Concept | Implementation |
|---|---|
| Variables | `const` and `let` are used for application data, DOM references, and changing state. |
| Objects and arrays | The `services` array contains service objects. Appointment and review submissions are also stored as objects. |
| Functions | Named functions organize validation, saving, loading, rendering, and form submission. |
| Logic and validation | Conditions and comparisons validate required fields, email addresses, dates, services, and review ratings. |
| DOM updates | `render()`, `renderList()`, and `showFeedback()` update displayed content and feedback. |
| DOM events | `addEventListener()` handles form submissions, button clicks, and other user interactions. |
| Local Storage | `loadData()` and `saveData()` manage saved information using JSON and a project-specific key. |

## Changes from the Original Plan

- Service cards are written directly in HTML instead of being generated with JavaScript.
- A separate button was added to clear saved customer reviews.
- Interface-state examples were added to demonstrate empty, error, success, and storage-failure states.

## Testing

Testing is documented in `docs/testing-record.md`.

The testing record covers application behaviour, including form validation, appointment requests, reviews, Local Storage, clearing saved information, keyboard accessibility, and responsive layouts.

Actual results and any issues found should be recorded in the testing document.

## Known Limitations

- Appointment requests are saved locally and are not sent to the studio.
- Contact messages are not emailed or stored.
- Saved appointments and reviews are available only in the browser where they were created.
- Appointment availability and opening hours are not checked.
- Mini Lash Refill is unavailable until its price and duration are confirmed.
- Service descriptions are drafts awaiting client approval.
- Client photographs are not included.

## Reflection

### As Developer

I contacted my client on November 19 and received a reply on November 21, after the 48-hour response window. I did not contact the instructor at that time.

I chose Local Storage because implementing a server was outside the project scope. One challenge I experienced was accidentally removing the JavaScript script reference while editing `index.html`. This caused the buttons to stop working until I restored the script reference.

Through this project, I gained experience with JavaScript functions, objects, validation, DOM manipulation, event listeners, and Local Storage.

## Credits

- JavaScript and some HTML changes were developed with assistance from Claude (Anthropic).
- Lash illustration (`assets/lash-art.svg`): 

## Documentation

Supporting project documents are available in the `docs` folder:

- [Client Brief](docs/client-brief.pdf)
- [Application Plan and Architecture](docs/application-plan-and-architecture.pdf)
- [Low-Fidelity Wireframes](docs/low-fidelity-wireframes.pdf)
- [Communication Log](docs/communication-log.md)
- [Testing Record](docs/testing-record.md)