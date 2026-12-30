"use client";

import { useState } from "react";
import { Calendar, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";

export function AppointmentSection() {
  const { toast } = useStore();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    occasionType: "Bridal Trousseau",
    preferredMode: "Video Consultation",
    preferredDate: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setDoneMsg(null);
    try {
      const res = await apiRequest<{ message: string }>("/api/appointments", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setDoneMsg(res.message);
      setForm({ ...form, fullName: "", email: "", phone: "", preferredDate: "", notes: "" });
      toast("Consultation requested", "success");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Could not book consultation.", "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="appointment" className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--zari)]">
            <Sparkles className="h-3.5 w-3.5" />
            Private Atelier Service
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium text-[var(--ink)] sm:text-5xl">
            Bridal Styling &amp; Custom Blouse Fittings
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
            Book a 30-minute video drape session or boutique visit. Our senior stylist helps pair heirloom weaves, finalize blouse necklines, and record exact measurements.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 border border-[var(--border)] bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            <input required placeholder="Full Name *" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="h-11 border border-[var(--border)] px-3.5 text-sm" />
            <input required type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-11 border border-[var(--border)] px-3.5 text-sm" />
            <input required placeholder="WhatsApp / Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-11 border border-[var(--border)] px-3.5 text-sm" />
            <input required type="date" value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} className="h-11 border border-[var(--border)] px-3.5 text-sm" />
            <select value={form.occasionType} onChange={(e) => setForm({ ...form, occasionType: e.target.value })} className="h-11 border border-[var(--border)] px-3 text-sm">
              <option>Bridal Trousseau</option>
              <option>Sangeet &amp; Reception</option>
              <option>Festive Styling</option>
              <option>Custom Blouse Fitting</option>
            </select>
            <select value={form.preferredMode} onChange={(e) => setForm({ ...form, preferredMode: e.target.value })} className="h-11 border border-[var(--border)] px-3 text-sm">
              <option>Video Consultation</option>
              <option>Boutique Visit (Mumbai)</option>
              <option>Boutique Visit (Pune)</option>
            </select>
          </div>
          <textarea rows={2} placeholder="Share wedding date, color preferences, or weave notes..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full border border-[var(--border)] p-3 text-sm" />
          <button type="submit" disabled={submitting} className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[var(--ink)] py-3.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#fcf9f4] hover:bg-[var(--accent)]">
            <Calendar className="h-3.5 w-3.5" />
            {submitting ? "Requesting..." : "Request Private Consultation"}
          </button>
          {doneMsg && (
            <p className="border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 font-mono text-[11px] text-emerald-800">
              {doneMsg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
