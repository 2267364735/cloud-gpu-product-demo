import { FileText, Download, Leaf, GraduationCap } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { aboutUs } from '../data/content';

export default function AboutUsSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section ref={sectionRef} id="about" className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            了解我们
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            技术白皮书、社会责任与可持续发展
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* White Papers */}
          <div
            className={`transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-xl font-bold text-neutral-900 mb-6">
              技术白皮书
            </h3>
            <div className="space-y-4">
              {aboutUs.whitePapers.map(paper => (
                <div
                  key={paper.title}
                  className="flex items-start gap-4 bg-neutral-50 rounded-card p-5 border border-neutral-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base font-semibold text-neutral-900 mb-1">
                      {paper.title}
                    </h4>
                    <p className="text-sm text-neutral-600 mb-3">
                      {paper.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-neutral-500">
                        {paper.pages} 页
                      </span>
                      <a
                        href={paper.downloadUrl}
                        className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary-700 font-medium transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        下载 PDF
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Responsibility */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-xl font-bold text-neutral-900 mb-6">
              社会责任
            </h3>
            <div className="space-y-4">
              {aboutUs.socialResponsibility.map(item => (
                <div
                  key={item.title}
                  className="bg-neutral-50 rounded-card p-5 border border-neutral-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 bg-success-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.title.includes('教育') ? (
                        <GraduationCap className="w-5 h-5 text-success" />
                      ) : (
                        <Leaf className="w-5 h-5 text-success" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-neutral-900 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-neutral-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-neutral-500">项目影响</span>
                      <span className="text-xs font-semibold text-success">
                        {item.impact}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-success rounded-full transition-all duration-1000"
                        style={{
                          width: isInView ? '85%' : '0%',
                          transitionDelay: '500ms',
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
