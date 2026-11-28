import React from 'react';
import Link from 'next/link';
import {
  FiAward,
  FiUsers,
  FiMapPin,
  FiShield,
  FiTruck,
  FiHeart,
  FiArrowRight,
} from 'react-icons/fi';
import Container from '@/layout/Container';

const stats = [
  { icon: FiUsers, value: '১৫,০০০+', label: 'সন্তুষ্ট ক্রেতা' },
  { icon: FiAward, value: '৫০০+', label: 'ব্যাগ কালেকশন' },
  { icon: FiMapPin, value: '৬৪ জেলা', label: 'ডেলিভারি কভারেজ' },
  { icon: FiHeart, value: '৪.৯ / ৫', label: 'কাস্টমার রেটিং' },
];

const values = [
  {
    icon: FiShield,
    title: 'টেকসই ও মানসম্মত',
    desc: 'স্টোরে আসার আগে প্রতিটি ব্যাগের ফ্যাব্রিক, ওয়াটার-রেজিস্ট্যান্স এবং জিপারের মান কঠোরভাবে পরীক্ষা করা হয়।',
  },
  {
    icon: FiTruck,
    title: 'ন্যায্য মূল্য ও দ্রুত ডেলিভারি',
    desc: 'সরাসরি সোর্সিংয়ের ফলে আমরা সাশ্রয়ী দামে প্রিমিয়াম কোয়ালিটি এবং সারা দেশে নির্ভরযোগ্য ডেলিভারি নিশ্চিত করি।',
  },
  {
    icon: FiHeart,
    title: 'ক্রেতা সন্তুষ্টিই অগ্রাধিকার',
    desc: 'সহজ পেমেন্ট মাধ্যম থেকে শুরু করে ৭ দিনের সহজ এক্সচেঞ্জ সুবিধা—আপনার সন্তুষ্টিই আমাদের প্রধান লক্ষ্য।',
  },
];

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative overflow-hidden bg-primary text-white py-20 sm:py-28 min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/bagbarzerhero3.webp"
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
              <span className="text-accent">আমাদের সম্পর্কে</span>
            </div>
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl leading-tight">
              প্রতিদিনের পথচলায় আস্থার প্রতীক
            </h1>
            <p className="text-white/85 text-base sm:text-lg leading-relaxed">
              অফিস, ভ্রমণ, স্কুল কিংবা প্রতিদিনের ব্যবহারের জন্য স্টাইলিশ, টেকসই এবং মানসম্মত ব্যাগ
              সবার হাতে পৌঁছে দেওয়ার লক্ষ্য নিয়েই বাংলাদেশে BagBazar-এর যাত্রা শুরু।
            </p>
          </div>
        </Container>
      </section>

      <section className="py-10 bg-white border-b border-gray-100">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-light-section/70 border border-primary/10 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-white text-accent flex items-center justify-center text-2xl shadow-xs shrink-0">
                    <Icon />
                  </div>
                  <div>
                    <p className="font-heading font-extrabold text-2xl sm:text-3xl text-primary">
                      {stat.value}
                    </p>
                    <p className="text-sm sm:text-base text-muted font-medium">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-accent text-sm font-bold tracking-widest uppercase">
                আমাদের গল্প
              </p>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-primary leading-snug">
                প্রতিদিনের যাতায়াত, ভ্রমণ ও স্টাইলের জন্য তৈরি
              </h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                বিশ্ববিদ্যালয়ের জন্য ল্যাপটপ ব্যাকপ্যাক, পাহাড় ভ্রমণের জন্য ৪০ লিটার ট্রাভেল ডাফেল
                কিংবা অফিসের জন্য আকর্ষণীয় লেডিস টোট ব্যাগ—সব কিছুর জন্যই আমরা নিয়ে আসি সময়োপযোগী ও
                টেকসই কালেকশন।
              </p>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                BagBazar-এর প্রতিটি প্রোডাক্ট কঠোর মান নিয়ন্ত্রণের মধ্য দিয়ে যায়, যাতে স্টাইল,
                আরাম এবং বাজেটের মাঝে আপনাকে কখনোই আপস করতে না হয়।
              </p>
            </div>
            <div className="lg:col-span-5 bg-light-section rounded-2xl p-7 sm:p-8 space-y-4 border border-primary/10">
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-primary">
                আমাদের কাছে যা পাবেন
              </h3>
              <ul className="space-y-3 text-base text-gray-700">
                <li>• ব্যাকপ্যাক, ল্যাপটপ ও স্কুল ব্যাগ</li>
                <li>• ট্রাভেল ব্যাগ ও ট্রলি লাগেজ</li>
                <li>• লেডিস ব্যাগ, হ্যান্ডব্যাগ ও টোট ব্যাগ</li>
                <li>• জিম ডাফেল ব্যাগ ও বেবি ব্যাগ</li>
                <li>• রেইনকোট ও টেকসই ছাতা</li>
              </ul>
              <Link
                href="/product"
                className="inline-flex items-center gap-2 text-base font-bold text-accent hover:gap-3 transition-all pt-1"
              >
                <span>কালেকশন দেখুন</span>
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-accent text-sm font-bold tracking-widest uppercase mb-1">
              আমাদের মূল্যবোধ
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-primary">
              কেন ক্রেতারা BagBazar-এ আস্থা রাখেন
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-gray-100 p-7 sm:p-8 shadow-xs hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-accent flex items-center justify-center text-2xl mb-4">
                    <Icon />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-primary mb-2.5">
                    {v.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default About;
