"use client";

import {
  Sparkles,
  FileText,
  Images,
  MessageCircle,
} from "lucide-react";
import RevealWrapper from "@/components/shared/RevealWrapper";

const features = [
  {
    icon: Sparkles,
    title: "AI 자동 홈페이지 생성",
    description:
      "업체 정보만 입력하면 AI가 전문 홈페이지를 완성합니다. 디자인, 콘텐츠, 구조까지 모두 자동으로 최적화됩니다.",
    details: [
      "업종에 맞는 최적화된 레이아웃",
      "전문 카피라이팅 자동 생성",
      "모바일 완벽 대응",
    ],
    gradient: "from-blue-600 to-indigo-700",
    lightGradient: "from-blue-50 to-indigo-50",
    accentColor: "text-blue-600",
    dotColor: "bg-blue-500",
  },
  {
    icon: FileText,
    title: "SEO 최적화 블로그",
    description:
      "매월 8개의 블로그가 자동 발행되어 검색 상위 노출됩니다. 지역 키워드를 분석해 고객이 검색하는 콘텐츠를 만듭니다.",
    details: [
      "지역 기반 키워드 자동 분석",
      "전문적인 인테리어 콘텐츠",
      "구글, 네이버 검색 최적화",
    ],
    gradient: "from-emerald-600 to-teal-700",
    lightGradient: "from-emerald-50 to-teal-50",
    accentColor: "text-emerald-600",
    dotColor: "bg-emerald-500",
  },
  {
    icon: Images,
    title: "시공사례 포트폴리오",
    description:
      "Before/After 슬라이더로 시공 실력을 한눈에 보여줍니다. 프로젝트별로 정리된 포트폴리오가 신뢰를 만듭니다.",
    details: [
      "Before/After 비교 슬라이더",
      "카테고리별 프로젝트 분류",
      "고해상도 이미지 갤러리",
    ],
    gradient: "from-violet-600 to-purple-700",
    lightGradient: "from-violet-50 to-purple-50",
    accentColor: "text-violet-600",
    dotColor: "bg-violet-500",
  },
  {
    icon: MessageCircle,
    title: "실시간 상담 접수",
    description:
      "고객 문의가 곧바로 카카오톡/문자로 전달됩니다. 놓치는 상담 없이 즉시 응대할 수 있습니다.",
    details: [
      "카카오톡 알림 즉시 전달",
      "상담 내용 자동 정리",
      "영업시간 외 자동 응답",
    ],
    gradient: "from-amber-500 to-orange-600",
    lightGradient: "from-amber-50 to-orange-50",
    accentColor: "text-amber-600",
    dotColor: "bg-amber-500",
  },
];

export default function Solution() {
  return (
    <section id="service" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <RevealWrapper className="text-center mb-16 lg:mb-24">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            핵심 기능
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            와이드가 해결합니다
          </h2>
          <p className="mt-4 text-text-secondary text-lg max-w-xl mx-auto">
            인테리어 업체에 필요한 온라인 마케팅, AI가 전부 처리합니다.
          </p>
        </RevealWrapper>

        {/* Feature items - alternating layout */}
        <div className="space-y-20 lg:space-y-32">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={index}
                className={`flex flex-col ${
                  isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                } items-center gap-12 lg:gap-16`}
              >
                {/* Visual */}
                <RevealWrapper
                  direction={isReversed ? "right" : "left"}
                  delay={0.1}
                  className="w-full lg:w-1/2"
                >
                  <div
                    className={`relative aspect-[4/3] rounded-2xl bg-gradient-to-br ${feature.gradient} overflow-hidden`}
                  >
                    {/* Decorative elements */}
                    <div className="absolute inset-0 opacity-20">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `
                            radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%),
                            radial-gradient(circle at 70% 70%, rgba(255,255,255,0.15) 0%, transparent 50%)
                          `,
                        }}
                      />
                    </div>

                    {/* Mockup UI */}
                    <div className="absolute inset-6 sm:inset-8 lg:inset-10 flex items-center justify-center">
                      <div className="w-full max-w-sm bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-6 shadow-2xl">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="h-3 w-24 bg-white/30 rounded-full" />
                            <div className="h-2 w-16 bg-white/15 rounded-full mt-1.5" />
                          </div>
                        </div>
                        <div className="space-y-2.5">
                          <div className="h-2.5 w-full bg-white/15 rounded-full" />
                          <div className="h-2.5 w-4/5 bg-white/15 rounded-full" />
                          <div className="h-2.5 w-3/5 bg-white/15 rounded-full" />
                        </div>
                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                          <div className="h-16 bg-white/10 rounded-lg" />
                          <div className="h-16 bg-white/10 rounded-lg" />
                        </div>
                      </div>
                    </div>

                    {/* Floating badge */}
                    <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/15 backdrop-blur-sm rounded-full border border-white/20">
                      <span className="text-xs font-semibold text-white">
                        AI Powered
                      </span>
                    </div>
                  </div>
                </RevealWrapper>

                {/* Text content */}
                <RevealWrapper
                  direction={isReversed ? "left" : "right"}
                  delay={0.2}
                  className="w-full lg:w-1/2"
                >
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${feature.lightGradient} mb-4`}
                  >
                    <Icon className={`w-4 h-4 ${feature.accentColor}`} />
                    <span
                      className={`text-xs font-semibold ${feature.accentColor}`}
                    >
                      Feature {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary leading-snug mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary text-base lg:text-lg leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {/* Detail list */}
                  <ul className="space-y-3">
                    {feature.details.map((detail, detailIndex) => (
                      <li
                        key={detailIndex}
                        className="flex items-center gap-3 text-text-secondary"
                      >
                        <span
                          className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${feature.dotColor}`}
                        />
                        <span className="text-sm lg:text-base">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </RevealWrapper>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
