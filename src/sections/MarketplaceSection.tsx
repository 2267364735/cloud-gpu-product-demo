import { Star, Download, ExternalLink } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { marketplace } from '../data/content';

function formatDownloads(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
}

export default function MarketplaceSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      ref={sectionRef}
      id="marketplace"
      className="py-20 lg:py-28 bg-white"
    >
      <Container>
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            云市场
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            GPU 优化镜像，一键部署，开箱即用
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {marketplace.map((item, index) => (
            <div
              key={item.name}
              className={`bg-white rounded-card p-6 border border-neutral-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-[5px] ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                    {item.name}
                  </h3>
                  <span className="text-xs text-neutral-500 font-mono">
                    v{item.version}
                  </span>
                </div>
                <span className="px-2 py-1 text-xs font-medium text-success bg-success-50 rounded-full">
                  {item.price}
                </span>
              </div>

              <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                {item.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {item.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs text-neutral-600 bg-neutral-100 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= Math.floor(item.rating)
                            ? 'text-accent fill-accent'
                            : 'text-neutral-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-neutral-700">
                    {item.rating.toFixed(1)}
                    <span className="text-neutral-400">/5.0</span>
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-neutral-500">
                  <Download className="w-3.5 h-3.5" />
                  <span>{formatDownloads(item.downloads)}</span>
                </div>
              </div>

              <a
                href="#"
                className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 text-sm font-medium text-primary border border-primary rounded-button hover:bg-primary hover:text-white transition-all duration-200"
              >
                <ExternalLink className="w-4 h-4" />
                查看详情
              </a>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
