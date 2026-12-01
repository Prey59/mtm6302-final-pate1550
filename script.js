
'use strict';

// ==========================================
// STH LASH CO.
// MTM6302 - FINAL PROJECT
// MILESTONE 3: JAVASCRIPT IMPLEMENTATION PLAN
// Developer: Patel Prey
// ==========================================

// COMPLETED:
// Service selection, booking navigation,
// native form validation and prototype feedback.
//
// PLANNED:
// Full form validation, Local Storage,
// confirmation dialogs and review rendering.


// ==========================================
// 1. APPLICATION DATA AND VARIABLES
// ==========================================

// Create a services array containing objects.

// Each service object contains:
// id
// name
// description
// priceCAD
// durationMinutes
// available

// Service data:
// full-set: $130, 120 minutes
// refill: $75, 120 minutes
// foreign-refill: $90, 120 minutes
// lift: $80, 90 minutes
// lift-tint: $90, 90 minutes
// removal: $20, 30 minutes
// mini-refill: unavailable until confirmed

// Create an appointments array.

// Each appointment object contains:
// id
// name
// email
// serviceId
// date
// time
// createdAt

// Create approvedReviews and localReviews arrays.

// Each review object contains:
// id
// name
// rating
// text
// createdAt

// Generate unique IDs using crypto.randomUUID().

// Create separate Local Storage keys:
// sth-appointments-v1
// sth-reviews-v1

// Contact information will not be saved
// after submission.


// ==========================================
// 2. DOM ELEMENT SELECTION
// ==========================================

// Select the booking, contact and review forms.

// Select all form input fields,
// select elements and radio buttons.

// Select the service selection buttons.

// Select the appointment list,
// appointment count and clear button.

// Select the customer review list
// and review count.

// Select the booking confirmation dialog,
// confirmation details and clear dialog.

// Select feedback messages and
// field-specific error elements.


// ==========================================
// 3. APPLICATION STARTUP
// ==========================================

// When the page loads:

// 1. Calculate today's date using local time.
// 2. Set today's date as the minimum booking date.
// 3. Check Local Storage for saved appointments.
// 4. Check Local Storage for saved reviews.
// 5. Parse saved JSON data inside try/catch.
// 6. Validate saved arrays and object properties.
// 7. Ignore malformed records.
// 8. If no saved data exists, use empty arrays.
// 9. Render the service cards and booking options.
// 10. Render saved appointments and reviews.
// 11. Update the appointment and review counts.
// 12. Display empty messages when necessary.
// 13. Disable the clear button if there are no requests.
// 14. Register all required event listeners.

// If reading storage fails:
// Display a warning and allow the interface
// to continue using in-memory data.


// ==========================================
// 4. F1 - SERVICES AND PRICING
// ==========================================

// Create a renderServices() function.

// 1. Read the services array.
// 2. Clear the existing service card container.
// 3. Loop through each service object.
// 4. Create an article for each service.
// 5. Display its name, description, price and duration.
// 6. Create a Choose Service button.
// 7. Assign its service ID using a data attribute.
// 8. Disable unavailable service buttons.
// 9. Add available services to the booking dropdown.

// When Choose Service is clicked:

// 1. Read the service ID from the button.
// 2. Find the matching available service.
// 3. If the service is unavailable, stop.
// 4. Set the booking dropdown to that service.
// 5. Clear any previous service selection error.
// 6. Scroll to the booking form.
// 7. Move keyboard focus to the booking heading.

// When Book Now is clicked:
// Navigate to the booking section and focus
// the booking heading.


// ==========================================
// 5. SHARED VALIDATION AND STORAGE FUNCTIONS
// ==========================================

// Create a clearErrors(form) function.

// Remove previous aria-invalid attributes.
// Hide old field errors.
// Clear previous feedback messages.

// Create a setError(field, message) function.

// Set aria-invalid="true" on the invalid field.
// Display the relevant error message.
// Focus the first invalid input after validation.

// Trim whitespace from text inputs.

// Validate required fields and email addresses.
// Keep entered values when validation fails.

// Create a saveList(key, candidate) function.

