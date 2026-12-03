/* Neurocy v0.7 educational workbench. Original synthesis; not a clinical order set. */
(function(){
'use strict';
const el=id=>document.getElementById(id);
const detail={
midbrain:[
['眼位、瞳孔、提上睑及眼球内收；指鼻与跟膝胫 / CN III, pupils and coordination','对比经侧裂脚间池与腹外侧暴露；检查脚间穿支的遮挡关系 / Compare interpeduncular and ventrolateral exposure','同侧III麻痹合并对侧震颤或共济失调提示被盖受累；不要仅凭综合征确定表面开口 / Crossed signs do not establish surface access','瞳孔、眼位、运动及共济运动复查 / Ocular and motor-coordination review'],
['肌力、肌张力、病理反射、构音与眼位 / Motor, pyramidal signs, speech, CN III','腹侧与外侧暴露比较，重点评估大脑脚内长束的移位 / Compare ventral and lateral exposure with tract displacement','正常长束可能位于最短几何路径；DTI仅作辅助 / Tracts may cross the shortest geometric route','偏瘫、吞咽、构音及眼动 / Motor, bulbar and ocular status'],
['痛温觉、振动觉、本体觉、眼动和肢体协调 / Sensory modalities, eye movements, coordination','比较外侧幕下小脑上与颞下相关视角；深静脉与滑车神经关系决定暴露条件 / Compare lateral SCIT and subtemporal exposure','侧中脑沟及静脉不是可盲目穿越的边界 / Sulcus and vein are not blindly traversable','感觉异常、共济失调、眼动 / Sensory, coordination and ocular review'],
['垂直凝视、会聚、瞳孔反射及颅压相关症状 / Vertical gaze, convergence, pupils, ICP symptoms','比较正中及旁正中幕下小脑上观察角度；评估上方深静脉与导水管 / Compare midline and paramedian SCIT','眼动障碍也可来自邻近结构受压，影像需定位实际病灶中心 / Gaze findings may reflect compression','垂直凝视、意识及脑积水 / Gaze, consciousness, hydrocephalus'],
['意识、眼动、头痛呕吐及脑室扩大 / Consciousness, ocular findings, ventricular enlargement','脑室通道与池性方向比较；首先讨论梗阻与脑脊液循环 / Compare ventricular and cisternal access; discuss CSF obstruction','导水管通畅、穹隆及深静脉风险不可从模型外观推定 / Review aqueduct, fornix and deep veins','意识、记忆、眼动及脑积水 / Cognition, ocular and CSF review']
],
pons:[
['四肢肌力、构音、吞咽、水平眼动；严重双侧受累时核对意识与运动分离 / Motor, bulbar, horizontal gaze','前岩骨与外侧桥小脑角观察方向比较；腹侧长束及穿支是约束 / Compare anterior petrosal and lateral CPA exposure','闭锁表现不能误判为意识障碍；无明确表面投影不自动优先腹侧路线 / Locked-in signs and surface uncertainty','肌力、眼动、吞咽及呼吸 / Motor, gaze, swallowing, respiration'],
['面部痛温觉与触觉、角膜反射、咀嚼及对侧长束体征 / CN V and crossed signs','乙状窦后外侧观察与腹侧暴露比较；复核三叉神经根和岩静脉 / Compare retrosigmoid and ventral views','三叉根邻近不等于三叉神经周围进入区安全 / CN V proximity is not proof of safety','角膜保护、面部感觉、运动 / Corneal protection, sensory and motor review'],
['指鼻、跟膝胫、步态、面肌、听力及眼震 / Cerebellar and VII–VIII assessment','比较桥小脑角与经小脑中脚方向；分析小脑连接束与AICA / Compare CPA and MCP exposure','入路本身可累及小脑连接纤维；不能将MCP视为无功能组织 / MCP is functional tissue','共济、面神经、听觉及前庭功能 / Coordination, facial, hearing and balance'],
['眼震、眼位、步态、吞咽、声音及咽喉保护 / Vestibular and bulbar assessment','比较小脑延髓裂与后外侧暴露；关注外侧隐窝 / Compare telovelar and posterolateral exposure','前庭症状可能与周围前庭病变混淆；需结合长束和MRI / Distinguish peripheral vestibular mimics','眩晕、共济、吞咽及气道 / Balance, coordination and airway'],
['水平共同凝视、核间性眼肌麻痹、外展、面肌对称 / Horizontal gaze, INO, CN VI–VII','经小脑延髓裂暴露第四脑室后，比较面神经丘上下区域；不自动设切开点 / Discuss supra-/infrafacial regions only','PPRF、VI核及面神经内膝邻近；肿胀移位可改变表面标志 / Distortion may alter landmarks','凝视、复视、面瘫、角膜保护 / Gaze, diplopia, facial and corneal review'],
['外展、面肌、听力、长束与吞咽评估 / CN VI–VIII, long tracts, swallowing','远外侧与乙状窦后观察方向比较；检查桥延沟血管神经关系 / Compare far lateral and retrosigmoid orientation','沟裂表面不保证穿支或脑神经根安全 / Sulcus does not guarantee safety','眼动、面听功能、吞咽及长束 / Ocular, facial, auditory and bulbar review']
],
medulla:[
['四肢肌力、舌伸偏斜、构音、吞咽 / Motor, CN XII, bulbar function','比较远外侧与其他腹外侧暴露；椎动脉、前脊髓动脉关系 / Review VA and ASA exposure constraints','锥体邻近运动长束；对侧偏瘫与同侧舌麻痹可提示定位 / Crossed findings aid localization','肌力、舌运动、吞咽与气道 / Motor, tongue, swallowing and airway'],
['声音、咳嗽、吞咽、眼震、共济运动及呼吸 / Voice, cough, swallow, coordination, breathing','远外侧暴露讨论，核对后组脑神经及VA/PICA / Far lateral exposure; lower CN and VA/PICA','疑核及自主神经功能损伤可能严重；不能以监测正常完全排除 / Vital function risk remains despite monitoring','误吸、气道、呼吸循环与共济 / Aspiration, cardiorespiratory and coordination'],
['上肢振动觉、位置觉、感觉性共济失调 / Upper-limb proprioception and sensory ataxia','枕下小脑延髓裂与后外侧方向比较 / Compare telovelar and posterolateral view','楔束核邻近小脑下脚；区分感觉与小脑性共济失调 / Differentiate sensory and cerebellar ataxia','上肢深感觉与步态 / Proprioception and gait'],
['下肢振动觉、关节位置觉及Romberg征 / Lower-limb proprioception and Romberg','枕下枕大池与延髓颈髓交界视角比较 / Cisterna magna and cervicomedullary views','后索与后脊髓血管可能共同受累 / Dorsal columns and vessels at risk','深感觉、步态及延髓功能 / Sensory gait and medullary function'],
['吞咽、舌运动、咳嗽、呕吐、意识及呼吸循环 / Bulbar, autonomic and respiratory assessment','第四脑室底暴露与其他表面方向比较；定位迷走及舌下神经三角 / Review ventricular floor landmarks','生命功能核团邻近；不能用几何最短距离替代功能保护 / Vital nuclei override geometric convenience','吞咽评估、呼吸循环及误吸预防讨论 / Swallow, cardiorespiratory and aspiration review']
],
thalamus:[
['记忆、执行功能、定向力及脑积水体征 / Memory, executive function, hydrocephalus','经脑室方向比较，注意室间孔及穹隆 / Compare ventricular exposure and fornix relation','记忆缺损可由穹隆或丘脑前核通路受累 / Memory pathways may be affected','记忆、认知、意识和脑室 / Cognition and ventricular review'],
['觉醒、记忆、注意及眼球运动 / Arousal, memory, attention, eye movements','第三脑室壁、经胼胝体及脉络裂方向比较 / Compare third-ventricle and choroidal routes','深静脉及穹隆风险；双侧病灶效应需辨析 / Deep veins and bilateral functional effects','觉醒、认知、眼动及静脉性损害 / Arousal, cognition, ocular and venous review'],
['偏身触觉、痛温觉、本体觉、肌力及中枢痛 / Hemisensory, motor and central pain assessment','表面无明确接触时保留观察选项；比较脑室方向及内囊关系 / Compare ventricular access only after surface/IC review','内囊后肢近邻，几何距离并不等同功能代价 / Internal capsule proximity matters','偏瘫、感觉缺损、丘脑痛 / Motor, sensation and central pain'],
['感觉、运动、认知基线，评估脑室面 / Sensorimotor and cognitive baseline','比较侧脑室体部、脉络丛及脉络裂暴露关系 / Review choroidal and ventricular exposure','深静脉与脉络膜血管的解剖变异 / Variable deep venous and choroidal anatomy','感觉运动、认知和静脉性损害 / Sensorimotor, cognitive and venous review'],
['视野、视觉搜索、注意偏侧化及感觉整合 / Visual fields, attention and sensory integration','根据池面或脑室房部表面比较SCIT与经房部方向 / Compare SCIT vs transatrial based on presentation','丘脑枕后方深静脉和视放射限制暴露 / Deep veins and optic radiations constrain exposure','视野、视觉注意、认知 / Visual and cognitive review'],
['视野、视觉辨别、听觉通路与伴随长束征 / Visual, auditory and long-tract assessment','内外膝状体功能分别评估，比较颞下、脉络裂或池性观察方向 / Compare exposure after distinguishing geniculate bodies','不能将内外膝状体看作同一功能结构；精确亚区需影像 / Distinct functional structures','视听功能及感觉运动 / Visual, auditory and sensorimotor review']
]};
const references=[
['CM诊疗共识，2025在线发表、2026正式卷期 / Alliance consensus','https://doi.org/10.1227/neu.0000000000003459'],
['脑干CM外科国际Delphi共识 / Brainstem CM Delphi consensus','https://pubmed.ncbi.nlm.nih.gov/34598135/'],
['CM国际共识 / International consensus','https://pubmed.ncbi.nlm.nih.gov/38020995/'],
['桥脑CM安全进入区系统综述 / Pontine SEZ systematic review','https://pubmed.ncbi.nlm.nih.gov/39914184/'],
['脑干CM手术时机与策略综述 / Timing and surgical strategy review','https://pmc.ncbi.nlm.nih.gov/articles/PMC6417313/']];
const selected=()=>{const key=el('region').value,idx=Number(el('subtype').value)||0,d=window.NEUROCY_TAXONOMY[key];return{key,idx,d,s:d.sub[idx],extra:detail[key][idx]}};
function addDetail(){const box=el('clinical');if(!box)return;const existing=el('clinicalAdvanced');if(existing)existing.remove();const {extra}=selected();const node=document.createElement('section');node.id='clinicalAdvanced';node.className='section';const h=document.createElement('h3');h.textContent='进阶教学 / Advanced localization';node.append(h);[['神经查体要点 / Focused examination',extra[0]],['候选暴露比较 / Corridor comparison',extra[1]],['易错点 / Pitfall',extra[2]],['术后功能评估 / Functional follow-up',extra[3]]].forEach(([k,v])=>{const d=document.createElement('details');d.open=k.startsWith('神经');const s=document.createElement('summary');s.textContent=k;const p=document.createElement('p');p.textContent=v;d.append(s,p);node.append(d)});const p=document.createElement('p');p.className='muted';p.textContent='补充内容为神经解剖与共识综合教学，不是各术式疗效排名；不同表面表现可能改变候选方向。';node.append(p);box.append(node)}
const tabs=[...document.querySelectorAll('[data-teach-tab]')],panels=[...document.querySelectorAll('[data-teach-panel]')];
function tab(key){for(const b of tabs){const active=b.dataset.teachTab===key;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1}for(const p of panels)p.hidden=p.dataset.teachPanel!==key}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>tab(b.dataset.teachTab));b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const next=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];tab(next.dataset.teachTab);next.focus()}})});tab('atlas');
function getChecklist(){const {key,idx,d,s,extra}=selected();const h=el('history').selectedIndex,su=el('surface').selectedIndex,dva=el('dva').selectedIndex;
const history=el('history').value,surface=el('surface').value,dvaText=el('dva').value;const ref=key==='pons'&&idx>2?'35334460':d.ref;
const indication=h===0?'缺少出血史及功能状态：先补充资料，不自动推荐治疗。 / Incomplete history.':h===1?'稳定无症状深部或脑干CM一般不建议预防性切除。 / Generally avoid prophylactic surgery.':key==='thalamus'?'症状性或曾出血深部CM可讨论手术；需比较自然史、功能及可达性。 / Discuss individualized risk.':h===2?'首次症状性出血：比较观察与其他方案；单次致残性出血可讨论手术。 / First bleed: discuss options.':'反复症状性脑干出血：可讨论切除，但不是自动手术指征。 / Recurrent bleeding: discuss resection, not automatic.';
const surfaceNote=su===0?'表面投影未明：暂停对候选入路排序。 / Surface unknown.':su===3?'深部病灶：正常实质跨越风险；保留观察方案。 / Deep lesion: preserve nonoperative option.':'接触表面不代表安全；复核功能、穿支和静脉。 / Surface contact is not safety.';
const dvaNote=dva===0?'DVA 未评估：补充静脉引流评估。 / DVA unassessed.':dva===1?'DVA 已见：明确并保护正常组织引流；警惕静脉性梗死、水肿及出血。 / Preserve venous drainage.':'未明确显示DVA不等于排除；检查图像质量及静脉期信息。 / Nonvisualization does not exclude DVA.';
return {title:d.name+' · '+s[0],history,surface,dvaText,ref,notes:[indication,surfaceNote,dvaNote],groups:[
['01 临床评估与指征 / Clinical assessment',[indication,'记录症状起始、进展、影像出血证据、既往出血次数及功能基线；区分出血与其他原因。 / Clinical course and imaging correlation.','针对亚型查体：'+extra[0],'评估功能障碍与康复需求；讨论自然史、观察与治疗的利弊。 / Baseline, natural history, alternatives.']],
['02 影像与表面定位 / Imaging & localization',['核对MRI T1/T2、FLAIR、SWI/GRE及既往影像；必要时增强显示静脉。 / Review structural and susceptibility sequences.','区分血肿、CM核心与磁敏感膨胀边界；核对轴冠矢三面及侧别。 / Core vs hematoma vs blooming; laterality.','亚型表面定位：'+s[1],surfaceNote,dvaNote]],
['03 入路与暴露比较 / Corridor discussion',['文献候选方向：'+s[3],extra[1],'比较自然间隙、观察角度、暴露范围及正常组织跨越；两点法仅为几何参考。 / Compare exposure and normal tissue.','关键功能结构：'+s[4],'易错点：'+extra[2],'明确未验证条件及放弃或调整模拟入路的理由；相对安全进入区不是绝对安全。 / Define uncertainty and stop criteria.']],
['04 功能保护 / Functional protection',[s[6],'复核脑神经、核团、传导束、穿支与正常静脉引流；不把图谱当作患者导航。 / Neurovascular review.','讨论MEP、SSEP、BAEP、脑神经EMG及定位的适用性、基线和局限。 / Monitoring and limitations.','模拟讨论监测改变、静脉或穿支风险时的暂停与重新评估原则。 / Reassessment when risk changes.']],
['05 术后风险与随访 / Outcome & follow-up',['主要危险警示：'+s[5],extra[3],'讨论残留或再出血、脑积水、吞咽误吸及康复；依临床状态确定影像随访。 / Residual, rebleeding, hydrocephalus, rehab.','记录教学结论与未解决问题；不自动生成真实诊疗医嘱。 / Document uncertainty.']]
]};
}
let current=null,signature='';
const list=el('checklistItems'),summary=el('checklistSummary'),meter=el('checklistMeter');
function signatureOf(c){return [c.title,c.history,c.surface,c.dvaText].join('|')}
function renderChecklist(force=false){const next=getChecklist(),sig=signatureOf(next);if(!force&&sig===signature&&current)return current;current=next;signature=sig;summary.replaceChildren();for(const t of [next.title,'出血史 / History: '+next.history,'表面关系 / Surface: '+next.surface,'DVA: '+next.dvaText]){const p=document.createElement('p');p.textContent=t;summary.append(p)}list.replaceChildren();next.groups.forEach(([name,rows])=>{const field=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=name;field.append(legend);for(const row of rows){const label=document.createElement('label');label.className='check-row';const inp=document.createElement('input');inp.type='checkbox';const span=document.createElement('span');span.textContent=row;label.append(inp,span);field.append(label)}list.append(field)});updateMeter();return current}
function updateMeter(){const all=[...list.querySelectorAll('input')];meter.textContent=all.filter(x=>x.checked).length+' / '+all.length+' 已讨论 / reviewed'}
list.addEventListener('change',updateMeter);
function esc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function exportHTML(){const c=renderChecklist();let i=0;const checked=[...list.querySelectorAll('input')].map(x=>x.checked);
const groups=c.groups.map(([name,rows])=>'<section><h2>'+esc(name)+'</h2>'+rows.map(t=>'<label><input type="checkbox" '+(checked[i++]?'checked':'')+'><span>'+esc(t)+'</span></label>').join('')+'</section>').join('');
const refs=[['原亚型研究 / Primary taxonomy','https://pubmed.ncbi.nlm.nih.gov/'+c.ref+'/'],...references].map(([t,u])=>'<li><a href="'+esc(u)+'">'+esc(t)+'</a></li>').join('');
const html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Neurocy 教学 Checklist</title><style>body{max-width:880px;margin:32px auto;padding:0 20px;font:14px/1.6 system-ui,sans-serif;color:#16232b}h1{font-size:24px}h2{font-size:16px;border-bottom:1px solid #aab8bf;padding-bottom:6px}label{display:flex;gap:9px;align-items:flex-start;margin:9px 0}input{margin-top:5px;flex:none}section{break-inside:auto}h2{break-after:avoid}label{break-inside:avoid}.notice{border-left:3px solid #aa7950;padding:8px 12px;background:#f5efe6}button{padding:8px 15px}@media print{button{display:none}body{margin:0;padding:0}@page{size:A4;margin:15mm}}</style><body><button onclick="window.print()">打印 / 保存 PDF</button><h1>Neurocy · CM 临床教学讨论 Checklist</h1><p>'+esc(c.title)+'</p><p>'+esc(c.history)+' · '+esc(c.surface)+' · DVA: '+esc(c.dvaText)+'</p><p>生成日期 / Generated: '+esc(new Date().toLocaleDateString())+'</p><div class="notice">教学模拟专用；非患者诊疗医嘱、手术导航或实际安全核查表。勾选仅代表已讨论，不代表已验证安全。</div>'+groups+'<h2>参考证据 / References</h2><ul>'+refs+'</ul><p>Neurocy v0.7 · 不含患者身份信息 / No patient identifiers</p></body></html>';
const blob=new Blob([html],{type:'text/html;charset=utf-8'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Neurocy-CM-'+selected().key+'-'+(selected().idx+1)+'-checklist.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);el('checklistNotice').textContent='已请求导出HTML；若浏览器打开文件而非下载，可通过分享/打印保存PDF。 / Export requested.'}
el('checklistGenerate').onclick=()=>{renderChecklist(true);tab('checklist');el('checklistNotice').textContent='已按当前亚型与病例选项重新生成；勾选仅代表已讨论。'};
el('checklistExport').onclick=()=>{renderChecklist();tab('checklist');exportHTML()};
el('checklistPrint').onclick=()=>{renderChecklist();tab('checklist');window.print()};
['region','subtype','history','surface','dva'].forEach(id=>el(id).addEventListener('change',()=>{if(id==='region'||id==='subtype')addDetail();renderChecklist();el('checklistNotice').textContent='已按当前选择更新 Checklist / Updated from selection.'}));
const refs=el('extraEvidence');if(refs)for(const [t,u] of references){const li=document.createElement('li'),a=document.createElement('a');a.href=u;a.textContent=t;a.target='_blank';a.rel='noopener';li.append(a);refs.append(li)}
addDetail();renderChecklist();
})();