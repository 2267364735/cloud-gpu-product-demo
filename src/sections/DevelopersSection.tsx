import { GitBranch, Star, ExternalLink } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { developers } from '../data/content';

export default function DevelopersSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      ref={sectionRef}
      id="developers"
      className="py-20 lg:py-28 bg-neutral-50"
    >
      <Container>
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            开发者
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            API 文档、SDK 与开源示例代码
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* API Docs */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">
              API 文档
            </h3>
            {developers.apiDocs.map((doc, index) => (
              <div
                key={doc.title}
                className={`bg-white rounded-card p-6 border border-neutral-100 hover:shadow-md transition-all duration-300 ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <h4 className="text-lg font-semibold text-neutral-900 mb-2">
                  {doc.title}
                </h4>
                <p className="text-sm text-neutral-600 mb-4">
                  {doc.description}
                </p>
                <div className="bg-neutral-900 rounded-lg p-3 font-mono text-xs overflow-x-auto">
                  <div className="flex items-center gap-2 mb-1">
                    {doc.methods.map(method => (
                      <span
                        key={method}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          method === 'GET'
                            ? 'bg-success/20 text-success'
                            : method === 'POST'
                              ? 'bg-primary/20 text-primary'
                              : 'bg-accent/20 text-accent'
                        }`}
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                  <code className="text-neutral-300">{doc.endpoint}</code>
                </div>
              </div>
            ))}
          </div>

          {/* GitHub Repos */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">
              开源示例
            </h3>
            {developers.githubRepos.map((repo, index) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`block bg-white rounded-card p-6 border border-neutral-100 hover:shadow-md hover:border-primary/30 transition-all duration-300 ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-neutral-600" />
                    <h4 className="text-base font-semibold text-neutral-900">
                      {repo.name}
                    </h4>
                  </div>
                  <ExternalLink className="w-4 h-4 text-neutral-400" />
                </div>
                <p className="text-sm text-neutral-600 mb-4">
                  {repo.description}
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <span className="text-sm text-neutral-700">
                      {repo.stars}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-primary" />
                    <span className="text-sm text-neutral-600">
                      {repo.language}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
