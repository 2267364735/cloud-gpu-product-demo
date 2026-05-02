import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { solutions } from '../data/content';

export default function SolutionsSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="py-20 lg:py-28 bg-neutral-50"
    >
      <Container>
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            解决方案
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            面向不同行业场景的 GPU 计算解决方案
          </p>
        </div>

        <div className="space-y-12">
          {solutions.map((item, index) => (
            <div
              key={item.title}
              className={`bg-white rounded-card border border-neutral-100 overflow-hidden hover:shadow-lg transition-all duration-500 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Left: Solution Info */}
                <div className="p-8 lg:p-10">
                  <span className="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary-50 rounded-full mb-4">
                    {item.industry}
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <ul className="space-y-3">
                    {item.features.map(feature => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-neutral-700"
                      >
                        <svg
                          className="w-4 h-4 text-success flex-shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Case Card */}
                <div className="p-8 lg:p-10 bg-primary-50/50 border-l border-neutral-100">
                  <div className="h-full flex flex-col justify-center">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-4">
                      客户案例
                    </span>
                    <h4 className="font-bold text-neutral-900 mb-4">
                      {item.case.client}
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-neutral-500">挑战：</span>
                        <span className="text-neutral-700">
                          {item.case.challenge}
                        </span>
                      </div>
                      <div>
                        <span className="text-neutral-500">方案：</span>
                        <span className="text-neutral-700">
                          {item.case.solution}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-primary-100">
                        <span className="text-neutral-500">结果：</span>
                        <span className="font-semibold text-success">
                          {item.case.result}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
