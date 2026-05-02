import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { cases } from '../data/content';

export default function CasesSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      ref={sectionRef}
      id="cases"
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
            客户案例
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            覆盖互联网、游戏、自动驾驶、科研等领域
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((item, index) => (
            <div
              key={item.name}
              className={`group relative bg-white rounded-card border border-neutral-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-[5px] ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${200 + index * 100}ms`,
              }}
            >
              {/* Logo Placeholder */}
              <div className="h-32 flex items-center justify-center bg-neutral-50 relative overflow-hidden">
                <div className="w-16 h-16 bg-neutral-200 rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-neutral-400">
                    {item.name.charAt(0)}
                  </span>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white text-sm font-medium px-4 text-center">
                    查看详情
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-neutral-900 mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {item.case}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
