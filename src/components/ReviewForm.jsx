'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FiCamera, FiCheckCircle, FiLoader, FiStar, FiX } from 'react-icons/fi';
import { submitReviewAction } from '@/actions/server/review';

const BD_DISTRICTS = [
  'ঢাকা', 'Dhaka',
  'চট্টগ্রাম', 'Chattogram',
  'সিলেট', 'Sylhet',
  'রাজশাহী', 'Rajshahi',
  'খুলনা', 'Khulna',
  'বরিশাল', 'Barishal',
  'রংপুর', 'Rangpur',
  'ময়মনসিংহ', 'Mymensingh',
  'কুমিল্লা', 'Cumilla',
  'গাজীপুর', 'Gazipur',
  'নারায়ণগঞ্জ', 'Narayanganj',
  'টাঙ্গাইল', 'Tangail',
  'বগুড়া', 'Bogura',
  'দিনাজপুর', 'Dinajpur',
  'যশোর', 'Jashore',
  'কক্সবাজার', "Cox's Bazar",
  'ফেনী', 'Feni',
  'নোয়াখালী', 'Noakhali',
  'ব্রাহ্মণবাড়িয়া', 'Brahmanbaria',
  'নরসিংদী', 'Narsingdi',
  'মুন্সীগঞ্জ', 'Munshiganj',
  'মানিকগঞ্জ', 'Manikganj',
  'কিশোরগঞ্জ', 'Kishoreganj',
  'ফরিদপুর', 'Faridpur',
  'গোপালগঞ্জ', 'Gopalganj',
  'মাদারীপুর', 'Madaripur',
  'শরীয়তপুর', 'Shariatpur',
  'রাজবাড়ী', 'Rajbari',
  'পাবনা', 'Pabna',
  'সিরাজগঞ্জ', 'Sirajganj',
  'নাটোর', 'Natore',
  'নওগাঁ', 'Naogaon',
  'চাঁপাইনবাবগঞ্জ', 'Chapainawabganj',
  'জয়পুরহাট', 'Joypurhat',
  'সাতক্ষীরা', 'Satkhira',
  'বাগেরহাট', 'Bagerhat',
  'কুষ্টিয়া', 'Kushtia',
  'চুয়াডাঙ্গা', 'Chuadanga',
  'মেহেরপুর', 'Meherpur',
  'ঝিনাইদহ', 'Jhenaidah',
  'মাগুরা', 'Magura',
  'নড়াইল', 'Narail',
  'পটুয়াখালী', 'Patuakhali',
  'ভোলা', 'Bhola',
  'বরগুনা', 'Barguna',
  'ঝালকাঠি', 'Jhalokati',
  'পিরোজপুর', 'Pirojpur',
  'হবিগঞ্জ', 'Habiganj',
  'মৌলভীবাজার', 'Moulvibazar',
  'সুনামগঞ্জ', 'Sunamganj',
  'চাঁদপুর', 'Chandpur',
  'লক্ষ্মীপুর', 'Lakshmipur',
  'রাঙ্গামাটি', 'Rangamati',
  'বান্দরবান', 'Bandarban',
  'খাগড়াছড়ি', 'Khagrachhari',
  'জামালপুর', 'Jamalpur',
  'শেরপুর', 'Sherpur',
  'নেত্রকোনা', 'Netrokona',
  'গাইবান্ধা', 'Gaibandha',
  'কুড়িগ্রাম', 'Kurigram',
  'লালমনিরহাট', 'Lalmonirhat',
  'নীলফামারী', 'Nilphamari',
  'পঞ্চগড়', 'Panchagarh',
  'ঠাকুরগাঁও', 'Thakurgaon',
];

export default function ReviewForm({
  productId,
  productName,
  orderId = null,
  defaultName = '',
  onSuccess,
}) {
  const [userName, setUserName] = useState(defaultName);
  const [district, setDistrict] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [userImage, setUserImage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleImageUpload = (file) => {
    if (!file) return;
    if (file.size > 500 * 1024) {
      setError('অনুগ্রহ করে ৫০০KB-এর চেয়ে ছোট ছবি আপলোড করুন।');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUserImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!userName.trim() || !district.trim() || !comment.trim()) {
      setError('অনুগ্রহ করে আপনার নাম, জেলা এবং রিভিউ লিখুন।');
      return;
    }

    setSubmitting(true);
    const res = await submitReviewAction({
      productId,
      productName,
      orderId,
      userName: userName.trim(),
      district: district.trim(),
      rating,
      comment: comment.trim(),
      userImage,
    });
    setSubmitting(false);

    if (!res?.success) {
      setError(res?.error || 'রিভিউ পাঠানো যায়নি। আবার চেষ্টা করুন।');
      return;
    }

    setSubmitted(true);
    setComment('');
    if (onSuccess && res.review) {
      onSuccess(res.review);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-2 animate-card-in">
        <FiCheckCircle className="text-2xl text-emerald-600 mx-auto" />
        <p className="font-bold text-sm text-emerald-900">
          ধন্যবাদ! আপনার রিভিউ সফলভাবে যুক্ত হয়েছে।
        </p>
        <p className="text-xs text-emerald-700">
          এখন এটি প্রোডাক্ট পেজ এবং হোম পেজের ক্রেতা রিভিউ সেকশনে দেখা যাবে।
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-gray-700">রেটিং দিন *</span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`${star} star`}
              className="p-1 cursor-pointer transition-transform hover:scale-110"
            >
              <FiStar
                className={`text-xl ${
                  star <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">আপনার নাম *</label>
          <input
            type="text"
            required
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="আপনার নাম লিখুন"
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:border-orange-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            আপনার জেলা (বাংলা বা English) *
          </label>
          <input
            type="text"
            list="bd-districts-list"
            required
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="যেমন: ঢাকা / Dhaka, সিলেট / Sylhet..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:border-orange-400 focus:outline-none"
          />
          <datalist id="bd-districts-list">
            {BD_DISTRICTS.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          আপনার ছবি যোগ করুন (ঐচ্ছিক)
        </label>
        <div className="flex flex-wrap items-center gap-3">
          {userImage && (
            <div className="relative">
              <Image
                src={userImage}
                alt="User preview"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover border border-gray-200"
              />
              <button
                type="button"
                onClick={() => setUserImage('')}
                aria-label="Remove image"
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] cursor-pointer"
              >
                <FiX />
              </button>
            </div>
          )}
          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 bg-white hover:border-orange-400 text-xs font-semibold text-gray-700 transition cursor-pointer">
            <FiCamera className="text-orange-500" />
            <span>{userImage ? 'ছবি পরিবর্তন করুন' : 'ছবি আপলোড করুন'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                handleImageUpload(e.target.files?.[0]);
                e.target.value = '';
              }}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          আপনার মতামত (বাংলা বা English) *
        </label>
        <textarea
          rows={3}
          required
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="পণ্যটি কেমন লেগেছে তা বাংলা বা ইংরেজিতে লিখুন..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:border-orange-400 focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-bold transition cursor-pointer"
      >
        {submitting && <FiLoader className="animate-spin" />}
        <span>{submitting ? 'সাবমিট হচ্ছে...' : 'রিভিউ জমা দিন'}</span>
      </button>
    </form>
  );
}
