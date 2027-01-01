import { Leaf, Flower2, Droplets } from "lucide-react";

const botanicals = [
  { name: "黑孜然", english: "Black Cumin", latin: "Nigella sativa", active: "百里醌（Thymoquinone）", direction: "抗氧化與代謝健康", intro: "黑孜然在中東及印度具有悠久的草本使用歷史，種籽油是相關研究常用的製劑之一。", research: ["抗氧化：氧化壓力及抗氧化指標。", "發炎反應：部分人體研究觀察到 CRP、TNF-α 等指標變化。", "血糖代謝：部分人體研究顯示空腹血糖及糖化血紅素下降。", "血脂代謝：部分研究顯示總膽固醇及 LDL 膽固醇下降。", "免疫調節：仍在研究免疫及發炎反應的關係。"], evidence: "已有人體系統性綜述，但研究的製劑、劑量、期間及結果差異較大；不能推論此複方具同等療效。", refs: [{label:"血糖研究（PubMed）",url:"https://pubmed.ncbi.nlm.nih.gov/39181437/"},{label:"血脂研究（PubMed）",url:"https://pubmed.ncbi.nlm.nih.gov/40210172/"},{label:"發炎及氧化壓力研究",url:"https://pubmed.ncbi.nlm.nih.gov/39709091/"}] },
  { name: "乳薊", english: "Milk Thistle", latin: "Silybum marianum", active: "水飛薊素（Silymarin）、水飛薊賓（Silybin）", direction: "肝臟健康研究", intro: "乳薊果實及種籽萃取物是常見的草本製劑，長期用於探討肝臟健康相關問題。", research: ["肝細胞的抗氧化及氧化壓力反應。", "穀胱甘肽（Glutathione）等抗氧化機制。", "肝臟發炎反應。", "脂肪肝及肝功能指標。"], evidence: "美國 NCCIH 指出目前缺乏足夠高品質人體證據確認乳薊可治療肝病。歐洲 EMA 對部分製劑的用途主要基於長期傳統使用。", refs: [{label:"美國 NCCIH：乳薊",url:"https://www.nccih.nih.gov/health/milk-thistle"},{label:"歐洲 EMA：乳薊果實",url:"https://www.ema.europa.eu/en/medicines/herbal/silybi-mariani-fructus"}] },
  { name: "朝鮮薊", english: "Artichoke", latin: "Cynara cardunculus", active: "洋薊素（Cynarin）、咖啡酰奎寧酸", direction: "消化與膽汁功能研究", intro: "葉萃取物不同於日常食用的朝鮮薊花蕾，含有較集中的植物化合物。", research: ["膽汁分泌相關機制及脂肪消化。", "餐後飽滯、腹脹與消化不良。", "膽固醇代謝及抗氧化相關機制。"], evidence: "EMA 認可特定製劑用於輕微消化不適的傳統用途，但人體研究有限；膽道阻塞或相關肝膽疾病人士不應自行使用。", refs: [{label:"歐洲 EMA：朝鮮薊葉",url:"https://www.ema.europa.eu/en/medicines/herbal/cynarae-folium"}] },
  { name: "孜然精油", english: "Cumin Essential Oil", latin: "Cuminum cyminum", active: "枯茗醛（Cuminaldehyde）", direction: "腸胃及消化研究", intro: "孜然與黑孜然、小茴香均是不相同的植物。RevitaZen+ 香港版官方列明的是孜然籽油（Cumin Seed Oil）。", research: ["腸胃蠕動、消化功能及腹脹相關研究。", "抗氧化及腸道微生物相關初步研究。", "一項納入 57 名腸易激綜合症患者的初步研究觀察到部分症狀改善。"], evidence: "上述小型研究沒有對照組，不能證明有效治療腸易激綜合症。小茴香（Fennel）是另一種植物，不應當成產品成分。", refs: [{label:"孜然初步人體研究（PubMed）",url:"https://pubmed.ncbi.nlm.nih.gov/24829694/"}] },
];

