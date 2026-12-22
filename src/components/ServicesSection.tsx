import { FadeIn } from './FadeIn';

const SERVICES = [
  {
    number: '۰۱',
    name: 'مدل‌سازی سه‌بعدی',
    description:
      'ساخت اشیا، کاراکترها یا محیط‌های پرجزئیات مطابق با نیاز هر پروژه؛ ایده‌آل برای بازی‌ها، محصولات و بصری‌سازی.',
  },
  {
    number: '۰۲',
    name: 'رندرینگ',
    description:
      'رندرهای باکیفیت و فوتورئالیستیک با نورپردازی، بافت و متریال اختصاصی برای جان بخشیدن به ایده‌ها.',
  },
  {
    number: '۰۳',
    name: 'موشن دیزاین',
    description:
      'انیمیشن‌ها و موشن‌گرافیک‌های پویا که به برندها، محصولات و تجربه‌های دیجیتال انرژی و داستان‌گویی می‌دهند.',
  },
  {
    number: '۰۴',
    name: 'برندینگ',
    description:
      'خلق هویت بصری منسجم — از لوگو تا سیستم کامل برند — که حضوری شفاف و ماندگار می‌سازد.',
  },
  {
    number: '۰۵',
    name: 'طراحی وب',
    description:
      'طراحی وب‌سایت‌های تمیز، مدرن و نتیجه‌محور با تمرکز ویژه بر چیدمان، تایپوگرافی و تجربه کاربری.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative w-full rounded-t-[40px] bg-[#1A0A2A] px-5 py-20 pb-32 sm:rounded-t-[50px] sm:px-8 sm:py-24 sm:pb-40 md:rounded-t-[60px] md:px-10 md:py-32 md:pb-48"
    >
      <FadeIn delay={0} y={40}>
        <h2 className="font-display mb-16 py-2 text-center text-[clamp(3.5rem,12.5vw,160px)] leading-[1.08] text-[#EEE9FB] sm:mb-20 md:mb-28">
          خدمات
        </h2>
      </FadeIn>

      <div className="mx-auto flex w-full max-w-5xl flex-col">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div className="flex flex-col gap-4 border-b border-[#EEE9FB]/15 py-8 last:border-b-0 sm:flex-row sm:items-center sm:gap-10 sm:py-10 md:gap-16 md:py-12">
              <span className="font-display shrink-0 text-[clamp(3.4rem,10.5vw,145px)] leading-none text-[#EEE9FB] tabular-nums sm:w-[1.5em]">
                {service.number}
              </span>
              <div className="flex flex-col gap-2 sm:gap-3">
                <h3 className="font-display text-[clamp(1.4rem,2.7vw,2.6rem)] leading-tight text-[#EEE9FB]">
                  {service.name}
                </h3>
                <p className="max-w-2xl text-[clamp(0.9rem,1.55vw,1.25rem)] font-light leading-[1.8] text-[#EEE9FB]/65">
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
