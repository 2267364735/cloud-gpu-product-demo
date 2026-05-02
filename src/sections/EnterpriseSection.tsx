import { useState } from 'react';
import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { enterprise } from '../data/content';
import { CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  dedicated: ({ className }) => (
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
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  sla: ({ className }) => (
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
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  discount: ({ className }) => (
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
      <line x1="19" y1="5" x2="5" y2="19" />
      <circle cx="6.5" cy="6.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  ),
};

export default function EnterpriseSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name] && value.trim()) {
      setErrors(prev => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, boolean> = {};
    enterprise.managerForm.fields.forEach(field => {
      if (!formData[field.name]?.trim()) {
        newErrors[field.name] = true;
      }
    });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="enterprise"
      className="py-20 lg:py-28 bg-neutral-50"
    >
      <Container>
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {enterprise.title}
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {enterprise.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Services */}
          <div className="space-y-6">
            {enterprise.services.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <div
                  key={service.title}
                  className={`flex items-start gap-4 bg-white rounded-card p-6 border border-neutral-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-[5px] ${
                    isInView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    {IconComponent && (
                      <IconComponent className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                      {service.title}
                    </h3>
                    <p className="text-sm text-neutral-600">{service.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Form */}
          <div
            className={`bg-white rounded-card p-8 border border-neutral-100 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" />
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  提交成功
                </h3>
                <p className="text-neutral-600">
                  我们的专属客户经理将在 24 小时内与您联系
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-neutral-900 mb-6">
                  {enterprise.managerForm.title}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {enterprise.managerForm.fields.map(field => (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                        {field.label}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          value={formData[field.name] || ''}
                          onChange={e =>
                            handleChange(field.name, e.target.value)
                          }
                          placeholder={field.placeholder}
                          rows={4}
                          className={`w-full px-4 py-2.5 text-sm border rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${
                            errors[field.name]
                              ? 'border-red-400 bg-red-50'
                              : 'border-neutral-200'
                          }`}
                        />
                      ) : (
                        <input
                          type="text"
                          value={formData[field.name] || ''}
                          onChange={e =>
                            handleChange(field.name, e.target.value)
                          }
                          placeholder={field.placeholder}
                          className={`w-full px-4 py-2.5 text-sm border rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${
                            errors[field.name]
                              ? 'border-red-400 bg-red-50'
                              : 'border-neutral-200'
                          }`}
                        />
                      )}
                      {errors[field.name] && (
                        <p className="mt-1 text-xs text-red-500">
                          此字段为必填项
                        </p>
                      )}
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-primary text-white font-medium rounded-button hover:bg-primary-600 transition-colors duration-200"
                  >
                    {enterprise.managerForm.submitText}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
