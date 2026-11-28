'use server';

import { revalidatePath } from 'next/cache';
import { collections, dbConnect } from '@/lib/dbConnect';
import { getAuthSession } from '@/lib/getAuthSession';

export async function submitReviewAction(payload) {
  try {
    const productId = String(payload?.productId || '').trim();
    const productName = String(payload?.productName || '').trim();
    const userName = String(payload?.userName || '').trim();
    const district = String(payload?.district || '').trim();
    const comment = String(payload?.comment || '').trim();
    const rating = Math.min(5, Math.max(1, Number(payload?.rating) || 5));
    const userImage =
      typeof payload?.userImage === 'string' && payload.userImage.trim()
        ? payload.userImage.trim()
        : null;
    const orderId = payload?.orderId ? String(payload.orderId).trim() : null;

    if (!productId || !userName || !district || !comment) {
      return {
        success: false,
        error: 'অনুগ্রহ করে আপনার নাম, জেলা এবং রিভিউ লিখুন।',
      };
    }

    const authSession = await getAuthSession();

    let verifiedBuyer = Boolean(orderId);
    if (!verifiedBuyer && authSession?.user?.email) {
      const existingOrder = await dbConnect(collections.ORDER).findOne({
        userEmail: authSession.user.email,
        'items.productId': productId,
      });
      verifiedBuyer = Boolean(existingOrder);
    }

    const doc = {
      productId,
      productName: productName || 'BagBazar Product',
      orderId,
      verifiedBuyer,
      userName,
      district,
      rating,
      comment,
      userImage: userImage || authSession?.user?.image || null,
      createdAt: new Date(),
    };

    const res = await dbConnect(collections.REVIEW).insertOne(doc);
    doc._id = res.insertedId.toString();

    revalidatePath('/');
    revalidatePath(`/product/${productId}`);

    return {
      success: true,
      review: JSON.parse(JSON.stringify(doc)),
    };
  } catch (error) {
    console.error('Error submitting review:', error);
    return {
      success: false,
      error: 'রিভিউ সেভ করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
    };
  }
}

export async function getProductReviewsAction(productId) {
  try {
    if (!productId) return [];
    const reviews = await dbConnect(collections.REVIEW)
      .find({ productId: String(productId) })
      .sort({ createdAt: -1 })
      .toArray();
    return JSON.parse(JSON.stringify(reviews));
  } catch (error) {
    console.error('Error fetching product reviews:', error);
    return [];
  }
}

export async function getLatestReviewsAction(limit = 6) {
  try {
    const reviews = await dbConnect(collections.REVIEW)
      .find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();
    return JSON.parse(JSON.stringify(reviews));
  } catch (error) {
    console.error('Error fetching latest reviews:', error);
    return [];
  }
}
