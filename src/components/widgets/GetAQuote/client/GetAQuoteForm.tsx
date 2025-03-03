'use client';
import { useState } from 'react';

const GetAQuoteForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        siteAddress: '',
        propertyType: '',
        serviceType: '',
        comments: '',
      });
    
      const [selectedFile, setSelectedFile] = useState<File | null>(null);
      const [status, setStatus] = useState({
        message: '',
        isError: false,
        isSubmitting: false,
      });
    
      // Handle form field changes
      const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
      ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
      };
    
      // Handle file selection
      const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
          setSelectedFile(event.target.files[0]);
        }
      };
    
      // Handle form submission
      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus({ message: '', isError: false, isSubmitting: true });
    
        try {
          const formDataToSend = new FormData();
          // Append all form fields
          Object.entries(formData).forEach(([key, value]) => {
            formDataToSend.append(key, value);
          });
          // Append file if selected
          if (selectedFile) {
            formDataToSend.append('file', selectedFile);
          }
    
          const response = await fetch('/api/get-a-quote', {
            method: 'POST',
            body: formDataToSend,
          });
    
          const data = await response.json();
    
          if (!response.ok) {
            throw new Error(data.message || 'Something went wrong!');
          }
    
          // Clear form on success
          setFormData({
            name: '',
            phone: '',
            email: '',
            siteAddress: '',
            propertyType: '',
            serviceType: '',
            comments: '',
          });
          setSelectedFile(null);
          if (document.getElementById('file-upload')) {
            (document.getElementById('file-upload') as HTMLInputElement).value = '';
          }
          setStatus({
            message: 'Thank you! Your quote request has been sent successfully.',
            isError: false,
            isSubmitting: false,
          });
        } catch (error: unknown) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to send quote request. Please try again later.';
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

      <form className="w-full" onSubmit={handleSubmit}>
        <div className="w-full flex flex-col gap-3 md:gap-4">
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <div className="w-full sm:w-1/2">
              <input
                className="bg-slate-50 text-slate-900 w-full p-2 md:p-3 border border-slate-200 rounded-lg"
                placeholder="Your Name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="w-full sm:w-1/2">
              <input
                className="bg-slate-50 text-slate-900 w-full p-2 md:p-3 border border-slate-200 rounded-lg"
                placeholder="Phone Number"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <div className="w-full sm:w-1/2">
              <input
                className="bg-slate-50 text-slate-900 w-full p-2 md:p-3 border border-slate-200 rounded-lg"
                placeholder="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="w-full sm:w-1/2">
              <input
                className="bg-slate-50 text-slate-900 w-full p-2 md:p-3 border border-slate-200 rounded-lg"
                placeholder="Site Address"
                type="text"
                name="siteAddress"
                value={formData.siteAddress}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <div className="w-full sm:w-1/2">
              <select
                className="bg-slate-50 text-slate-900 w-full p-2 md:p-3 border border-slate-200 rounded-lg appearance-none"
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Single family or multi-family
                </option>
                <option value="single">Single family</option>
                <option value="multi">Multi-family</option>
              </select>
            </div>
            <div className="w-full sm:w-1/2">
              <select
                className="bg-slate-50 text-slate-900 w-full p-2 md:p-3 border border-slate-200 rounded-lg appearance-none"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Roofing or Exterior
                </option>
                <option value="roofing">Roofing</option>
                <option value="exterior">Exterior</option>
                <option value="commercial">Commercial</option>
                <option value="stucco">Stucco</option>
                <option value="hardy">Hardy</option>
                <option value="vinyl-siding">Vinyl Siding</option>
                <option value="smart-board">Smart Board</option>
                <option value="soffit-fascia">Soffit Fascia</option>
                <option value="eavestrough">Eavestrough</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:gap-4">
            <div className="w-full">
              <p className="text-slate-950 text-xs uppercase mb-1 md:mb-2 tracking-wider md:tracking-widest">
                File Upload
              </p>
              <div className="flex flex-wrap items-center">
                <input
                  type="file"
                  id="file-upload"
                  onChange={handleFileChange}
                  className="hidden"
                  accept="*/*"
                />
                <label
                  htmlFor="file-upload"
                  className="bg-blue-500 text-white text-xs sm:text-sm py-1.5 sm:py-2 px-3 sm:px-4 cursor-pointer rounded"
                >
                  Choose a file
                </label>
                <span className="text-zinc-800 text-xs sm:text-sm ml-2 sm:ml-3">
                  {selectedFile ? selectedFile.name : "No file chosen."}
                </span>
              </div>
            </div>
          </div>

          <div className="w-full mt-1 sm:mt-2">
            <textarea
              className="bg-slate-50 text-slate-900 w-full h-24 sm:h-32 p-2 md:p-3 border border-slate-200 rounded-lg resize-none"
              placeholder="Comments"
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mt-3 sm:mt-4">
            <button
              className={`w-full bg-sky-800 text-white py-2 sm:py-3 px-4 sm:px-6 text-xs sm:text-sm uppercase font-medium rounded tracking-wider transition-all ${
                status.isSubmitting
                  ? "opacity-70 cursor-not-allowed"
                  : "hover:bg-sky-900"
              }`}
              type="submit"
              disabled={status.isSubmitting}
            >
              {status.isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default GetAQuoteForm;
