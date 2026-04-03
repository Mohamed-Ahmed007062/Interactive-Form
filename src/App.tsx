import { useMemo, useState } from "react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

type TouchedState = Record<keyof FormValues, boolean>;
type FocusState = Record<keyof FormValues, boolean>;
type ErrorState = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  password: "",
};

const initialTouched: TouchedState = {
  name: false,
  email: false,
  phone: false,
  password: false,
};

const initialFocus: FocusState = {
  name: false,
  email: false,
  phone: false,
  password: false,
};

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 10);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function validateName(name: string) {
  const trimmed = name.trim();

  if (!trimmed) return "Name is required.";
  if (trimmed.length < 2) return "Name must be at least 2 characters long.";
  if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) return "Use letters, spaces, apostrophes, or hyphens only.";
  return "";
}

function validateEmail(email: string) {
  const trimmed = email.trim();

  if (!trimmed) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "Enter a valid email address.";
  return "";
}

function validatePhone(phone: string) {
  const digits = phone.replace(/\D/g, "");

  if (!digits) return "Phone number is required.";
  if (digits.length !== 10) return "Phone number must contain 10 digits.";
  return "";
}

function validatePassword(password: string) {
  if (!password) return "Password is required.";
  if (password.length < 8) return "Password must be at least 8 characters long.";
  if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter.";
  if (!/[a-z]/.test(password)) return "Include at least one lowercase letter.";
  if (!/\d/.test(password)) return "Include at least one number.";
  return "";
}

function getPasswordStrength(password: string) {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (!password) {
    return {
      label: "No password entered",
      color: "bg-slate-200",
      width: "w-0",
      textColor: "text-slate-500",
    };
  }

  if (score <= 2) {
    return {
      label: "Weak password",
      color: "bg-rose-500",
      width: "w-1/3",
      textColor: "text-rose-600",
    };
  }

  if (score <= 4) {
    return {
      label: "Moderate password",
      color: "bg-amber-500",
      width: "w-2/3",
      textColor: "text-amber-600",
    };
  }

  return {
    label: "Strong password",
    color: "bg-emerald-500",
    width: "w-full",
    textColor: "text-emerald-600",
  };
}

