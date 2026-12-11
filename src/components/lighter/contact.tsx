"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark, EASE, FadeUp, Icon, Roll } from "./ui";

/**
 * Contact page body. Posts to /api/contact/ with the same fields the old
 * form sent (name, email, message, budget, needs, rendered-at, file,
 * company-website honeypot), so the API route and emails are unchanged.
 */

const NEEDS = ["SEO", "Technical SEO", "AEO", "GEO", "Google Ads", "Meta Ads", "Web Design", "White-label partnership", "Not sure yet"];
const BUDGETS = ["Under $1,500", "$1,500–$3,500", "$3,500+"];
const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
];
const MAX_FILE_BYTES = 10 * 1024 * 1024;

type Errors = Partial<Record<"name" | "email" | "message" | "budget" | "file", string>>;

function Label({ htmlFor, children, optional }: { htmlFor?: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
      {children}
      {optional && <span className="ml-1.5 font-normal text-[var(--lh-muted)]">(optional)</span>}
    </label>
  );
}

function Err({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-[13px] text-[#c02f2f]">
      {msg}
    </p>
  );
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [budget, setBudget] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [renderedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  function validate(): Errors {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address.";
    if (message.trim().length < 20) e.message = "Tell us a little more — at least 20 characters.";
    if (!budget) e.budget = "Select a monthly budget.";
    return e;
  }

  function pickFile(f?: File) {
    if (!f) return;
    if (f.size > MAX_FILE_BYTES) return setErrors((p) => ({ ...p, file: "File is larger than 10MB." }));
    if (!ALLOWED_FILE_TYPES.includes(f.type)) return setErrors((p) => ({ ...p, file: "Use a PDF, DOC, PNG or JPG file." }));
    setErrors((p) => ({ ...p, file: undefined }));
    setFile(f);
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (honeypot) return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("submitting");
    setServerError("");
    const fd = new FormData();
    fd.append("name", name);
    fd.append("email", email);
    fd.append("message", website.trim() ? `Website: ${website.trim()}\n\n${message}` : message);
    fd.append("budget", budget ?? "");
    fd.append("needs", JSON.stringify(needs));
    fd.append("rendered-at", String(renderedAt));
    if (file) fd.append("file", file);

    try {
      const res = await fetch("/api/contact/", { method: "POST", body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(data.message ?? "Something went wrong. Please email us directly instead.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerError("Something went wrong. Please email us directly instead.");
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex min-h-[520px] flex-col items-center justify-center text-center"
        >
          <span className="lh-gradient grid h-16 w-16 place-items-center rounded-full text-white">
            <Icon name="check" className="h-7 w-7" />
          </span>
          <h2 className="mt-6 text-3xl tracking-[-0.03em]">Thanks — your message is in</h2>
          <p className="mt-3 max-w-sm text-[var(--lh-muted)]">
            We&apos;ve emailed you a confirmation and will reply within one business day. Urgent? Just reply to that email.
          </p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate className="relative flex flex-col gap-6" exit={{ opacity: 0 }}>
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="company-website">Leave this field blank</label>
            <input id="company-website" name="company-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="c-name">Full name</Label>
              <input id="c-name" className="lh-field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Jane Smith" aria-invalid={!!errors.name} aria-describedby="c-name-err" />
              <Err id="c-name-err" msg={errors.name} />
            </div>
            <div>
              <Label htmlFor="c-email">Work email</Label>
              <input id="c-email" type="email" className="lh-field" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="jane@company.com" aria-invalid={!!errors.email} aria-describedby="c-email-err" />
              <Err id="c-email-err" msg={errors.email} />
            </div>
          </div>

          <div>
            <Label htmlFor="c-site" optional>
              Website
            </Label>
            <input id="c-site" className="lh-field" value={website} onChange={(e) => setWebsite(e.target.value)} autoComplete="url" placeholder="https://yourcompany.com" />
          </div>

          <fieldset>
            <legend className="mb-2 block text-sm font-medium">
              What do you need help with? <span className="font-normal text-[var(--lh-muted)]">(pick any)</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {NEEDS.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={needs.includes(n)}
                  onClick={() => setNeeds((c) => (c.includes(n) ? c.filter((x) => x !== n) : [...c, n]))}
                  className="lh-chip"
                >
                  {n}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 block text-sm font-medium">Monthly budget</legend>
            <div className="flex flex-wrap gap-2" aria-describedby="c-budget-err">
              {BUDGETS.map((b) => (
                <button key={b} type="button" aria-pressed={budget === b} onClick={() => setBudget(b)} className="lh-chip">
                  {b}
                </button>
              ))}
            </div>
            <Err id="c-budget-err" msg={errors.budget} />
          </fieldset>

          <div>
            <Label htmlFor="c-msg">Tell us about your goals</Label>
            <textarea
              id="c-msg"
              rows={5}
              className="lh-field resize-y"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What you sell, who you sell to, and what you'd like more of: traffic, leads, sales or AI visibility."
              aria-invalid={!!errors.message}
              aria-describedby="c-msg-err"
            />
            <Err id="c-msg-err" msg={errors.message} />
          </div>

          <div>
            <Label optional>Attach a brief</Label>
            {file ? (
              <div className="flex items-center justify-between gap-3 rounded-[14px] bg-[var(--lh-bg)] px-4 py-3 text-sm">
                <span className="truncate">{file.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  className="shrink-0 text-[var(--lh-muted)] hover:text-[var(--lh-ink)]"
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  pickFile(e.dataTransfer.files?.[0]);
                }}
                className="w-full rounded-[14px] border border-dashed border-[rgba(11,11,16,0.18)] px-4 py-5 text-sm text-[var(--lh-muted)] transition-colors hover:border-[var(--lh-brand)] hover:text-[var(--lh-ink)]"
              >
                Drop a file or click to upload · PDF, DOC, PNG, JPG · max 10MB
              </button>
            )}
            <input ref={fileRef} type="file" className="hidden" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" onChange={(e) => pickFile(e.target.files?.[0])} />
            <Err id="c-file-err" msg={errors.file} />
          </div>

          {serverError && (
            <p role="alert" className="rounded-[14px] bg-[#fdecec] px-4 py-3 text-sm text-[#a12626]">
              {serverError}{" "}
              <a href="mailto:contact@boostwebdigital.com" className="underline">
                contact@boostwebdigital.com
              </a>
            </p>
          )}

          <button type="submit" disabled={status === "submitting"} className="lh-btn-dark self-start disabled:opacity-60">
            <Roll>{status === "submitting" ? "Sending…" : "Send message"}</Roll>
          </button>
          <p className="-mt-2 text-xs text-[var(--lh-muted)]">
            By sending this form you agree to our{" "}
            <a href="/privacy/" className="underline">
              Privacy Policy
            </a>
            .
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

const STEPS = [
  { t: "We read your message", b: "A real person reviews it. No sales script." },
  { t: "We reply within one business day", b: "With questions, or a time for a short call." },
  { t: "You get a free growth audit", b: "Where you're losing traffic, AI citations and leads, and how to fix it." },
];

export function ContactView() {
  return (
    <section className="mx-auto mt-4 grid max-w-[1200px] gap-4 lg:grid-cols-[1fr_1.5fr]">
      <FadeUp className="h-full">
        <div className="lh-gradient relative flex h-full flex-col overflow-hidden rounded-[32px] p-8 text-white sm:p-10">
          <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
          <BrandMark variant="inverse" className="relative h-12 w-12" />
          <h2 className="relative mt-8 text-[2rem] leading-[1.05] tracking-[-0.035em] sm:text-[2.5rem]">Talk directly to the people doing the work</h2>
          <ol className="relative mt-8 flex flex-col gap-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-4 rounded-2xl bg-white/15 p-4 backdrop-blur">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-sm font-medium text-[var(--lh-brand)]">{i + 1}</span>
                <div>
                  <p className="font-medium">{s.t}</p>
                  <p className="mt-0.5 text-sm text-white/75">{s.b}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="relative mt-auto flex flex-col gap-2 pt-10 text-sm">
            <a href="mailto:contact@boostwebdigital.com" className="lh-roll-host w-fit">
              <Roll>contact@boostwebdigital.com</Roll>
            </a>
            <a href="mailto:ritik@boostwebdigital.com" className="lh-roll-host w-fit text-white/80">
              <Roll>ritik@boostwebdigital.com</Roll>
            </a>
            <p className="text-white/70">Amritsar, India · working with brands worldwide</p>
          </div>
        </div>
      </FadeUp>
      <FadeUp delay={0.1} className="h-full">
        <div className="lh-card h-full p-6 sm:p-10">
          <p className="text-sm text-[var(--lh-muted)]">Project enquiry</p>
          <h2 className="mb-8 mt-2 text-[2rem] leading-[1.05] tracking-[-0.035em]">Tell us what you&apos;re working on</h2>
          <ContactForm />
        </div>
      </FadeUp>
    </section>
  );
}
