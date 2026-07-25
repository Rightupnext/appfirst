import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import {
  // FaFacebookF,
  // FaInstagram,
  FaLinkedinIn,
  // FaTwitter,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import emailjs from "@emailjs/browser";

// EmailJS config
const EMAILJS_SERVICE_ID = "service_nui7ta2"; // from Email Services tab
const EMAILJS_PUBLIC_KEY = "ggKrVXkqNNYZABS2G"; // from Account > API Keys

const TEMPLATE_CONTACT_US = "template_j9q3ads"; // sends the enquiry to you
const TEMPLATE_AUTO_REPLY = "template_9c410zy"; // sends confirmation to the visitor

const DEFAULT_ERROR_MESSAGE = "Something went wrong. Please try again.";

const ContactSection = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fadeLeft = {
    hidden: { opacity: 0, x: -80 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 80 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6 },
    }),
  };

  const floating = {
    y: [0, -15, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const translateOrFallback = (key, fallback) => {
    const translated = t(key);
    return translated === key ? fallback : translated;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSendError("");
    setIsSending(true);

    if (!formData.email) {
      setSendError("Please enter your email address before sending.");
      setIsSending(false);
      return;
    }

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      title: "New Website Enquiry",
      time: new Date().toLocaleString(),
      message: formData.message,
    };

    try {
      // 1. Send the enquiry to you (Contact Us template)
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        TEMPLATE_CONTACT_US,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      // 2. Send the auto-reply confirmation to the visitor
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        TEMPLATE_AUTO_REPLY,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      // Show thank-you message inline instead of navigating away
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
    } catch (error) {
      console.error("EmailJS send failed:", error);
      const apiMessage = (error && (error.text || error.message)) || null;
      setSendError(
        apiMessage
          ? `${translateOrFallback("contact.send_error", DEFAULT_ERROR_MESSAGE)} (${apiMessage})`
          : translateOrFallback("contact.send_error", DEFAULT_ERROR_MESSAGE)
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="relative mb-6 overflow-hidden bg-gradient-to-br from-[#F9FDFF] via-[#F3FAFC] to-[#EEF7FB] py-10 sm:mb-8 sm:py-14 md:mb-10 md:py-16 lg:py-20">

      <motion.div
        animate={floating}
        className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-pink-100 opacity-70 blur-3xl sm:-left-40 sm:h-80 sm:w-80 md:h-96 md:w-96"
      />

      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 rounded-full bg-cyan-100 opacity-60 blur-3xl sm:h-72 sm:w-72 md:h-80 md:w-80"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20 lg:items-stretch">

          {/* LEFT SIDE */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="flex flex-col rounded-[22px] border border-white/30 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:rounded-[26px] sm:p-7 md:rounded-[30px] md:p-8 lg:p-10"
          >
            <motion.span
              custom={1}
              variants={fadeUp}
              className="text-[10px] font-semibold uppercase tracking-[2px] text-[#FD5C58] sm:text-xs sm:tracking-[3px]"
            >
              {t("contact.badge")}
            </motion.span>

            <motion.h2
              custom={2}
              variants={fadeUp}
              className="mt-3 text-3xl font-bold leading-tight text-[#0E537A] sm:mt-4 sm:text-4xl md:text-5xl lg:text-5xl"
            >
              {t("contact.title1")}
              <br />
              {t("contact.title2")}
            </motion.h2>

            <motion.p
              custom={3}
              variants={fadeUp}
              className="mt-4 max-w-lg text-sm leading-6 text-gray-600 sm:mt-5 sm:text-base sm:leading-7 md:mt-6 md:leading-8"
            >
              {t("contact.description")}
            </motion.p>

            <motion.div
              custom={4}
              variants={fadeUp}
              whileHover={{ x: 8 }}
              className="mt-7 flex items-start gap-3 sm:mt-8 sm:gap-4 md:mt-10 md:gap-5"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E537A] text-white sm:h-12 sm:w-12 sm:rounded-2xl md:h-14 md:w-14"
              >
                <Phone size={20} className="sm:h-[21px] sm:w-[21px] md:h-[22px] md:w-[22px]" />
              </motion.div>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-[#0E537A] sm:text-base">
                  {t("contact.phone_title")}
                </h4>
                <p className="mt-1 break-words text-sm text-gray-600 sm:text-base">
                  {t("contact.phone")}
                </p>
              </div>
            </motion.div>

            <motion.div
              custom={5}
              variants={fadeUp}
              whileHover={{ x: 8 }}
              className="mt-6 flex items-start gap-3 sm:mt-7 sm:gap-4 md:mt-8 md:gap-5"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FD5C58] text-white sm:h-12 sm:w-12 sm:rounded-2xl md:h-14 md:w-14"
              >
                <Mail size={20} className="sm:h-[21px] sm:w-[21px] md:h-[22px] md:w-[22px]" />
              </motion.div>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-[#0E537A] sm:text-base">
                  {t("contact.email_title")}
                </h4>
                <p className="mt-1 break-words text-sm text-gray-600 sm:text-base">
                  {t("contact.email")}
                </p>
              </div>
            </motion.div>

            {/* Spacer pushes the Follow block to the bottom of the card,
                keeping it aligned with the bottom of the taller form card */}
            <div className=" " />

            <motion.div custom={7} variants={fadeUp} className="mt-8 sm:mt-10 md:mt-12">
              <h4 className="mb-4 text-sm font-semibold text-[#0E537A] sm:mb-5 sm:text-base">
                {t("contact.follow")}
              </h4>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {[
                  // { href: "https://facebook.com", icon: <FaFacebookF size={18} /> },
                  // { href: "https://instagram.com", icon: <FaInstagram size={18} /> },
                  {
                    href: "https://www.linkedin.com/company/app1st/",
                    icon: <FaLinkedinIn size={18} />,
                  },
                  // { href: "https://twitter.com", icon: <FaTwitter size={18} /> },
                ].map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, rotate: 10, backgroundColor: "#FD5C58" }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 350 }}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0E537A] text-white sm:h-11 sm:w-11 md:h-12 md:w-12"
                  >
                    {item.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className="relative flex flex-col overflow-hidden rounded-[22px] border border-gray-100 bg-white p-5 shadow-2xl sm:rounded-[26px] sm:p-7 md:rounded-[30px] md:p-8 lg:p-10"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#FD5C58]/10 blur-3xl sm:h-40 sm:w-40" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-36 w-36 rounded-full bg-cyan-500/10 blur-3xl sm:h-44 sm:w-44" />

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10 flex min-h-[420px] flex-1 flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                    className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 sm:h-20 sm:w-20"
                  >
                    <CheckCircle size={36} className="sm:h-10 sm:w-10" />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-[#0E537A] sm:text-3xl">
                    {t("contact.thank_you_title") === "contact.thank_you_title"
                      ? "Thank You!"
                      : t("contact.thank_you_title")}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm text-gray-600 sm:text-base">
                    {t("contact.thank_you_message") === "contact.thank_you_message"
                      ? "Your message has been sent successfully. We'll get back to you shortly."
                      : t("contact.thank_you_message")}
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 rounded-full bg-gradient-to-r from-[#FD5C58] to-[#FF7A59] px-8 py-3 text-sm font-semibold text-white sm:px-10 sm:py-3.5 sm:text-base"
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div key="form" className="relative z-10 flex flex-1 flex-col">
                  <motion.span
                    custom={1}
                    variants={fadeUp}
                    initial="hidden"
                    animate="show"
                    className="text-[10px] font-semibold uppercase tracking-[2px] text-[#FD5C58] sm:text-xs sm:tracking-[3px]"
                  >
                    {t("contact.form_badge")}
                  </motion.span>

                  <motion.h2
                    custom={2}
                    variants={fadeUp}
                    initial="hidden"
                    animate="show"
                    className="mb-6 mt-3 text-2xl font-bold leading-tight text-[#0E537A] sm:mb-7 sm:mt-4 sm:text-3xl md:text-4xl"
                  >
                    {t("contact.form_title")}
                  </motion.h2>

                  <form onSubmit={handleSubmit} className="flex flex-1 flex-col space-y-4 sm:space-y-5">
                    <motion.input
                      custom={3}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      whileFocus={{ scale: 1.01 }}
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t("contact.name")}
                      className="h-12 w-full rounded-full border border-gray-300 px-5 text-sm outline-none transition-all duration-300 focus:border-[#FD5C58] focus:ring-4 focus:ring-[#FD5C58]/10 sm:h-14 sm:px-6 sm:text-base"
                    />

                    <motion.input
                      custom={4}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      whileFocus={{ scale: 1.01 }}
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t("contact.email_placeholder")}
                      className="h-12 w-full rounded-full border border-gray-300 px-5 text-sm outline-none transition-all duration-300 focus:border-[#FD5C58] focus:ring-4 focus:ring-[#FD5C58]/10 sm:h-14 sm:px-6 sm:text-base"
                    />

                    <motion.input
                      custom={5}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      whileFocus={{ scale: 1.01 }}
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t("contact.phone_placeholder")}
                      className="h-12 w-full rounded-full border border-gray-300 px-5 text-sm outline-none transition-all duration-300 focus:border-[#FD5C58] focus:ring-4 focus:ring-[#FD5C58]/10 sm:h-14 sm:px-6 sm:text-base"
                    />

                    <motion.input
                      custom={6}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      whileFocus={{ scale: 1.01 }}
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder={t("contact.company")}
                      className="h-12 w-full rounded-full border border-gray-300 px-5 text-sm outline-none transition-all duration-300 focus:border-[#FD5C58] focus:ring-4 focus:ring-[#FD5C58]/10 sm:h-14 sm:px-6 sm:text-base"
                    />

                    <motion.textarea
                      custom={7}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      whileFocus={{ scale: 1.01 }}
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t("contact.message")}
                      className="w-full flex-1 resize-none rounded-2xl border border-gray-300 p-5 text-sm outline-none transition-all duration-300 focus:border-[#FD5C58] focus:ring-4 focus:ring-[#FD5C58]/10 sm:rounded-3xl sm:p-6 sm:text-base"
                    />

                    <motion.label
                      custom={8}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      className="flex items-start gap-2.5 text-xs leading-5 text-gray-600 sm:gap-3 sm:text-sm"
                    >
                      <input type="checkbox" className="mt-1 shrink-0 accent-[#FD5C58]" />
                      <span>{t("contact.privacy")}</span>
                    </motion.label>

                    {sendError && <p className="text-sm text-red-500">{sendError}</p>}

                    <motion.button
                      custom={9}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      whileHover={{ scale: 1.03, y: -2, boxShadow: "0 15px 35px rgba(253,92,88,.35)" }}
                      whileTap={{ scale: 0.95 }}
                      type="submit"
                      disabled={isSending}
                      className="w-full rounded-full bg-gradient-to-r from-[#FD5C58] to-[#FF7A59] px-6 py-3.5 text-sm font-semibold text-white transition-all disabled:opacity-60 sm:px-10 sm:py-4 sm:text-base"
                    >
                      {isSending ? "..." : t("contact.button")}
                    </motion.button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;