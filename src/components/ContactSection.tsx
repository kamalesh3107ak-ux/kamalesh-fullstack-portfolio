import { Mail, MessageCircle, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';

interface ContactMethod {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
}

const CONTACT_METHODS: ContactMethod[] = [
  {
    icon: Mail,
    label: 'Email',
    value: 'kamalesh3107ak@gmail.com',
    href: 'mailto:kamalesh3107ak@gmail.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 76049 68002',
    // wa.me requires digits only — no +, no spaces, no hyphens
    href: 'https://wa.me/917604968002',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/kamalesh1331',
    href: 'http://www.linkedin.com/in/kamalesh1331',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/kamalesh3107ak-ux',
    href: 'https://github.com/kamalesh3107ak-ux',
  },
];

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20"
    >
      {/* Heading */}
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-4"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Get in touch
        </h2>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p
          className="text-center font-light uppercase tracking-widest text-[#D7E2EA]/60 mb-12 sm:mb-16 md:mb-20"
          style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}
        >
          Pick whichever channel suits you
        </p>
      </FadeIn>

      {/* Contact cards */}
<div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
  {CONTACT_METHODS.map((method, i) => {
    const Icon = method.icon;
    const isExternal = method.href.startsWith('http');

    return (
      <FadeIn key={method.label} delay={i * 0.1} y={30}>
        <a
          href={method.href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="group relative flex h-full min-h-[260px] flex-col justify-between rounded-[32px] border-2 border-[#D7E2EA]/20 bg-[#141418] p-8 transition-all duration-300 hover:border-[#D7E2EA]/60 hover:bg-[#1a1a20] hover:-translate-y-2"
        >
          {/* Top Section */}
          <div className="flex items-start justify-between">
            <div className="rounded-full border border-[#D7E2EA]/20 p-4 transition-colors duration-300 group-hover:border-[#D7E2EA]/50">
              <Icon
                className="text-[#D7E2EA]"
                size={24}
                strokeWidth={1.5}
              />
            </div>

            <ArrowUpRight
              className="text-[#D7E2EA]/40 transition-all duration-300 group-hover:text-[#D7E2EA] group-hover:rotate-12"
              size={22}
              strokeWidth={1.5}
            />
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col gap-3">
            <span
              className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
              style={{ fontSize: '0.8rem' }}
            >
              {method.label}
            </span>

            <span
              className="font-medium text-[#D7E2EA] break-all leading-relaxed"
              style={{
                fontSize: '0.95rem',
                wordBreak: 'break-word',
              }}
            >
              {method.value}
            </span>
          </div>
        </a>
      </FadeIn>
    );
  })}
</div>

      {/* Footer line */}
      <FadeIn delay={0.4} y={20}>
        <div className="mx-auto mt-20 sm:mt-24 md:mt-28 flex max-w-5xl flex-col items-center gap-3 border-t border-[#D7E2EA]/10 pt-8 text-center sm:flex-row sm:justify-between">
          <span
            className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
            style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}
          >
            © 2026 Kamalesh A
          </span>
          <span
            className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
            style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}
          >
            Designed & built by Kamalesh A
          </span>
        </div>
      </FadeIn>
    </section>
  );
};

export default ContactSection;
