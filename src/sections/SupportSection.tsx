import { useState } from 'react';
import { Container } from '../components/layout/Container';
import { useInView } from '../hooks/useInView';
import { support } from '../data/content';
import {
  CheckCircle2,
  Phone,
  MessageSquare,
  MessageCircle,
} from 'lucide-react';

const priorityColors = [
  {
    label: '紧急',
    bg: 'bg-red-50',
    text: 'text-red-600',
    border: 'border-red-200',
  },
  {
    label: '高',
    bg: 'bg-orange-50',
    text: 'text-orange-600',
    border: 'border-orange-200',
  },
  {
    label: '中',
    bg: 'bg-yellow-50',
    text: 'text-yellow-600',
    border: 'border-yellow-200',
  },
  {
    label: '低',
    bg: 'bg-neutral-50',
    text: 'text-neutral-600',
    border: 'border-neutral-200',
  },
];

const channelIcons: Record<string, React.ReactNode> = {
  '7×24小时热线': <Phone className="w-5 h-5" />,
  在线客服: <MessageSquare className="w-5 h-5" />,
  企业微信: <MessageCircle className="w-5 h-5" />,
};

export default function SupportSection() {
  const [sectionRef, isInView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [ticketData, setTicketData] = useState({
    category: '',
    priority: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      ticketData.category &&
      ticketData.priority &&
      ticketData.description.trim()
    ) {
      setSubmitted(true);
    }
  };

  return (
    <section ref={sectionRef} id="support" className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            客户支持
          </h2>
          <p
            className={`text-lg text-neutral-600 max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            多渠道技术支持，SLA 保障体系
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: SLA + Contact */}
          <div className="space-y-8">
            {/* SLA Table */}
            <div
              className={`transition-all duration-700 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <h3 className="text-xl font-bold text-neutral-900 mb-4">
                SLA 保障
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-neutral-100">
                      <th className="py-3 px-4 text-sm font-semibold text-neutral-700">
                        服务指标
                      </th>
                      <th className="py-3 px-4 text-sm font-semibold text-neutral-700">
                        标准版
                      </th>
                      <th className="py-3 px-4 text-sm font-semibold text-neutral-700 bg-primary-50">
                        企业版
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {support.slaGuarantees.map(sla => (
                      <tr
                        key={sla.metric}
                        className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors"
                      >
                        <td className="py-3 px-4 text-sm text-neutral-700">
                          {sla.metric}
                        </td>
                        <td className="py-3 px-4 text-sm text-neutral-700">
                          {sla.standard}
                        </td>
                        <td className="py-3 px-4 text-sm font-medium text-primary bg-primary-50/30">
                          {sla.enterprise}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Contact Channels */}
            <div
              className={`transition-all duration-700 delay-100 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <h3 className="text-xl font-bold text-neutral-900 mb-4">
                联系方式
              </h3>
              <div className="space-y-3">
                {support.supportChannels.map(channel => (
                  <div
                    key={channel.channel}
                    className="flex items-center gap-3 p-4 bg-neutral-50 rounded-card"
                  >
                    <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary">
                      {channelIcons[channel.channel]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">
                        {channel.channel}
                      </p>
                      <p className="text-xs text-neutral-600">
                        {channel.contact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Ticket Form */}
          <div
            className={`bg-white rounded-card p-8 border border-neutral-100 transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" />
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  工单提交成功
                </h3>
                <p className="text-neutral-600">支持团队将在承诺时间内响应</p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-neutral-900 mb-6">
                  {support.ticketSystem.title}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                      问题类型
                    </label>
                    <select
                      value={ticketData.category}
                      onChange={e =>
                        setTicketData(p => ({ ...p, category: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 text-sm border border-neutral-200 rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white"
                    >
                      <option value="">请选择问题类型</option>
                      {support.ticketSystem.categories.map(cat => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                      优先级
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {support.ticketSystem.priorityLevels.map((level, idx) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() =>
                            setTicketData(p => ({ ...p, priority: level }))
                          }
                          className={`px-3 py-2 text-xs font-medium rounded-input border transition-all ${
                            ticketData.priority === level
                              ? `${priorityColors[idx].bg} ${priorityColors[idx].text} ${priorityColors[idx].border}`
                              : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                      问题描述
                    </label>
                    <textarea
                      value={ticketData.description}
                      onChange={e =>
                        setTicketData(p => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      placeholder="请详细描述您遇到的问题"
                      rows={5}
                      className="w-full px-4 py-2.5 text-sm border border-neutral-200 rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-primary text-white font-medium rounded-button hover:bg-primary-600 transition-colors duration-200"
                  >
                    提交工单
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
