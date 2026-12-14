'use strict';

// STH Lash Co. | MTM6302 Final Project | Developer: Patel Prey

// ---------- Data and state ----------
const STORAGE_KEY = 'sthLashCo.appData.v1';

const services = [
    { id: 'full-set', name: 'Full Customized Lash Set', priceCad: 130 },
    { id: 'refill', name: 'Lash Refill', priceCad: 75 },
    { id: 'foreign-refill', name: 'Foreign Refill', priceCad: 90 },
    { id: 'lift', name: 'Korean Lash Lift', priceCad: 80 },
    { id: 'lift-tint', name: 'Korean Lash Lift + Tint', priceCad: 90 },
    { id: 'removal', name: 'Lash Removal', priceCad: 20 }
];

let state = { appointments: [], reviews: [] };
let listToClear = '';

// ---------- DOM references ----------
const get = id => document.getElementById(id);

const bookingForm = get('booking-form');
const contactForm = get('contact-form');
const reviewForm = get('review-form');
const serviceSelect = get('booking-service');
const dateInput = get('booking-date');
const bookingTitle = get('booking-title');
const bookingDialog = get('booking-dialog');
const clearDialog = get('clear-dialog');
const clearRequestsButton = get('clear-requests');
const clearReviewsButton = get('clear-reviews');

// ---------- Helpers ----------
const findService = id => services.find(service => service.id === id);

function serviceLabel(id) {
    const service = findService(id);
    return `${service.name} ($${service.priceCad} CAD)`;
}

function getToday() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
}

const formatDate = date =>
    new Date(`${date}T00:00`).toLocaleDateString('en-CA', { dateStyle: 'long' });

const formatTime = time =>
    new Date(`2000-01-01T${time}`).toLocaleTimeString('en-CA', { timeStyle: 'short' });

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

// textContent keeps anything the user typed from being read as HTML.
function make(tag, text = '', className = '') {
    const element = document.createElement(tag);
    element.textContent = text;
    element.className = className;
    return element;
}

function showFeedback(id, message, type) {
    const box = get(id);
    box.textContent = message;
    box.className = `feedback ${type}`;
    box.hidden = false;
}

// ---------- Local Storage ----------
const isText = value => typeof value === 'string' && value.trim() !== '';

const isAppointment = item =>
    Boolean(item) &&
    ['id', 'fullName', 'email', 'serviceId', 'date', 'time'].every(key => isText(item[key])) &&
    Boolean(findService(item.serviceId));

const isReview = item =>
    Boolean(item) &&
    ['id', 'displayName', 'text'].every(key => isText(item[key])) &&
    Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5;

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === null) return;

        const data = JSON.parse(saved);
        state = {
            appointments: Array.isArray(data?.appointments) ? data.appointments.filter(isAppointment) : [],
            reviews: Array.isArray(data?.reviews) ? data.reviews.filter(isReview) : []
        };
    } catch {
        showFeedback('clear-feedback', 'Saved data could not be read, so the lists are empty.', 'error');
    }
}

// State only changes when saving succeeds.
function saveData(nextState) {
    try {
        if (nextState.appointments.length || nextState.reviews.length) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
        state = nextState;
        return true;
    } catch {
        return false;
    }
}

// ---------- Validation ----------
const required = (input, message) => (input.value.trim() ? '' : message);

function checkEmail(input) {
    if (!input.value.trim()) return 'Enter your email address.';
    return input.validity.valid ? '' : 'Enter a valid email, such as name@example.com.';
}

// Each check is [input, errorMessage]; an empty message means the input is fine.
function validate(form, checks) {
    form.querySelectorAll('[aria-invalid]').forEach(input => input.removeAttribute('aria-invalid'));
    form.querySelectorAll('.field-error').forEach(error => { error.hidden = true; });

    const failed = checks.filter(([, message]) => message);

    failed.forEach(([input, message]) => {
        const error = get(`${input.id || input.name}-error`);
        input.setAttribute('aria-invalid', 'true');
        error.textContent = message;
        error.hidden = false;
    });

    if (failed.length) {
        const feedbackId = form.id.replace('-form', '-feedback');
        showFeedback(feedbackId, 'Please correct the fields marked above.', 'error');
        failed[0][0].focus();
    }

    return failed.length === 0;
}

// ---------- Display ----------
function renderList(containerId, records, emptyText, buildCard) {
    const container = get(containerId);
    container.replaceChildren();

    if (records.length === 0) {
        container.append(make('p', emptyText, 'empty'));
        return;
    }

    records.forEach(record => container.append(buildCard(record)));
}

function buildAppointment(appointment) {
    const card = make('article', '', 'record');
    card.append(
        make('strong', serviceLabel(appointment.serviceId)),
        make('p', `${formatDate(appointment.date)} at ${formatTime(appointment.time)}`),
        make('p', `${appointment.fullName}, ${appointment.email}`)
    );
    return card;
}

function buildReview(review) {
    const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    const card = make('article', '', 'record');
    card.append(
        make('strong', review.displayName),
        make('p', `${stars} (${review.rating} out of 5)`),
        make('p', review.text)
    );
    return card;
}

function render() {
    renderList('request-list', state.appointments, 'No appointment requests yet.', buildAppointment);
    renderList('review-list', state.reviews, 'No reviews yet.', buildReview);
    get('request-count').textContent = state.appointments.length;
    get('review-count').textContent = state.reviews.length;
    clearRequestsButton.disabled = state.appointments.length === 0;
    clearReviewsButton.disabled = state.reviews.length === 0;
}

