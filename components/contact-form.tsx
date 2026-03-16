"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";

interface FormState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

interface FloatingInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const FloatingInput = React.forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const [hasValue, setHasValue] = React.useState(false);

    return (
      <div className="relative">
        <input
          ref={ref}
          id={id}
          className={cn(
            "peer w-full rounded-lg border bg-background px-4 pb-2 pt-6 text-base outline-none transition-all duration-200",
            "border-input focus:border-primary focus:ring-2 focus:ring-primary/20",
            "placeholder-transparent",
            error && "border-destructive focus:border-destructive focus:ring-destructive/20",
            className
          )}
          placeholder={label}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            setHasValue(e.target.value !== "");
          }}
          onChange={(e) => setHasValue(e.target.value !== "")}
          {...props}
        />
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-4 text-muted-foreground transition-all duration-200",
            "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base",
            "peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-primary",
            (isFocused || hasValue) && "top-2 -translate-y-0 text-xs",
            !isFocused && hasValue && "text-muted-foreground",
            error && "peer-focus:text-destructive"
          )}
        >
          {label}
        </label>
        {error && (
          <p className="mt-1.5 text-xs text-destructive">{error}</p>
        )}
      </div>
    );
  }
);
FloatingInput.displayName = "FloatingInput";

interface FloatingTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const FloatingTextarea = React.forwardRef<HTMLTextAreaElement, FloatingTextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const [hasValue, setHasValue] = React.useState(false);

    return (
      <div className="relative">
        <textarea
          ref={ref}
          id={id}
          className={cn(
            "peer w-full rounded-lg border bg-background px-4 pb-3 pt-6 text-base outline-none transition-all duration-200 resize-none",
            "border-input focus:border-primary focus:ring-2 focus:ring-primary/20",
            "placeholder-transparent min-h-[140px]",
            error && "border-destructive focus:border-destructive focus:ring-destructive/20",
            className
          )}
          placeholder={label}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            setHasValue(e.target.value !== "");
          }}
          onChange={(e) => setHasValue(e.target.value !== "")}
          {...props}
        />
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-4 text-muted-foreground transition-all duration-200",
            "peer-placeholder-shown:top-4 peer-placeholder-shown:text-base",
            "peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary",
            (isFocused || hasValue) && "top-2 text-xs",
            !isFocused && hasValue && "text-muted-foreground",
            error && "peer-focus:text-destructive"
          )}
        >
          {label}
        </label>
        {error && (
          <p className="mt-1.5 text-xs text-destructive">{error}</p>
        )}
      </div>
    );
  }
);
FloatingTextarea.displayName = "FloatingTextarea";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [formState, setFormState] = React.useState<FormState>({
    status: "idle",
    message: "",
  });
  const [errors, setErrors] = React.useState<FormErrors>({});
  const formRef = React.useRef<HTMLFormElement>(null);

  const validateForm = (formData: FormData): FormErrors => {
    const newErrors: FormErrors = {};
    
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    if (!name || name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!subject || subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters";
    }

    if (!message || message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setFormState({ status: "loading", message: "" });

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Simulate success (in real app, this would be an API call)
      setFormState({
        status: "success",
        message: "Thank you for your message! We'll get back to you soon.",
      });
      formRef.current?.reset();
    } catch {
      setFormState({
        status: "error",
        message: "Something went wrong. Please try again later.",
      });
    }
  };

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Get in Touch
        </h2>
        <p className="mt-2 text-muted-foreground">
          Have a question or want to work together? Drop us a message.
        </p>
      </div>

      {formState.status === "success" && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/50">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <p className="font-medium text-emerald-800 dark:text-emerald-200">
              Message sent successfully!
            </p>
            <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">
              {formState.message}
            </p>
          </div>
        </div>
      )}

      {formState.status === "error" && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4">
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
          <div>
            <p className="font-medium text-destructive">
              Failed to send message
            </p>
            <p className="mt-1 text-sm text-destructive/80">
              {formState.message}
            </p>
          </div>
        </div>
      )}

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-5"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FloatingInput
            id="name"
            name="name"
            label="Your Name"
            autoComplete="name"
            error={errors.name}
            onChange={() => clearFieldError("name")}
            disabled={formState.status === "loading"}
          />
          <FloatingInput
            id="email"
            name="email"
            type="email"
            label="Email Address"
            autoComplete="email"
            error={errors.email}
            onChange={() => clearFieldError("email")}
            disabled={formState.status === "loading"}
          />
        </div>

        <FloatingInput
          id="subject"
          name="subject"
          label="Subject"
          error={errors.subject}
          onChange={() => clearFieldError("subject")}
          disabled={formState.status === "loading"}
        />

        <FloatingTextarea
          id="message"
          name="message"
          label="Your Message"
          error={errors.message}
          onChange={() => clearFieldError("message")}
          disabled={formState.status === "loading"}
        />

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={formState.status === "loading"}
        >
          {formState.status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="size-4" />
              Send Message
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        By submitting this form, you agree to our{" "}
        <a href="#" className="underline underline-offset-2 hover:text-foreground">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
