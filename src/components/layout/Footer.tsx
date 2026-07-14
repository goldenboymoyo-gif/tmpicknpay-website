import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Smartphone,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useLanguage } from '@/context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  const footerSections = [
    {
      title: t('quick_links'),
      links: [
        { label: t('home'), to: '/' },
        { label: t('specials'), to: '/specials' },
        { label: t('gift_vouchers'), to: '/vouchers' },
        { label: t('favourites'), to: '/favourites' },
        { label: t('shop'), to: '/shop' },
      ],
    },
    {
      title: t('helpful_resources'),
      links: [
        { label: t('recipes'), to: '/recipes' },
        { label: t('in_store_catalogues'), to: '/catalog' },
        { label: t('shopping_list'), to: '/shopping-list' },
        { label: t('faqs'), to: '/faq' },
        { label: t('contact_us'), to: '/contact-us' },
      ],
    },
    {
      title: t('useful_links'),
      links: [
        { label: t('login'), to: '/login' },
        { label: t('store_locations'), to: '/store-locations' },
        { label: t('privacy_policy'), to: '/privacy-policy' },
        { label: t('terms_conditions'), to: '/terms-and-conditions' },
      ],
    },
  ];
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <Container className="py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="mb-4 block">
              <img src="/images/tm-logo.png" alt="TM Pick n Pay Online" className="h-10 w-auto" />
            </Link>
            <p className="text-sm text-gray-400 mb-6 max-w-sm leading-relaxed">
              {t('footer_about')}
            </p>
            <img src="/images/tm-tagline.svg" alt="TM Pick n Pay Tagline" className="h-12 w-auto mt-3 opacity-80" />

            {/* App downloads */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                {t('download_apps')}
              </p>
              <div className="flex gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=zw.co.tmpnponline.tmpnp_application&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <Smartphone className="w-4 h-4" />
                  <div>
                    <div className="text-[10px] text-gray-400">Get it on</div>
                    <div className="text-xs font-semibold text-white -mt-0.5">Google Play</div>
                  </div>
                </a>
                <a
                  href="https://apps.apple.com/zw/app/tm-pnp-mobile-app/id6744691576"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <Smartphone className="w-4 h-4" />
                  <div>
                    <div className="text-[10px] text-gray-400">Download on the</div>
                    <div className="text-xs font-semibold text-white -mt-0.5">App Store</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                {t('follow_us')}
              </p>
              <div className="flex gap-3">
                {[
                  { href: 'https://www.facebook.com/TMPicknPayZimbabwe/', label: 'Facebook' },
                ].map(({ href, label }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-brand-primary transition-colors"
                    aria-label={label}
                  >
                    <img src="/images/facebook_icon.svg" alt="Facebook" className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-400 hover:text-brand-primary-light transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact row */}
        <div className="mt-10 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Phone className="w-4 h-4 text-brand-primary" />
              <span>+263 242 771 234</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Mail className="w-4 h-4 text-brand-primary" />
              <span>info@tmpnponline.co.zw</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <MapPin className="w-4 h-4 text-brand-primary" />
              <span>Harare, Zimbabwe</span>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <Container className="py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} TM Pick n Pay Zimbabwe. {t('all_rights')}
          </p>
          <div className="flex items-center gap-3">
            <img src="/images/visa-mastercard.png" alt="Visa Mastercard" className="h-8 w-auto" />
            <img src="/images/zimswitch.png" alt="Zimswitch" className="h-8 w-auto" />
            <img src="/images/ecocash.png" alt="EcoCash" className="h-8 w-auto" />
          </div>
        </Container>
      </div>
    </footer>
  );
}
