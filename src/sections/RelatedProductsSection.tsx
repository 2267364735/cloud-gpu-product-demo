import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { relatedProducts } from '../data/content';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  cvm: ({ className }) => (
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
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  vpc: ({ className }) => (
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
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  k8s: ({ className }) => (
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
      <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 10V4" />
      <path d="M10 14l-5.2 2.6" />
      <path d="M14 14l5.2 2.6" />
    </svg>
  ),
  storage: ({ className }) => (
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
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
  monitor: ({ className }) => (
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
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <path d="M6 10l3 3 4-4 5 5" />
    </svg>
  ),
};

export default function RelatedProductsSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.2 });
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const cardWidth = 300;
    const newIndex =
      direction === 'left'
        ? Math.max(0, activeIndex - 1)
        : Math.min(relatedProducts.length - 1, activeIndex + 1);
    setActiveIndex(newIndex);
    scrollRef.current.scrollTo({
      left: newIndex * cardWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section ref={sectionRef} id="products" className="py-20 lg:py-28 bg-white">
      <Container>
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2
              className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-2 transition-all duration-700 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              关联产品
            </h2>
            <p
              className={`text-lg text-neutral-600 transition-all duration-700 delay-100 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              与 GPU 实例深度集成的云产品生态
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => handleScroll('left')}
              className="p-2 rounded-full border border-neutral-200 hover:border-primary hover:text-primary transition-colors duration-200 disabled:opacity-30"
              disabled={activeIndex === 0}
              aria-label="向左滚动"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="p-2 rounded-full border border-neutral-200 hover:border-primary hover:text-primary transition-colors duration-200 disabled:opacity-30"
              disabled={activeIndex === relatedProducts.length - 1}
              aria-label="向右滚动"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Container>

      {/* Scroll Container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scrollbar-hide pb-4"
        style={{
          scrollPaddingLeft: '2rem',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <Container className="!px-0">
          <div className="flex gap-6">
            {relatedProducts.map((product, index) => {
              const IconComponent = iconMap[product.icon];
              const isActive = index === activeIndex;
              return (
                <a
                  key={product.name}
                  href={product.link}
                  onClick={() => setActiveIndex(index)}
                  className={`flex-shrink-0 w-[280px] sm:w-[300px] bg-white rounded-card p-6 border-2 transition-all duration-300 hover:-translate-y-[5px] hover:shadow-lg snap-start ${
                    isActive
                      ? 'border-primary shadow-md'
                      : 'border-neutral-100 hover:border-primary/50'
                  }`}
                >
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-primary" />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-sm text-primary font-medium">
                    <span>了解更多</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </a>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}
