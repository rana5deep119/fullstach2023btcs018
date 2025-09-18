import React, { useState } from "react";
import axios from "axios";

const ContactForm = () => {
  const [formData, setFormData] = useState ({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState ("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async(e) => {
    e.preventDefault();
    setStatus("Sending mail...");

    try {
      const res = await axios.post("http://localhost:7000/api/contact", formData);
      if (res.data.success) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus(" Something went wrong, try again.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Server error.");
    }
  };

  return (
    <div className="flex justify-center items-center h-[800px] bg-gray-100 px-4">
      <div className="w-full h-[400px] max-w-md bg-gray-600 shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-center text-white mb-4">
 Contact Us
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
<input
    type="text"
     name="name"
     placeholder="Your Name"
     value={formData.name}
     onChange={handleChange}
    required
    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
   type="email"
    name="email"
    placeholder="Your Email"
     value={formData.email}
     onChange={handleChange}
  required
    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
    <textarea
    name="message"
    placeholder="Your Message"
    value={formData.message}
    onChange={handleChange}
    required
    rows="4"
    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
   <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
          >Send</button>
        </form>

  {status && (
          <p className="text-center mt-4 text-sm text-gray-600">{status}</p>
        )}
      </div>
    </div>
  );
};

export default ContactForm;
