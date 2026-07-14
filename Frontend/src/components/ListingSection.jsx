import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "../css/Listing.css";

/**
 * Reusable section used by both the Motorcycles page and the Accessories
 * page. `endpoint` is the backend REST resource ("bikes" or "accessories").
 */
function ListingSection({ title, subtitle, endpoint, itemLabel }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const emptyForm = {
    name: "",
    brand: "",
    review: "",
    features: [""],
    images: [],
  };
  const [form, setForm] = useState(emptyForm);
  const [previews, setPreviews] = useState([]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/${endpoint}`);
      setItems(res.data);
    } catch {
      setError("Could not load data. Is the backend server running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint]);

  const handleFeatureChange = (index, value) => {
    const updated = [...form.features];
    updated[index] = value;
    setForm({ ...form, features: updated });
  };

  const addFeatureField = () => {
    setForm({ ...form, features: [...form.features, ""] });
  };

  const removeFeatureField = (index) => {
    const updated = form.features.filter((_, i) => i !== index);
    setForm({ ...form, features: updated.length ? updated : [""] });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    setForm({ ...form, images: files });
    setPreviews(files.map((f) => URL.createObjectURL(f)));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setPreviews([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("brand", form.brand);
      data.append("review", form.review);
      data.append(
        "features",
        JSON.stringify(form.features.filter((f) => f.trim() !== ""))
      );
      form.images.forEach((img) => data.append("images", img));

      const res = await api.post(`/${endpoint}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setItems([res.data, ...items]);
      resetForm();
      setShowForm(false);
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong while saving. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="listing-page">
      <div className="listing-header">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        {user ? (
          <button className="listing-add-btn" onClick={() => setShowForm((s) => !s)}>
            {showForm ? "Close Form" : `+ Add Your ${itemLabel}`}
          </button>
        ) : (
          <span className="listing-login-hint">
            <Link to="/login">Login</Link> to add your {itemLabel.toLowerCase()}
          </span>
        )}
      </div>

      {showForm && user && (
        <div className="listing-form-wrapper">
          <h3>Add {itemLabel}</h3>

          {error && <div className="auth-error">{error}</div>}

          <form className="listing-form" onSubmit={handleSubmit}>
            <label>
              {itemLabel} Name
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </label>

            <label>
              Brand / Make
              <input
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
              />
            </label>

            <label>
              Your Review
              <textarea
                value={form.review}
                onChange={(e) => setForm({ ...form, review: e.target.value })}
                placeholder={`Share your experience with this ${itemLabel.toLowerCase()}...`}
                required
              />
            </label>

            <label>
              Features
              {form.features.map((feature, index) => (
                <div className="feature-row" key={index}>
                  <input
                    type="text"
                    value={feature}
                    placeholder="e.g. ABS, LED headlight, 43 mpg..."
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeFeatureField(index)}
                    aria-label="Remove feature"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button type="button" className="add-feature-btn" onClick={addFeatureField}>
                + Add another feature
              </button>
            </label>

            <label>
              Images (up to 5)
              <input type="file" accept="image/*" multiple onChange={handleImageChange} />
            </label>

            {previews.length > 0 && (
              <div className="image-preview-row">
                {previews.map((src, i) => (
                  <img src={src} alt={`preview-${i}`} key={i} />
                ))}
              </div>
            )}

            <div className="listing-form-actions">
              <button className="listing-submit-btn" type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Submit"}
              </button>
              <button
                type="button"
                className="listing-cancel-btn"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p className="listing-empty">Loading {title.toLowerCase()}...</p>
      ) : items.length === 0 ? (
        <p className="listing-empty">
          No {title.toLowerCase()} added yet. Be the first to share one!
        </p>
      ) : (
        <div className="listing-grid">
          {items.map((item) => (
            <div className="listing-card" key={item.id}>
              {item.images?.length > 0 && (
                <div className="listing-card-images">
                  {item.images.map((img, i) => (
                    <img src={img} alt={`${item.name}-${i}`} key={i} />
                  ))}
                </div>
              )}
              <div className="listing-card-body">
                <h3>{item.name}</h3>
                {item.brand && <p className="listing-card-author">{item.brand}</p>}
                {item.author_name && (
                  <p className="listing-card-author">Added by {item.author_name}</p>
                )}
                <p className="listing-card-review">{item.review}</p>
                {item.features?.length > 0 && (
                  <ul className="listing-features">
                    {item.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ListingSection;
