const testimonials = [
  {
    name: '张医生',
    role: '肿瘤科主任医师 · 北京某三甲医院',
    content: '希瑞臻肿瘤营养配方在我院临床应用超过3年，患者耐受性好，营养指标改善明显。尤其对放化疗期间体重下降的患者有显著支持效果，已成为我科室的首选推荐产品。',
    stars: 5,
    avatar: 'Z',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    name: '李阿姨',
    role: '2型糖尿病患者 · 使用6个月',
    content: '自从医生推荐使用希瑞臻控糖配方，我的餐后血糖波动明显减少，空腹血糖也比以前稳定多了。口感很好，不像其他医用营养品那么难喝，每天当早餐喝一瓶非常方便。',
    stars: 5,
    avatar: '李',
    color: 'from-teal-500 to-green-500',
  },
  {
    name: '王先生',
    role: '结肠癌术后患者 · 使用3个月',
    content: '手术后消化吸收很差，营养科主任给我开了希瑞臻术后恢复配方。喝了两周感觉体力明显好转，伤口愈合也比预期快。出院后继续居家服用，复查指标都很理想。',
    stars: 5,
    avatar: '王',
    color: 'from-sky-500 to-cyan-500',
  },
  {
    name: '陈营养师',
    role: '注册营养师 · 某医院营养科',
    content: '作为临床营养师，我非常认可希瑞臻在产品研发上的严谨性。每款产品都有详细的营养成分说明和临床数据支持，方便我为不同病情的患者进行个性化营养处方推荐。',
    stars: 5,
    avatar: '陈',
    color: 'from-violet-500 to-cyan-500',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-white to-teal-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-600 text-sm font-medium border border-cyan-100 mb-4">
            用户评价
          </span>
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            医患共同信任的
            <span className="text-gradient"> 营养品牌</span>
          </h2>
          <p className="text-teal-600/70 text-lg max-w-xl mx-auto">
            来自医生、营养师与患者的真实反馈，是我们持续前行的最大动力
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card-hover bg-white rounded-3xl p-6 shadow-sm border border-teal-50 flex flex-col cursor-default">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({length: t.stars}).map((_, s) => (
                  <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              {/* Quote */}
              <p className="text-teal-700/80 text-sm leading-relaxed flex-1 mb-6">
                "{t.content}"
              </p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-teal-900 font-semibold text-sm">{t.name}</div>
                  <div className="text-teal-500/70 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-20">
          <p className="text-center text-teal-500/70 text-sm mb-8">权威认证与合规保障</p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              '国家市场监管总局 TFSE 注册',
              'ISO 22000 食品安全管理',
              'GMP 生产质量认证',
              '中国营养学会推荐',
              '中国抗癌协会学术支持',
            ].map(cert => (
              <div key={cert} className="glass rounded-2xl px-5 py-3 flex items-center gap-2 border border-teal-100">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-teal-700 text-sm font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
