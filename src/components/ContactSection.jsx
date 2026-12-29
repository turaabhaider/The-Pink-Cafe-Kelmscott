import React, { useState } from "react";
import { Mail, ExternalLink, Send, AlertCircle } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  enquiryType: "General",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [draftOpened, setDraftOpened] = useState(false);

  const onChange = (e) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const selectEnquiry = (type) => {
    setForm((prev) => ({ ...prev, enquiryType: type }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(
      `${form.enquiryType} Enquiry — The Pink Cafe Kelmscott`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nEnquiry Type: ${form.enquiryType}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:thepinkcafe@hotmail.com?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-pinkbrand-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pinkbrand-deep">
            Contact
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-cocoa">
            Come Visit The Pink Cafe Kelmscott.
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-pinkbrand/45 p-7 sm:p-8 space-y-5 shadow-sm">
            <div>
              <h3 className="font-serif text-2xl font-bold text-cocoa">
                The Pink Cafe Kelmscott
              </h3>
              <p className="text-sm text-cocoa/75 mt-1 break-all">
                thepinkcafe@hotmail.com
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:thepinkcafe@hotmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cocoa text-cream text-sm font-semibold hover:bg-pinkbrand-deep transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Us
              </a>

              <a
                href="#contact-form"
                onClick={() => selectEnquiry("Catering")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pinkbrand-soft text-cocoa border border-pinkbrand/50 text-sm font-semibold hover:bg-pinkbrand-blush transition-colors"
              >
                Catering Enquiry
              </a>

              <a
                href="https://www.facebook.com/thepinkcafekelmscott/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-cocoa border border-pinkbrand/50 text-sm font-semibold hover:bg-pinkbrand-soft transition-colors"
              >
                Facebook
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://www.instagram.com/thepinkcafekelmscott/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-cocoa border border-pinkbrand/50 text-sm font-semibold hover:bg-pinkbrand-soft transition-colors"
              >
                Instagram
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div
            id="contact-form"
            className="lg:col-span-7 rounded-3xl bg-white border border-pinkbrand/45 p-7 sm:p-10 shadow-sm"
          >
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-cocoa mb-1.5">
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-pinkbrand/40 text-sm focus:outline-none focus:ring-2 focus:ring-pinkbrand"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-cocoa mb-1.5">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-pinkbrand/40 text-sm focus:outline-none focus:ring-2 focus:ring-pinkbrand"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-cocoa mb-1.5">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-pinkbrand/40 text-sm focus:outline-none focus:ring-2 focus:ring-pinkbrand"
                  />
                </div>
                <div>
                  <label htmlFor="enquiryType" className="block text-sm font-semibold text-cocoa mb-1.5">
                    Enquiry Type
                  </label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    value={form.enquiryType}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-pinkbrand/40 text-sm focus:outline-none focus:ring-2 focus:ring-pinkbrand"
                  >
                    <option value="General">General</option>
                    <option value="Menu">Menu</option>
                    <option value="Catering">Catering</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-cocoa mb-1.5">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-xl bg-cream border border-pinkbrand/40 text-sm focus:outline-none focus:ring-2 focus:ring-pinkbrand resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cocoa text-cream font-semibold text-sm hover:bg-pinkbrand-deep transition-colors"
              >
                <Send className="w-4 h-4" />
                Send Enquiry
              </button>

              {draftOpened && (
                <p className="text-xs text-cocoa bg-pinkbrand-soft border border-pinkbrand/40 rounded-xl p-3.5 text-center">
                  No backend form endpoint is connected yet, so your email app
                  should open with a pre-filled draft to
                  thepinkcafe@hotmail.com.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}