// NEEDS NATIVE REVIEW (machine draft). Scope "alarm", locale ur.
import type { messages as en } from '../../scopes/alarm';

export const messages: Record<keyof typeof en, string> = {
  'overlay.title': 'ہاتھ نیچے کریں',
  'overlay.hint': 'انگوٹھے کو ہر انگلی کے سرے پر دبائیں۔',
  'alert.tabTitle': '⚠️ ناخن چبانا بند کریں! – Stop Biting',
  'alert.notification.title': 'ناخن چبانا بند کریں!',
  'alert.notification.body': 'ناخن چبانے کا پتہ چلا۔ اپنے ہاتھ ہٹا لیں۔',
  'suggestion.thumbs': 'انگوٹھے کو ہر انگلی کے سرے پر دبائیں',
  'suggestion.fist': 'مٹھی بھینچیں اور کھولیں · 5×',
  'suggestion.exhale': 'ناک سے آہستہ آہستہ سانس چھوڑیں',
  'suggestion.water': 'دھیان سے پانی کا ایک گھونٹ پئیں',
  'reminder.title': 'ہاتھوں کی جانچ',
  'reminder.body.thumbs': 'آپ کے ہاتھ کہاں ہیں؟ اگر چہرے کے قریب ہیں تو یہ آزمائیں: انگوٹھے کو ہر انگلی کے سرے پر دبائیں۔',
  'reminder.body.fist': 'آپ کے ہاتھ کہاں ہیں؟ اگر چہرے کے قریب ہیں تو یہ آزمائیں: مٹھی بھینچیں اور کھولیں · 5×۔',
  'reminder.body.exhale': 'آپ کے ہاتھ کہاں ہیں؟ اگر چہرے کے قریب ہیں تو یہ آزمائیں: ناک سے آہستہ آہستہ سانس چھوڑیں۔',
  'reminder.body.water': 'آپ کے ہاتھ کہاں ہیں؟ اگر چہرے کے قریب ہیں تو یہ آزمائیں: دھیان سے پانی کا ایک گھونٹ پئیں۔',
  'notABite.announce.offered': 'الارم۔ اگر یہ غلط الارم تھا تو ”نہیں چبایا“ دبائیں۔',
  'notABite.announce.marked': '”نہیں چبایا“ کے طور پر درج ہوا۔ اسے گنا نہیں جائے گا۔ واپس لینے کے لیے ”کالعدم کریں“ دبائیں۔',
  'notABite.toast.alarm': 'الارم۔',
  'notABite.toast.question': 'صرف ہاتھ ٹکایا ہوا تھا؟',
  'notABite.toast.marked': '”نہیں چبایا“ کے طور پر درج ہوا۔ اسے گنا نہیں جائے گا۔',
  'notABite.toast.calibrateOffer': 'کیا آپ اسے سکھانا چاہیں گے کہ آپ ٹھوڑی کیسے ٹکاتے ہیں؟ ایک منٹ لگے گا۔',
  'notABite.calibrate': 'کیلیبریٹ کریں',
  'notABite.button': 'نہیں چبایا',
  'notABite.undo': 'کالعدم کریں',
  'notABite.close': 'بند کریں',
};
