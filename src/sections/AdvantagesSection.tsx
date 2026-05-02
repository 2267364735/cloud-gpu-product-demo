import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { advantages } from '../data/content';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  parallel: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="4" height="18" rx="1" />
      <rect x="10" y="3" width="4" height="18" rx="1" />
      <rect x="18" y="3" width="4" height="18" rx="1" />
    </svg>
  ),
  scale: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="M7 16l5-5 3 3 5-5" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  security: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
};

export default function AdvantagesSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({
    threshold: 0.2,
  });

  return (
    <section
      ref={sectionRef}
      id="advantages"
      className="py-20 lg:py-28 bg-neutral-50"
    >
      <Container>
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            产品优势
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            基于 NVIDIA A100 GPU 的云计算实例，面向大规模并行计算场景优化
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {advantages.map((item, index) => {
            const IconComponent = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className={`transition-all duration-700 ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: `${200 + index * 150}ms`,
                }}
              >
                <div className="h-full bg-white rounded-card p-6 border border-neutral-100 hover:-translate-y-[5px] hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  {/* Icon */}
                  <div className="mx-auto mb-6 w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    {IconComponent && (
                      <IconComponent className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3 text-center">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-neutral-600 leading-relaxed text-center mb-4">
                    {item.description}
                  </p>

                  {/* Stat */}
                  <div className="text-center pt-4 border-t border-neutral-100">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                        <polyline points="16 7 22 7 22 13" />
                      </svg>
                      {item.stat}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
