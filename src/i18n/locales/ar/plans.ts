// NEEDS NATIVE REVIEW (machine draft). Scope "plans", locale ar.
import type { messages as en } from '../../scopes/plans';

export const messages: Record<keyof typeof en, string> = {
  'extras.label': 'طرق أخرى للشراء',
  'plan.lifetime': 'مدى الحياة',
  'lifetime.badge': 'أفضل صفقة',
  'lifetime.once': 'مرة واحدة',
  'lifetime.priceAtCheckout': 'يظهر السعر عند الدفع',
  'lifetime.band.body': 'ادفع مرة واحدة بدل كل شهر أو سنة. يتضمن كل ما في الخطة الشهرية بلا تجديد، ما دام Stop Biting متاحًا. ابدأ التجربة المجانية ثم اختر «مدى الحياة» في التطبيق.',
  'lifetime.band.cta': 'ابدأ التجربة المجانية',
  'gift.title': 'قدّمه هدية',
  'gift.body.length': 'اشترِ {length} من Stop Biting لشخص آخر. نرسل إليك بالبريد رابطًا لتمرره. يسجّل الدخول ويفتحه ويستخدمه مرة واحدة. تبدأ الهدية عندما لا تغطيه تجربة أو اشتراك.',
  'gift.body.plain': 'اشترِ وصولًا إلى Stop Biting لشخص آخر. نرسل إليك بالبريد رابطًا لتمرره. يسجّل الدخول ويفتحه ويستخدمه مرة واحدة. تبدأ الهدية عندما لا تغطيه تجربة أو اشتراك.',
  'gift.thanks': 'شكرًا لك. يُرسَل رابط الهدية الآن إلى البريد الذي دفعت به. قد يستغرق ذلك بضع دقائق.',
  'gift.failed': 'تعذّر تحميل صفحة الدفع. إذا كنت تستخدم مانع إعلانات، فاسمح لـ paddle.com على هذا الموقع وأعد التحميل، أو راسلنا على hello@stopbiting.today.',
  'gift.buy': 'شراء هدية',
  'length.years': '{count, plural, zero {{count} سنوات} one {سنة واحدة} two {سنتين} few {{count} سنوات} many {{count} سنة} other {{count} سنة}}',
  'length.months': '{count, plural, zero {{count} أشهر} one {شهر واحد} two {شهرين} few {{count} أشهر} many {{count} شهرًا} other {{count} شهر}}',
  'length.days': '{count, plural, zero {{count} أيام} one {يوم واحد} two {يومين} few {{count} أيام} many {{count} يومًا} other {{count} يوم}}',
};
