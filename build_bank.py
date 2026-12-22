import re,json
from pathlib import Path
s=Path('index.html').read_text()
cases=json.loads(re.search(r'const CASES\s*=\s*(\[.*?\]);',s,re.S)[1])
def new(id,track,patient,chief,dx,alts,h,e,t,p,critical,pearls,source,aliases):
 return dict(id=id,track=track,category='Clinical Detective 原創',title='原創進階病例',patient=patient,chief=chief,dx=dx,dx_options=[dx]+alts,history=h,exam=e,tests=t,plan=p,critical=critical,pearls=pearls,origin='原創虛構病例；教學參考，非官方考題',source=source,dx_aliases=aliases)
cases+= [
new('CD01','internal','45 歲女性','這兩天一直吐，今天站起來差點昏倒。','Adrenal crisis（腎上腺危象）',['敗血性休克','急性腸胃炎','DKA'],
[['症狀發作時間／經過','兩天前開始吐，今晨站起時眼前發黑。',1],['慢性疾病與既往用藥','有原發性 adrenal insufficiency，平時服用 hydrocortisone 和 fludrocortisone。',1],['服藥中斷／是否加量','嘔吐後兩天沒有吃得下藥，也未做 stress dosing。',1],['腹痛、腹瀉與發燒','有腹部不適及水瀉，沒量過體溫。',1],['進食、飲水及尿量','飲水少、今天尿量明顯減少。',1]],
[['生命徵象','BP 78/46 mmHg、HR 122/min、RR 24/min、BT 37.8°C、SpO₂ 97%。',1],['意識及末梢灌流','嗜睡但可喚醒，四肢冷、capillary refill 4 秒。',1],['腹部','瀰漫輕度壓痛，沒有明顯腹膜刺激徵象。',0]],
[['POC glucose','58 mg/dL。',1],['Na/K/BUN/Cr','Na 124 mmol/L、K 5.8 mmol/L、Cr 1.6 mg/dL。',1],['Cortisol／ACTH（若不延誤治療）','治療前採樣，結果待回報。',1]],
[['啟動急救團隊，ABC、IV access 與監測',1],['立即給予 stress-dose IV hydrocortisone，不等待 cortisol 結果',1],['依灌流狀況給 isotonic crystalloid 並處理低血糖',1],['追蹤電解質及血糖、評估感染誘因',1],['等 ACTH stimulation test 才處理休克',0]],
['疑似危象且休克，不等待荷爾蒙結果才治療。'],['嘔吐造成 replacement 中斷，可同時出現 hypotension、hyponatremia、hypoglycemia。'],'https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-adrenal-insufficiency-addison-disease',['adrenal crisis','腎上腺危象','腎上腺危機']),
new('CD02','surgical','74 歲男性','吃完早餐後肚子一直不舒服，痛到坐不住。','Acute mesenteric ischemia（急性腸繫膜缺血）',['急性胰臟炎','機械性腸阻塞','胃腸炎'],
[['腹痛起始、位置、程度','兩小時前突然開始，整個腹部劇痛 9/10。',1],['心律不整／過去病史','有 atrial fibrillation。',1],['抗凝血藥物及服藥情形','近期因自行停藥，已一週沒服抗凝血藥。',1],['排氣排便、嘔吐與血便','噁心，今天尚未排便；未見血便。',1]],
[['生命徵象','BP 104/65 mmHg、HR 120/min 不規則、RR 24/min、BT 37.2°C。',1],['腹部觸診','輕度瀰漫壓痛，疼痛明顯超過觸診表現。',1],['末梢灌流','皮膚稍冷。',0]],
[['12-lead ECG','AF with RVR。',1],['Lactate','2.0 mmol/L。',1],['Abdominal CTA','SMA 栓塞，部分小腸增強降低。',1]],
[['儘速通報外科／血管團隊、評估 ABC 與灌流',1],['緊急 CTA，不等待 lactate 明顯升高',1],['NPO、依灌流適當補液並評估抗生素與抗凝血',1],['評估緊急血流重建及腸道存活性',1],['先給止痛藥返家觀察',0]],
['疼痛與腹部檢查不成比例時不可只靠 lactate 排除腸缺血。'],['AF 與停用抗凝血提供 embolic risk 線索。'],'https://wjes.biomedcentral.com/articles/10.1186/s13017-022-00443-x',['acute mesenteric ischemia','腸繫膜缺血','腸系膜缺血','SMA embolism']),
new('CD03','psychiatric','79 歲女性（女兒陪同）','昨晚一直說有人在房間，今天又不太講話。','Delirium（譫妄）',['失智症惡化','Late-onset psychosis','重度憂鬱症'],
[['起病時間及波動','昨天下午突然開始，晚上很躁動，早上昏昏欲睡。',1],['基礎認知與日常功能','平常能自己聊天、辨識家人、處理日常生活。',1],['近期疾病／疼痛／排尿','這兩天排尿痛、發燒。',1],['近期用藥與物質','昨晚因失眠自行服用朋友給的安眠藥，名稱不明。',1]],
[['生命徵象','BT 38.4°C、HR 108/min、BP 112/68 mmHg、SpO₂ 96%。',1],['注意力與定向感／MSE','無法持續注意，日期與地點答錯，精神狀態波動。',1],['4AT','篩檢陽性，需結合臨床評估。',1]],
[['POC glucose','112 mg/dL。',1],['Urinalysis／尿液培養','Pyuria，培養待回報。',1],['CBC／腎功能與電解質','WBC 14,200/µL，Cr 1.3 mg/dL，Na 137 mmol/L。',1]],
[['評估生命徵象、急性病因及用藥，通知醫療團隊',1],['處理疑似感染、評估水分與其他可逆原因',1],['提供定向、家屬陪伴與安全環境，減少不必要鎮靜',1],['直接診斷原發性精神病，不再評估身體病因',0]],
['急性注意力變化需要排查身體病因。'],['急性起病、波動性與 inattention 是重要線索，尿液結果不能單獨確認原因。'],'https://www.nice.org.uk/guidance/cg103/chapter/Recommendations',['delirium','譫妄','急性譫妄']),
new('CD04','pediatric','5 個月女嬰（母親代述）','奶量變少，今天好像呼吸很費力。','Bronchiolitis（細支氣管炎）',['細菌性肺炎','異物吸入','氣喘'],
[['症狀起始及上呼吸道症狀','三天前開始鼻水、咳嗽，今天呼吸變快。',1],['喝奶量及尿布','奶量約平日四成，尿布變少。',1],['呼吸暫停、發紺','沒有觀察到 apnea 或發紺。',1],['出生週數及慢性病','足月出生，無已知心肺疾病。',0]],
[['生命徵象與 SpO₂','RR 64/min、HR 158/min、BT 37.7°C，室內空氣 SpO₂ 持續 89%。',1],['呼吸功','鼻翼搧動，subcostal retraction。',1],['肺部聽診','雙側 diffuse crackles 與 wheeze。',1],['水分狀態','口唇偏乾，尿量下降。',1]],
[['持續 pulse oximetry','室內空氣持續 89%，需處理低氧。',1],['CXR','典型 bronchiolitis 不常規安排；若診斷不明或重症由團隊評估。',0]],
[['評估 ABC、給 supplemental oxygen、監測呼吸狀態',1],['評估 hydration，必要時以適當途徑補充液體',1],['通報兒科並評估住院及呼吸支持需求',1],['常規給所有患兒抗生素及類固醇',0]],
['持續低氧或呼吸衰竭徵象不可延誤升級照護。'],['年齡、病毒前驅症狀、呼吸功、feeding 與 oxygenation 要一起評估。'],'https://www.nice.org.uk/guidance/ng9/chapter/Recommendations',['bronchiolitis','細支氣管炎','急性細支氣管炎']),
new('CD05','anesthesia','62 歲男性，手術後 PACU','病人醒了，但看起來吸氣不夠力、說話很小聲。','Residual neuromuscular blockade（殘餘神經肌肉阻斷）',['Opioid-related respiratory depression','喉頭水腫','支氣管痙攣'],
[['手術與麻醉用藥','腹腔鏡手術，全身麻醉，使用 rocuronium。',1],['肌鬆逆轉及 TOF monitoring','有給逆轉藥，拔管前未取得定量 TOF ratio。',1],['opioid／鎮靜藥物','術末有少量 opioid，病人目前能聽從指令。',1],['既往呼吸道疾病','無已知慢性肺病。',0]],
[['生命徵象','HR 96/min、BP 136/82 mmHg、RR 24/min、SpO₂ 90%（鼻導管給氧）。',1],['呼吸型態與肌力','淺快呼吸、握力弱，難以持續抬頭。',1],['肺音及上呼吸道','雙側呼吸音弱，無明顯 stridor 或 wheeze。',1]],
[['Quantitative TOF ratio','0.55（adductor pollicis）。',1],['Capnography／EtCO₂','波形可見，通氣量偏低，需立即評估支持。',1]],
[['立即呼叫麻醉團隊、開放呼吸道、給氧並支持通氣',1],['使用定量 TOF 評估殘餘阻斷，由麻醉醫師依藥物與阻斷深度決定逆轉',1],['持續監測通氣與氧合，必要時升級呼吸道支持',1],['單靠抬頭測試判定可安全離開 PACU',0]],
['不能只以 SpO₂ 或抬頭測試排除殘餘肌鬆。'],['定量 TOF ratio ≥0.9 是確認神經肌肉阻斷恢復的重要目標；仍須綜合臨床安全評估。'],'https://pubs.asahq.org/anesthesiology/article-pdf/136/6/901/670371/20220600.0-00014.pdf',['residual neuromuscular blockade','殘餘肌鬆','殘餘神經肌肉阻斷','residual paralysis'])
]
Path('detective-bank.js').write_text('window.DETECTIVE_CASES = '+json.dumps(cases,ensure_ascii=False,separators=(',',':'))+';\n')