const oils = [
  {name:"甜橘", en:"Tangerine", constituent:"檸檬烯（Limonene）", focus:"抗氧化及細胞壓力反應"},
  {name:"迷迭香", en:"Rosemary", constituent:"1,8-桉油醇、樟腦", focus:"氧化壓力及發炎反應"},
  {name:"天竺葵", en:"Geranium", constituent:"香茅醇、香葉醇", focus:"抗菌及抗氧化活性"},
  {name:"生薑", en:"Ginger", constituent:"薑烯（Zingiberene）", focus:"消化及發炎反應"},
  {name:"杜松漿果", en:"Juniper Berry", constituent:"α-蒎烯", focus:"抗氧化及泌尿系統相關機制"},
  {name:"芫荽", en:"Cilantro", constituent:"癸醛等揮發性成分", focus:"抗氧化及抗菌活性"},
];

const evidence = [
  ["黑孜然","血糖、血脂及氧化壓力","有人體研究，結果具潛力但不一致"],
  ["乳薊","肝臟功能","有人體研究，未能確認治療效果"],
  ["朝鮮薊","輕微消化不適","傳統用途及有限人體研究"],
  ["孜然精油","腸胃舒適","初步人體研究，欠缺對照"],
  ["RevitaZen® 複方","植物精油及抗氧化潛力","整體複方的人體療效未充分驗證"],
];

