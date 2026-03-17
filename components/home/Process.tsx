"use client";

import { ClipboardList, Cpu, Rocket } from "lucide-react";
import RevealWrapper from "@/components/shared/RevealWrapper";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "정보 입력",
    description: "업체명, 연락처, 서비스 지역만 알려주세요. 간단한 폼 작성으로 시작합니다.",
    gradient: "from-blue-500 to-blue-600",
    lightBg: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI가 제작",
    description: "3일 안에 전문 홈페이지가 완성됩니다. AI가 업종에 맞는 최적의 디자인을 구성합니다.",
    gradient: "from-violet-500 to-violet-600",
    lightBg: "bg-violet-50",
    textColor: "text-violet-600",
  },
  {
    number: "03",
    icon: Rocket,
    title: "자동 운영",
    description: "블로그 발행, SEO, 상담 접수 자동화. 업체는 시공에만 집중하세요.",
    gradient: "from-emerald-500 to-emerald-600",
    lightBg: "bg-emerald-50",
    textColor: "text-emerald-600",
  },
];

export default function Process() {
  return (
    <section className="py-24 lg:py-32 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <RevealWrapper className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-violet-50 text-violet-600 text-sm font-medium mb-4">
            간단한 시작
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            3단계로 시작하세요
          </h2>
          <p className="mt-4 text-text-secondary text-lg max-w-xl mx-auto">
            복잡한 과정 없이, 가장 쉬운 방법으로 전문 홈페이지를 만들 수 있습니다.
          </p>
        </RevealWrapper>

        {/* Steps */}
        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-[100px] left-[16.67%] right-[16.67%] h-[2px]">
            <div className="w-full h-full bg-gradient-to-r from-blue-200 via-violet-200 to-emerald-200 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <RevealWrapper key={index} delay={index * 0.15}>
                  <div className="relative text-center group">
                    {/* Step number circle */}
                    <div className="relative inline-flex items-center justify-center mb-8">
                      <div
                        className={`w-[120px] h-[120px] rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      {/* Number badge */}
                      <div
                        className={`absolute -top-1 -right-1 w-10 h-10 rounded-full ${step.lightBg} border-4 border-white flex items-center justify-center`}
                      >
                        <span
                          className={`text-xs font-bold ${step.textColor}`}
                        >
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl lg:text-2xl font-bold text-primary mb-3">
                      {step.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>

                    {/* Mobile connector */}
                    {index < steps.length - 1 && (
                      <div className="lg:hidden flex justify-center mt-8">
                        <div className="w-[2px] h-8 bg-gradient-to-b from-border to-transparent rounded-full" />
                      </div>
                    )}
                  </div>
                </RevealWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
