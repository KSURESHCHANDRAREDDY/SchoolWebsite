import { useState } from "react";
import emailjs from "emailjs-com";

import "../styles/admissions.css";

export default function AdmissionsForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    grade: "",
    dob: "",
    address: "",
    fileName: "",
  });

  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0]?.name || "" : value,
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Please enter your full name.";
    if (!formData.email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = "Please enter a valid email.";
    if (formData.phone && formData.phone.replace(/\D/g, "").length < 10) nextErrors.phone = "Phone should be at least 10 digits.";
    if (!formData.grade) nextErrors.grade = "Please select the grade applying for.";
    if (!formData.dob) nextErrors.dob = "Please provide date of birth.";
    if (!formData.address.trim() || formData.address.trim().length < 10) nextErrors.address = "Please provide your address (min 10 characters).";
    if (!formData.message.trim() || formData.message.trim().length < 10) nextErrors.message = "Please add a short message (min 10 characters).";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Replace these with your EmailJS credentials
    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formData,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => setStatus({ type: "success", message: "Form submitted successfully!" }),
        () => setStatus({ type: "error", message: "Failed to send. Please try again." })
      );
  };

  return (
    <section className="admissions">
      <div className="container">
        <h1 className="admissions__title">Admissions 2025-26</h1>
        <p className="admissions__intro">
          Please fill out the form to submit your admission enquiry.
        </p>

        <form onSubmit={handleSubmit} className="admissions__form" noValidate>
          {/* Name */}
          <div className="form-field">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="e.g., Rakesh Kumar"
              value={formData.name}
              onChange={handleChange}
              className={`admissions__control${errors.name ? " has-error" : ""}`}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            <small className="form-help">As per school records.</small>
            {errors.name && <div id="name-error" className="form-error">{errors.name}</div>}
          </div>

          {/* Email */}
          <div className="form-field">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className={`admissions__control${errors.email ? " has-error" : ""}`}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            <small className="form-help">We’ll send updates here.</small>
            {errors.email && <div id="email-error" className="form-error">{errors.email}</div>}
          </div>

          {/* Phone */}
          <div className="form-field">
            <label htmlFor="phone" className="form-label">Phone</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="10-digit number"
              value={formData.phone}
              onChange={handleChange}
              className={`admissions__control${errors.phone ? " has-error" : ""}`}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            <small className="form-help">Optional, but recommended.</small>
            {errors.phone && <div id="phone-error" className="form-error">{errors.phone}</div>}
          </div>

          {/* Grade */}
          <div className="form-field">
            <label htmlFor="grade" className="form-label">Grade Applying For</label>
            <select
              id="grade"
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              className={`admissions__control${errors.grade ? " has-error" : ""}`}
              aria-invalid={!!errors.grade}
              aria-describedby={errors.grade ? "grade-error" : undefined}
            >
              <option value="">Select grade</option>
              <option value="Nursery">Nursery</option>
              <option value="LKG">LKG</option>
              <option value="UKG">UKG</option>
              <option value="Class 1">Class 1</option>
              <option value="Class 2">Class 2</option>
              <option value="Class 3">Class 3</option>
              <option value="Class 4">Class 4</option>
              <option value="Class 5">Class 5</option>
              <option value="Class 6">Class 6</option>
              <option value="Class 7">Class 7</option>
              <option value="Class 8">Class 8</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
            </select>
            <small className="form-help">Choose the class for admission.</small>
            {errors.grade && <div id="grade-error" className="form-error">{errors.grade}</div>}
          </div>

          {/* DOB */}
          <div className="form-field">
            <label htmlFor="dob" className="form-label">Date of Birth</label>
            <input
              id="dob"
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className={`admissions__control${errors.dob ? " has-error" : ""}`}
              aria-invalid={!!errors.dob}
              aria-describedby={errors.dob ? "dob-error" : undefined}
            />
            {errors.dob && <div id="dob-error" className="form-error">{errors.dob}</div>}
          </div>

          {/* Address (span 2 cols) */}
          <div className="form-field form-field--full">
            <label htmlFor="address" className="form-label">Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="House No, Street, Area, City, PIN"
              value={formData.address}
              onChange={handleChange}
              className={`admissions__control admissions__textarea${errors.address ? " has-error" : ""}`}
              aria-invalid={!!errors.address}
              aria-describedby={errors.address ? "address-error" : undefined}
            ></textarea>
            {errors.address && <div id="address-error" className="form-error">{errors.address}</div>}
          </div>

          {/* File upload (span 2 cols) */}
          <div className="form-field form-field--full">
            <label htmlFor="file" className="form-label">Upload Document (optional)</label>
            <input
              id="file"
              type="file"
              name="fileName"
              onChange={handleChange}
              className="admissions__control admissions__file"
              aria-describedby="file-help"
            />
            <small id="file-help" className="form-help">Birth certificate/report card (PDF/JPG/PNG).</small>
          </div>

          {/* Message (span 2 cols) */}
          <div className="form-field form-field--full">
            <label htmlFor="message" className="form-label">Message / Admission Details</label>
            <textarea
              id="message"
              name="message"
              placeholder="Child's details, previous school, any specific notes"
              value={formData.message}
              onChange={handleChange}
              className={`admissions__control admissions__textarea${errors.message ? " has-error" : ""}`}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
            ></textarea>
            {errors.message && <div id="message-error" className="form-error">{errors.message}</div>}
          </div>

          {/* Submit (span 2 cols) */}
          <div className="form-actions form-field--full">
            <button type="submit" className="admissions__submit">
              Submit Application
            </button>
          </div>
        </form>

        {status && (
          <div
            className={`admissions__status alert ${status.type === "success" ? "alert--success" : "alert--error"}`}
            role="alert"
          >
            {status.message}
          </div>
        )}
      </div>
    </section>
  );
}

