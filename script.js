
// =============================================================
// 3.06 Reviews: Maple Street Bakery (STARTER)
// We build this together. Type each step as we go.
// =============================================================

const API = "https://script.google.com/macros/s/AKfycbw2GcSAHN7M24g0Pr2NDh-ODUYHViDcE6KEiI_Crhci8-jDAGx-vc4FH-WsrkQC2r20/exec";

const form = document.getElementById("review-form");
const submitButton = document.getElementById("submit-button");
const message = document.getElementById("message");
const reviewsBox = document.getElementById("review-list");
const summary = document.getElementById("summary");
const ratingFilter = document.getElementById("rating-filter");
let allReviews = [];


// ---------------------------------------------------------------
// Helpers (already done for you)
// ---------------------------------------------------------------

// Anyone can type anything into the form, even HTML tags.
// clean() turns < and > into plain text so tags can't run on our page.
function clean(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// 4 becomes "★★★★☆"
function stars(rating) {
  const count = Math.min(5, Math.max(0, Math.round(rating) || 0));
  return "★".repeat(count) + "☆".repeat(5 - count);
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;   // "success" or "error"
}


// ---------------------------------------------------------------
// STEP 1: GET the reviews
//   async function loadReviews()
// ---------------------------------------------------------------

async function loadReviews() {
  const response = await fetch(API);
  if (!response.ok) {
    throw new Error("HTTP error " + response.status);
  }
  return await response.json();
}

// ---------------------------------------------------------------
// STEP 2: show the reviews on the page
//   function showReviews(reviews)
//   async function startReviews()
// ---------------------------------------------------------------

function showReviews(reviews) {
  allReviews = reviews;
  renderReviews();
}

function renderReviews() {
  const selectedRating = ratingFilter.value;
  const visibleReviews = selectedRating === "all"
    ? allReviews
    : allReviews.filter(function (review) {
      return Number(review.rating) === Number(selectedRating);
    });

  if (visibleReviews.length === 0) {
    summary.textContent = "";
    reviewsBox.textContent = allReviews.length === 0
      ? "No reviews yet. Be the first to leave one!"
      : "No reviews match this rating.";
    return;
  }

  let total = 0;
  visibleReviews.forEach(function (review) {
    total += Number(review.rating);
  });

  const average = (total / visibleReviews.length).toFixed(1);
  summary.textContent = average + " out of 5 | Showing " + visibleReviews.length +
    (visibleReviews.length === 1 ? " review" : " reviews") +
    (visibleReviews.length === allReviews.length ? "" : " of " + allReviews.length);

  let html = "";
  visibleReviews.forEach(function (review) {
    html += `
      <article class="review">
        <h3>${clean(review.name)}</h3>
        <span class="stars" aria-label="${Number(review.rating)} out of 5 stars">
          ${stars(review.rating)}</span>
        ${review.order ? `<p class="order">Ordered: ${clean(review.order)}</p>` : ""}
        <p>${clean(review.comment)}</p>
        <p class="date">${clean(review.date)}</p>
      </article>`;
  });

  reviewsBox.innerHTML = html;
}

async function startReviews() {
  reviewsBox.innerHTML = "Loading reviews...";
  try {
    const reviews = await loadReviews();
    showReviews(reviews);
  } catch (error) {
    console.log(error);
    reviewsBox.innerHTML = "Sorry, we couldn't load the reviews. Please try again later.";
  }
}


// ---------------------------------------------------------------
// STEP 3: POST one new review
//   async function sendReview(review)
// ---------------------------------------------------------------

async function sendReview(review) {
  const response = await fetch(API, {
    method: "POST",
    body: JSON.stringify(review),
  });
  if (!response.ok) {
    throw new Error("HTTP error " + response.status);
  }
  const reply = await response.json();

  if(reply.result !== "success") {
    throw new Error(reply.message || "The sheet returned an error. Please try again later.");
  } 
}

// ---------------------------------------------------------------
// STEP 4: the form: check it, send it, then GET the list again
//   async function postReview(event)
// ---------------------------------------------------------------

async function postReview(event) {
  event.preventDefault();
  const review = {
    name: document.getElementById("name").value.trim(),
    rating: document.getElementById("rating").value,
    order: document.getElementById("order").value.trim(),
    comment: document.getElementById("comment").value.trim(),
  };

  if (review.name === "" || review.comment === "") {
    showMessage("Please fill in your name and comment.", "error");
    return;
  }

  if(review.rating === "") {
    showMessage("Please select a rating.", "error");
    return;
  }

  submitButton.disabled = true;
  showMessage("Sending your review...", "");

  try {
    await sendReview(review);
    showMessage("Thanks, " + review.name + "! Your review has been submitted.", "success");
    form.reset();
    await startReviews();
  }
    catch (error) {
    console.error(error);
    showMessage("Something went wrong. Your review did not post. Please try again later.", "error");
  } 
  submitButton.disabled = false;
}


// ---------------------------------------------------------------
// Start it up (uncomment as we finish each step)
// ---------------------------------------------------------------
startReviews();
form.addEventListener("submit", postReview);
ratingFilter.addEventListener("change", renderReviews);