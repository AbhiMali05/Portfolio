import { useState } from "react";
import { motion } from "framer-motion";
import { RiGithubFill, RiLinkedinBoxFill, RiMailLine, RiMapPin2Line, RiSendPlaneLine } from "react-icons/ri";
import SectionHeading from "./SectionHeading";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [sending, setSending] = useState(false);
  const formId = import.meta.env.VITE_FORMSPREE_FORM_ID;
  const emailAddress = "maliabhi000@gmail.com";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formId) {
      const subject = encodeURIComponent(formData.subject || "Portfolio inquiry");
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );

      window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
      setStatus({
        type: "success",
        message: "Your mail app has been opened so the message can be sent directly to maliabhi000@gmail.com.",
      });
      return;
    }

    setSending(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setFormData(initialForm);
      setStatus({ type: "success", message: "Message sent successfully. I'll get back to you soon." });
    } catch (error) {
      setStatus({ type: "error", message: "Something went wrong while sending the message. Please try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something useful."
          description="The form is ready for Formspree, and it also falls back to your mail app so inquiries can still reach maliabhi000@gmail.com."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.45 }}
            className="glass-panel p-7 sm:p-8"
          >
            <h3 className="font-display text-3xl font-bold text-white">Let's Build Something Useful</h3>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Open to product-focused engineering work across APIs, full-stack systems, mobile delivery, and cloud deployment.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                { icon: RiMailLine, label: "Email", value: "maliabhi000@gmail.com", href: "mailto:maliabhi000@gmail.com" },
                { icon: RiLinkedinBoxFill, label: "LinkedIn", value: "Abhishek Mali", href: "https://www.linkedin.com/in/abhishek-mali05/" },
                { icon: RiGithubFill, label: "GitHub", value: "AbhiMali05", href: "https://github.com/AbhiMali05" },
                { icon: RiMapPin2Line, label: "Location", value: "Mumbai, Maharashtra, India" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-cyan">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                          className="focus-ring mt-1 inline-flex text-base font-medium text-slate-100 transition hover:text-cyan"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-base text-slate-100">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            onSubmit={handleSubmit}
            className="glass-panel p-7 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <FloatingField label="Name" name="name" value={formData.name} onChange={handleChange} />
              <FloatingField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
            </div>

            <div className="mt-5">
              <FloatingField label="Subject" name="subject" value={formData.subject} onChange={handleChange} />
            </div>

            <div className="mt-5">
              <FloatingField
                label="Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                as="textarea"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan via-blue to-violet px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              <RiSendPlaneLine />
              {sending ? "Sending..." : "Send Message"}
            </button>

            {status.type !== "idle" ? (
              <p
                className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                    : "border-rose-400/30 bg-rose-400/10 text-rose-200"
                }`}
              >
                {status.message}
              </p>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function FloatingField({ label, name, value, onChange, type = "text", as = "input" }) {
  const sharedProps = {
    id: name,
    name,
    value,
    onChange,
    required: true,
    className:
      "peer focus-ring w-full rounded-[24px] border border-white/10 bg-white/[0.03] px-4 pb-3 pt-7 text-sm text-white placeholder-transparent transition focus:border-cyan/40",
    placeholder: label,
  };

  return (
    <label className="relative block">
      {as === "textarea" ? (
        <textarea {...sharedProps} rows={6} />
      ) : (
        <input {...sharedProps} type={type} />
      )}
      <span className="pointer-events-none absolute left-4 top-4 text-xs uppercase tracking-[0.22em] text-slate-400 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:tracking-normal peer-focus:top-4 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.22em] peer-focus:text-cyan">
        {label}
      </span>
    </label>
  );
}

export default Contact;
