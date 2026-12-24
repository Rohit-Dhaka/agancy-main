"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ArrowRight, Mail, MapPin, Phone, Upload } from "lucide-react";

import CustomCheckbox from "@/components/common/CustomCheckbox";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const SUBMIT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
const MAX_FILE_MB = 10;
const ALLOWED_FILES = [".pdf", ".doc", ".docx", ".png", ".jpg", ".jpeg", ".zip"];

const SOURCES = [
  "LinkedIn",
  "Instagram",
  "Facebook",
  "Blog",
  "Referral",
  "Google Search",
  "Other",
];

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};

const inputClass =
  "w-full rounded-xl border border-default bg-canvas px-4 py-3 text-base text-foreground placeholder:text-muted transition focus:border-primary";

const labelClass = "mb-2 block text-sm font-semibold text-foreground";

type ContactFormProps = {
  email?: string;
  phone?: string;
  address?: string;
  services?: string[];
};

const readAsBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(new Error("Could not read the file."));
    reader.readAsDataURL(file);
  });

// The defaults are temporary until this data comes from the backend.
const ContactForm = ({
  email = "info@atmocode.com",
  phone = "+91 74040 37840",
  address = "India · Worldwide",
  services = ["Website", "Web Application", "UI/UX Design", "Other"],
}: ContactFormProps) => {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [source, setSource] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setError("");
    setFile(null);

    if (!selected) return;

    const extension = `.${selected.name.split(".").pop()?.toLowerCase()}`;

    if (!ALLOWED_FILES.includes(extension)) {
      setError("This file type is not supported.");
      e.target.value = "";
      return;
    }

    if (selected.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`File size must be ${MAX_FILE_MB} MB or less.`);
      e.target.value = "";
      return;
    }

    setFile(selected);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    setError("");
    setSuccess("");

    if (!values.name.trim() || !values.message.trim()) {
      setError("Please enter your name and message.");
      return;
    }

    setLoading(true);

    try {
      if (!SUBMIT_URL) throw new Error("Form endpoint is not configured.");

      const body = new URLSearchParams();
      Object.entries(values).forEach(([key, value]) =>
        body.append(key, value.trim())
      );
      body.append("findUs", source);

      if (file) {
        body.append("fileName", file.name);
        body.append("fileType", file.type);
        body.append("fileData", await readAsBase64(file));
      }

      await fetch(SUBMIT_URL, { method: "POST", mode: "no-cors", body });

      form.reset();
      setValues(INITIAL_VALUES);
      setSource("");
      setFile(null);
      setSuccess("Thank you! Your enquiry has been sent.");
    } catch (err) {
      console.error("Form submission error:", err);
      setError("Something went wrong. Please email us instead.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-form" className="scroll-mt-24 bg-surface">
      <Container className="grid items-start gap-6 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-8">
        {/* Left: form */}
        <div className="rounded-3xl border border-default bg-canvas p-5 sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Tell us about your project
          </h2>
          <p className="mt-3 text-muted">Fields marked * are required.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Name *
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  title="Enter a 10-digit phone number"
                  required
                  value={values.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="company" className={labelClass}>
                  Company (optional)
                </label>
                <input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  value={values.company}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="service" className={labelClass}>
                Project type *
              </label>
              <select
                id="service"
                name="service"
                required
                value={values.service}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Choose...</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Tell us about your idea"
                value={values.message}
                onChange={handleChange}
                className={`${inputClass} min-h-36 resize-y`}
              />
            </div>

            <div>
              <span className={labelClass}>Project brief (optional)</span>
              <label
                htmlFor="file-upload"
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-default px-4 py-4 text-muted transition hover:border-primary focus-within:ring-2 focus-within:ring-primary"
              >
                <Upload size={20} aria-hidden="true" className="shrink-0" />
                <span className="truncate">
                  {file ? file.name : `Upload a file (max ${MAX_FILE_MB} MB)`}
                </span>
                <input
                  id="file-upload"
                  type="file"
                  accept={ALLOWED_FILES.join(",")}
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <fieldset>
              <legend className={labelClass}>How did you find us?</legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SOURCES.map((item) => (
                  <CustomCheckbox
                    key={item}
                    name="source"
                    label={item}
                    checked={source === item}
                    onChange={() =>
                      setSource((prev) => (prev === item ? "" : item))
                    }
                  />
                ))}
              </div>
            </fieldset>

            {error && (
              <p role="alert" className="text-sm text-danger">
                {error}
              </p>
            )}
            {success && (
              <p role="status" className="text-sm text-success">
                {success}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full cursor-pointer"
            >
              {loading ? "Sending..." : "Start My Project"}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </form>
        </div>

        {/* Right: stays in view while the form scrolls */}
        <aside className="rounded-3xl bg-foreground p-6 text-canvas sm:p-10 lg:sticky lg:top-24">
          <h2 className="text-2xl font-bold">Contact details</h2>
          <p className="mt-4 text-canvas/70">
            Prefer to reach us directly? Here&apos;s everything.
          </p>

          <ul className="mt-6 space-y-4 border-t border-canvas/10 pt-6">
            <li className="flex items-center gap-4">
              <Phone size={20} aria-hidden="true" className="shrink-0 text-primary" />
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="underline">
                {phone}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <Mail size={20} aria-hidden="true" className="shrink-0 text-primary" />
              <a href={`mailto:${email}`} className="min-w-0 break-all underline">
                {email}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <MapPin size={20} aria-hidden="true" className="shrink-0 text-primary" />
              <span>{address}</span>
            </li>
          </ul>
        </aside>
      </Container>
    </section>
  );
};

export default ContactForm;