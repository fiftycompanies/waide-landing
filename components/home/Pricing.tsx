"use client";

import { Check, Star } from "lucide-react";
import RevealWrapper from "@/components/shared/RevealWrapper";

const plans = [
  {
    name: "스타터",
    price: "99,000",
    period: "월",
    description: "처음 시작하는 인테리어 업체를 위한 기본 플랜",
    popular: false,
    features: [
      { text: "기본 홈페이지 제작", included: true },
      { text: "시공사례 포트폴리오", included: true },
      { text: "월 4회 블로그 자동 발행", included: true },
      { text: "기본 SEO 설정", included: true },
      { text: "상담 접수 폼", included: true },
      { text: "모바일 반응형", included: true },
      { text: "SEO 월간 리포트", included: false },
      { text: "커스텀 도메인 연결", included: false },
      { text: "프리미엄 템플릿", included: false },
    ],
    cta: "스타터 시작하기",
    gradient: "from-slate-600 to-slate-700",
  },
  {
    name: "프로",
    price: "199,000",
    period: "월",
    description: "적극적인 온라인 마케팅을 원하는 업체를 위한 프리미엄 플랜",
    popular: true,
    features: [
      { text: "프리미엄 템플릿 선택", included: true },
      { text: "시공사례 포트폴리오", included: true },
      { text: "월 8회 블로그 자동 발행", included: true },
      { text: "고급 SEO 최적화", included: true },
      { text: "실시간 카카오톡 알림", included: true },
      { text: "모바일 반응형", included: true },
      { text: "SEO 월간 리포트", included: true },
      { text: "커스텀 도메인 연결", included: true },
      { text: "전담 매니저 배정", included: true },
    ],
    cta: "프로 시작하기",
    gradient: "from-accent to-blue-600",
  },
];

export default function Pricing() {
  const handleScroll = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <RevealWrapper className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-sm font-medium mb-4">
            합리적인 가격
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            합리적인 요금제
          </h2>
          <p className="mt-4 text-text-secondary text-lg max-w-xl mx-auto">
            설치비 없이, 월 구독으로 시작하세요. 언제든 해지 가능합니다.
          </p>
        </RevealWrapper>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <RevealWrapper key={index} delay={index * 0.15}>
              <div
                className={`relative h-full rounded-2xl border-2 p-8 lg:p-10 transition-all duration-300 ${
                  plan.popular
                    ? "border-accent bg-white shadow-xl shadow-accent/10 scale-[1.02]"
                    : "border-border bg-white hover:border-border/80 hover:shadow-lg"
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-white text-sm font-semibold shadow-lg shadow-accent/30">
                      <Star className="w-3.5 h-3.5 fill-white" />
                      가장 인기
                    </div>
                  </div>
                )}

                {/* Plan header */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-text-secondary mb-6">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm text-text-muted">
                      {plan.period}
                    </span>
                    <span className="text-4xl lg:text-5xl font-extrabold text-primary">
                      {plan.price}
                    </span>
                    <span className="text-lg text-text-muted">원</span>
                  </div>
                  <p className="text-xs text-text-muted mt-2">
                    VAT 별도 | 설치비 무료
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <div
                        className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                          feature.included
                            ? "bg-secondary/10"
                            : "bg-slate-100"
                        }`}
                      >
                        <Check
                          className={`w-3 h-3 ${
                            feature.included
                              ? "text-secondary"
                              : "text-slate-300"
                          }`}
                        />
                      </div>
                      <span
                        className={`text-sm ${
                          feature.included
                            ? "text-text-primary"
                            : "text-text-muted line-through"
                        }`}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={handleScroll}
                  className={`w-full py-3.5 rounded-xl font-semibold text-base transition-all duration-200 ${
                    plan.popular
                      ? "bg-accent text-white hover:bg-accent-hover shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30"
                      : "bg-primary text-white hover:bg-primary-light"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </RevealWrapper>
          ))}
        </div>

        {/* Bottom note */}
        <RevealWrapper delay={0.3}>
          <p className="text-center text-sm text-text-muted mt-10">
            모든 요금제에 SSL 보안 인증서, CDN, 호스팅이 포함되어 있습니다.
          </p>
        </RevealWrapper>
      </div>
    </section>
  );
}
