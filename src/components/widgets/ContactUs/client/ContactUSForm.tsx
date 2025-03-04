"use client";
import { useState } from "react";

const ContactUSForm = () => {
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
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus({ message: "", isError: false, isSubmitting: true });
    
        try {
            const response = await fetch("/api/contact-us", {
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
    
            setFormData({ name: "", email: "", help: "", message: "" });
            setStatus({
                message: "Thank you for contacting Grace Exterior. We'll be in touch shortly!",
                isError: false,
                isSubmitting: false,
            });
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : "Failed to send message. Please try again later.";
            setStatus({
                message: errorMessage,
                isError: true,
                isSubmitting: false,
            });
        }
    };

    return (
        <div className="bg-black p-6 sm:p-8 md:p-12 h-full">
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
            <form onSubmit={handleSubmit}>
                <div className="mb-4 sm:mb-6">
                    <input
                        className="w-full p-3 sm:p-4 rounded bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#E31E24]"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        required
                    />
                </div>
                <div className="mb-4 sm:mb-6">
                    <input
                        className="w-full p-3 sm:p-4 rounded bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#E31E24]"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your Email"
                        required
                    />
                </div>
                <div className="mb-4 sm:mb-6">
                    <input
                        className="w-full p-3 sm:p-4 rounded bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#E31E24]"
                        type="text"
                        name="help"
                        value={formData.help}
                        onChange={handleChange}
                        placeholder="What Service Are You Interested In?"
                        required
                    />
                </div>
                <div className="mb-4 sm:mb-6">
                    <textarea
                        className="w-full p-3 sm:p-4 rounded bg-white h-24 sm:h-36 resize-y text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#E31E24]"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell Us About Your Project"
                        required
                    ></textarea>
                </div>
                <div>
                    <button
                        className={`w-full p-3 sm:p-4 bg-[#E31E24] text-white uppercase font-semibold rounded text-sm sm:text-base transition-all ${
                            status.isSubmitting
                                ? "opacity-70 cursor-not-allowed"
                                : "hover:bg-red-700"
                        }`}
                        type="submit"
                        disabled={status.isSubmitting}
                    >
                        {status.isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ContactUSForm;
