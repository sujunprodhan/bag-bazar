'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiLoader, FiPackage, FiSearch, FiCheckCircle, FiClock, FiTruck, FiXCircle } from 'react-icons/fi';
import Container from '@/layout/Container';
import InvoiceActions from '@/components/InvoiceActions';
import ReviewForm from '@/components/ReviewForm';
import { getOrdersAction, trackOrdersAction } from '@/actions/server/order';

const STATUS_META = {
  pending: {
    label: 'অপেক্ষমাণ (Pending)',
    cls: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: FiClock,
  },
  approved: {
    label: 'অ্যাপ্রুভড (Approved)',
    cls: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: FiCheckCircle,
  },
  processing: {
    label: 'প্রস্তুত হচ্ছে (Processing)',
    cls: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: FiPackage,
  },
  shipped: {
    label: 'কুরিয়ারে পাঠানো হয়েছে (Shipped)',
    cls: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: FiTruck,
  },
  delivered: {
    label: 'ডেলিভারি সম্পন্ন (Delivered)',
    cls: 'bg-green-50 text-green-700 border-green-200',
    icon: FiCheckCircle,
  },
  cancelled: {
    label: 'বাতিল (Cancelled)',
    cls: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: FiXCircle,
  },
};

export default function TrackOrderPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [reviewTarget, setReviewTarget] = useState(null);

  useEffect(() => {
    let active = true;
    getOrdersAction().then((data) => {
      if (active) {
        setOrders(data || []);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setHasSearched(false);
      setLoading(true);
      const data = await getOrdersAction();
      setOrders(data || []);
      setLoading(false);
      return;
    }
    setSearching(true);
    setHasSearched(true);
    const results = await trackOrdersAction(query);
    setOrders(results || []);
    setSearching(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 sm:py-14">
      <Container>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <p className="text-orange-500 text-xs font-bold tracking-widest uppercase">
              অর্ডার ট্র্যাকিং
            </p>
            <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-gray-900">
              আপনার অর্ডারের অবস্থা দেখুন
            </h1>
            <p className="text-gray-500 text-sm">
              লগইন ছাড়াই অর্ডার আইডি (যেমন: BB-123456) অথবা মোবাইল নাম্বার দিয়ে আপনার অর্ডার
              অ্যাপ্রুভ হয়েছে কিনা দেখে নিন।
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="bg-white rounded-2xl border border-gray-100 p-3 shadow-xs flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="অর্ডার আইডি (BB-123456) অথবা মোবাইল নাম্বার (01XXXXXXXXX)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-orange-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={searching}
              className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-bold transition cursor-pointer shrink-0"
            >
              {searching ? 'খোঁজা হচ্ছে...' : 'অর্ডার খুঁজুন'}
            </button>
          </form>

          {loading ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center space-y-2">
              <FiLoader className="text-2xl text-orange-500 animate-spin mx-auto" />
              <p className="text-sm text-gray-500">আপনার অর্ডার লোড হচ্ছে...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center space-y-3">
              <FiPackage className="text-3xl text-gray-300 mx-auto" />
              <p className="font-bold text-gray-800">
                {hasSearched ? 'কোনো অর্ডার পাওয়া যায়নি' : 'এই ব্রাউজারে এখনো কোনো অর্ডার নেই'}
              </p>
              <p className="text-xs text-gray-500">
                {hasSearched
                  ? 'সঠিক অর্ডার আইডি অথবা অর্ডার করার সময় দেওয়া মোবাইল নাম্বার দিয়ে আবার চেষ্টা করুন।'
                  : 'আপনার অর্ডার আইডি বা মোবাইল নাম্বার দিয়ে উপরে সার্চ করুন অথবা শপিং শুরু করুন।'}
              </p>
              <Link
                href="/product"
                className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-bold hover:bg-orange-600 transition"
              >
                পণ্য দেখুন
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const meta = STATUS_META[order.status] || STATUS_META.pending;
                const StatusIcon = meta.icon;
                return (
                  <div
                    key={order._id || order.orderId}
                    className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 shadow-xs space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
                      <div>
                        <p className="font-heading font-extrabold text-base text-gray-900">
                          অর্ডার #{order.orderId}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleString('en-BD')
                            : ''}{' '}
                          • {order.paymentName}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${meta.cls}`}
                      >
                        <StatusIcon />
                        <span>{meta.label}</span>
                      </span>
                    </div>

                    <div className="text-xs text-gray-600 space-y-1 bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                      <p>
                        <strong>নাম:</strong> {order.name} • <strong>মোবাইল:</strong> {order.phone}
                      </p>
                      <p>
                        <strong>এরিয়া:</strong> {order.area} — <strong>ঠিকানা:</strong>{' '}
                        {order.address}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {order.items?.map((item, idx) => {
                        const imgSrc = item.image || item.images?.[0];
                        const rKey = `${order._id || order.orderId}-${idx}`;
                        const isReviewOpen = reviewTarget === rKey;
                        return (
                          <div key={idx} className="space-y-2">
                            <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                              <div className="flex items-center gap-2.5 min-w-0">
                                {imgSrc ? (
                                  <Image
                                    src={imgSrc}
                                    alt={item.name}
                                    width={44}
                                    height={44}
                                    referrerPolicy="no-referrer"
                                    className="w-11 h-11 rounded-lg object-cover border border-gray-200 shrink-0"
                                  />
                                ) : (
                                  <div className="w-11 h-11 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 shrink-0">
                                    <FiPackage />
                                  </div>
                                )}
                                <div className="min-w-0">
                                  <p className="font-semibold text-gray-900 truncate">{item.name}</p>
                                  <p className="text-xs text-gray-500">
                                    Qty: {item.quantity || 1}
                                    {item.selectedColor ? ` • ${item.selectedColor}` : ''}
                                    {item.selectedSize ? ` • ${item.selectedSize}` : ''}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => setReviewTarget(isReviewOpen ? null : rKey)}
                                  className="px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-600 text-xs font-semibold transition cursor-pointer"
                                >
                                  {isReviewOpen ? 'বন্ধ করুন' : 'রিভিউ দিন'}
                                </button>
                                <span className="font-bold text-gray-900">
                                  ৳{((Number(item.price) || 0) * (Number(item.quantity) || 1)).toLocaleString()}
                                </span>
                              </div>
                            </div>
                            {isReviewOpen && (
                              <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                                <ReviewForm
                                  productId={item.productId || item._id}
                                  productName={item.name}
                                  orderId={order.orderId}
                                  defaultName={order.name || ''}
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                      <InvoiceActions order={order} compact />
                      <p className="font-extrabold text-base text-orange-500">
                        সর্বমোট: ৳{Number(order.total || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
