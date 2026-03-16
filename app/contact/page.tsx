import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with us. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="w-full max-w-xl">
        <div className="rounded-2xl border border-border/50 bg-card p-8 shadow-lg shadow-black/5 dark:shadow-black/20 sm:p-10">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
