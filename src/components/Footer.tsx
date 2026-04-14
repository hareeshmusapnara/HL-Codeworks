import Link from "next/link";
import { Code2, Mail, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

const services = ["Business Websites", "Portfolio Sites", "E-Commerce", "Maintenance"];

export default function Footer() {
  return (
    <footer className="bg-brand-card border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-btn flex items-center justify-center">
                <Code2 size={20} className="text-white" />
              </div>
              <span className="font-bold text-xl gradient-text">HL Codeworks</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              We build modern, scalable websites and web applications that help businesses grow online.
            </p>
            <div className="flex flex-col gap-2 mt-5">
              <a href="mailto:hlcodeworks@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <Mail size={15} /> hlcodeworks@gmail.com
              </a>
              <a href="https://wa.me/+918431527287" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                <Phone size={15} /> +91 8431257287
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s} className="text-gray-400 text-sm">{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} HL Codeworks. All rights reserved.</p>
          <p className="text-gray-500 text-sm">Built with ❤️ by Harish & Latha</p>
        </div>
      </div>
    </footer>
  );
}
