export default function Footer() {
  return (
    <footer className="bg-primary text-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-extrabold text-white tracking-tight">
                WAIDE
              </span>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/10 text-white/70">
                와이드
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4 max-w-md">
              인테리어 업체를 위한 AI 홈페이지 솔루션.
              <br />
              시공사례, 블로그, SEO까지 자동으로 관리하는 올인원 서비스.
            </p>
            <div className="text-xs space-y-1 text-white/40">
              <p>(주)와이드 | 사업자등록번호: 000-00-00000</p>
              <p>서울특별시 강남구 테헤란로 000, 00층</p>
              <p>대표: 홍길동 | 이메일: contact@waide.kr</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">바로가기</h4>
            <ul className="space-y-2.5">
              {[
                { href: "#service", label: "서비스 소개" },
                { href: "#pricing", label: "요금제" },
                { href: "#faq", label: "자주 묻는 질문" },
                { href: "#contact", label: "상담 신청" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} WAIDE. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              이용약관
            </a>
            <a
              href="#"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              개인정보처리방침
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
