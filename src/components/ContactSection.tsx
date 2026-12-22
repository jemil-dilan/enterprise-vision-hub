import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { useLanguage, t } from "@/context/LanguageContext";
import { translations } from "@/i18n/translations";
import SocialLinks from "@/components/SocialLinks";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const { lang } = useLanguage();
  const c = translations.contact;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-secondary font-semibold text-sm uppercase tracking-[0.15em] mb-2">{t(c.tagline, lang)}</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">{t(c.title, lang)}</h2>
          <div className="w-16 h-1 gradient-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="space-y-8">
            <p className="text-muted-foreground leading-relaxed">{t(c.intro, lang)}</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md gradient-primary flex items-center justify-center shrink-0"><Mail size={18} className="text-primary-foreground" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">{t(c.email, lang)}</p>
                  <p className="text-foreground font-medium">secretariat@dc-agro.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md gradient-primary flex items-center justify-center shrink-0"><Phone size={18} className="text-primary-foreground" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">{t(c.phone, lang)}</p>
                  <p className="text-foreground font-medium">+237 650 00 11 96</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md gradient-primary flex items-center justify-center shrink-0"><MapPin size={18} className="text-primary-foreground" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">{t(c.address, lang)}</p>
                  <p className="text-foreground font-medium">Douala, Akwa — MTN Commercial, face Restaurant « La petite villageoise »</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-3">{t(c.followUs, lang)}</p>
              <SocialLinks />
            </div>
          </motion.div>

          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }} className="bg-card rounded-lg p-8 shadow-card space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">{t(c.fullName, lang)}</label>
              <input type="text" required className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={t(c.namePlaceholder, lang)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">{t(c.email, lang)}</label>
              <input type="email" required className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="votre@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">{t(c.message, lang)}</label>
              <textarea rows={4} required className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder={t(c.messagePlaceholder, lang)} />
            </div>
            <button type="submit" className="w-full gradient-primary text-primary-foreground py-3 rounded-md font-heading font-bold text-sm hover:opacity-90 transition-opacity">
              {submitted ? t(c.sent, lang) : t(c.send, lang)}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