// Convert the candidate array to JSON.
// Save it using localStorage.setItem().
// Return true when storage succeeds.

// If storage fails:
// Return false and display an error.
// Keep the previous data and form inputs.

// Only update the in-memory array
// when saving succeeds.

// Use textContent and createElement()
// when displaying user-entered information.


// ==========================================
// 6. F2 - APPOINTMENT REQUEST
// ==========================================

// Add a submit event listener to booking-form.

// When the booking form is submitted:

// 1. Prevent the page from refreshing.
// 2. Clear previous validation errors.
// 3. Read and trim the customer's name.
// 4. Read and trim the email address.
// 5. Read the selected service ID.
// 6. Read the preferred date and time.

// 7. Validate all required inputs.
// 8. Check that the email address is valid.
// 9. Check that the selected service is available.
// 10. Reject dates earlier than today's local date.
// 11. Validate that the time is in HH:MM format.

// 12. If validation fails:
//     Display specific error messages.
//     Focus the first invalid input.
//     Keep all entered values.
//     Do not change saved appointments.

// 13. Create an appointment object.
// 14. Give it a unique ID and creation timestamp.
// 15. Create a candidate appointments array.
// 16. Add the new appointment to the candidate.
// 17. Save the candidate array to Local Storage.

// 18. If saving fails:
//     Display an error.
//     Keep entered values and existing requests.
//     Stop the submission.

// 19. Update the appointments array.
// 20. Call renderRequests().
// 21. Reset the booking form.
// 22. Restore the minimum date.

// 23. Populate the confirmation dialog with:
//     Customer name
//     Selected service
//     Preferred date
//     Preferred time

// 24. Open the confirmation using showModal().
// 25. Display a message explaining that the
//     request is saved on this device only.
// 26. Do not claim that an appointment is confirmed
//     or delivered to the studio.

// 27. Allow the dialog to close with its button
//     or the Escape key.
// 28. Restore keyboard focus after closing.


// ==========================================
// 7. DISPLAY SAVED APPOINTMENTS
// ==========================================

// Create a renderRequests() function.

// 1. Clear the current request list.
// 2. Loop through the appointments array.
// 3. Find the service name for each service ID.
// 4. Create a card containing the saved details.
// 5. Append each card to the request list.
// 6. Update the appointment count.

// If there are no saved appointments:
// Display the empty state.
// Disable the Clear Saved Requests button.

// Otherwise:
// Enable the clear button.


// ==========================================
// 8. CLEAR SAVED APPOINTMENTS
// ==========================================

// Add a click listener to the clear button.

// 1. Open the clear confirmation dialog.
// 2. Reset its previous returnValue.
// 3. Focus the Cancel button.

// If the user cancels or presses Escape:
// Close the dialog without changing data.

// If the user confirms:

// 1. Remove only the appointment storage key.
// 2. Use try/catch to handle storage failures.
// 3. If removal succeeds, empty appointments.
// 4. Call renderRequests().
// 5. Update the appointment count.
// 6. Show a success message.
// 7. Keep all customer reviews unchanged.

// If removal fails:
// Display an error and preserve existing data.

// Restore keyboard focus to the clear button
// or saved requests heading when appropriate.


// ==========================================
// 9. F3 - CONTACT FORM
// ==========================================

// Add a submit event listener to contact-form.

// 1. Prevent the default form submission.
// 2. Clear previous feedback.
// 3. Read and trim the name.
// 4. Read and trim the email.
// 5. Read and trim the subject.
// 6. Read and trim the message.

// 7. Validate all required fields.
// 8. Check the email format.

// If validation fails:
// Display field-specific errors.
// Focus the first invalid field.
// Keep all entered information.

// If validation succeeds:
// Display the following local acknowledgement:
// "Thank you. This prototype did not send
// your message."

// Reset the contact form.

// Do not store contact information.
// Do not claim that an email was sent.


// ==========================================
// 10. F4 - CUSTOMER REVIEWS
// ==========================================

// Add a submit event listener to review-form.

// 1. Prevent the default form submission.
// 2. Clear previous validation errors.
// 3. Read and trim the reviewer's name.
// 4. Read the selected rating radio button.
// 5. Convert the rating into a number.
// 6. Read and trim the review text.