export default function AromaCare() {
  return <section id="aroma-care" aria-labelledby="aroma-title" className="relative overflow-hidden border-t border-white/10 bg-[#0d0b18] py-14 sm:py-20">
    <div className="field-glow field-glow-one" aria-hidden="true"/>
    <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
      <div className="max-w-3xl">
        <p className="flex items-center gap-2 text-sm font-semibold text-[#a99cff]"><Leaf aria-hidden="true" className="size-5"/>植物與身心覺察</p>
        <h2 id="aroma-title" className="mt-3 text-balance text-3xl font-medium sm:text-4xl">探索精油芳香照護</h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[#d1ccda]">從天然植物成分出發，認識草本萃取、精油與身體健康研究，關注證據、感受及安全界線。</p>
      </div>
      <article className="mt-9 rounded-[1.75rem] border border-white/10 bg-[#171326]/90 p-5 shadow-[0_30px_90px_rgba(0,0,0,.25)] sm:p-7">
        <h3 className="text-2xl font-medium">RevitaZen+® 元氣煥能複合膠囊</h3>
        <p className="mt-3 leading-7 text-[#b8b3ca]">根據 dōTERRA 香港官方成分表，配方含黑孜然籽油、乳薊種籽萃取、朝鮮薊葉萃取、孜然籽油及六種精油。以下是成分的研究方向，而非對整個產品的療效承諾。</p>
        <a href="https://www.doterra.com/HK/en_HK/p/revitazen-plus" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-[#c8bdff] underline underline-offset-4">查閱香港官方成分表</a>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            {icon:Leaf,title:"肝臟健康",text:"乳薊、朝鮮薊"},
            {icon:Flower2,title:"代謝與抗氧化",text:"黑孜然、植物活性成分"},
            {icon:Droplets,title:"消化健康",text:"孜然精油、朝鮮薊"},
          ].map(({icon:Icon,title,text})=><div key={title} className="rounded-2xl border border-white/10 bg-white/[.045] p-4"><Icon className="size-6 text-[#b4a8ff]" aria-hidden="true"/><h4 className="mt-3 font-medium">{title}</h4><p className="mt-1 text-sm leading-6 text-[#b8b3ca]">{text}</p></div>)}
        </div>
        <p className="mt-3 text-sm leading-6 text-[#b8b3ca]">上述為配方設計及研究方向，並非已證實的協同療效。</p>
      </article>
      <h3 className="mb-4 mt-10 text-2xl font-medium">核心植物成分詳解</h3>
      <div className="grid gap-4 lg:grid-cols-2">
        {botanicals.map(item=><article key={item.name} className="rounded-[1.5rem] border border-white/10 bg-[#171326]/90 p-5 sm:p-6">
          <p className="text-sm font-medium text-[#b4a8ff]">{item.direction}</p>
          <h4 className="mt-2 text-xl font-medium">{item.name} <span className="font-normal text-[#c8bdff]">｜{item.english}</span></h4>
          <p className="mt-2 text-sm italic text-[#b8b3ca]">{item.latin}</p>
          <p className="mt-4 rounded-xl bg-white/[.045] p-3 leading-7"><strong className="text-[#c8bdff]">代表活性成分：</strong>{item.active}</p>
          <p className="mt-4 leading-7 text-[#d1ccda]">{item.intro}</p>
          <h5 className="mt-4 font-medium">主要研究方向</h5>
          <ul className="mt-2 list-disc space-y-2 pl-5 leading-7 text-[#d1ccda]">{item.research.map(point=><li key={point}>{point}</li>)}</ul>
          <p className="mt-4 border-l-2 border-[#a394ff]/60 pl-3 text-sm leading-6 text-[#b8b3ca]"><strong className="text-[#c8bdff]">證據與限制：</strong>{item.evidence}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">{item.refs.map(ref=><a key={ref.url} href={ref.url} target="_blank" rel="noreferrer" className="text-sm text-[#c8bdff] underline underline-offset-4">{ref.label}</a>)}</div>
        </article>)}
      </div>
      <article className="mt-8 rounded-[1.75rem] border border-white/10 bg-[#171326]/90 p-5 sm:p-7">
        <h3 className="text-2xl font-medium">RevitaZen® 六種複方精油</h3>
        <p className="mt-3 leading-7 text-[#b8b3ca]">以下為一般植物精油的代表化合物及初步研究方向。實際比例因物種、萃取及製劑而異，並非本產品檢驗結果，也不代表人體療效。</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {oils.map(oil=><div key={oil.name} className="rounded-2xl border border-white/10 bg-white/[.045] p-4">
          <h4 className="text-lg font-medium">{oil.name} <span className="text-sm font-normal text-[#b4a8ff]"> {oil.en}</span></h4>
          <p className="mt-3 text-sm leading-6 text-[#b8b3ca]">代表成分</p><p className="leading-7 text-[#eee9ff]">{oil.constituent}</p>
          <p className="mt-3 text-sm leading-6 text-[#b8b3ca]">初步研究方向</p><p className="leading-7 text-[#eee9ff]">{oil.focus}</p>
        </div>)}</div>
        <a href="https://www.doterra.com/TW/zh_TW/p/revitazen-oil" target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm text-[#c8bdff] underline underline-offset-4">官方 RevitaZen® 複方精油成分資料</a>
      </article>
      <h3 className="mb-4 mt-10 text-2xl font-medium">人體研究證據比較</h3>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#171326]/90" role="region" aria-label="成分研究證據比較表（可橫向捲動）" tabIndex={0}>
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead className="bg-white/[.07] text-[#c8bdff]"><tr>{["成分","主要研究方向","證據評估"].map(head=><th key={head} scope="col" className="px-4 py-4 font-medium">{head}</th>)}</tr></thead>
          <tbody>{evidence.map(row=><tr key={row[0]} className="border-t border-white/10">{row.map((cell,i)=><td key={cell} className={`px-4 py-4 align-top leading-6 ${i===0?"font-medium text-white":"text-[#d1ccda]"}`}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <aside className="mt-8 rounded-2xl border border-[#a394ff]/30 bg-[#7969da]/10 p-5 sm:p-6">
        <h3 className="text-xl font-medium">芳香照護與安全界線</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-[#ded8ee]">
          <li>日常芳香照護可作為放鬆及自我覺察的輔助方式，不等於口服草本補充或疾病治療。</li>
          <li>精油外用、擴香及口服是不同的使用方式；不要自行飲用未標明可食用的精油或直接吞服濃縮精油。</li>
          <li>懷孕、哺乳、正在服藥、甲狀腺或肝膽疾病人士，使用補充劑前應請醫生或藥劑師核對完整配方。</li>
          <li>有菊科植物過敏人士應注意乳薊及朝鮮薊製劑。</li>
          <li>不要將本配方宣稱為清除重金屬、治療脂肪肝、修復肝臟或治療甲狀腺疾病的方法，也不要取代必要的醫療。</li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-[#b8b3ca]">資料僅供健康教育及成分認識；不提供診斷或個人化用藥建議。</p>
      </aside>
    </div>
  </section>;
}
