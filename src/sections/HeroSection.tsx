import { Server, ArrowRight, BookOpen, Calculator, Zap } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { heroContent } from '../data/content';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-900 pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: '2s' }}
      />

      <Container className="relative z-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 animate-fade-in-up">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-sm text-white/90">
                全新 NVIDIA H100 实例已上线
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up">
              {heroContent.title}
            </h1>

            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed animate-fade-in-up">
              {heroContent.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in-up">
              {/* Primary Button */}
              <a
                href={heroContent.buttons[0].href}
                className="inline-flex items-center gap-2 px-8 py-3 text-lg font-medium text-primary bg-white rounded-button hover:bg-white/95 hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                {heroContent.buttons[0].text}
                <ArrowRight className="w-5 h-5" />
              </a>

              {/* Secondary Button */}
              <a
                href={heroContent.buttons[1].href}
                className="group inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white border border-white/50 rounded-button hover:border-white transition-all duration-200"
              >
                <BookOpen className="w-5 h-5" />
                <span className="relative">
                  {heroContent.buttons[1].text}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
                </span>
              </a>

              {/* Tertiary Button */}
              <a
                href={heroContent.buttons[2].href}
                className="group inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white/80 hover:text-white transition-colors duration-200"
              >
                <Calculator className="w-5 h-5" />
                <span className="relative">
                  {heroContent.buttons[2].text}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Visual - Glassmorphism Card */}
          <div className="relative flex justify-center lg:justify-end animate-fade-in-up">
            <div className="relative w-full max-w-lg">
              {/* Main Server Illustration */}
              <div className="relative bg-white/10 backdrop-blur-xl rounded-card p-8 border border-white/20 shadow-2xl">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Server className="w-16 h-16 text-white" />
                  </div>
                </div>

                {/* GPU Specs Cards */}
                <div className="space-y-3">
                  {heroContent.specs.map(spec => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between p-3 bg-white/10 rounded-lg"
                    >
                      <span className="text-sm text-white/70">
                        {spec.label}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-success/20 rounded-full blur-xl" />
              </div>

              {/* Floating Badge with twinkle animation */}
              <div className="absolute -top-4 -left-4 bg-white rounded-card px-4 py-2 shadow-lg animate-float">
                <div className="flex items-center gap-2">
                  <div className="relative w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                    <Zap className="w-4 h-4 text-success" />
                    <div className="absolute inset-0 bg-success/30 rounded-full animate-ping" />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500">性能提升</p>
                    <p className="text-sm font-bold text-neutral-900">3.5x</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          aria-hidden="true"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
