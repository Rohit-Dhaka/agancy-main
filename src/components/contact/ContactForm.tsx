"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";

import Container from "@/components/ui/Container";

const SUBMIT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
const MAX_FILE_MB = 10;
const ALLOWED_FILES = [
  ".pdf",
  ".doc",
  ".docx",
  ".png",
  ".jpg",
  ".jpeg",
  ".zip",
];

const SOURCES = [
  "LinkedIn",
  "Instagram",
  "Facebook",
  "Blog",
  "Referral",
  "Other",
  "Google Search",
];

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
};

const FIELDS = [
  {
    name: "name",
    label: "Your Name",
    type: "text",
    autoComplete: "name",
    required: true,
    icon: User,
  },
  {
    name: "email",
    label: "Your Email",
    type: "email",
    autoComplete: "email",
    required: true,
    icon: Mail,
  },
  {
    name: "phone",
    label: "Your Phone Number",
    type: "tel",
    autoComplete: "tel-national",
    required: true,
    icon: Phone,
  },
  {
    name: "company",
    label: "Company Name (Optional)",
    type: "text",
    autoComplete: "organization",
    required: false,
    icon: Building2,
  },
] as const;

const inputClass =
  "w-full rounded-md border border-primary/15 bg-white py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-slate-400 outline-none ";

const headingClass =
  "mb-3 block font-heading text-base font-bold text-foreground";

const iconClass =
  "pointer-events-none absolute left-4 text-slate-500";

type CheckboxProps = {
  label: string;
  checked: boolean;
  onChange: () => void;
};

// Custom checkbox: the real input is hidden, but still works with the keyboard
const Checkbox = ({ label, checked, onChange }: CheckboxProps) => (
  <label className="group relative flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs text-foreground">
    <input
      type="checkbox"
      name="source"
      checked={checked}
      onChange={onChange}
      className="peer sr-only"
    />
    <span
      aria-hidden="true"
      className="grid size-4 place-items-center rounded border border-gray-300 bg-white text-transparent transition border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground"
    >
      <Check size={12} strokeWidth={3.5} />
    </span>
    {label}
  </label>
);

type ContactFormProps = {
  email?: string;
  phone?: string;
  address?: string;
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
}: ContactFormProps) => {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [source, setSource] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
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
        body.append(key, value.trim()),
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
    <section id="contact-form" className="scroll-mt-24 bg-white">
      <Container className="grid items-start gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        {/* Left: heading and form */}
        <div>
          <div className="mb-8 text-left">
            <h2 className="font-heading text-4xl font-bold leading-none tracking-tight text-foreground sm:text-6xl">
              Let&apos;s Create
              <span className="block">Something Great</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 sm:text-base">
              Tell us about your idea and we&apos;ll help you build it.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <fieldset>
              <legend className={headingClass}>
                Tell Us About Your Business
              </legend>
              <div className="grid gap-4 sm:grid-cols-2">
                {FIELDS.map(
                  ({
                    name,
                    label,
                    type,
                    autoComplete,
                    required,
                    icon: Icon,
                  }) => (
                    <div key={name} className="relative">
                      <label htmlFor={name} className="sr-only">
                        {label}
                      </label>
                      <input
                        id={name}
                        name={name}
                        type={type}
                        autoComplete={autoComplete}
                        required={required}
                        placeholder={label}
                        value={values[name]}
                        onChange={handleChange}
                        className={inputClass}
                        {...(name === "phone" && {
                          inputMode: "numeric" as const,
                          pattern: "[0-9]{10}",
                          maxLength: 10,
                          title: "Enter a 10-digit phone number",
                        })}
                      />
                      <Icon
                        size={16}
                        aria-hidden="true"
                        className={`${iconClass} top-1/2 -translate-y-1/2`}
                      />
                    </div>
                  ),
                )}
              </div>
            </fieldset>

            <div>
              <label htmlFor="message" className={headingClass}>
                Let&apos;s Talk About Your Project
              </label>
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Tell us about your project..."
                  value={values.message}
                  onChange={handleChange}
                  rows={3}
                  className={`${inputClass} block h-24 resize-none`}
                />
                <MessageCircle
                  size={16}
                  aria-hidden="true"
                  className={`${iconClass} top-4`}
                />
              </div>
            </div>

            <div>
              <span className={headingClass}>
                Project Brief{" "}
                <span className="font-normal text-slate-400">(optional)</span>
              </span>
              <div className="flex items-center gap-4">
                <label
                  htmlFor="file-upload"
                  className="flex shrink-0 cursor-pointer items-center gap-2 rounded-md border border-gray-200 px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary/5"
                >
                  <FileText size={16} aria-hidden="true" />
                  Upload File
                  <input
                    id="file-upload"
                    type="file"
                    accept={ALLOWED_FILES.join(",")}
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                <span className="min-w-0 truncate text-sm text-slate-500">
                  {file ? file.name : "No file selected"}
                </span>
              </div>
            </div>

            <fieldset>
              <legend className={headingClass}>How Did You Find Us?</legend>
              <div className="flex items-center justify-between gap-3 overflow-x-auto">
                {SOURCES.map((item) => (
                  <Checkbox
                    key={item}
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

            <div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-6 py-4 font-semibold text-primary-foreground transition hover:opacity-90 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Start My Project"}
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <p className="mt-3 text-center text-sm text-slate-500">
                Your information is secure and never shared.
              </p>
            </div>
          </form>
        </div>

        {/* Right: same content as before, with a gradient */}
        <aside className="rounded-3xl bg-foreground bg-gradient-to-br from-foreground via-foreground to-primary p-6 text-canvas sm:p-10 lg:sticky lg:top-24">
          <h2 className="text-2xl font-bold">Contact details</h2>
          <p className="mt-4 text-canvas/70">
            Prefer to reach us directly? Here&apos;s everything.
          </p>

          <ul className="mt-6 space-y-4 border-t border-canvas/10 pt-6">
            <li className="flex items-center gap-4">
              <Phone
                size={20}
                aria-hidden="true"
                className="shrink-0 text-primary"
              />
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="underline">
                {phone}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <Mail
                size={20}
                aria-hidden="true"
                className="shrink-0 text-primary"
              />
              <a
                href={`mailto:${email}`}
                className="min-w-0 break-all underline"
              >
                {email}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <MapPin
                size={20}
                aria-hidden="true"
                className="shrink-0 text-primary"
              />
              <span>{address}</span>
            </li>
          </ul>
        </aside>
      </Container>
    </section>
  );
};

export default ContactForm;