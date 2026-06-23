"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin, ArrowUpRight, Send, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import RevealText from "@/components/ui/RevealText";

const schema = z.object({
  name: z.string().min(2, "Tell us your name"),
  email: z.string().email("Valid email please"),
  company: z.string().optional(),
  budget: z.string().min(1, "Pick a budget"),
  service: z.string().min(1, "Pick a service"),
  message: z.string().min(10, "A few more words helps us prepare"),
});
type FormData = z.infer<typeof schema>;

const budgets = ["< $10k", "$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k +"];
const services = ["Branding", "Web Design", "Web Development", "Motion", "Social Media", "Interior"];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, setValue } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { budget: "", service: "" } });
  const budget = watch("budget"); const service = watch("service");

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log("Submission", data);
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-32 noise">
      <div className="container">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-7">
            <p className="font-mono text-xs text-elay-cyan tracking-[0.3em]">▸ 05 — CONTACT</p>
            <h2 className="mt-4 font-display text-6xl md:text-[9rem] leading-[0.85]">
              <RevealText>Let&apos;s build</RevealText>
              <span className="block italic text-gradient"><RevealText delay={0.15}>something rare.</RevealText></span>
            </h2>
          </div>
          <div className="md:col-span-5 self-end">
            <p className="text-white/60">Tell us about your project. We respond within one business day with a tailored plan and team match.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6">
          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="md:col-span-7 glass-strong rounded-3xl p-6 md:p-10">
            {sent ? (
              <div className="text-center py-16">
                <div className="h-16 w-16 rounded-full bg-elay-green/20 grid place-items-center mx-auto"><Check className="h-7 w-7 text-elay-green" /></div>
                <h3 className="mt-6 font-display text-4xl">Message received.</h3>
                <p className="text-white/60 mt-2">We&apos;ll be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Name" error={errors.name?.message}><input {...register("name")} placeholder="Full name" className="input" /></Field>
                  <Field label="Email" error={errors.email?.message}><input {...register("email")} placeholder="you@brand.com" className="input" /></Field>
                </div>
                <Field label="Company (optional)"><input {...register("company")} placeholder="Brand or company" className="input" /></Field>

                <Field label="Service" error={errors.service?.message}>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <button key={s} type="button" onClick={() => setValue("service", s, { shouldValidate: true })}
                        className={`px-4 py-2 rounded-full text-xs border transition ${service === s ? "bg-white text-ink border-white" : "border-white/15 text-white/70 hover:bg-white/5"}`}>{s}</button>
                    ))}
                  </div>
                </Field>

                <Field label="Budget" error={errors.budget?.message}>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button key={b} type="button" onClick={() => setValue("budget", b, { shouldValidate: true })}
                        className={`px-4 py-2 rounded-full text-xs border transition ${budget === b ? "bg-white text-ink border-white" : "border-white/15 text-white/70 hover:bg-white/5"}`}>{b}</button>
                    ))}
                  </div>
                </Field>

                <Field label="Project brief" error={errors.message?.message}>
                  <textarea {...register("message")} rows={5} placeholder="Goals, timeline, references…" className="input resize-none" />
                </Field>

                <Button type="submit" variant="gradient" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Sending…" : <>Send brief <Send className="h-4 w-4" /></>}
                </Button>
                <p className="text-xs text-white/40">By submitting, you agree to our reply with relevant ideas and a proposal.</p>
              </form>
            )}
          </motion.div>

          {/* Side */}
          <div className="md:col-span-5 space-y-4">
            <ContactCard icon={Phone} label="Call us" lines={[
              { txt: "+212 626 900 460", href: "tel:+212626900460" },
              { txt: "+212 708 014 480", href: "tel:+212708014480" },
            ]} />
            <ContactCard icon={MessageCircle} label="WhatsApp" accent="bg-elay-green/20 text-elay-green" lines={[
              { txt: "+212 626 900 460", href: "https://wa.me/212626900460" },
              { txt: "+212 708 014 480", href: "https://wa.me/212708014480" },
            ]} />
            <ContactCard icon={Mail} label="Email" lines={[
              { txt: "hello@elaydigital.com", href: "mailto:hello@elaydigital.com" },
              { txt: "work@elaydigital.com", href: "mailto:work@elaydigital.com" },
            ]} />

            {/* Map */}
            <div className="rounded-3xl glass-strong overflow-hidden">
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white/5 grid place-items-center"><MapPin className="h-4 w-4 text-elay-yellow" /></div>
                  <div>
                    <p className="text-xs text-white/50">Studio</p>
                    <p className="font-medium">Casablanca · Morocco</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/40" />
              </div>
              <iframe
                title="Elay Casablanca map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-7.65%2C33.55%2C-7.55%2C33.62&layer=mapnik"
                className="w-full h-56 grayscale contrast-125 brightness-50 hue-rotate-180"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .input { width: 100%; height: 48px; padding: 0 16px; border-radius: 14px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); color: white; font-size: 14px; outline: none; transition: border-color .25s; }
        .input:focus { border-color: rgba(61,214,229,.6); }
        textarea.input { height: auto; padding: 14px 16px; }
      `}</style>
    </section>
  );
}

function Field({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2">{label}</span>
      {children}
      {error && <span className="block mt-1.5 text-xs text-elay-pink">{error}</span>}
    </label>
  );
}

function ContactCard({ icon: Icon, label, lines, accent }: { icon: React.ElementType; label: string; lines: { txt: string; href: string }[]; accent?: string }) {
  return (
    <div className="glass rounded-2xl p-5 flex items-start gap-4">
      <div className={`h-11 w-11 rounded-xl grid place-items-center ${accent ?? "bg-white/5 text-elay-yellow"}`}><Icon className="h-4 w-4" /></div>
      <div className="flex-1">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">{label}</p>
        <div className="mt-1 space-y-0.5">
          {lines.map((l) => <a key={l.txt} href={l.href} className="block font-medium hover:text-elay-cyan transition">{l.txt}</a>)}
        </div>
      </div>
    </div>
  );
}
