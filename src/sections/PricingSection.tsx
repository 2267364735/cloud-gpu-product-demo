import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { pricing } from '../data/content';

export default function PricingSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section ref={sectionRef} id="pricing" className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {pricing.title}
          </h2>
          <p
            className={`text-lg text-neutral-600 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {pricing.description}
          </p>
        </div>

        {/* Price Table */}
        <div className="overflow-x-auto mb-16">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-neutral-200">
                <th className="py-4 px-4 text-sm font-semibold text-neutral-700">
                  型号
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-neutral-700">
                  vCPU
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-neutral-700">
                  内存
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-neutral-700">
                  GPU配置
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-neutral-700">
                  按量价格
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-neutral-700">
                  竞价实例
                </th>
              </tr>
            </thead>
            <tbody>
              {pricing.models.map((model, index) => {
                const isA100 = model.name === 'NVIDIA A100';
                return (
                  <tr
                    key={model.name}
                    className={`border-b border-neutral-100 transition-colors duration-200 hover:bg-primary-50/30 ${
                      isA100
                        ? 'bg-primary-50/50 font-semibold border-l-4 border-l-primary'
                        : index % 2 === 1
                          ? 'bg-neutral-50/50'
                          : ''
                    }`}
                  >
                    <td className="py-4 px-4 text-sm text-neutral-900">
                      {isA100 && (
                        <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      )}
                      {model.name}
                    </td>
                    <td className="py-4 px-4 text-sm text-neutral-700">
                      {model.vcpu}
                    </td>
                    <td className="py-4 px-4 text-sm text-neutral-700">
                      {model.memory}
                    </td>
                    <td className="py-4 px-4 text-sm text-neutral-700">
                      {model.gpu}
                    </td>
                    <td className="py-4 px-4 text-sm text-neutral-900 font-medium">
                      ¥{model.price.toFixed(2)}/h
                    </td>
                    <td className="py-4 px-4 text-sm text-success">
                      ¥{model.spot_price.toFixed(2)}/h
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <h3 className="text-xl font-bold text-neutral-900 mb-6">
            型号性能对比
          </h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-100">
                {pricing.comparison.headers.map(header => (
                  <th
                    key={header}
                    className="py-3 px-4 text-sm font-semibold text-neutral-700"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricing.comparison.rows.map((row, index) => (
                <tr
                  key={row[0]}
                  className={`border-b border-neutral-100 transition-colors duration-200 hover:bg-primary-50/30 ${
                    index % 2 === 1 ? 'bg-neutral-50/30' : ''
                  }`}
                >
                  {row.map(cell => (
                    <td
                      key={cell}
                      className="py-3 px-4 text-sm text-neutral-700"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
