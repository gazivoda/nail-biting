// NEEDS NATIVE REVIEW (machine draft). Scope "language", locale ar.
import type { messages as en } from '../../scopes/language';

export const messages: Record<keyof typeof en, string> = {
  'title': 'اللغة',
  'groupLabel': 'لغة التطبيق',
  'intro': 'اختر لغة شاشات التطبيق. يبقى الموقع والمدونة والرسائل الإلكترونية بالإنجليزية.',
  'draftNote': 'هذه الترجمة مسودة آلية ولم يراجعها متحدث أصلي بعد. قد تبدو بعض الكلمات غير دقيقة.',
  'loadFailed': 'تعذّر تحميل هذه اللغة. تحقق من اتصالك وحاول مرة أخرى.',
  'loading': 'جارٍ التحميل…',
};
