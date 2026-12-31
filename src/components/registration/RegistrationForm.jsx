
import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Pencil,
  Send,
  Lock,
  CheckCircle2,
  Tag,
  Info,
  IndianRupee,
} from "lucide-react";

import registrationImage from "../../assets/REG.png";
import { registerUser } from "../../services/registrationApi";
import toast from "react-hot-toast";

// Razorpay payment link
const DELEGATE_PAYMENT_LINK = "https://rzp.io/rzp/BN6quaL";
const DELEGATE_FEE = 5000;

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export default function RegistrationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    regType: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    // Delegate confirmation
    if (form.regType === "Delegate") {
      const confirmed = window.confirm(
        `⚠️ DELEGATE REGISTRATION\n\nYou are registering as a Delegate.\nRegistration Fee: ₹${DELEGATE_FEE.toLocaleString()}/-\n\nClick "OK" to proceed with payment.\nClick "Cancel" to go back.`
      );

      if (!confirmed) return;
    }

    try {
      setLoading(true);

      const payload = {
        full_name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
        registration_type: form.regType,
      };

      const res = await registerUser(payload);

      if (res.data.success) {
        toast.success("Registration submitted successfully!");

        // Delegate payment
        if (form.regType === "Delegate") {
          window.location.href = DELEGATE_PAYMENT_LINK;
          return;
        }

        setForm({
          name: "",
          email: "",
          phone: "",
          message: "",
          regType: "",
        });

        setSubmitted(true);
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputWrapper =
    "flex items-center gap-3 border-b-2 border-[#D6AD55]/60 bg-transparent px-1 py-3 transition-all duration-300 focus-within:border-[#C9962F]";

  const inputStyle =
    "w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400";

  const labelStyle =
    "mb-1.5 block text-sm font-semibold text-gray-700";

  return (
    <motion.section
      id="registration-form"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="bg-white px-6 py-20 md:px-12"
    >
      {/* Section Heading */}
      <motion.div
        variants={staggerContainer}
        className="mb-12 text-center"
      >
        <motion.div
          variants={fadeInUp}
          className="mb-4 flex items-center justify-center gap-3"
        >
          <span className="h-px w-12 bg-[#D6AD55]" />

          <span className="text-xs font-bold tracking-[4px] text-[#C9962F]">
            REGISTRATION
          </span>

          <span className="h-px w-12 bg-[#D6AD55]" />
        </motion.div>

        <motion.p
          variants={fadeInUp}
          className="mb-3 text-4xl font-bold text-gray-900"
        >
          Get Your{" "}
          <span className="text-[#C9962F]">Pass Now</span>
        </motion.p>

        <motion.p
          variants={fadeInUp}
          className="mx-auto max-w-lg text-gray-600"
        >
          Fill in your details below and our team will get in touch with you
          shortly.
        </motion.p>
      </motion.div>

      {/* Image + Form */}
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">

        {/* Registration Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="hidden lg:block"
        >
          <div className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
            <img
              src={registrationImage}
              alt="ETES 2026 Registration"
              className="h-[600px] w-full object-cover"
            />

            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-8">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Register Now
                </h3>

                <p className="mt-1 text-sm text-white/80">
                  Secure your spot at ETES 2026
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Registration Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#D6AD55]/30 bg-white p-6 shadow-[0_15px_50px_-30px_rgba(28,54,75,0.3)] md:p-10"
        >
          <div className="space-y-5">

            {/* Full Name */}
            <motion.div variants={fadeInUp}>
              <label htmlFor="reg-name" className={labelStyle}>
                Full Name <span className="text-[#C9962F]">*</span>
              </label>

              <div className={inputWrapper}>
                <User size={18} className="shrink-0 text-[#C9962F]" />

                <input
                  id="reg-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className={inputStyle}
                />
              </div>
            </motion.div>

            {/* Email */}
            <motion.div variants={fadeInUp}>
              <label htmlFor="reg-email" className={labelStyle}>
                Email Address <span className="text-[#C9962F]">*</span>
              </label>

              <div className={inputWrapper}>
                <Mail size={18} className="shrink-0 text-[#C9962F]" />

                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  autoComplete="email"
                  required
                  className={inputStyle}
                />
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div variants={fadeInUp}>
              <label htmlFor="reg-phone" className={labelStyle}>
                Phone Number <span className="text-[#C9962F]">*</span>
              </label>

              <div className={inputWrapper}>
                <Phone size={18} className="shrink-0 text-[#C9962F]" />

                <input
                  id="reg-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  required
                  className={inputStyle}
                />
              </div>
            </motion.div>

            {/* Registration Type */}
            <motion.div variants={fadeInUp}>
              <label htmlFor="reg-type" className={labelStyle}>
                Registration Type <span className="text-[#C9962F]">*</span>
              </label>

              <div className={inputWrapper}>
                <Tag size={18} className="shrink-0 text-[#C9962F]" />

                <select
                  id="reg-type"
                  name="regType"
                  value={form.regType}
                  onChange={handleChange}
                  required
                  className="w-full cursor-pointer appearance-none bg-transparent text-sm text-gray-700 outline-none"
                >
                  <option value="" disabled>
                    Select registration type
                  </option>

                  <option value="Speaker">Speaker</option>
                  <option value="Visitor">Visitor</option>
                  <option value="Delegate">
                    Delegate (₹2999 + 18% GST)
                  </option>
                </select>
              </div>

              {/* Delegate Fee */}
              {form.regType === "Delegate" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 rounded-lg border border-[#D6AD55]/50 bg-[#FFF9EB] px-4 py-3"
                >
                  <div className="flex items-start gap-3">
                    <Info size={18} className="mt-0.5 shrink-0 text-[#C9962F]" />

                    <div>
                      <p className="text-sm font-bold text-[#8B641B]">
                        <IndianRupee size={14} className="mr-1 inline" />
                        Registration Fee: ₹2999 + (18%) GST/-
                      </p>

                      <p className="mt-1 text-xs leading-5 text-[#8B641B]">
                        You will be redirected to Razorpay for secure payment.
                        <br />
                        <strong>Note:</strong> Payment is required to complete
                        your Delegate registration.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Free Registration */}
              {(form.regType === "Speaker" ||
                form.regType === "Visitor") && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-green-600" />

                    <span className="text-xs font-medium text-green-700">
                      {form.regType} Pass:{" "}
                      <strong>Free Registration</strong>
                    </span>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Message */}
            <motion.div variants={fadeInUp}>
              <label htmlFor="reg-message" className={labelStyle}>
                Message <span className="text-[#C9962F]">*</span>
              </label>

              <div className={`${inputWrapper} items-start`}>
                <Pencil
                  size={18}
                  className="mt-1 shrink-0 text-[#C9962F]"
                />

                <textarea
                  id="reg-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  required
                  rows={3}
                  className={`${inputStyle} resize-none`}
                />
              </div>
            </motion.div>
{/* Submit Button */}
<motion.button
  whileTap={{ scale: 0.98 }}
  type="submit"
  disabled={loading}
  className="group relative mt-6 flex w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#FFE9A0] via-[#E8B84B] to-[#C9971C] py-4 text-sm font-bold tracking-[2px] text-[#1C364B] transition duration-300 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
>
  {/* Shine effect */}
  <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/40 blur-md transition-all duration-700 group-hover:left-[120%] group-disabled:hidden" />

  <span className="relative flex items-center gap-3">
    {loading ? (
      "SUBMITTING..."
    ) : submitted ? (
      <>
        <CheckCircle2 size={18} />
        SUBMITTED!
      </>
    ) : form.regType === "Delegate" ? (
      <>
        <IndianRupee size={18} />
        PAY ₹2999 & REGISTER
      </>
    ) : (
      <>
        SUBMIT REGISTRATION
        <Send size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
      </>
    )}
  </span>
</motion.button>

            {/* Privacy Note */}
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
              <Lock size={14} />
              Your information is safe with us. We respect your privacy.
            </p>

          </div>
        </motion.form>
      </div>
    </motion.section>
  );
}
