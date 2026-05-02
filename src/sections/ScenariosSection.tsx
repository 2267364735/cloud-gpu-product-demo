import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { scenarios } from '../data/content';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  ai: ({ className }) => (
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
      <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
      <path d="M9 21h6" />
    </svg>
  ),
  render: ({ className }) => (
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
      <path d="M12 2l-10 6v8l10 6 10-6V8L12 2z" />
      <path d="M12 12L2 8" />
      <path d="M12 12v10" />
      <path d="M12 12l10-4" />
    </svg>
  ),
  compute: ({ className }) => (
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
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 9h8" />
      <path d="M8 13h5" />
      <path d="M8 17h3" />
    </svg>
  ),
  video: ({ className }) => (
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
      <rect x="2" y="2" width="20" height="14" rx="2" ry="2" />
      <path d="M7 22l5-5 5 5" />
      <path d="M12 16v6" />
      <circle cx="10" cy="8" r="1" />
      <circle cx="14" cy="8" r="1" />
      <path d="M10 11c.5.5 1.5 1 3 1s2.5-.5 3-1" />
    </svg>
  ),
};

export default function ScenariosSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      ref={sectionRef}
      id="scenarios"
      className="py-20 lg:py-28 bg-white"
    >
      <Container>
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            应用场景
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            覆盖主流 GPU 计算场景，提供开箱即用的解决方案
          </p>
        </div>

        {/* Scenarios Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {scenarios.map((scenario, index) => {
            const IconComponent = iconMap[scenario.icon];
            return (
              <div
                key={scenario.title}
                className={`group bg-white rounded-card p-6 border border-neutral-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-[5px] ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: `${200 + index * 100}ms`,
                }}
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  {IconComponent && (
                    <IconComponent className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                  )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                  {scenario.title}
                </h3>

                {/* Industries */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {scenario.industries.map(industry => (
                    <span
                      key={industry}
                      className="inline-flex px-2.5 py-1 text-xs font-medium text-primary bg-primary-50 rounded-full"
                    >
                      {industry}
                    </span>
                  ))}
                </div>

                {/* Value */}
                <p className="text-sm text-neutral-600 leading-relaxed">
                  <span className="font-semibold text-neutral-900">
                    {scenario.value}
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
