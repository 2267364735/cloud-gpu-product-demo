import { Phone, Mail, Clock, MessageCircle, Globe } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { footerColumns, footerInfo } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-secondary-900 text-white">
      {/* Main Footer */}
      <div className="py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {footerColumns.map(column => (
              <div key={column.title}>
                <h3 className="text-base font-semibold mb-4 text-white">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map(link => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-neutral-300 hover:text-white transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Contact & Social Bar */}
      <div className="border-t border-white/10 py-8">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Contact Info */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
              <div className="flex items-center gap-2 text-sm text-neutral-300">
                <Phone className="w-4 h-4" />
                <span>{footerInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-300">
                <Mail className="w-4 h-4" />
                <span>{footerInfo.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-300">
                <Clock className="w-4 h-4" />
                <span>{footerInfo.workHours}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200"
                aria-label="微信公众号"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200"
                aria-label="微博"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10 py-6">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-400">
            <p>{footerInfo.copyright}</p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                隐私政策
              </a>
              <span className="text-neutral-600">|</span>
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                服务条款
              </a>
              <span className="text-neutral-600">|</span>
              <span>{footerInfo.icp}</span>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
