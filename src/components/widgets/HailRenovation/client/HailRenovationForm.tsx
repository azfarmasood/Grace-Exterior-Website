"use client"
import { useState } from "react";

const HailRenovationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    help: "",
    message: "",
  });

  const [status, setStatus] = useState({
    message: "",
    isError: false,
    isSubmitting: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ message: "", isError: false, isSubmitting: true });

    try {
      const response = await fetch("/api/hail-renovation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong!");
      }

      // Clear form on success
      setFormData({ name: "", email: "", help: "", message: "" });
      setStatus({
        message: "Thank you! Your message has been sent successfully.",
        isError: false,
        isSubmitting: false,
      });
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Failed to send message. Please try again later.";
      setStatus({
        message: errorMessage,
        isError: true,
        isSubmitting: false,
      });
    }
  };
  return (
    <div>
      {status.message && (
        <div
          className={`mb-4 p-3 rounded ${
            status.isError
              ? "bg-red-100 text-red-700 border border-red-300"
              : "bg-green-100 text-green-700 border border-green-300"
          }`}
        >
          {status.message}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label htmlFor="name" className="sr-only">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md bg-white border-2 border-stone-950/20 focus:border-[#E31E24] focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md bg-white border-2 border-stone-950/20 focus:border-[#E31E24] focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="help" className="sr-only">
            How can we help?
          </label>
          <input
            type="text"
            id="help"
            value={formData.help}
            onChange={handleChange}
            placeholder="How can we help you?"
            required
            className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md bg-white border-2 border-stone-950/20 focus:border-[#E31E24] focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="message" className="sr-only">
            Message
          </label>
          <textarea
            id="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message"
            required
            rows={4}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md bg-white border-2 border-stone-950/20 focus:border-[#E31E24] focus:outline-none transition-colors resize-y"
          />
        </div>
        <button
          type="submit"
          disabled={status.isSubmitting}
          className={`w-full bg-[#E31E24] text-white font-semibold py-3 px-6 rounded-md uppercase tracking-wider transition-colors ${
            status.isSubmitting
              ? "opacity-70 cursor-not-allowed"
              : "hover:bg-[#b81218]"
          }`}
        >
          {status.isSubmitting ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default HailRenovationForm;
