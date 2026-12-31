
import { useState } from "react";
import { Send } from "lucide-react";
import { sendContact } from "../../services/contactApi";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    try {
      setSubmitting(true);

      await sendContact(formData);

      toast.success(
        "Your message has been sent successfully. We'll get back to you soon!"
      );

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-[#D6AD55]/50 bg-[#1C364B] px-5 py-4 text-white placeholder:text-white/40 outline-none transition-all duration-300 hover:border-[#D6AD55] focus:border-[#E8B84B] focus:ring-2 focus:ring-[#E8B84B]/15";

  const labelStyle =
    "mb-2 block text-sm font-medium text-white/80";

  return (
    <div className="rounded-3xl border border-[#D6AD55]/40 bg-[#1C364B] p-6 sm:p-8 md:p-9">

      {/* Heading */}
      <h2 className="mb-8 font-['Playfair_Display',serif] text-3xl font-bold text-[#F3D488] md:text-4xl">
        Send us a Message
      </h2>

      <form className="space-y-6" onSubmit={handleSubmit}>

        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className={labelStyle}
          >
            Enter your first name
          </label>

          <input
            id="contact-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your first name goes here"
            className={inputStyle}
            autoComplete="name"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className={labelStyle}
          >
            Provide your email address
          </label>

          <input
            id="contact-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email address here"
            className={inputStyle}
            autoComplete="email"
            required
          />
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className={labelStyle}
          >
            Your Message
          </label>

          <textarea
            id="contact-message"
            rows={6}
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            className={`${inputStyle} resize-none`}
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#D6AD55] bg-[#E8B84B] py-4 text-sm font-bold uppercase tracking-wider text-[#1C364B] transition-all duration-300 hover:border-[#F3D488] hover:bg-[#F3D488] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Submit Your Request"}

          <Send
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>

      </form>
    </div>
  );
}