// 7. Require a nonempty name.
// 8. Require an integer rating between 1 and 5.
// 9. Require nonempty review text.

// If any information is invalid:
// Display a clear error message.
// Keep the existing input values.
// Focus the first invalid control.
// Do not change the review list.

// If all information is valid:

// 10. Create a new review object.
// 11. Assign a unique ID and creation timestamp.
// 12. Add it to a candidate localReviews array.
// 13. Save the candidate array to Local Storage.

// If storage fails:
// Display an error and retain the form values.

// If storage succeeds:

// 14. Update localReviews.
// 15. Call renderReviews().
// 16. Update the review count.
// 17. Reset the review form.
// 18. Display a thank-you message.
// 19. Explain that reviews are saved locally.


// ==========================================
// 11. DISPLAY CUSTOMER REVIEWS
// ==========================================

// Create a renderReviews() function.

// 1. Combine approvedReviews and localReviews.
// 2. Avoid duplicate review IDs.
// 3. Clear the review container.
// 4. Loop through the combined array.
// 5. Create a review card for each object.
// 6. Display the reviewer's name.
// 7. Display the rating as stars.
// 8. Include an accessible text rating.
// 9. Display the review text using textContent.
// 10. Append the card to the review container.
// 11. Update the review count.

// If no reviews exist:
// Display the empty review state.

// Restore locally saved reviews after refresh.


// ==========================================
// 12. API AND LOADING STATES
// ==========================================

// No external API is required by the current plan.
// Local Storage is synchronous.

// If a backend is approved in the future:
// Disable the submitting button during requests.
// Display a loading message.
// Use try/catch/finally for request handling.
// Display a success or failure message.
// Restore the button after the request.

// Do not add backend delivery without
// client and instructor approval.


// ==========================================
// 13. FINAL TESTING PLAN
// ==========================================

// Test valid and invalid booking inputs.
// Test past booking dates.
// Test service selection.
// Test confirmation dialog and Escape key.
// Test saving and refreshing appointment data.
// Test cancelling and confirming clear requests.
// Test that clearing requests preserves reviews.
// Test contact form validation.
// Test review submission and invalid ratings.
// Test review persistence after refreshing.
// Test malformed data and storage failures.
// Test keyboard navigation.
// Test desktop, tablet and mobile layouts.
// Check the browser console for errors.
// Verify GitHub Pages and all linked assets.


// ==========================================
// IMPLEMENTED MILESTONE 3 PROTOTYPE CODE
// ==========================================

const bookingSection = document.querySelector('#booking');

const bookingTitle = document.querySelector('#booking-title');

const serviceSelect = document.querySelector('#booking-service');

const dateInput = document.querySelector('#booking-date');

// Set minimum booking date using local time.

const now = new Date();

const year = now.getFullYear();

const month = String(now.getMonth() + 1).padStart(2, '0');

const day = String(now.getDate()).padStart(2, '0');

const localToday = `${year}-${month}-${day}`;

dateInput.min = localToday;

// Connect service buttons to the booking form.

const serviceButtons =
    document.querySelectorAll('.choose-service');

serviceButtons.forEach(button => {

    button.addEventListener('click', () => {

        serviceSelect.value = button.dataset.service;

        bookingSection.scrollIntoView({
            block: 'start'
        });

        bookingTitle.focus({
            preventScroll: true
        });

    });

});

// Booking navigation.

document.querySelectorAll('a[href="#booking"]')
    .forEach(link => {

        link.addEventListener('click', () => {

            bookingTitle.focus({
                preventScroll: true
            });

        });

    });

// Prevent accidental real form submissions.
// Native required/email validation still applies.

const formNames = ['booking', 'contact', 'review'];

formNames.forEach(name => {

    const form = document.querySelector(`#${name}-form`);

    const feedback = document.querySelector(
        `#${name}-feedback`
    );

    form.addEventListener('submit', event => {

        event.preventDefault();

        feedback.textContent =
            'Prototype only: your information has not been saved or sent. Full functionality is planned for the final milestone.';

        feedback.hidden = false;

    });

});
