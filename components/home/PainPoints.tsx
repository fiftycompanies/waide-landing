"use client";

import { Camera, CreditCard, Search, MessageSquare } from "lucide-react";
import RevealWrapper from "@/components/shared/RevealWrapper";

const painPoints = [
  {
    icon: Camera,
    title: "블로그에 시공 사진만\n올리고 있진 않으신가요?",
    description:
      "네이버 블로그만으로는 전문성을 보여주기 어렵습니다. 고객은 업체의 공식 홈페이지를 먼저 찾습니다.",
    gradient: "from-blue-500/10 to-cyan-500/10",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-500",
  },
  {
    icon: CreditCard,
    title: "홈페이지 만들면 수백만원,\n유지비도 부담",
    description:
      "에이전시에 맡기면 초기 비용만 300~500만원. 수정할 때마다 추가 비용이 발생합니다.",
    gradient: "from-rose-500/10 to-orange-500/10",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-500",
  },
  {
    icon: Search,
    title: "SEO? 키워드?\n뭘 해야 할지 모르겠다",
    description:
      "검색 최적화가 중요한 건 알지만, 시간도 지식도 부족합니다. 전문가 없이는 시작이 어렵습니다.",
    gradient: "from-amber-500/10 to-yellow-500/10",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-500",
  },
  {
    icon: MessageSquare,
    title: "상담 문의가\n안 들어와서 답답하다",
    description:
      "좋은 실력이 있는데 고객이 찾아오지 않습니다. 온라인 유입 경로가 부족하기 때문입니다.",
    gradient: "from-emerald-500/10 to-teal-500/10",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-500",
  },
];

export default function PainPoints() {
  return (
    <section id="pain-points" className="py-24 lg:py-32 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <RevealWrapper className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-rose-50 text-rose-600 text-sm font-medium mb-4">
            인테리어 업체의 고민
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            이런 고민,
            <br />
            하고 계신가요?
          </h2>
          <p className="mt-4 text-text-secondary text-lg max-w-xl mx-auto">
            실력은 충분한데, 온라인에서 고객을 만나기 어려우신가요?
          </p>
        </RevealWrapper>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <RevealWrapper key={index} delay={index * 0.1}>
                <div
                  className={`group relative h-full p-6 lg:p-8 rounded-2xl bg-gradient-to-br ${point.gradient} border border-white/60 hover:border-white/80 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                >
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl ${point.iconBg} flex items-center justify-center mb-5`}
                  >
                    <Icon className={`w-6 h-6 ${point.iconColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-primary leading-snug whitespace-pre-line mb-3">
                    {point.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
