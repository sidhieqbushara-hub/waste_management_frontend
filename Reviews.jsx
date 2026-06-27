import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function StarRating({ value, onChange, readOnly = false }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => !readOnly && onChange && onChange(star)}
          onMouseEnter={() => !readOnly && setHovered(star)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          className={`text-3xl transition-transform ${
            !readOnly ? "hover:scale-110 cursor-pointer" : "cursor-default"
          }`}
        >
          <span
            className={
              star <= (hovered || value)
                ? "text-yellow-400"
                : "text-slate-300"
            }
          >
            ★
          </span>
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md ring-1 ring-slate-100">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-lg">
            {review.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-slate-800">{review.name}</p>
            <p className="text-xs text-slate-400">
              {new Date(review.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
        <StarRating value={review.rating} readOnly />
      </div>
      <p className="text-slate-600 text-sm leading-relaxed">{review.comment}</p>
    </div>
  );
}

function Reviews() {
  // ── Get logged in user from localStorage ──
  const user = JSON.parse(localStorage.getItem("user"));

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // ── Pre-fill name & email if user is logged in ──
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    rating: 0,
    comment: "",
  });

  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reviews");
      setReviews(res.data);
    } catch {
      setError("Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      errs.email = "Invalid email";
    if (formData.rating === 0) errs.rating = "Please select a star rating";
    if (!formData.comment.trim()) errs.comment = "Please write a review";
    else if (formData.comment.trim().length < 10)
      errs.comment = "Review must be at least 10 characters";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/reviews",
        formData
      );
      setReviews([res.data, ...reviews]);
      setSubmitted(true);
      setFormData({
        name: user?.name || "",
        email: user?.email || "",
        rating: 0,
        comment: "",
      });
      setFormErrors({});
    } catch {
      setError("Failed to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-white py-16 px-4">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* Header */}
        <div className="text-center space-y-2">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold text-emerald-700">
            ⭐ Customer Reviews
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900">
            What Our Users Say
          </h1>
          <p className="text-slate-500">
            Real feedback from our WasteWise community
          </p>

          {/* Average Rating Badge */}
          {averageRating && (
            <div className="inline-flex items-center gap-3 mt-4 bg-white rounded-2xl px-6 py-3 shadow ring-1 ring-slate-100">
              <span className="text-5xl font-extrabold text-emerald-700">
                {averageRating}
              </span>
              <div className="text-left">
                <StarRating value={Math.round(averageRating)} readOnly />
                <p className="text-xs text-slate-400 mt-1">
                  Based on {reviews.length} review{reviews.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ── Review Form (only shown when logged in) ── */}
        {user ? (
          <div className="bg-white rounded-[32px] p-8 shadow-xl ring-1 ring-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Leave a Review
            </h2>

            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <div className="text-5xl">🎉</div>
                <p className="text-xl font-bold text-emerald-700">
                  Thank you for your feedback!
                </p>
                <p className="text-slate-500">
                  Your review helps us improve our service.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
                >
                  Write Another Review
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition
                        ${formErrors.name ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"}`}
                    />
                    {formErrors.name && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition
                        ${formErrors.email ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"}`}
                    />
                    {formErrors.email && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Star Rating */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Your Rating
                  </label>
                  <StarRating
                    value={formData.rating}
                    onChange={(val) =>
                      setFormData({ ...formData, rating: val })
                    }
                  />
                  {formErrors.rating && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.rating}</p>
                  )}
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Your Review
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Share your experience with WasteWise..."
                    value={formData.comment}
                    onChange={(e) =>
                      setFormData({ ...formData, comment: e.target.value })
                    }
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition resize-none
                      ${formErrors.comment ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"}`}
                  />
                  {formErrors.comment && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.comment}</p>
                  )}
                </div>

                {error && (
                  <p className="text-red-500 text-sm text-center">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-3 rounded-lg font-semibold hover:from-emerald-700 hover:to-emerald-800 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            )}
          </div>
        ) : (
          /* ── Not logged in message ── */
          <div className="bg-white rounded-[32px] p-8 shadow-xl ring-1 ring-slate-200 text-center space-y-4">
            <p className="text-5xl">🔒</p>
            <h2 className="text-xl font-bold text-slate-800">
              Login to Leave a Review
            </h2>
            <p className="text-slate-500">
              You need to be logged in to share your feedback.
            </p>
            <Link
              to="/login"
              className="inline-block mt-2 px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition"
            >
              Login Now
            </Link>
          </div>
        )}

        {/* Reviews List */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            All Reviews
            {reviews.length > 0 && (
              <span className="ml-2 text-base font-normal text-slate-400">
                ({reviews.length})
              </span>
            )}
          </h2>

          {loading ? (
            <div className="text-center py-16 text-slate-400">
              Loading reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <p className="text-4xl">💬</p>
              <p className="text-slate-500">
                No reviews yet. Be the first to share your experience!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reviews.map((review) => (
                <ReviewCard key={review._id} review={review} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Reviews;