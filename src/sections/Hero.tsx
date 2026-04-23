export default function Hero() {
  return (
    <section className="relative min-h-screen bg-hero-gradient flex items-center overflow-hidden pt-20">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="floating-blob absolute -top-32 -right-32 w-[500px] h-[500px] bg-gradient-to-br from-cyan-200/50 to-teal-200/40 animate-float"
          style={{ filter: 'blur(60px)' }}
        />
        <div
          className="floating-blob absolute bottom-0 -left-40 w-[400px] h-[400px] bg-gradient-to-tr from-teal-100/60 to-green-100/50 animate-float-delay"
          style={{ filter: 'blur(50px)' }}
        />
        <div
          className="floating-blob absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-gradient-to-br from-cyan-100/40 to-sky-100/30 animate-float"
          style={{ filter: 'blur(40px)', transform: 'translate(-20%, -60%)' }}
        />
        {/* Decorative rings */}
        <svg className="absolute top-20 right-20 opacity-10" width="200" height="200" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#0891B2" strokeWidth="1"/>
          <circle cx="100" cy="100" r="60" fill="none" stroke="#22D3EE" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="40" fill="none" stroke="#0891B2" strokeWidth="0.5"/>
        </svg>
        <svg className="absolute bottom-20 left-10 opacity-10" width="140" height="140" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="60" fill="none" stroke="#22C55E" strokeWidth="1"/>
          <circle cx="70" cy="70" r="40" fill="none" stroke="#0891B2" strokeWidth="0.5"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center py-20">
        {/* Left content */}
        <div>
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-cyan-200 text-cyan-700 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              国家特殊医学用途配方食品
            </span>
          </div>

          <h1 className="animate-fade-in-up-delay text-5xl lg:text-6xl font-bold text-teal-900 leading-tight mb-6">
            精准营养
            <br />
            <span className="shimmer-text">科学呵护</span>
            <br />
            每一位患者
          </h1>

          <p className="animate-fade-in-up-delay-2 text-teal-700/80 text-lg leading-relaxed mb-8 max-w-lg">
            希瑞臻专注特医食品领域，以循证营养学为基础，为肿瘤、糖尿病、
            外科手术等特殊医学状况人群，提供精准、安全、有效的营养支持解决方案。
          </p>

          <div className="animate-fade-in-up-delay-3 flex flex-wrap gap-4">
            <a
              href="#products"
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold shadow-lg shadow-cyan-200 hover:shadow-cyan-300 hover:scale-105 transition-all duration-300 cursor-pointer flex items-center gap-2"
            >
              查看产品系列
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-2xl glass border border-teal-200 text-teal-700 font-semibold hover:border-cyan-300 hover:text-cyan-600 transition-all duration-300 cursor-pointer"
            >
              专业咨询
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up-delay-3 flex flex-wrap gap-8 mt-12 pt-8 border-t border-teal-100">
            {[
              { value: '15+', label: '年研发经验' },
              { value: '200+', label: '三甲医院合作' },
              { value: '50万+', label: '患者受益' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-gradient">{stat.value}</div>
                <div className="text-teal-600/70 text-sm mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product visual */}
        <div className="relative flex items-center justify-center animate-float">
          {/* Main product card */}
          <div className="relative w-full max-w-md">
            {/* Glow background */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/30 to-teal-300/20 rounded-3xl blur-3xl scale-110"/>

            <div className="relative glass rounded-3xl p-8 shadow-2xl shadow-cyan-100">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-teal-700 font-semibold text-sm">肿瘤营养系列</span>
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                  特医认证
                </span>
              </div>

              {/* Product image placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-cyan-50 to-teal-50 rounded-2xl mb-6 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/60 to-teal-100/40"/>
                {/* Decorative circles */}
                <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-cyan-200/50"/>
                <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-teal-200/50"/>
                {/* Bottle icon */}
                <svg className="relative z-10" width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <rect x="28" y="8" width="24" height="8" rx="4" fill="#0891B2" opacity="0.6"/>
                  <path d="M22 20h36l4 8v30a6 6 0 01-6 6H24a6 6 0 01-6-6V28l4-8z" fill="url(#bottleGrad)"/>
                  <rect x="32" y="35" width="16" height="3" rx="1.5" fill="white" opacity="0.7"/>
                  <rect x="32" y="42" width="10" height="2" rx="1" fill="white" opacity="0.5"/>
                  <rect x="32" y="48" width="12" height="2" rx="1" fill="white" opacity="0.5"/>
                  <defs>
                    <linearGradient id="bottleGrad" x1="18" y1="20" x2="62" y2="70" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#0891B2"/>
                      <stop offset="1" stopColor="#22D3EE"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Product info */}
              <h3 className="text-teal-900 font-bold text-lg mb-2">希瑞臻·肿瘤全营养配方</h3>
              <p className="text-teal-600/70 text-sm mb-4 leading-relaxed">
                专为肿瘤患者设计，富含 EPA/DHA、精氨酸及多种微量元素，
                支持免疫调节与组织修复
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {['高蛋白', 'ω-3脂肪酸', '低GI', '无添加蔗糖'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-700 text-xs font-medium border border-cyan-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-3 shadow-lg animate-float-delay">
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-teal-800 text-xs font-semibold">通过国家注册审批</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 shadow-lg animate-float">
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-teal-800 text-xs font-semibold">快速起效配方</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-60">
        <span className="text-teal-600 text-xs">向下滚动</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="2" strokeLinecap="round">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  )
}
