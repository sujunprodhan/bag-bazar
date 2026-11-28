'use server';

import { collections, dbConnect } from '@/lib/dbConnect';
import { sendContactNotificationEmail } from '@/lib/mailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactMessageAction(payload) {
  try {
    const name = payload?.name?.trim() || '';
    const email = payload?.email?.trim().toLowerCase() || '';
    const subject = payload?.subject?.trim() || '';
    const message = payload?.message?.trim() || '';

    if (!name || !email || !message) {
      return {
        success: false,
        error: 'অনুগ্রহ করে আপনার নাম, ইমেইল এবং মেসেজ লিখুন।',
      };
    }

    if (!EMAIL_REGEX.test(email)) {
      return {
        success: false,
        error: 'অনুগ্রহ করে মোবাইল নাম্বার নয়, সঠিক ইমেইল অ্যাড্রেস দিন (যেমন: name@gmail.com)।',
      };
    }

    const doc = {
      name,
      email,
      subject: subject || 'সাধারণ জিজ্ঞাসা',
      message,
      status: 'unread',
      createdAt: new Date(),
    };

    await dbConnect(collections.CONTACT).insertOne(doc);
    const emailResult = await sendContactNotificationEmail(doc);

    return {
      success: true,
      emailSent: Boolean(emailResult?.sent),
    };
  } catch (error) {
    console.error('Error submitting contact message:', error);
    return {
      success: false,
      error: 'মেসেজ পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
    };
  }
}
