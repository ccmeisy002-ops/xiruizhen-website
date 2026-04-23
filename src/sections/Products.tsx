const products = [
  {
    id: 1,
    category: '肿瘤系列',
    name: '希瑞臻·肿瘤全营养配方',
    desc: '专为肿瘤放化疗患者设计，高蛋白低碳水，富含鱼油EPA/DHA及精氨酸，支持免疫修复与炎症调控。',
    tags: ['高蛋白', 'EPA/DHA', '低GI', '无蔗糖'],
    color: 'from-cyan-500 to-teal-500',
    bgLight: 'from-cyan-50 to-teal-50',
    badge: '明星产品',
    badgeColor: 'bg-cyan-100 text-cyan-700',
  },
  {
    id: 2,
    category: '糖尿病系列',
    name: '希瑞臻·糖尿病控糖配方',
    desc: '专为糖尿病及血糖控制障碍人群研发，低GI配方搭配膳食纤维，有效延缓血糖波动，支持代谢管理。',
    tags: ['低GI', '膳食纤维', '控糖', '饱腹感'],
    color: 'from-teal-500 to-green-500',
    bgLight: 'from-teal-50 to-green-50',
    badge: '热销',
    badgeColor: 'bg-teal-100 text-teal-700',
  },
  {
    id: 3,
    category: '术后系列',
    name: '希瑞臻·术后恢复配方',
    desc: '围手术期专属营养支持，高支链氨基酸（BCAA）配方助力肌肉合成，加速组织愈合，减少术后并发症风险。',
    tags: ['BCAA', '高蛋白', '组织修复', '免疫增强'],
    color: 'from-sky-500 to-cyan-500',
    bgLight: 'from-sky-50 to-cyan-50',
    badge: '推荐',
    badgeColor: 'bg-sky-100 text-sky-700',
  },
  {
    id: 4,
    category: '肾病系列',
    name: '希瑞臻·肾病专用配方',
    desc: '低磷低钾低蛋白设计，严格控制电解质摄入，满足慢性肾病患者特殊营养需求，降低透析压力。',
    tags: ['低磷低钾', '低蛋白', '电解质控制', 'CKD专用'],
    color: 'from-violet-500 to-cyan-500',
    bgLight: 'from-violet-50 to-cyan-50',
    badge: '新品',
    badgeColor: 'bg-violet-100 text-violet-700',
  },
]

export default function Products() {
  return (
    <section id="products" className="py-24 bg-gradient-to-b from-teal-50/50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-600 text-sm font-medium border border-cyan-100 mb-4">
            产品系列
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            针对不同疾病状态的
            <span className="text-gradient"> 精准营养方案</span>
          </h2>
          <p className="text-teal-600/70 text-lg max-w-2xl mx-auto">
            每款产品均经过严格临床验证，以循证医学为基础，
            满足特殊医学状况人群的营养需求
          </p>
        </div>

        {/* Product grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <div key={p.id} className="group card-hover bg-white rounded-3xl shadow-sm border border-teal-50 overflow-hidden cursor-pointer">
              {/* Card image area */}
              <div className={`relative h-44 bg-gradient-to-br ${p.bgLight} flex items-center justify-center overflow-hidden`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-[0.06]`}/>
                {/* Circles */}
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/50"/>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/40"/>
                {/* Product icon */}
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                  <rect x="22" y="6" width="16" height="6" rx="3" fill="currentColor" className={`text-${p.color.split('-')[1]}-400`} opacity="0.6"/>
                  <path d="M16 16h28l3 6v22a5 5 0 01-5 5H18a5 5 0 01-5-5V22l3-6z" fill="url(#grad{p.id})"/>
                  <rect x="24" y="27" width="12" height="2.5" rx="1.25" fill="white" opacity="0.8"/>
                  <rect x="24" y="33" width="8" height="2" rx="1" fill="white" opacity="0.6"/>
                  <rect x="24" y="38" width="10" height="2" rx="1" fill="white" opacity="0.6"/>
                  <defs>
                    <linearGradient id={`grad${p.id}`} x1="13" y1="16" x2="47" y2="56" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#0891B2"/>
                      <stop offset="1" stopColor="#22D3EE"/>
                    </linearGradient>
                  </defs>
                </svg>
                {/* Badge */}
                <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold ${p.badgeColor}`}>
                  {p.badge}
                </span>
              </div>

              {/* Card content */}
              <div className="p-5">
                <span className="text-xs text-teal-500 font-medium uppercase tracking-wide">{p.category}</span>
                <h3 className="text-teal-900 font-bold text-base mt-1 mb-2 leading-tight">{p.name}</h3>
                <p className="text-teal-600/70 text-sm leading-relaxed mb-4 line-clamp-3">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-600 text-xs border border-teal-100">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r ${p.color} text-white text-sm font-semibold hover:opacity-90 hover:shadow-md transition-all duration-200 cursor-pointer`}
                >
                  了解详情
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-cyan-600 font-semibold hover:text-cyan-700 transition-colors cursor-pointer group"
          >
            查看全部产品
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
