import React from 'react';
import Logo from './Logo';
import { SiInstagram, SiX, SiFacebook, SiYoutube } from 'react-icons/si';
import { Heart } from 'lucide-react';

const footerLinks = {
  Shop: ['T-Shirts', 'Stringers', 'Pump Covers', 'Accessories'],
  Company: ['About Us', 'Our Story', 'Careers', 'Press'],
  Support: ['FAQ', 'Shipping', 'Returns', 'Contact'],
};

const socialLinks = [
  { icon: <SiInstagram size={18} />, label: 'Instagram', href: '#' },
  { icon: <SiX size={18} />, label: 'X (Twitter)', href: '#' },
  { icon: <SiFacebook size={18} />, label: 'Facebook', href: '#' },
  { icon: <SiYoutube size={18} />, label: 'YouTube', href: '#' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'fashion-printx');

  return (
    <footer id="contact" className="bg-brand-black border-t border-brand-black-border">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Logo size="md" />
            <p className="text-brand-white-muted text-sm leading-relaxed mt-4 max-w-xs">
              Premium gym apparel for serious athletes. Train hard. Wear strong. Dominate every session.
            </p>
            <p className="font-display text-lg text-brand-red tracking-widest mt-4">
              TRAIN HARD. WEAR STRONG.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 border border-brand-black-border flex items-center justify-center text-brand-white-muted hover:text-brand-red hover:border-brand-red transition-all duration-300"
                  style={{ transition: 'all 0.3s' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 10px 2px rgba(204,0,0,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-sm text-brand-white tracking-[0.3em] mb-5">
                {title.toUpperCase()}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-brand-white-muted text-sm hover:text-brand-red transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-brand-black-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-white-muted text-xs">
            © {year} Fashion PrintX. All rights reserved.
          </p>
          <p className="text-brand-white-muted text-xs flex items-center gap-1.5">
            Built with{' '}
            <Heart size={12} className="text-brand-red fill-brand-red" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-red hover:text-brand-red-bright transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
