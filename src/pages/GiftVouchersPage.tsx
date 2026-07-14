import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Home,
  Gift,
  ShoppingCart,
  Send,
  PartyPopper,
  ChevronDown,
} from 'lucide-react';
import { useState } from 'react';

const vouchers = [
  {
    amount: 25,
    description: 'Perfect for a small treat or a thank-you gift for a friend.',
    image: '/images/gift-cards/gift-card-25.svg',
    popular: false,
  },
  {
    amount: 50,
    description: 'A thoughtful gift for birthdays, milestones, or just because.',
    image: '/images/gift-cards/gift-card-50.svg',
    popular: true,
  },
  {
    amount: 100,
    description: 'Generous enough for a full grocery run or special occasion.',
    image: '/images/gift-cards/gift-card-100.svg',
    popular: false,
  },
  {
    amount: 200,
    description: 'The ultimate gift. Let them stock up on everything they love.',
    image: '/images/gift-cards/gift-card-200.svg',
    popular: false,
  },
];

const steps = [
  {
    icon: ShoppingCart,
    title: 'Choose Amount',
    description: 'Select the perfect gift voucher amount for your recipient.',
  },
  {
    icon: Send,
    title: 'Send to Recipient',
    description: 'Deliver it via email with a personal message — instant or scheduled.',
  },
  {
    icon: PartyPopper,
    title: 'They Shop',
    description: 'Your recipient redeems it at checkout for fresh groceries and more.',
  },
];

const faqs = [
  {
    question: 'How do gift vouchers work?',
    answer:
      'Gift vouchers are digital codes sent to your recipient via email. They can redeem the voucher value at checkout when shopping on TM Pick n Pay Online.',
  },
  {
    question: 'Do gift vouchers expire?',
    answer:
      'Gift vouchers are valid for 12 months from the date of purchase. Unused balances remain on the voucher until the expiry date.',
  },
  {
    question: 'Can I use multiple vouchers at once?',
    answer:
      'Yes! You can apply multiple gift vouchers to a single order at checkout. Any remaining balance stays on the vouchers for future use.',
  },
  {
    question: 'Can I buy a voucher for someone in a different city?',
    answer:
      'Absolutely. Since gift vouchers are digital, they can be sent to anyone with an email address — no matter where they are.',
  },
  {
    question: 'What can gift vouchers be used for?',
    answer:
      'Vouchers can be used for any product available on TM Pick n Pay Online, including fresh produce, household items, and more.',
  },
];

export default function GiftVouchersPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <Container>
          <nav className="flex items-center gap-2 py-3 text-sm text-gray-400">
            <Link to="/" className="flex items-center gap-1 hover:text-brand-primary transition-colors">
              <Home className="w-3.5 h-3.5" />
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-700 font-medium">Gift Vouchers</span>
          </nav>
        </Container>
      </div>

      {/* Header */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-brand-primary via-brand-primary-dark to-[#8a1532] text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Gift className="w-6 h-6" />
              </div>
              <h1 className="font-[var(--font-family-display)] text-3xl sm:text-4xl lg:text-5xl font-bold">
                Gift Vouchers
              </h1>
            </div>
            <p className="text-white/80 text-base sm:text-lg">
              Give the gift of fresh. Let your loved ones choose exactly what they want from our wide selection of groceries.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Voucher Cards */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {vouchers.map((v, i) => (
              <motion.div
                key={v.amount}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative bg-white rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 flex flex-col shadow-sm hover:shadow-2xl hover:shadow-gray-200/60 ${
                  v.popular ? 'ring-2 ring-brand-primary shadow-lg shadow-brand-primary/10' : 'border border-gray-100'
                }`}
              >
                {v.popular && (
                  <div className="bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white text-xs font-bold text-center py-2 uppercase tracking-widest">
                    ★ Most Popular
                  </div>
                )}
                <div className="relative overflow-hidden">
                  <img
                    src={v.image}
                    alt={`$${v.amount} Gift Voucher`}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm">
                    <img
                      src="/images/tm-logo.png"
                      alt="TM Pick n Pay"
                      className="h-5 w-auto"
                    />
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{v.description}</h3>
                  <div className="mt-auto pt-4">
                    <Button variant={v.popular ? 'primary' : 'secondary'} fullWidth size="md">
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="py-12 lg:py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[var(--font-family-display)] text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              How It Works
            </h2>
            <p className="text-gray-500 text-sm max-w-md mx-auto">
              Sending a gift voucher is quick, easy, and sure to make someone's day.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="text-center"
              >
                <div className="relative inline-flex mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-brand-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-brand-primary text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 max-w-xs mx-auto">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-[var(--font-family-display)] text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-500 text-sm">
                Everything you need to know about gift vouchers.
              </p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="bg-white rounded-xl border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                  >
                    <span className="font-medium text-gray-900 text-sm pr-4">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                        openFaq === i ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-200 ease-in-out ${
                      openFaq === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm text-gray-500 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-12 lg:py-16 bg-white">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary via-brand-primary-dark to-[#8a1532] p-8 sm:p-12 lg:p-16 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
            </div>
            <div className="relative z-10">
              <Gift className="w-12 h-12 text-white/80 mx-auto mb-4" />
              <h2 className="font-[var(--font-family-display)] text-2xl sm:text-3xl font-bold text-white mb-4">
                Ready to Make Someone's Day?
              </h2>
              <p className="text-white/80 text-base sm:text-lg mb-8 max-w-xl mx-auto">
                Gift vouchers delivered instantly. No shipping, no wrapping — just pure joy.
              </p>
              <Button variant="secondary" size="lg" className="bg-white text-brand-primary border-white hover:bg-gray-100">
                <ShoppingCart className="w-5 h-5" />
                Buy a Gift Voucher
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
