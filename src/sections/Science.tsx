const sciencePoints = [
  {
    num: '01',
    title: '靶向营养素配比',
    desc: '根据不同疾病状态下的代谢特征，精准调整宏量营养素比例，如肿瘤患者采用高脂低碳策略以减少肿瘤可用底物。',
  },
  {
    num: '02',
    title: '功能性活性成分',
    desc: '科学添加 EPA/DHA、谷氨酰胺、精氨酸、β-葡聚糖等循证有效的功能成分，从免疫、炎症、修复多维度支持患者恢复。',
  },
  {
    num: '03',
    title: '微量营养素强化',
    desc: '全面补充维生素 D、锌、硒、铁等患者群体易缺乏的微量元素，纠正营养不良状态，保障基础代谢功能。',
  },
  {
    num: '04',
    title: '肠道微生态支持',
    desc: '低聚果糖（FOS）与菊粉协同，选择性促进益生菌增殖，改善肠道屏障功能，减少菌群失调带来的营养吸收障碍。',
  },
]

export default function Science() {
  return (
    <section id="science" className="py-24 bg-gradient-to-br from-slate-900 via-teal-900 to-cyan-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"/>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400/30 to-transparent"/>
        <svg className="absolute top-10 right-10 opacity-5" width="300" height="300" viewBox="0 0 300 300">
          <circle cx="150" cy="150" r="130" fill="none" stroke="white" strokeWidth="1"/>
          <circle cx="150" cy="150" r="100" fill="none" stroke="white" strokeWidth="0.5"/>
          <circle cx="150" cy="150" r="70" fill="none" stroke="white" strokeWidth="0.5"/>
          <circle cx="150" cy="150" r="40" fill="none" stroke="white" strokeWidth="1"/>
        </svg>
        <svg className="absolute bottom-10 left-10 opacity-5" width="200" height="200" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="90" fill="none" stroke="#22D3EE" strokeWidth="1"/>
          <circle cx="100" cy="100" r="60" fill="none" stroke="#22D3EE" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="30" fill="none" stroke="#22D3EE" strokeWidth="1"/>
        </svg>
        {/* DNA-like dots */}
        {Array.from({length: 20}).map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400/20"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-400/10 text-cyan-300 text-sm font-medium border border-cyan-400/20 mb-6">
              营养科学
            </span>
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
              精准营养的
              <br />
              <span className="shimmer-text">科学基础</span>
            </h2>
            <p className="text-cyan-100/70 text-lg leading-relaxed mb-8">
              希瑞臻产品研发团队持续追踪 Lancet、NEJM、JPEN 等顶级学术期刊的最新临床营养研究成果，
              将前沿科学证据转化为可落地的营养配方，让每一位患者都能受益于最先进的营养医学。
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { value: '30+', label: '核心发明专利' },
                { value: '15+', label: '国际合作机构' },
                { value: '8项', label: '国标主导起草' },
              ].map(s => (
                <div key={s.label} className="glass-dark rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-cyan-300 mb-1">{s.value}</div>
                  <div className="text-cyan-100/60 text-xs">{s.label}</div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 cursor-pointer"
            >
              获取营养方案
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          {/* Right: science points */}
          <div className="space-y-4">
            {sciencePoints.map((p, i) => (
              <div key={i} className="glass-dark rounded-2xl p-5 group cursor-default hover:border-cyan-400/30 transition-all duration-300 card-hover">
                <div className="flex gap-4 items-start">
                  <span className="text-3xl font-black text-gradient opacity-60 leading-none flex-shrink-0 mt-0.5">{p.num}</span>
                  <div>
                    <h3 className="text-white font-semibold mb-2">{p.title}</h3>
                    <p className="text-cyan-100/60 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
