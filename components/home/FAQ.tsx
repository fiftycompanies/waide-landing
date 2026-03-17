"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import RevealWrapper from "@/components/shared/RevealWrapper";

const faqs = [
  {
    question: "홈페이지를 직접 수정할 수 있나요?",
    answer:
      "네, 관리자 패널을 통해 텍스트, 이미지, 시공사례 등을 직접 수정할 수 있습니다. 코딩 지식 없이도 쉽게 관리할 수 있도록 설계되어 있으며, 필요시 담당 매니저가 수정을 도와드립니다.",
  },
  {
    question: "계약 기간이 있나요?",
    answer:
      "계약 기간 없이 월 단위로 이용 가능합니다. 언제든지 해지할 수 있으며, 해지 시 다음 결제일부터 서비스가 종료됩니다. 해지 수수료도 없습니다.",
  },
  {
    question: "블로그 글은 어떻게 작성되나요?",
    answer:
      "AI가 인테리어 업종에 맞는 전문 콘텐츠를 자동으로 작성합니다. 업체의 서비스 지역, 전문 분야를 분석하여 지역 키워드 기반의 SEO 최적화된 글을 발행합니다. 작성된 글은 발행 전 검토할 수 있습니다.",
  },
  {
    question: "기존 네이버 블로그도 같이 관리되나요?",
    answer:
      "와이드 홈페이지의 블로그는 자체 블로그 시스템입니다. 기존 네이버 블로그는 별도로 운영하시면 되며, 네이버 블로그와 와이드 홈페이지를 함께 운영하면 검색 노출 효과가 더욱 높아집니다.",
  },
  {
    question: "홈페이지 제작에 얼마나 걸리나요?",
    answer:
      "기본 정보 입력 후 영업일 기준 3일 이내에 초안이 완성됩니다. 시공사례 사진과 업체 소개 자료를 미리 준비해 주시면 더 빠르게 완성할 수 있습니다.",
  },
  {
    question: "도메인은 어떻게 되나요?",
    answer:
      "스타터 플랜은 waide.kr 하위 도메인(예: yourcompany.waide.kr)을 제공합니다. 프로 플랜은 원하시는 커스텀 도메인(예: www.yourcompany.co.kr)을 연결해 드립니다. 도메인 구매 비용은 별도입니다.",
  },
];

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <RevealWrapper delay={index * 0.08}>
      <div className="border-b border-border last:border-b-0">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between gap-4 py-5 lg:py-6 text-left group"
          aria-expanded={isOpen}
        >
          <span className="text-base lg:text-lg font-semibold text-primary group-hover:text-accent transition-colors pr-4">
            {question}
          </span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0"
          >
            <ChevronDown
              className={`w-5 h-5 transition-colors ${
                isOpen ? "text-accent" : "text-text-muted"
              }`}
            />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
              className="overflow-hidden"
            >
              <p className="pb-5 lg:pb-6 text-text-secondary leading-relaxed pr-12">
                {answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </RevealWrapper>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <RevealWrapper className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-50 text-amber-600 text-sm font-medium mb-4">
            궁금한 점
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            자주 묻는 질문
          </h2>
          <p className="mt-4 text-text-secondary text-lg">
            궁금한 점이 더 있으시다면 언제든 상담을 요청해 주세요.
          </p>
        </RevealWrapper>

        {/* FAQ Items */}
        <div className="bg-white rounded-2xl border border-border px-6 lg:px-8">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