export default function App() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedState>(initialTouched);
  const [focus, setFocus] = useState<FocusState>(initialFocus);
  const [submitted, setSubmitted] = useState(false);

  const errors: ErrorState = useMemo(
    () => ({
      name: validateName(values.name),
      email: validateEmail(values.email),
      phone: validatePhone(values.phone),
      password: validatePassword(values.password),
    }),
    [values]
  );

  const isValid = Object.values(errors).every((error) => !error);
  const passwordStrength = getPasswordStrength(values.password);

  const shouldShowError = (field: keyof FormValues) => touched[field] && !!errors[field];

  const handleFocus = (field: keyof FormValues) => {
    setFocus((current) => ({ ...current, [field]: true }));
  };

  const handleBlur = (field: keyof FormValues) => {
    setFocus((current) => ({ ...current, [field]: false }));
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setSubmitted(false);
    setValues((current) => ({
      ...current,
      [field]: field === "phone" ? formatPhone(value) : value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
    });

    if (!isValid) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setValues(initialValues);
    setTouched(initialTouched);
    setFocus(initialFocus);
  };

  const inputClassName = (field: keyof FormValues) => {
    const base =
      "w-full rounded-2xl border bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition duration-200 placeholder:text-slate-400";

    if (shouldShowError(field)) {
      return `${base} border-rose-300 ring-4 ring-rose-100`;
    }

    if (focus[field]) {
      return `${base} border-indigo-400 ring-4 ring-indigo-100`;
    }

    if (touched[field] && !errors[field]) {
      return `${base} border-emerald-300 ring-4 ring-emerald-100`;
    }

    return `${base} border-slate-200 hover:border-slate-300`;
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.14),_transparent_35%),linear-gradient(135deg,#f8fafc,#eef2ff_45%,#f8fafc)] px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex flex-col justify-center rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur xl:p-10">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-500" />
            Live validation experience
          </div>

          <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Create your account with instant, friendly feedback.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            This interactive form checks every field in real time, highlights issues on blur,
            and confirms success immediately after a valid submission—without any page reload.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Real-time checks",
                text: "Required fields, formats, and strength indicators update as you type.",
              },
              {
                title: "Better focus states",
                text: "Clear active and completed states improve confidence and usability.",
              },
              {
                title: "Clean submission",
                text: "Successful entries trigger a polished confirmation message instantly.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm"
              >
                <h2 className="text-sm font-semibold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] sm:p-8">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-600">
                Registration form
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Your details</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Fill out each field. Errors appear inline as soon as interaction begins.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-100 px-4 py-3 text-right">
              <div className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Status
              </div>
              <div className={`mt-1 text-sm font-semibold ${isValid ? "text-emerald-600" : "text-amber-600"}`}>
                {isValid ? "Ready to submit" : "Needs attention"}
              </div>
            </div>
          </div>

          {submitted && (
            <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-800 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
                  ✓
                </div>
                <div>
                  <p className="font-semibold">Form submitted successfully.</p>
                  <p className="mt-1 text-emerald-700">
                    Your information passed validation and has been recorded.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form className="space-y-5" noValidate onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={values.name}
                onChange={(event) => handleChange("name", event.target.value)}
                onFocus={() => handleFocus("name")}
                onBlur={() => handleBlur("name")}
                placeholder="e.g. Jordan Smith"
                className={inputClassName("name")}
                aria-invalid={shouldShowError("name")}
                aria-describedby="name-help name-error"
              />
              <div className="mt-2 flex min-h-6 items-start justify-between gap-3 text-xs">
                <p id="name-help" className="text-slate-500">
                  Enter your first and last name.
                </p>
                {shouldShowError("name") ? (
                  <p id="name-error" className="font-medium text-rose-600">
                    {errors.name}
                  </p>
                ) : touched.name && !errors.name ? (
                  <p className="font-medium text-emerald-600">Looks good.</p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={values.email}
                onChange={(event) => handleChange("email", event.target.value)}
                onFocus={() => handleFocus("email")}
                onBlur={() => handleBlur("email")}
                placeholder="name@example.com"
                className={inputClassName("email")}
                aria-invalid={shouldShowError("email")}
                aria-describedby="email-help email-error"
              />
              <div className="mt-2 flex min-h-6 items-start justify-between gap-3 text-xs">
                <p id="email-help" className="text-slate-500">
                  We will only use this for account-related communication.
                </p>
                {shouldShowError("email") ? (
                  <p id="email-error" className="font-medium text-rose-600">
                    {errors.email}
                  </p>
                ) : touched.email && !errors.email ? (
                  <p className="font-medium text-emerald-600">Email format is valid.</p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">
                Phone number
              </label>
              <input
                id="phone"
                type="tel"
                value={values.phone}
                onChange={(event) => handleChange("phone", event.target.value)}
                onFocus={() => handleFocus("phone")}
                onBlur={() => handleBlur("phone")}
                placeholder="(555) 123-4567"
                className={inputClassName("phone")}
                aria-invalid={shouldShowError("phone")}
                aria-describedby="phone-help phone-error"
              />
              <div className="mt-2 flex min-h-6 items-start justify-between gap-3 text-xs">
                <p id="phone-help" className="text-slate-500">
                  Numbers are formatted automatically as you type.
                </p>
                {shouldShowError("phone") ? (
                  <p id="phone-error" className="font-medium text-rose-600">
                    {errors.phone}
                  </p>
                ) : touched.phone && !errors.phone ? (
                  <p className="font-medium text-emerald-600">Phone number is complete.</p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={values.password}
                onChange={(event) => handleChange("password", event.target.value)}
                onFocus={() => handleFocus("password")}
                onBlur={() => handleBlur("password")}
                placeholder="Create a secure password"
                className={inputClassName("password")}
                aria-invalid={shouldShowError("password")}
                aria-describedby="password-help password-error"
              />
              <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <p id="password-help" className="text-slate-500">
                    Use 8+ characters with uppercase, lowercase, and a number.
                  </p>
                  <p className={`font-semibold ${passwordStrength.textColor}`}>{passwordStrength.label}</p>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div className={`h-full ${passwordStrength.width} ${passwordStrength.color} transition-all duration-300`} />
                </div>
              </div>
              <div className="mt-2 flex min-h-6 items-start justify-end gap-3 text-xs">
                {shouldShowError("password") ? (
                  <p id="password-error" className="font-medium text-rose-600">
                    {errors.password}
                  </p>
                ) : touched.password && !errors.password ? (
                  <p className="font-medium text-emerald-600">Strong enough to continue.</p>
                ) : null}
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              Submit form
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
