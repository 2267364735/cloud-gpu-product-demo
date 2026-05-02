import { useState } from 'react';
import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { ecosystem } from '../data/content';
import { Check, CheckCircle2 } from 'lucide-react';

const tierStyles: Record<
  string,
  { badge: string; badgeBg: string; border: string }
> = {
  gold: {
    badge: 'text-amber-700',
    badgeBg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  silver: {
    badge: 'text-slate-600',
    badgeBg: 'bg-slate-50',
    border: 'border-slate-200',
  },
  bronze: {
    badge: 'text-orange-700',
    badgeBg: 'bg-orange-50',
    border: 'border-orange-200',
  },
};

export default function EcosystemSection() {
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
    ecosystem.applicationForm.fields.forEach(field => {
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
      id="ecosystem"
      className="py-20 lg:py-28 bg-neutral-50"
    >
      <Container>
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {ecosystem.title}
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {ecosystem.description}
          </p>
        </div>

        {/* Tiers */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {ecosystem.tiers.map((tier, index) => {
            const style = tierStyles[tier.badgeColor];
            return (
              <div
                key={tier.level}
                className={`bg-white rounded-card p-6 border-2 ${style.border} hover:shadow-lg transition-all duration-300 hover:-translate-y-[5px] ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div
                  className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${style.badgeBg} ${style.badge} mb-4`}
                >
                  {tier.level}
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-neutral-900 mb-3">
                    准入要求
                  </h4>
                  <ul className="space-y-2">
                    {tier.requirements.map(req => (
                      <li
                        key={req}
                        className="flex items-start gap-2 text-sm text-neutral-600"
                      >
                        <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-neutral-900 mb-3">
                    合作权益
                  </h4>
                  <ul className="space-y-2">
                    {tier.benefits.map(benefit => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-sm text-neutral-600"
                      >
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Application Form */}
        <div
          className={`max-w-2xl mx-auto bg-white rounded-card p-8 border border-neutral-100 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" />
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                申请已提交
              </h3>
              <p className="text-neutral-600">
                我们将在 3 个工作日内审核并反馈结果
              </p>
            </div>
          ) : (
            <>
              <h3 className="text-xl font-bold text-neutral-900 mb-6">
                申请成为合作伙伴
              </h3>
              <form
                onSubmit={handleSubmit}
                className="grid sm:grid-cols-2 gap-4"
              >
                {ecosystem.applicationForm.fields.map(field => (
                  <div key={field.name} className="sm:col-span-1">
                    <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={formData[field.name] || ''}
                      onChange={e => handleChange(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      className={`w-full px-4 py-2.5 text-sm border rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${
                        errors[field.name]
                          ? 'border-red-400 bg-red-50'
                          : 'border-neutral-200'
                      }`}
                    />
                    {errors[field.name] && (
                      <p className="mt-1 text-xs text-red-500">
                        此字段为必填项
                      </p>
                    )}
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-primary text-white font-medium rounded-button hover:bg-primary-600 transition-colors duration-200"
                  >
                    {ecosystem.applicationForm.submitText}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