// ---------- Booking ----------
function selectService(event) {
    serviceSelect.value = event.currentTarget.dataset.service;
    get('booking').scrollIntoView({ block: 'start' });
    bookingTitle.focus({ preventScroll: true });
}

function showConfirmation(appointment) {
    const details = [
        ['Name', appointment.fullName],
        ['Service', serviceLabel(appointment.serviceId)],
        ['Date', formatDate(appointment.date)],
        ['Time', formatTime(appointment.time)]
    ];

    get('confirmation-details').replaceChildren(
        ...details.flatMap(([term, value]) => [make('dt', term), make('dd', value)])
    );
    bookingDialog.showModal();
}

function handleBooking(event) {
    event.preventDefault();

    const name = get('booking-name');
    const email = get('booking-email');
    const time = get('booking-time');
    const today = getToday();
    dateInput.min = today;

    let dateMessage = '';
    if (!dateInput.value) dateMessage = 'Choose a date.';
    else if (dateInput.value < today) dateMessage = 'Choose today or a future date.';

    const isValid = validate(bookingForm, [
        [name, required(name, 'Enter your full name.')],
        [email, checkEmail(email)],
        [serviceSelect, findService(serviceSelect.value) ? '' : 'Choose a service.'],
        [dateInput, dateMessage],
        [time, required(time, 'Choose a time.')]
    ]);
    if (!isValid) return;

    const appointment = {
        id: createId(),
        fullName: name.value.trim(),
        email: email.value.trim(),
        serviceId: serviceSelect.value,
        date: dateInput.value,
        time: time.value,
        createdAt: new Date().toISOString()
    };

    if (!saveData({ ...state, appointments: [...state.appointments, appointment] })) {
        showFeedback('booking-feedback', 'Your request could not be saved in this browser.', 'error');
        return;
    }

    bookingForm.reset();
    render();
    showFeedback('booking-feedback', 'Your appointment request has been submitted! Thank you for booking with STH Lash Studio.', 'success');
    showConfirmation(appointment);
}

// ---------- Contact (never saved) ----------
function handleContact(event) {
    event.preventDefault();

    const name = get('contact-name');
    const email = get('contact-email');
    const subject = get('contact-subject');
    const message = get('contact-message');

    const isValid = validate(contactForm, [
        [name, required(name, 'Enter your full name.')],
        [email, checkEmail(email)],
        [subject, required(subject, 'Enter a subject.')],
        [message, required(message, 'Enter your message.')]
    ]);
    if (!isValid) return;

    contactForm.reset();
    showFeedback('contact-feedback', 'Thank you for contacting STH Lash Co.! Your message has been submitted. (Demo site: no email is sent.)', 'success');
}

// ---------- Reviews ----------
function handleReview(event) {
    event.preventDefault();

    const name = get('review-name');
    const text = get('review-text');
    const firstStar = reviewForm.querySelector('input[name="rating"]');
    const rating = Number(reviewForm.elements.rating.value);
    const ratingIsValid = Number.isInteger(rating) && rating >= 1 && rating <= 5;

    const isValid = validate(reviewForm, [
        [name, required(name, 'Enter your name.')],
        [firstStar, ratingIsValid ? '' : 'Choose a rating from 1 to 5.'],
        [text, required(text, 'Write your review.')]
    ]);
    if (!isValid) return;

    const review = {
        id: createId(),
        displayName: name.value.trim(),
        rating,
        text: text.value.trim(),
        createdAt: new Date().toISOString()
    };

    if (!saveData({ ...state, reviews: [...state.reviews, review] })) {
        showFeedback('review-feedback', 'Your review could not be saved in this browser.', 'error');
        return;
    }

    reviewForm.reset();
    render();
    showFeedback('review-feedback', 'Thank you for sharing your experience with STH Lash Studio!', 'success');
}

// ---------- Clearing saved data ----------
function askToClear(list) {
    listToClear = list;
    const label = list === 'appointments' ? 'appointment requests' : 'reviews';

    get('clear-title').textContent = `Clear saved ${label}?`;
    get('clear-text').textContent = `This removes all ${label} saved on this browser.`;
    clearDialog.returnValue = '';
    clearDialog.showModal();
}

function handleClearClose() {
    if (clearDialog.returnValue !== 'confirm') return;

    const feedbackId = listToClear === 'appointments' ? 'clear-feedback' : 'clear-reviews-feedback';

    if (!saveData({ ...state, [listToClear]: [] })) {
        showFeedback(feedbackId, 'The saved data could not be cleared.', 'error');
        return;
    }

    render();
    showFeedback(feedbackId, 'Saved data cleared.', 'success');
    get(feedbackId).tabIndex = -1;
    get(feedbackId).focus();
}

// ---------- Startup ----------
function init() {
    // Turn off the browser's pop-up messages so our own errors show.
    [bookingForm, contactForm, reviewForm].forEach(form => { form.noValidate = true; });
    dateInput.min = getToday();

    document.querySelectorAll('.choose-service').forEach(button => {
        button.addEventListener('click', selectService);
    });
    document.querySelectorAll('a[href="#booking"]').forEach(link => {
        link.addEventListener('click', () => bookingTitle.focus({ preventScroll: true }));
    });

    bookingForm.addEventListener('submit', handleBooking);
    contactForm.addEventListener('submit', handleContact);
    reviewForm.addEventListener('submit', handleReview);
    clearRequestsButton.addEventListener('click', () => askToClear('appointments'));
    clearReviewsButton.addEventListener('click', () => askToClear('reviews'));
    clearDialog.addEventListener('close', handleClearClose);

    loadData();
    render();
}

init();