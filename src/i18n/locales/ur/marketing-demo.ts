// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-demo", locale ur.
import type { messages as en } from '../../scopes/marketing-demo';

export const messages: Record<keyof typeof en, string> = {
  'start': 'لائیو ڈیمو آزمائیں',
  'retry': 'دوبارہ کوشش کریں',
  'again': 'دوبارہ چلائیں',
  'loading': 'AI ماڈل ڈاؤن لوڈ ہو رہے ہیں (~20 MB، ایک بار)…',
  'hint': 'الارم سننے کے لیے انگلی کا سرا ہونٹوں تک لائیں',
  'offer': '{trialDays} دن مفت، کارڈ نہیں چاہیے',
  'result': '{count, plural, =0 {60 سیکنڈ میں کچھ نہیں پکڑا گیا۔ دوبارہ چلائیں اور الارم سننے کے لیے ہونٹوں کو چھوئیں۔} one {60 سیکنڈ میں آپ کو ایک بار پکڑا۔ جب آپ کام کرتے ہیں تو ایپ سارا دن یہی کرتی ہے۔} other {60 سیکنڈ میں آپ کو # بار پکڑا۔ جب آپ کام کرتے ہیں تو ایپ سارا دن یہی کرتی ہے۔}}',
  'catch': 'یہی الارم ہے۔ اب تک {count, plural, one {ایک بار} other {# بار}} پکڑا۔',
  'failure': 'آپ اب بھی <trial>مفت آزمائش شروع</trial> کر سکتے ہیں ({offer}) یا پڑھ سکتے ہیں کہ <how>شناخت کیسے کام کرتی ہے</how>۔',
};
