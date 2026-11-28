'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
} from 'react-icons/fi';
import Container from '@/layout/Container';
import { submitContactMessageAction } from '@/actions/server/contact';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactCards = [
  {
    icon: FiPhone,
    title: 'ফোন ও হোয়াটসঅ্যাপ',
    detail: '+880 1608-054610',
    sub: 'শনি–বৃহস্পতি, সকাল ৯:০০ – রাত ৯:০০',
  },
  {
    icon: FiMail,
    title: 'ইমেইল সাপোর্ট',
    detail: 'support@bagbazar.com',
    sub: '২৪ ঘণ্টার মধ্যে উত্তর দেওয়া হয়',
  },
  {
    icon: FiMapPin,
    title: 'ফ্ল্যাগশিপ স্টোর',
    detail: 'বাড়ি ২৪, রোড ১১, বনানী, ঢাকা',
    sub: 'সরাসরি স্টোর থেকেও নিতে পারবেন',
  },
  {
    icon: FiClock,
    title: 'খোলা থাকার সময়',
    detail: 'সকাল ১০:০০ – রাত ৯:০০',
    sub: 'সপ্তাহের ৭ দিনই খোলা',
  },
];

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const cleanEmail = email.trim();
    if (!name.trim() || !cleanEmail || !message.trim()) {
      setFormError('অনুগ্রহ করে আপনার নাম, ইমেইল এবং মেসেজ লিখুন।');
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setFormError(
        'অনুগ্রহ করে মোবাইল নাম্বার নয়, শুধুমাত্র সঠিক ইমেইল অ্যাড্রেস দিন (যেমন: name@gmail.com)।'
      );
      return;
    }

    setSending(true);
    const res = await submitContactMessageAction({
      name: name.trim(),
      email: cleanEmail,
      subject: subject.trim(),
      message: message.trim(),
    });
    setSending(false);

    if (!res?.success) {
      setFormError(res?.error || 'মেসেজ পাঠানো যায়নি। আবার চেষ্টা করুন।');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative overflow-hidden bg-primary text-white py-20 sm:py-28 min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/bagbarzerhero4.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2135]/80 via-[#0F2A43]/55 to-[#0F2A43]/30 pointer-events-none" />
        <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <Container>
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white/80">
              <Link href="/" className="hover:text-accent transition-colors">
                হোম
              </Link>
              <span>/</span>
              <span className="text-accent">যোগাযোগ</span>
            </div>
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl leading-tight">
              আপনার যেকোনো প্রশ্নে আমরা পাশে আছি
            </h1>
            <p className="text-white/85 text-base sm:text-lg leading-relaxed">
              অর্ডার, কর্পোরেট বাল্ক অর্ডার কিংবা ব্যাগের সাইজ সম্পর্কে কোনো প্রশ্ন থাকলে যেকোনো সময়
              আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন।
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {contactCards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-accent flex items-center justify-center text-2xl mb-4">
                    <Icon />
                  </div>
                  <h3 className="font-heading font-bold text-base text-primary mb-1">
                    {item.title}
                  </h3>
                  <p className="font-semibold text-base text-gray-900">{item.detail}</p>
                  <p className="text-sm text-muted mt-1">{item.sub}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 p-7 sm:p-9 shadow-xs">
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-primary mb-1.5">
                আমাদের মেসেজ পাঠান
              </h2>
              <p className="text-gray-600 text-base mb-6">
                নিচের ফর্মটি পূরণ করুন, আমাদের টিম খুব শীঘ্রই আপনার সাথে যোগাযোগ করবে।
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-3 animate-card-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-2xl">
                    <FiCheckCircle />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-gray-900">
                    মেসেজ সফলভাবে পাঠানো হয়েছে!
                  </h3>
                  <p className="text-base text-gray-600">
                    BagBazar-এ যোগাযোগ করার জন্য ধন্যবাদ। ২৪ ঘণ্টার মধ্যে আমরা উত্তর দেব।
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:opacity-90 transition cursor-pointer"
                  >
                    আরেকটি মেসেজ পাঠান
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        আপনার নাম *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="আপনার নাম লিখুন"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-base focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        ইমেইল অ্যাড্রেস *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-base focus:border-accent focus:outline-none"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        শুধুমাত্র ইমেইল অ্যাড্রেস দিন (মোবাইল নাম্বার নয়)
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      বিষয়
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="অর্ডার সংক্রান্ত বা পণ্যের তথ্য..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-base focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      মেসেজ *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="আপনার মেসেজ এখানে লিখুন..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-base focus:border-accent focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <div className="rounded-xl bg-amber-50 border border-amber-300 text-amber-800 px-4 py-3 text-sm font-semibold">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent hover:opacity-90 disabled:opacity-60 text-white font-bold text-base shadow-md transition-all cursor-pointer"
                  >
                    <FiSend />
                    <span>{sending ? 'পাঠানো হচ্ছে...' : 'মেসেজ পাঠান'}</span>
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-3xl border border-gray-100 p-7 sm:p-8 shadow-xs space-y-5">
                <h3 className="font-heading font-bold text-2xl text-primary">
                  সচরাচর জিজ্ঞাসিত প্রশ্ন
                </h3>
                <div className="space-y-4">
                  <div className="border-b border-gray-100 pb-4">
                    <p className="font-bold text-base text-gray-900 mb-1.5">
                      ডেলিভারি পেতে কত সময় লাগে?
                    </p>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      ঢাকার ভিতরে ২৪–৪৮ ঘণ্টা এবং ঢাকার বাহিরে স্টেডফাস্ট কুরিয়ারের মাধ্যমে ২–৪
                      কর্মদিবস সময় লাগে।
                    </p>
                  </div>
                  <div className="border-b border-gray-100 pb-4">
                    <p className="font-bold text-base text-gray-900 mb-1.5">
                      কীভাবে পেমেন্ট করা যায়?
                    </p>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      ক্যাশ অন ডেলিভারি, বিকাশ, নগদ, রকেট এবং উপায়ের মাধ্যমে সহজেই পেমেন্ট করতে
                      পারবেন।
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-base text-gray-900 mb-1.5">
                      পণ্য এক্সচেঞ্জ করা যাবে কি?
                    </p>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      হ্যাঁ, অব্যবহৃত ও অক্ষত অবস্থায় ডেলিভারি পাওয়ার ৭ দিনের মধ্যে এক্সচেঞ্জ করা
                      যাবে।
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Contact;
