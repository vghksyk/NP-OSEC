/* V1.8: 202 authored case guides. No generated patient facts. */
window.NP_REASONING_REFERENCES = {
  "IM01": {
    "sources": [
      {
        "label": "NICE NG127｜急性眩暈與中樞性線索 §1.2",
        "url": "https://www.nice.org.uk/guidance/ng127/chapter/recommendations-for-adults-aged-over-16"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "急性持續眩暈合併構音改變、變向眼震與小腦徵象，比單純周邊眩暈更需警覺中樞病灶。本題 CTA 的 basilar artery 異常進一步支持後循環缺血。",
        "links": [
          [
            "history:0",
            "support",
            "突然起病與最後正常時間，有助建立急性腦血管事件的時間軸。"
          ],
          [
            "history:1",
            "support",
            "構音改變是合併的神經學警訊。"
          ],
          [
            "exam:1",
            "support",
            "變向眼震是中樞性警訊；需結合適用情境與受訓者檢查判讀。"
          ],
          [
            "exam:2",
            "support",
            "dysmetria 與 truncal ataxia 支持小腦／中樞功能異常。"
          ],
          [
            "tests:2",
            "support",
            "本題提供的 basilar artery 高度狹窄／疑阻塞，與後循環病灶相符。"
          ],
          [
            "tests:1",
            "pending",
            "CT 無出血不代表沒有早期缺血性中風。"
          ]
        ]
      },
      "BPPV": {
        "summary": "主訴眩暈有重疊，但本題神經學警訊不適合僅以 BPPV 解釋。",
        "links": [
          [
            "chief",
            "support",
            "眩暈是兩者可能共有的症狀，本身不具鑑別力。"
          ],
          [
            "exam:1",
            "against",
            "變向眼震使單純 BPPV 的解釋不足。"
          ],
          [
            "exam:2",
            "against",
            "明顯小腦徵象需要中樞性病因評估。"
          ]
        ],
        "pending": "原題沒有完整的姿勢誘發病史與 Hallpike 結果，不可自行補為陽性或陰性。"
      },
      "前庭神經炎": {
        "summary": "可造成持續眩暈，但不能完整解釋本題的中樞神經學徵象。",
        "links": [
          [
            "chief",
            "support",
            "持續眩暈可重疊。"
          ],
          [
            "history:1",
            "against",
            "構音改變不宜歸於單純周邊前庭疾病。"
          ],
          [
            "exam:2",
            "against",
            "dysmetria 與明顯 truncal ataxia 使中樞病灶更需優先評估。"
          ]
        ],
        "pending": "本題未提供完整 HINTS，不能宣稱 HINTS 已完成或陰性。"
      },
      "低血糖": {
        "summary": "可納入急性神經症狀的可逆原因，但本題量到的血糖不支持當下低血糖。",
        "links": [
          [
            "tests:0",
            "against",
            "本題 POC glucose 126 mg/dL，不支持測量當下低血糖。"
          ]
        ],
        "pending": "若臨床狀態改變，需按實際情況再評估；此處不是永久排除。"
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣常見眩暈題型＋國際 neuro OSCE",
    "takeaway": "正常四肢肌力不能排除 posterior circulation stroke。"
  },
  "PS04": {
    "sources": [
      {
        "label": "NICE CG103｜譫妄指標、評估與鑑別 §1.3、1.6",
        "url": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "急性起病、波動、注意力不佳與意識程度變化組合，支持 delirium；再回頭尋找藥物、感染及低氧等可能因素。",
        "links": [
          [
            "history:0",
            "support",
            "數小時至一天內出現且波動，符合急性變化。"
          ],
          [
            "history:1",
            "support",
            "注意力障礙是重要線索。"
          ],
          [
            "exam:0",
            "support",
            "清醒與嗜睡交替，顯示意識程度波動。"
          ],
          [
            "exam:1",
            "support",
            "倒背月份困難提供注意力障礙的具體表現。"
          ],
          [
            "history:3",
            "pending",
            "opioid 與泌尿症狀提示需進一步評估誘因，不能單憑此確定因果。"
          ],
          [
            "tests:2",
            "pending",
            "SpO₂ 91% 是需處理並找原因的異常。"
          ]
        ]
      },
      "失智症": {
        "summary": "失智與 delirium 可共存；本題急性波動不宜只歸因於慢性失智。",
        "links": [
          [
            "history:0",
            "against",
            "突然且波動的變化，較難由單一慢性退化過程解釋。"
          ],
          [
            "history:2",
            "against",
            "原題基線能獨立生活，需先確認此次急性變化。"
          ]
        ],
        "pending": "仍應詢問家屬長期認知變化；不能因此完全排除共存失智。"
      },
      "急性精神病": {
        "summary": "混亂可有表面相似處，但注意力與意識波動提示先評估 delirium 及生理原因。",
        "links": [
          [
            "exam:0",
            "against",
            "意識程度波動需優先找生理／藥物因素。"
          ],
          [
            "exam:1",
            "against",
            "明顯注意力不佳，不能只用原發性精神病解釋。"
          ]
        ],
        "pending": "原題未提供完整精神病症狀或既往精神科病史。"
      },
      "重鬱症假性失智": {
        "summary": "本題主要是急性、波動的注意力與意識變化，與單純憂鬱相關認知症狀不相稱。",
        "links": [
          [
            "history:0",
            "against",
            "數小時內起病且波動，是需要優先評估的急性變化。"
          ],
          [
            "exam:0",
            "against",
            "嗜睡與清醒交替，不能只歸因於憂鬱。"
          ]
        ],
        "pending": "未提供完整情緒病史，不可自行當作憂鬱症狀皆陰性。"
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 delirium OSCE＋台灣住院常見情境",
    "takeaway": "acute onset＋fluctuation＋inattention 是 delirium 核心。"
  },
  "PE01": {
    "sources": [
      {
        "label": "NICE NG9｜bronchiolitis 診斷與鑑別 §1.1",
        "url": "https://www.nice.org.uk/guidance/ng9/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "5 個月嬰兒先有 coryza、咳嗽，再出現呼吸急促、retraction 與雙側 diffuse crackles／wheeze，與典型 bronchiolitis 表現相符。",
        "links": [
          [
            "patient",
            "support",
            "5 個月位於常見發病年齡。"
          ],
          [
            "history:0",
            "support",
            "先流鼻水咳嗽、再喘，提供典型病程。"
          ],
          [
            "exam:1",
            "support",
            "胸壁凹陷顯示呼吸功增加。"
          ],
          [
            "exam:2",
            "support",
            "雙側 diffuse crackles 與 wheeze 配合病程支持此診斷。"
          ],
          [
            "history:1",
            "pending",
            "奶量下降用於嚴重度及 hydration 評估，不能單獨確診。"
          ]
        ]
      },
      "細菌性肺炎": {
        "summary": "咳嗽、喘可重疊；本題低度發燒及瀰漫性肺音較符合 bronchiolitis，但不等同排除肺炎。",
        "links": [
          [
            "chief",
            "support",
            "咳嗽與呼吸困難是非特異性共同症狀。"
          ],
          [
            "exam:0",
            "against",
            "本題 T 37.8°C，沒有高燒這項支持線索。"
          ],
          [
            "exam:2",
            "against",
            "原題為雙側 diffuse findings，未描述持續局部 crackles。"
          ]
        ],
        "pending": "若出現高燒、局部肺音或病程不符，應重新評估；未描述不是正式陰性檢查。"
      },
      "氣喘急性發作": {
        "summary": "wheeze 不能直接等於 asthma；嬰兒年齡、首段感冒病程與 crackles 要一起看。",
        "links": [
          [
            "exam:2",
            "support",
            "wheeze 可重疊，但不具專一性。"
          ],
          [
            "patient",
            "against",
            "5 個月嬰兒較不支持直接套用典型較大兒童 asthma 模式。"
          ],
          [
            "exam:2",
            "against",
            "同時有 diffuse crackles，需要考慮 bronchiolitis 的整體表現。"
          ]
        ],
        "pending": "原題未完整提供反覆 wheeze、atopy 與家族史，不可假設皆陰性。"
      },
      "異物吸入": {
        "summary": "呼吸症狀可重疊，但本題有先行感冒症狀與瀰漫性肺音，較難只用單一異物解釋。",
        "links": [
          [
            "history:0",
            "against",
            "先流鼻水咳嗽三天再喘，較不符合典型突發嗆咳起病。"
          ],
          [
            "exam:2",
            "against",
            "雙側瀰漫性 findings，較不支持單側阻塞的解釋。"
          ]
        ],
        "pending": "未提供目擊嗆咳或完整暴露史；仍需依實際病史評估。"
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "嬰兒 bronchiolitis 的重點是 oxygenation、work of breathing、feeding/hydration，不是聽到 wheeze 就套成人 asthma。"
  },
  "SU13": {
    "sources": [
      {
        "label": "WSES 2022｜Acute mesenteric ischemia",
        "url": "https://doi.org/10.1186/s13017-022-00443-x"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "AF、疼痛與初期腹部所見不成比例，加上 CTA 的 SMA embolic occlusion，構成重要診斷路徑。乳酸只作輔助，不能單獨確認或排除。",
        "links": [
          [
            "history:0",
            "support",
            "AF 是栓塞來源的風險線索，不等於每次腹痛都由栓塞造成。"
          ],
          [
            "history:1",
            "support",
            "pain out of proportion 提高急性腸缺血警覺。"
          ],
          [
            "exam:1",
            "pending",
            "初期壓痛輕微不能排除嚴重腸缺血。"
          ],
          [
            "tests:0",
            "pending",
            "乳酸上升可輔助評估，但非特異性確診依據。"
          ],
          [
            "tests:1",
            "support",
            "本題影像直接提供 SMA embolic occlusion。"
          ]
        ]
      },
      "腸胃炎": {
        "summary": "腹痛可重疊，但本題血管影像與 AF 風險使單純腸胃炎不足以解釋。",
        "links": [
          [
            "chief",
            "support",
            "腹痛本身是共同、非特異性症狀。"
          ],
          [
            "history:1",
            "against",
            "劇痛超過觸診所見，是不宜只當腸胃炎的警訊。"
          ],
          [
            "tests:1",
            "against",
            "SMA 栓塞性阻塞無法由單純腸胃炎解釋。"
          ]
        ],
        "pending": "原題未完整提供腹瀉或接觸史，不可自行補成陰性。"
      },
      "小腸阻塞": {
        "summary": "腹痛與腸缺血可能重疊或共存，需依影像分辨機械性阻塞及血流病變。",
        "links": [
          [
            "chief",
            "support",
            "劇烈腹痛可重疊。"
          ],
          [
            "tests:1",
            "against",
            "目前提供的主病灶是 SMA 栓塞，不能僅以單純機械性阻塞解釋。"
          ]
        ],
        "pending": "原題未提供完整 transition point、腸徑及排氣排便資料，不可宣稱已排除共存阻塞。"
      },
      "胰臟炎": {
        "summary": "腹痛可重疊，但本題影像指向腸繫膜血管病變。",
        "links": [
          [
            "chief",
            "support",
            "腹痛為非特異性重疊症狀。"
          ],
          [
            "tests:1",
            "against",
            "SMA 栓塞是需另行解釋的直接影像病灶。"
          ]
        ],
        "pending": "未提供 lipase 或胰臟影像；不自行新增正常結果。"
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 mesenteric ischemia OSCE",
    "takeaway": "early mesenteric ischemia PE 可能很淡。"
  },
  "MY81": {
    "sources": [
      {
        "label": "WSES 2022｜AMI 的 AF 風險、CTA 與乳酸限制",
        "url": "https://doi.org/10.1186/s13017-022-00443-x"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "先從術後腹痛的多種可能性出發；AF／停抗凝提供栓塞風險，疼痛與觸診不成比例提高警覺，CTA 的 SMA 栓塞與腸壁低增強進一步支持腸缺血。這些是原題的教學設定。",
        "links": [
          [
            "history:4",
            "support",
            "AF 與暫停抗凝是栓塞風險線索，需與其他證據合併。"
          ],
          [
            "exam:4",
            "support",
            "疼痛程度超過觸診所見，是腸缺血警訊。"
          ],
          [
            "tests:0",
            "support",
            "ECG 確認 AF with RVR；本身不能單獨證明栓塞。"
          ],
          [
            "tests:1",
            "support",
            "SMA 栓塞與部分小腸壁增強下降是直接影像線索。"
          ],
          [
            "tests:2",
            "pending",
            "lactate 2.1 不能排除早期腸缺血，也不能單獨判定腸道存活性。"
          ]
        ]
      },
      "Postoperative ileus": {
        "summary": "術後、腹脹與無腸音可以支持 ileus 的考慮，但不能完整解釋劇痛及血管阻塞。",
        "links": [
          [
            "history:2",
            "support",
            "腹脹與排氣變化是重疊表現。"
          ],
          [
            "exam:2",
            "support",
            "無腸音可見於 ileus，但不專一。"
          ],
          [
            "exam:4",
            "against",
            "劇痛與觸診不成比例，不適合只歸因於一般術後 ileus。"
          ],
          [
            "tests:1",
            "against",
            "SMA 栓塞與腸壁增強下降，需要以缺血病變解釋。"
          ]
        ],
        "pending": "無腸音不能單獨區分 ileus 與缺血。"
      },
      "Anastomotic leakage": {
        "summary": "術後第三天腹痛須考慮滲漏；此題影像更支持血管性病變，但傷口乾淨不能排除腹內問題。",
        "links": [
          [
            "history:5",
            "support",
            "近期有腸吻合手術，提供考慮滲漏的背景。"
          ],
          [
            "exam:3",
            "pending",
            "表面傷口乾淨不代表腹內吻合口正常。"
          ],
          [
            "tests:1",
            "against",
            "本題 CTA 未見明顯外漏並顯示 SMA 栓塞，使缺血更受支持；不是絕對排除滲漏。"
          ]
        ],
        "pending": "若臨床持續疑慮，需由手術團隊依影像品質與病程再評估。"
      },
      "Mechanical bowel obstruction": {
        "summary": "腹脹、噁心及排氣變化可重疊；本題直接提供血流病灶。",
        "links": [
          [
            "history:2",
            "support",
            "腹脹與停止排氣可重疊。"
          ],
          [
            "history:3",
            "support",
            "噁心是非特異性重疊症狀。"
          ],
          [
            "tests:1",
            "against",
            "目前影像以 SMA 栓塞及低增強為主，單純機械性阻塞無法完整解釋。"
          ]
        ],
        "pending": "本題未完整提供 transition point；不可自行新增排除結果。"
      },
      "Postoperative AF without bowel ischemia": {
        "summary": "AF 能解釋心悸與不規則心音，但不能解釋已提供的腸道缺血影像。",
        "links": [
          [
            "history:1",
            "support",
            "心悸可由 AF 解釋。"
          ],
          [
            "tests:0",
            "support",
            "ECG 確認 AF with RVR。"
          ],
          [
            "tests:1",
            "against",
            "SMA 栓塞與腸壁低增強不符合「沒有腸缺血」的假設。"
          ]
        ],
        "pending": "仍需同時評估 AF 的 hemodynamic effect 與腹痛病因。"
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "115年度考生回憶方向延伸；非官方試題",
    "takeaway": "不可將無腸音直接歸因於 postoperative ileus；高度懷疑時緊急 CTA。"
  },
  "IM02": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：膽汁鬱積型黃疸提示膽道病變；膽管擴張與疑似遠端結石支持阻塞。",
        "links": [
          [
            "tests:1",
            "support",
            "膽汁鬱積型黃疸提示膽道病變"
          ],
          [
            "tests:2",
            "support",
            "膽管擴張與疑似遠端結石支持阻塞"
          ],
          [
            "exam:0",
            "pending",
            "低血壓合併發燒提示感染相關循環不穩，休克分類仍需完整評估"
          ]
        ]
      },
      "急性膽囊炎": {
        "summary": "鑑別重點：右上腹壓痛可重疊；單純膽囊炎不足以解釋明顯膽管擴張及遠端阻塞。",
        "links": [
          [
            "exam:1",
            "support",
            "右上腹壓痛可重疊"
          ],
          [
            "tests:2",
            "against",
            "單純膽囊炎不足以解釋明顯膽管擴張及遠端阻塞"
          ]
        ]
      },
      "病毒性肝炎": {
        "summary": "鑑別重點：黃疸可重疊；結石與膽管擴張使機械性阻塞較受支持。",
        "links": [
          [
            "history:1",
            "support",
            "黃疸可重疊"
          ],
          [
            "tests:2",
            "against",
            "結石與膽管擴張使機械性阻塞較受支持"
          ]
        ]
      },
      "胰臟炎": {
        "summary": "鑑別重點：腹痛可重疊，但未提供 lipase 或胰臟影像，不能自行補成正常。",
        "links": [
          [
            "exam:1",
            "pending",
            "腹痛可重疊，但未提供 lipase 或胰臟影像，不能自行補成正常"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣黃疸腹痛題型＋國際 sepsis station",
    "takeaway": "抗生素不是 definitive source control。"
  },
  "IM03": {
    "sources": [
      {
        "label": "NICE CG95｜胸痛與 ACS 鑑別",
        "url": "https://www.nice.org.uk/guidance/cg95/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：壓迫性胸痛放射左臂符合缺血症狀；下壁區域 ST elevation 加 reciprocal change 支持 STEMI。",
        "links": [
          [
            "history:0",
            "support",
            "壓迫性胸痛放射左臂符合缺血症狀"
          ],
          [
            "tests:0",
            "support",
            "下壁區域 ST elevation 加 reciprocal change 支持 STEMI"
          ]
        ]
      },
      "GERD": {
        "summary": "鑑別重點：胸部不適可重疊；GERD 不能充分解釋區域性 ST elevation 與對側變化。",
        "links": [
          [
            "history:0",
            "pending",
            "胸部不適可重疊"
          ],
          [
            "tests:0",
            "against",
            "GERD 不能充分解釋區域性 ST elevation 與對側變化"
          ]
        ]
      },
      "急性心包膜炎": {
        "summary": "鑑別重點：本題區域性及 reciprocal pattern 較支持冠狀動脈缺血；缺少典型心包炎病史。",
        "links": [
          [
            "tests:0",
            "against",
            "本題區域性及 reciprocal pattern 較支持冠狀動脈缺血；缺少典型心包炎病史"
          ]
        ]
      },
      "肺栓塞": {
        "summary": "鑑別重點：喘可重疊；ECG 分布更支持下壁缺血；未提供 CTPA，不能宣稱完全排除 PE。",
        "links": [
          [
            "history:1",
            "support",
            "喘可重疊"
          ],
          [
            "tests:0",
            "against",
            "ECG 分布更支持下壁缺血；未提供 CTPA，不能宣稱完全排除 PE"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣胸痛題型＋國際 chest pain OSCE",
    "takeaway": "STEMI 不需要等 serial troponin 才啟動 reperfusion。"
  },
  "IM04": {
    "sources": [
      {
        "label": "NICE NG158｜VTE／PE 診斷",
        "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：近期手術與不動增加 VTE 風險；CTPA 肺動脈充盈缺損直接支持 PE。",
        "links": [
          [
            "history:1",
            "support",
            "近期手術與不動增加 VTE 風險"
          ],
          [
            "tests:1",
            "support",
            "CTPA 肺動脈充盈缺損直接支持 PE"
          ]
        ]
      },
      "肺炎": {
        "summary": "鑑別重點：低氧與呼吸急促可重疊；肺動脈充盈缺損不能由單純肺炎解釋。",
        "links": [
          [
            "exam:0",
            "support",
            "低氧與呼吸急促可重疊"
          ],
          [
            "tests:1",
            "against",
            "肺動脈充盈缺損不能由單純肺炎解釋"
          ]
        ]
      },
      "急性心衰竭": {
        "summary": "鑑別重點：喘與低氧可重疊；本題有肺動脈栓塞病灶，不能只歸於左心衰竭。",
        "links": [
          [
            "exam:0",
            "support",
            "喘與低氧可重疊"
          ],
          [
            "tests:1",
            "against",
            "本題有肺動脈栓塞病灶，不能只歸於左心衰竭"
          ]
        ]
      },
      "氣喘急性發作": {
        "summary": "鑑別重點：呼吸困難可重疊；氣喘不能解釋肺動脈內充盈缺損。",
        "links": [
          [
            "exam:0",
            "support",
            "呼吸困難可重疊"
          ],
          [
            "tests:1",
            "against",
            "氣喘不能解釋肺動脈內充盈缺損"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣呼吸喘題型＋加拿大 PE station",
    "takeaway": "PE management 首先要分 unstable vs stable。"
  },
  "IM05": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：排尿症狀提供泌尿來源；膿尿及 nitrite 陽性支持尿路感染。",
        "links": [
          [
            "history:0",
            "support",
            "排尿症狀提供泌尿來源"
          ],
          [
            "tests:2",
            "support",
            "膿尿及 nitrite 陽性支持尿路感染"
          ],
          [
            "exam:0",
            "pending",
            "感染合併低血壓與器官異常高度危險；未提供充分補液後 vasopressor 資料，嚴格 septic shock 定義仍待確認"
          ]
        ]
      },
      "腦膜炎": {
        "summary": "鑑別重點：意識改變可重疊；尿路證據支持另一來源；未提供 CSF，不能據此排除中樞感染。",
        "links": [
          [
            "exam:1",
            "support",
            "意識改變可重疊"
          ],
          [
            "tests:2",
            "pending",
            "尿路證據支持另一來源；未提供 CSF，不能據此排除中樞感染"
          ]
        ]
      },
      "藥物副作用": {
        "summary": "鑑別重點：嗜睡可見於藥物作用；高燒與低血壓需找感染等生理原因，不能直接歸於藥物。",
        "links": [
          [
            "history:1",
            "support",
            "嗜睡可見於藥物作用"
          ],
          [
            "exam:0",
            "against",
            "高燒與低血壓需找感染等生理原因，不能直接歸於藥物"
          ]
        ]
      },
      "低血糖": {
        "summary": "鑑別重點：本題 glucose 142 不支持測量當下低血糖。",
        "links": [
          [
            "tests:0",
            "against",
            "本題 glucose 142 不支持測量當下低血糖"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣 fever station＋國際 sepsis OSCE",
    "takeaway": "老年感染可先表現為 delirium。"
  },
  "IM06": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：柏油便提示消化道出血；咖啡色嘔吐物支持上消化道來源。",
        "links": [
          [
            "history:0",
            "support",
            "柏油便提示消化道出血"
          ],
          [
            "history:1",
            "support",
            "咖啡色嘔吐物支持上消化道來源"
          ],
          [
            "exam:0",
            "pending",
            "姿勢性低血壓提示循環風險，不能只看 Hb"
          ]
        ]
      },
      "下消化道出血": {
        "summary": "鑑別重點：黑便可偶見近端結腸來源；咖啡色嘔吐物使上消化道來源較受支持。",
        "links": [
          [
            "history:0",
            "support",
            "黑便可偶見近端結腸來源"
          ],
          [
            "history:1",
            "against",
            "咖啡色嘔吐物使上消化道來源較受支持"
          ]
        ]
      },
      "急性腸胃炎": {
        "summary": "鑑別重點：咖啡色嘔吐物加柏油便不宜視為單純腸胃炎。",
        "links": [
          [
            "history:1",
            "against",
            "咖啡色嘔吐物加柏油便不宜視為單純腸胃炎"
          ]
        ]
      },
      "缺鐵性貧血": {
        "summary": "鑑別重點：貧血可重疊；循環變化加明顯出血症狀，不能只歸於慢性缺鐵。",
        "links": [
          [
            "tests:0",
            "support",
            "貧血可重疊"
          ],
          [
            "exam:0",
            "against",
            "循環變化加明顯出血症狀，不能只歸於慢性缺鐵"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 GI bleed station＋台灣內科急症",
    "takeaway": "先救 circulation，再談病因。"
  },
  "IM07": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：K 7.1 支持重度高血鉀；ECG 傳導延長與 QRS widening 提示心臟毒性。",
        "links": [
          [
            "tests:1",
            "support",
            "K 7.1 支持重度高血鉀"
          ],
          [
            "tests:0",
            "support",
            "ECG 傳導延長與 QRS widening 提示心臟毒性"
          ]
        ]
      },
      "低血鉀": {
        "summary": "鑑別重點：本題實測血鉀升高，與低血鉀方向相反。",
        "links": [
          [
            "tests:1",
            "against",
            "本題實測血鉀升高，與低血鉀方向相反"
          ]
        ]
      },
      "急性中風": {
        "summary": "鑑別重點：對稱性無力較不像單一局灶病灶，但不能僅據此排除中風；電解質異常提供可逆解釋。",
        "links": [
          [
            "exam:1",
            "pending",
            "對稱性無力較不像單一局灶病灶，但不能僅據此排除中風"
          ],
          [
            "tests:1",
            "pending",
            "已找到電解質異常這個替代原因，仍需矯正後重評局灶神經症狀。"
          ]
        ]
      },
      "低血糖": {
        "summary": "鑑別重點：已找到高血鉀，但本題未提供 glucose；共存低血糖仍需測量。",
        "links": [
          [
            "tests:1",
            "pending",
            "已找到高血鉀，但本題未提供 glucose；共存低血糖仍需測量"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "加拿大 data interpretation＋台灣 AKI/電解質",
    "takeaway": "第一個目標是穩定心肌膜。"
  },
  "IM08": {
    "sources": [
      {
        "label": "NICE NG17｜成人 Type 1 diabetes／DKA",
        "url": "https://www.nice.org.uk/guidance/ng17/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：酸血症與低 bicarbonate 支持代謝性酸中毒；血酮高結合高血糖支持 DKA。",
        "links": [
          [
            "tests:1",
            "support",
            "酸血症與低 bicarbonate 支持代謝性酸中毒"
          ],
          [
            "tests:2",
            "support",
            "血酮高結合高血糖支持 DKA"
          ]
        ]
      },
      "急性腸胃炎": {
        "summary": "鑑別重點：少打 insulin 的背景加酮酸中毒，不適合只用腸胃炎解釋。",
        "links": [
          [
            "history:0",
            "against",
            "少打 insulin 的背景加酮酸中毒，不適合只用腸胃炎解釋"
          ]
        ]
      },
      "乳酸中毒": {
        "summary": "鑑別重點：代謝性酸中毒可重疊；高血酮支持酮酸中毒，但未給乳酸，不能排除混合酸中毒。",
        "links": [
          [
            "tests:1",
            "support",
            "代謝性酸中毒可重疊"
          ],
          [
            "tests:2",
            "pending",
            "高血酮支持酮酸中毒，但未給乳酸，不能排除混合酸中毒"
          ]
        ]
      },
      "HHS": {
        "summary": "鑑別重點：高血糖可重疊；明顯酮酸中毒不符單純 HHS，仍需 osmolality 評估混合型。",
        "links": [
          [
            "tests:0",
            "support",
            "高血糖可重疊"
          ],
          [
            "tests:1",
            "against",
            "明顯酮酸中毒不符單純 HHS，仍需 osmolality 評估混合型"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "美國 NP virtual OSCE 類型＋台灣代謝急症",
    "takeaway": "初始 K 可高但 total body K depletion。"
  },
  "IM09": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：既有長期氧療提供慢性肺病背景；高碳酸血症與酸血症顯示 ventilatory failure。",
        "links": [
          [
            "history:1",
            "support",
            "既有長期氧療提供慢性肺病背景"
          ],
          [
            "tests:0",
            "support",
            "高碳酸血症與酸血症顯示 ventilatory failure"
          ]
        ]
      },
      "氣喘急性發作": {
        "summary": "鑑別重點：雙側 wheeze 可重疊；需合併既往肺功能與吸菸史分辨，不能只靠 wheeze 定病名。",
        "links": [
          [
            "exam:1",
            "support",
            "雙側 wheeze 可重疊"
          ],
          [
            "history:1",
            "pending",
            "需合併既往肺功能與吸菸史分辨，不能只靠 wheeze 定病名"
          ]
        ]
      },
      "肺栓塞": {
        "summary": "鑑別重點：低氧與心搏快可重疊；CO₂ 上升不能單獨排除 PE，原題無 CTPA。",
        "links": [
          [
            "exam:0",
            "support",
            "低氧與心搏快可重疊"
          ],
          [
            "tests:0",
            "pending",
            "CO₂ 上升不能單獨排除 PE，原題無 CTPA"
          ]
        ]
      },
      "心因性肺水腫": {
        "summary": "鑑別重點：心因性喘也可能 wheeze；局部浸潤較支持感染誘因，但缺少完整 echo／鬱血評估。",
        "links": [
          [
            "exam:1",
            "support",
            "心因性喘也可能 wheeze"
          ],
          [
            "tests:1",
            "pending",
            "局部浸潤較支持感染誘因，但缺少完整 echo／鬱血評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "英國 respiratory station＋台灣 COPD 情境",
    "takeaway": "COPD 給氧需避免無目標高濃度，但低氧本身不能不處理。"
  },
  "IM10": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：曾因 severe asthma 插管是高風險背景；雙側 air entry 極差與 silent chest 支持嚴重氣流受限。",
        "links": [
          [
            "history:3",
            "support",
            "曾因 severe asthma 插管是高風險背景"
          ],
          [
            "exam:2",
            "support",
            "雙側 air entry 極差與 silent chest 支持嚴重氣流受限"
          ],
          [
            "tests:1",
            "pending",
            "疲倦時 PaCO₂ 正常化／升高提示通氣衰竭風險，不能當改善"
          ]
        ]
      },
      "過度換氣症候群": {
        "summary": "鑑別重點：明顯低氧加接近 silent chest，不宜用單純過度換氣解釋。",
        "links": [
          [
            "exam:0",
            "against",
            "明顯低氧加接近 silent chest，不宜用單純過度換氣解釋"
          ]
        ]
      },
      "肺栓塞": {
        "summary": "鑑別重點：低氧與呼吸急促可重疊；既往氣喘支持目前方向，但沒有 CTPA，不能絕對排除 PE。",
        "links": [
          [
            "exam:0",
            "support",
            "低氧與呼吸急促可重疊"
          ],
          [
            "history:3",
            "pending",
            "既往氣喘支持目前方向，但沒有 CTPA，不能絕對排除 PE"
          ]
        ]
      },
      "張力性氣胸": {
        "summary": "鑑別重點：氣管居中、雙側起伏對稱及無單側消失，使典型張力性氣胸較不受支持；本題影像未見氣胸。",
        "links": [
          [
            "exam:4",
            "against",
            "氣管居中、雙側起伏對稱及無單側消失，使典型張力性氣胸較不受支持"
          ],
          [
            "tests:2",
            "against",
            "本題影像未見氣胸"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 severe asthma OSCE",
    "takeaway": "重症氣喘 PaCO₂ 正常化可能是惡化警訊。"
  },
  "IM11": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：orthopnea 與 PND 提示鬱血；雙側肺水腫影像結合水腫與增重支持心因性鬱血。",
        "links": [
          [
            "history:0",
            "support",
            "orthopnea 與 PND 提示鬱血"
          ],
          [
            "tests:0",
            "support",
            "雙側肺水腫影像結合水腫與增重支持心因性鬱血"
          ]
        ]
      },
      "COPD exacerbation": {
        "summary": "鑑別重點：以 diffuse crackles 及體液增加為主，單純 COPD 惡化解釋不足。",
        "links": [
          [
            "exam:1",
            "against",
            "以 diffuse crackles 及體液增加為主，單純 COPD 惡化解釋不足"
          ]
        ]
      },
      "肺炎": {
        "summary": "鑑別重點：crackles 可重疊；短期增重加下肢水腫與影像鬱血，比單純肺炎更支持液體鬱積。",
        "links": [
          [
            "exam:1",
            "support",
            "crackles 可重疊"
          ],
          [
            "history:1",
            "against",
            "短期增重加下肢水腫與影像鬱血，比單純肺炎更支持液體鬱積"
          ]
        ]
      },
      "肺栓塞": {
        "summary": "鑑別重點：低氧與心搏快可重疊；肺水腫有更直接影像支持，但未提供 CTPA，不能排除共存 PE。",
        "links": [
          [
            "exam:0",
            "support",
            "低氧與心搏快可重疊"
          ],
          [
            "tests:0",
            "pending",
            "肺水腫有更直接影像支持，但未提供 CTPA，不能排除共存 PE"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 acute pulmonary edema station",
    "takeaway": "SCAPE 類型常需要快速降低 preload/afterload。"
  },
  "IM12": {
    "sources": [
      {
        "label": "NICE NG240｜Meningitis 與 meningococcal disease",
        "url": "https://www.nice.org.uk/guidance/ng240/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：發燒情境下頸強直與意識改變提示腦膜炎；不退色紫點提高 meningococcal disease 警覺。",
        "links": [
          [
            "exam:1",
            "support",
            "發燒情境下頸強直與意識改變提示腦膜炎"
          ],
          [
            "exam:2",
            "support",
            "不退色紫點提高 meningococcal disease 警覺"
          ],
          [
            "tests:2",
            "pending",
            "CT 無 mass effect 不代表 CSF 已證實細菌感染"
          ]
        ]
      },
      "偏頭痛": {
        "summary": "鑑別重點：發燒合併意識改變與頸強直，不宜先歸於單純偏頭痛。",
        "links": [
          [
            "exam:1",
            "against",
            "發燒合併意識改變與頸強直，不宜先歸於單純偏頭痛"
          ]
        ]
      },
      "病毒性腦膜炎": {
        "summary": "鑑別重點：腦膜刺激徵象可重疊；紫點與全身不穩較令人擔心侵襲性細菌感染；仍需病原與 CSF。",
        "links": [
          [
            "exam:1",
            "support",
            "腦膜刺激徵象可重疊"
          ],
          [
            "exam:2",
            "pending",
            "紫點與全身不穩較令人擔心侵襲性細菌感染；仍需病原與 CSF"
          ]
        ]
      },
      "蛛網膜下腔出血": {
        "summary": "鑑別重點：頸強直可重疊；原題只說無 mass effect，沒有提供排除出血的完整判讀。",
        "links": [
          [
            "exam:1",
            "support",
            "頸強直可重疊"
          ],
          [
            "tests:2",
            "pending",
            "原題只說無 mass effect，沒有提供排除出血的完整判讀"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "英國 meningitis OSCE＋台灣急症",
    "takeaway": "疑 bacterial meningitis 時 timing 很重要。"
  },
  "IM13": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：未進食而仍有 insulin 作用提供誘因；glucose 32 支持神經低血糖症狀。",
        "links": [
          [
            "history:1",
            "support",
            "未進食而仍有 insulin 作用提供誘因"
          ],
          [
            "tests:0",
            "support",
            "glucose 32 支持神經低血糖症狀"
          ]
        ]
      },
      "急性中風": {
        "summary": "鑑別重點：無固定局灶徵象不能排除中風；需先處理已證實低血糖，再看神經症狀是否完全恢復。",
        "links": [
          [
            "exam:1",
            "pending",
            "無固定局灶徵象不能排除中風"
          ],
          [
            "tests:0",
            "pending",
            "需先處理已證實低血糖，再看神經症狀是否完全恢復"
          ]
        ]
      },
      "癲癇後狀態": {
        "summary": "鑑別重點：混亂可重疊；低血糖本身可誘發痙攣，兩者未必互斥。",
        "links": [
          [
            "exam:1",
            "support",
            "混亂可重疊"
          ],
          [
            "tests:0",
            "pending",
            "低血糖本身可誘發痙攣，兩者未必互斥"
          ]
        ]
      },
      "高血糖": {
        "summary": "鑑別重點：實測 glucose 32，與高血糖方向相反。",
        "links": [
          [
            "tests:0",
            "against",
            "實測 glucose 32，與高血糖方向相反"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 altered mental status OSCE",
    "takeaway": "任何 acute neuro change 都要先排可逆低血糖。"
  },
  "IM14": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：極高血糖提供高血糖危象證據；高滲透壓加意識改變支持 HHS。",
        "links": [
          [
            "tests:0",
            "support",
            "極高血糖提供高血糖危象證據"
          ],
          [
            "tests:2",
            "support",
            "高滲透壓加意識改變支持 HHS"
          ],
          [
            "tests:1",
            "pending",
            "缺少明顯 ketoacidosis，使單純 DKA 較不受支持"
          ]
        ]
      },
      "DKA": {
        "summary": "鑑別重點：高血糖可重疊；本題未見明顯酸中毒，需再結合血酮判斷混合型。",
        "links": [
          [
            "tests:0",
            "support",
            "高血糖可重疊"
          ],
          [
            "tests:1",
            "against",
            "本題未見明顯酸中毒，需再結合血酮判斷混合型"
          ]
        ]
      },
      "敗血症": {
        "summary": "鑑別重點：UTI 可作為誘因且可能共存敗血症；感染單獨不能涵蓋明確高滲透壓危象。",
        "links": [
          [
            "tests:4",
            "support",
            "UTI 可作為誘因且可能共存敗血症"
          ],
          [
            "tests:2",
            "against",
            "感染單獨不能涵蓋明確高滲透壓危象"
          ]
        ]
      },
      "尿毒症": {
        "summary": "鑑別重點：腎指數上升可重疊；高滲透壓與脫水提供另一解釋；未給足夠資料確立尿毒性腦病。",
        "links": [
          [
            "tests:3",
            "support",
            "腎指數上升可重疊"
          ],
          [
            "tests:2",
            "pending",
            "高滲透壓與脫水提供另一解釋；未給足夠資料確立尿毒性腦病"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 endocrine station",
    "takeaway": "HHS 的 volume deficit 常比 DKA 更嚴重。"
  },
  "IM15": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：Na 112 是重度低鈉；低 osmolality 配合神經症狀支持低張性低鈉相關表現。",
        "links": [
          [
            "tests:0",
            "support",
            "Na 112 是重度低鈉"
          ],
          [
            "tests:1",
            "support",
            "低 osmolality 配合神經症狀支持低張性低鈉相關表現"
          ],
          [
            "tests:2",
            "pending",
            "尿滲透壓不適當偏高須合併容量、藥物與內分泌評估病因"
          ]
        ]
      },
      "腦轉移": {
        "summary": "鑑別重點：肺癌背景使腦轉移需考慮；低鈉提供可逆原因，但無腦影像，不能排除共存轉移。",
        "links": [
          [
            "history:0",
            "support",
            "肺癌背景使腦轉移需考慮"
          ],
          [
            "tests:0",
            "pending",
            "低鈉提供可逆原因，但無腦影像，不能排除共存轉移"
          ]
        ]
      },
      "低血糖": {
        "summary": "鑑別重點：低鈉已證實，但原題未提供 glucose，不能推定低血糖已排除。",
        "links": [
          [
            "tests:0",
            "pending",
            "低鈉已證實，但原題未提供 glucose，不能推定低血糖已排除"
          ]
        ]
      },
      "癲癇": {
        "summary": "鑑別重點：postictal 表現可重疊；低鈉可誘發痙攣；不能把症狀性發作直接等同原發癲癇。",
        "links": [
          [
            "exam:0",
            "support",
            "postictal 表現可重疊"
          ],
          [
            "tests:0",
            "pending",
            "低鈉可誘發痙攣；不能把症狀性發作直接等同原發癲癇"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "加拿大 electrolyte OSCE",
    "takeaway": "低鈉治療最怕 overcorrection。"
  },
  "IM16": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：Graves 停藥提供甲亢失控背景；高熱與極快 AF 加多系統症狀提示 storm。",
        "links": [
          [
            "history:0",
            "support",
            "Graves 停藥提供甲亢失控背景"
          ],
          [
            "exam:0",
            "support",
            "高熱與極快 AF 加多系統症狀提示 storm"
          ],
          [
            "tests:0",
            "pending",
            "甲狀腺檢驗證實甲亢，但 storm 嚴重度仍靠臨床判斷"
          ]
        ]
      },
      "敗血症": {
        "summary": "鑑別重點：感染可誘發或共存敗血症；既有 Graves 停藥與甲亢證據提示不能只處理感染。",
        "links": [
          [
            "history:1",
            "support",
            "感染可誘發或共存敗血症"
          ],
          [
            "history:0",
            "pending",
            "既有 Graves 停藥與甲亢證據提示不能只處理感染"
          ]
        ]
      },
      "惡性高熱": {
        "summary": "鑑別重點：高熱可重疊；原題有甲狀腺誘因，未給麻醉／succinylcholine 暴露與 ETCO₂ 趨勢。",
        "links": [
          [
            "exam:0",
            "support",
            "高熱可重疊"
          ],
          [
            "history:0",
            "pending",
            "原題有甲狀腺誘因，未給麻醉／succinylcholine 暴露與 ETCO₂ 趨勢"
          ]
        ]
      },
      "嗜鉻細胞瘤危象": {
        "summary": "鑑別重點：高熱與心搏快可重疊；甲亢資料更直接；未提供 catecholamine 檢驗，不能宣稱已排除。",
        "links": [
          [
            "exam:0",
            "support",
            "高熱與心搏快可重疊"
          ],
          [
            "tests:0",
            "pending",
            "甲亢資料更直接；未提供 catecholamine 檢驗，不能宣稱已排除"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣常見甲狀腺急症＋國際 endocrine OSCE",
    "takeaway": "治療順序是 OSCE 高頻考點。"
  },
  "IM17": {
    "sources": [
      {
        "label": "NICE NG243｜Adrenal insufficiency",
        "url": "https://www.nice.org.uk/guidance/ng243/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：長期 steroid 突停有腎上腺抑制風險；低鈉高鉀結合休克增加危象疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "長期 steroid 突停有腎上腺抑制風險"
          ],
          [
            "tests:0",
            "support",
            "低鈉高鉀結合休克增加危象疑慮"
          ],
          [
            "tests:2",
            "pending",
            "未回報 cortisol 不等於正常，既往外源性 steroid 的病型仍須釐清"
          ]
        ],
        "pending": "長期外源性 steroid 常涉及 HPA 抑制；高鉀須另查腎功能、用藥與 mineralocorticoid 問題，不能自動歸於中樞性腎上腺不足。"
      },
      "DKA": {
        "summary": "鑑別重點：本題為低血糖，沒有 DKA 所需的血酮與酸中毒證據。",
        "links": [
          [
            "tests:1",
            "against",
            "本題為低血糖，沒有 DKA 所需的血酮與酸中毒證據"
          ]
        ]
      },
      "敗血症": {
        "summary": "鑑別重點：感染可為誘因且可能共存；突停 steroid 是不可漏掉的替代／共存原因。",
        "links": [
          [
            "history:2",
            "support",
            "感染可為誘因且可能共存"
          ],
          [
            "history:0",
            "pending",
            "突停 steroid 是不可漏掉的替代／共存原因"
          ]
        ]
      },
      "急性腸胃炎": {
        "summary": "鑑別重點：腹痛嘔吐可重疊；嚴重休克加內分泌風險，不能只當一般腸胃炎。",
        "links": [
          [
            "history:1",
            "support",
            "腹痛嘔吐可重疊"
          ],
          [
            "exam:0",
            "against",
            "嚴重休克加內分泌風險，不能只當一般腸胃炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 adrenal crisis station",
    "takeaway": "高度懷疑 adrenal crisis 時不能等 cortisol。"
  },
  "IM18": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：藥物後數分鐘出現症狀符合急性暴露時間軸；喉頭症狀合併低血壓與皮膚表現支持 anaphylaxis。",
        "links": [
          [
            "history:0",
            "support",
            "藥物後數分鐘出現症狀符合急性暴露時間軸"
          ],
          [
            "history:2",
            "support",
            "喉頭症狀合併低血壓與皮膚表現支持 anaphylaxis"
          ]
        ]
      },
      "迷走神經性暈厥": {
        "summary": "鑑別重點：心搏快加低氧且有蕁麻疹、呼吸道症狀，迷走反應不足以解釋。",
        "links": [
          [
            "exam:0",
            "against",
            "心搏快加低氧且有蕁麻疹、呼吸道症狀，迷走反應不足以解釋"
          ]
        ]
      },
      "氣喘": {
        "summary": "鑑別重點：喘鳴可重疊；蕁麻疹與低血壓提示全身過敏反應，不能只視為 isolated asthma。",
        "links": [
          [
            "exam:1",
            "support",
            "喘鳴可重疊"
          ],
          [
            "history:1",
            "against",
            "蕁麻疹與低血壓提示全身過敏反應，不能只視為 isolated asthma"
          ]
        ]
      },
      "敗血性休克": {
        "summary": "鑑別重點：用藥後數分鐘突發多系統表現，時間軸更支持急性過敏而非新發感染性休克。",
        "links": [
          [
            "history:0",
            "against",
            "用藥後數分鐘突發多系統表現，時間軸更支持急性過敏而非新發感染性休克"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 emergency OSCE",
    "takeaway": "anaphylaxis first-line 是 IM epinephrine。"
  },
  "IM19": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：新雜音提供心瓣膜線索；vegetation 加持續發燒及風險背景支持 IE。",
        "links": [
          [
            "exam:1",
            "support",
            "新雜音提供心瓣膜線索"
          ],
          [
            "tests:1",
            "support",
            "vegetation 加持續發燒及風險背景支持 IE"
          ],
          [
            "tests:0",
            "pending",
            "blood cultures 尚未抽取，不能宣稱病原已確定"
          ]
        ]
      },
      "病毒感染": {
        "summary": "鑑別重點：長期發燒可重疊；瓣膜 vegetation 與周邊徵象，不能只用一般病毒感染解釋。",
        "links": [
          [
            "history:1",
            "support",
            "長期發燒可重疊"
          ],
          [
            "tests:1",
            "against",
            "瓣膜 vegetation 與周邊徵象，不能只用一般病毒感染解釋"
          ]
        ]
      },
      "風濕熱": {
        "summary": "鑑別重點：瓣膜雜音可重疊；vegetation 及暴露風險更支持 IE；未提供風濕熱所需完整條件。",
        "links": [
          [
            "exam:1",
            "support",
            "瓣膜雜音可重疊"
          ],
          [
            "tests:1",
            "pending",
            "vegetation 及暴露風險更支持 IE；未提供風濕熱所需完整條件"
          ]
        ]
      },
      "心包膜炎": {
        "summary": "鑑別重點：瓣膜贅生物不等同心包發炎；本題缺少典型心包炎證據。",
        "links": [
          [
            "tests:1",
            "against",
            "瓣膜贅生物不等同心包發炎；本題缺少典型心包炎證據"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "英國 infective endocarditis OSCE",
    "takeaway": "多組 cultures 很重要。"
  },
  "IM20": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：低血壓合併頸靜脈壓上升提示阻塞性循環問題；大量心包液與 RV 舒張期塌陷支持填塞生理。",
        "links": [
          [
            "exam:0",
            "support",
            "低血壓合併頸靜脈壓上升提示阻塞性循環問題"
          ],
          [
            "tests:0",
            "support",
            "大量心包液與 RV 舒張期塌陷支持填塞生理"
          ]
        ]
      },
      "肺栓塞": {
        "summary": "鑑別重點：低血壓與呼吸困難可重疊；影像更直接支持心包填塞；仍須依完整 echo 排除共存 PE。",
        "links": [
          [
            "exam:0",
            "support",
            "低血壓與呼吸困難可重疊"
          ],
          [
            "tests:0",
            "against",
            "影像更直接支持心包填塞；仍須依完整 echo 排除共存 PE"
          ]
        ]
      },
      "張力性氣胸": {
        "summary": "鑑別重點：休克可重疊；心包液與 RV collapse 提供不同阻塞機轉，原題沒有單側胸部徵象。",
        "links": [
          [
            "exam:0",
            "support",
            "休克可重疊"
          ],
          [
            "tests:0",
            "against",
            "心包液與 RV collapse 提供不同阻塞機轉，原題沒有單側胸部徵象"
          ]
        ]
      },
      "心因性休克": {
        "summary": "鑑別重點：低心輸出表現可重疊；病灶指向心包壓迫，不能只以原發心肌泵衰竭解釋。",
        "links": [
          [
            "exam:0",
            "support",
            "低心輸出表現可重疊"
          ],
          [
            "tests:0",
            "against",
            "病灶指向心包壓迫，不能只以原發心肌泵衰竭解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 shock OSCE",
    "takeaway": "tamponade 是臨床＋echo 診斷。"
  },
  "IM21": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：雙臂血壓差與脈搏不對稱提示大血管病變；CTA Type A dissection 支持主動脈剝離。",
        "links": [
          [
            "exam:0",
            "support",
            "雙臂血壓差與脈搏不對稱提示大血管病變"
          ],
          [
            "tests:1",
            "support",
            "CTA Type A dissection 支持主動脈剝離"
          ]
        ]
      },
      "STEMI": {
        "summary": "鑑別重點：急性胸痛可重疊；已見 Type A 剝離，不宜只歸於單純 ACS；冠灌流受累也可能共存。",
        "links": [
          [
            "history:0",
            "support",
            "急性胸痛可重疊"
          ],
          [
            "tests:1",
            "against",
            "已見 Type A 剝離，不宜只歸於單純 ACS；冠灌流受累也可能共存"
          ]
        ]
      },
      "肺栓塞": {
        "summary": "鑑別重點：急性胸痛可重疊；剝離是直接影像病灶，PE 不能單獨解釋。",
        "links": [
          [
            "history:0",
            "support",
            "急性胸痛可重疊"
          ],
          [
            "tests:1",
            "against",
            "剝離是直接影像病灶，PE 不能單獨解釋"
          ]
        ]
      },
      "心包膜炎": {
        "summary": "鑑別重點：胸痛可重疊；脈搏不對稱加 CTA 病灶不符合單純心包炎。",
        "links": [
          [
            "history:0",
            "support",
            "胸痛可重疊"
          ],
          [
            "exam:1",
            "against",
            "脈搏不對稱加 CTA 病灶不符合單純心包炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣胸痛鑑別＋國際 aortic emergency",
    "takeaway": "先辨認 aortic dissection 再給 ACS 抗栓。"
  },
  "IM22": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：重度高血壓需要與器官損傷一起判讀；肺水腫合併腎功能變化支持急性器官受損。",
        "links": [
          [
            "exam:0",
            "support",
            "重度高血壓需要與器官損傷一起判讀"
          ],
          [
            "tests:1",
            "support",
            "肺水腫合併腎功能變化支持急性器官受損"
          ]
        ]
      },
      "無症狀重度高血壓": {
        "summary": "鑑別重點：已提供肺水腫及腎功能變化，不符合「無症狀、無急性器官傷害」。",
        "links": [
          [
            "tests:1",
            "against",
            "已提供肺水腫及腎功能變化，不符合「無症狀、無急性器官傷害」"
          ]
        ]
      },
      "偏頭痛": {
        "summary": "鑑別重點：頭痛可重疊；視乳頭水腫與心肺／腎臟異常不能只用偏頭痛涵蓋。",
        "links": [
          [
            "history:0",
            "support",
            "頭痛可重疊"
          ],
          [
            "exam:1",
            "against",
            "視乳頭水腫與心肺／腎臟異常不能只用偏頭痛涵蓋"
          ]
        ]
      },
      "焦慮發作": {
        "summary": "鑑別重點：不適可引起焦慮；客觀肺水腫不能單由焦慮解釋。",
        "links": [
          [
            "history:0",
            "support",
            "不適可引起焦慮"
          ],
          [
            "tests:1",
            "against",
            "客觀肺水腫不能單由焦慮解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 hypertension OSCE",
    "takeaway": "hypertensive emergency 的定義是 end-organ injury。"
  },
  "IM23": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：肝硬化提供門脈高壓背景；既往 banding 增加再出血疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "肝硬化提供門脈高壓背景"
          ],
          [
            "history:3",
            "support",
            "既往 banding 增加再出血疑慮"
          ],
          [
            "history:1",
            "pending",
            "大量吐血與休克支持急性 UGIB，最終病灶仍須內視鏡"
          ]
        ]
      },
      "消化性潰瘍": {
        "summary": "鑑別重點：大量吐血也可見潰瘍；既往靜脈曲張治療使再出血優先考慮，但無本次內視鏡不能定論。",
        "links": [
          [
            "history:1",
            "support",
            "大量吐血也可見潰瘍"
          ],
          [
            "history:3",
            "pending",
            "既往靜脈曲張治療使再出血優先考慮，但無本次內視鏡不能定論"
          ]
        ]
      },
      "Mallory-Weiss tear": {
        "summary": "鑑別重點：吐血可重疊；未給先反覆乾嘔再出血的時間軸，需補問。",
        "links": [
          [
            "history:1",
            "support",
            "吐血可重疊"
          ],
          [
            "history:1",
            "pending",
            "未給先反覆乾嘔再出血的時間軸，需補問"
          ]
        ]
      },
      "下消化道出血": {
        "summary": "鑑別重點：明確吐血指向上消化道，不能單用下消化道來源解釋。",
        "links": [
          [
            "history:1",
            "against",
            "明確吐血指向上消化道，不能單用下消化道來源解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 variceal bleed OSCE",
    "takeaway": "variceal bleed 與一般 UGIB 的藥物策略不同。"
  },
  "IM24": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：腹水背景下新發燒腹痛提示腹水感染；ascites PMN 420 超過診斷門檻，支持感染性腹水。",
        "links": [
          [
            "history:0",
            "support",
            "腹水背景下新發燒腹痛提示腹水感染"
          ],
          [
            "tests:0",
            "support",
            "ascites PMN 420 超過診斷門檻，支持感染性腹水"
          ],
          [
            "exam:1",
            "pending",
            "未見 rigid abdomen 不能單獨排除次發性腹膜炎"
          ]
        ]
      },
      "secondary peritonitis": {
        "summary": "鑑別重點：腹水中性球增加也可見次發性腹膜炎；原題未給多菌培養、腹水生化或穿孔影像，仍需判斷感染來源。",
        "links": [
          [
            "tests:0",
            "support",
            "腹水中性球增加也可見次發性腹膜炎"
          ],
          [
            "tests:0",
            "pending",
            "原題未給多菌培養、腹水生化或穿孔影像，仍需判斷感染來源"
          ]
        ]
      },
      "急性膽囊炎": {
        "summary": "鑑別重點：發燒腹痛可重疊；腹水感染證據更直接，單純膽囊病變不能完整解釋。",
        "links": [
          [
            "history:1",
            "support",
            "發燒腹痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "腹水感染證據更直接，單純膽囊病變不能完整解釋"
          ]
        ]
      },
      "肝性腦病單獨發作": {
        "summary": "鑑別重點：嗜睡可重疊且感染可誘發 HE；腹水 PMN 增加提示需處理感染，不能只視為 HE 單獨發作。",
        "links": [
          [
            "history:2",
            "support",
            "嗜睡可重疊且感染可誘發 HE"
          ],
          [
            "tests:0",
            "against",
            "腹水 PMN 增加提示需處理感染，不能只視為 HE 單獨發作"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 cirrhosis OSCE",
    "takeaway": "SBP 診斷依 ascites PMN。"
  },
  "IM25": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：上腹痛放射背部符合典型症狀；lipase 超過三倍上限配合疼痛支持 pancreatitis。",
        "links": [
          [
            "history:0",
            "support",
            "上腹痛放射背部符合典型症狀"
          ],
          [
            "tests:0",
            "support",
            "lipase 超過三倍上限配合疼痛支持 pancreatitis"
          ]
        ]
      },
      "消化性潰瘍穿孔": {
        "summary": "鑑別重點：上腹痛可重疊；lipase 支持胰臟炎但不絕對排除穿孔，需看腹膜徵與影像。",
        "links": [
          [
            "history:0",
            "support",
            "上腹痛可重疊"
          ],
          [
            "tests:0",
            "pending",
            "lipase 支持胰臟炎但不絕對排除穿孔，需看腹膜徵與影像"
          ]
        ]
      },
      "急性膽囊炎": {
        "summary": "鑑別重點：腹部壓痛可重疊；目前胰臟酵素證據較直接，無膽囊影像不能確定是否共存。",
        "links": [
          [
            "exam:1",
            "support",
            "腹部壓痛可重疊"
          ],
          [
            "tests:0",
            "pending",
            "目前胰臟酵素證據較直接，無膽囊影像不能確定是否共存"
          ]
        ]
      },
      "ACS": {
        "summary": "鑑別重點：ACS 可表現上腹痛；本題未提供 ECG／troponin，不能由 lipase 排除 ACS。",
        "links": [
          [
            "history:0",
            "support",
            "ACS 可表現上腹痛"
          ],
          [
            "tests:0",
            "pending",
            "本題未提供 ECG／troponin，不能由 lipase 排除 ACS"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 pancreatitis station",
    "takeaway": "pancreatitis 治療不是『NPO 到 lipase 正常』。"
  },
  "IM26": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：慢性排尿困難加急性少尿提示出口阻塞；膀胱近一公升殘尿支持尿滯留相關 postrenal AKI。",
        "links": [
          [
            "history:0",
            "support",
            "慢性排尿困難加急性少尿提示出口阻塞"
          ],
          [
            "tests:0",
            "support",
            "膀胱近一公升殘尿支持尿滯留相關 postrenal AKI"
          ]
        ]
      },
      "prerenal AKI": {
        "summary": "鑑別重點：Cr 上升可重疊；明顯尿滯留提供阻塞證據，不能只歸於低灌流。",
        "links": [
          [
            "tests:1",
            "support",
            "Cr 上升可重疊"
          ],
          [
            "tests:0",
            "against",
            "明顯尿滯留提供阻塞證據，不能只歸於低灌流"
          ]
        ]
      },
      "ATN": {
        "summary": "鑑別重點：AKI 可重疊；應先評估阻塞及解除後恢復，不能直接判定 ATN。",
        "links": [
          [
            "tests:1",
            "support",
            "AKI 可重疊"
          ],
          [
            "tests:0",
            "pending",
            "應先評估阻塞及解除後恢復，不能直接判定 ATN"
          ]
        ]
      },
      "腎病症候群": {
        "summary": "鑑別重點：腎功能異常不足以診斷腎病症候群，未提供大量蛋白尿與低白蛋白。",
        "links": [
          [
            "tests:1",
            "pending",
            "腎功能異常不足以診斷腎病症候群，未提供大量蛋白尿與低白蛋白"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 AKI OSCE",
    "takeaway": "AKI 問診一定要想到 postrenal。"
  },
  "IM27": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：急性紅腫關節與被動活動劇痛提示關節內病變；高關節液 WBC 與 PMN 優勢高度懷疑感染，仍待培養。",
        "links": [
          [
            "exam:1",
            "support",
            "急性紅腫關節與被動活動劇痛提示關節內病變"
          ],
          [
            "tests:0",
            "support",
            "高關節液 WBC 與 PMN 優勢高度懷疑感染，仍待培養"
          ]
        ]
      },
      "痛風": {
        "summary": "鑑別重點：急性單關節炎可重疊；高 WBC 不能單獨區分感染與晶體；需晶體檢查及培養，兩者可共存。",
        "links": [
          [
            "exam:1",
            "support",
            "急性單關節炎可重疊"
          ],
          [
            "tests:0",
            "pending",
            "高 WBC 不能單獨區分感染與晶體；需晶體檢查及培養，兩者可共存"
          ]
        ]
      },
      "蜂窩性組織炎": {
        "summary": "鑑別重點：被動 ROM 劇痛較支持關節內病變，單純皮膚感染解釋不足。",
        "links": [
          [
            "exam:1",
            "against",
            "被動 ROM 劇痛較支持關節內病變，單純皮膚感染解釋不足"
          ]
        ]
      },
      "偽痛風": {
        "summary": "鑑別重點：急性關節炎可重疊；需關節液晶體與培養，不能以血尿酸區分 CPPD 或感染。",
        "links": [
          [
            "exam:1",
            "support",
            "急性關節炎可重疊"
          ],
          [
            "tests:0",
            "pending",
            "需關節液晶體與培養，不能以血尿酸區分 CPPD 或感染"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "加拿大 MSK/infection OSCE",
    "takeaway": "septic arthritis 是 joint-threatening emergency。"
  },
  "IM28": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：化療後時程提供骨髓抑制背景；ANC 200 合併發燒符合高危 febrile neutropenia。",
        "links": [
          [
            "history:0",
            "support",
            "化療後時程提供骨髓抑制背景"
          ],
          [
            "tests:0",
            "support",
            "ANC 200 合併發燒符合高危 febrile neutropenia"
          ]
        ]
      },
      "病毒感染": {
        "summary": "鑑別重點：病毒可能是病原，但不能因此降低重度 neutropenia 合併發燒的風險。",
        "links": [
          [
            "tests:0",
            "pending",
            "病毒可能是病原，但不能因此降低重度 neutropenia 合併發燒的風險"
          ]
        ]
      },
      "一般 UTI": {
        "summary": "鑑別重點：即使尿路為來源，ANC 200 使其不能按一般低風險 UTI 處理。",
        "links": [
          [
            "tests:0",
            "against",
            "即使尿路為來源，ANC 200 使其不能按一般低風險 UTI 處理"
          ]
        ]
      },
      "腫瘤熱": {
        "summary": "鑑別重點：癌症可引起腫瘤熱，但重度 neutropenia 時須先評估感染，不能直接歸因。",
        "links": [
          [
            "history:0",
            "pending",
            "癌症可引起腫瘤熱，但重度 neutropenia 時須先評估感染，不能直接歸因"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 oncology OSCE",
    "takeaway": "febrile neutropenia 是 time-critical。"
  },
  "IM29": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：已知 MG 加 bulbar 惡化提示危象；FVC 下降結合弱咳支持呼吸肌受累。",
        "links": [
          [
            "history:0",
            "support",
            "已知 MG 加 bulbar 惡化提示危象"
          ],
          [
            "tests:0",
            "support",
            "FVC 下降結合弱咳支持呼吸肌受累"
          ],
          [
            "tests:1",
            "pending",
            "CO₂ 上升是通氣不足警訊，SpO₂ 不能取代呼吸肌評估"
          ]
        ]
      },
      "Guillain-Barré syndrome": {
        "summary": "鑑別重點：無力可重疊；疲勞性、ptosis 與既有 MG 較支持接點病變；仍需反射與完整病程鑑別。",
        "links": [
          [
            "exam:1",
            "support",
            "無力可重疊"
          ],
          [
            "exam:1",
            "pending",
            "疲勞性、ptosis 與既有 MG 較支持接點病變；仍需反射與完整病程鑑別"
          ]
        ]
      },
      "氣喘": {
        "summary": "鑑別重點：低 FVC 不能單獨定病因；吞嚥構音變差與疲勞性無力，單純 asthma 解釋不足。",
        "links": [
          [
            "tests:0",
            "pending",
            "低 FVC 不能單獨定病因"
          ],
          [
            "history:1",
            "against",
            "吞嚥構音變差與疲勞性無力，單純 asthma 解釋不足"
          ]
        ]
      },
      "焦慮過度換氣": {
        "summary": "鑑別重點：CO₂ 上升及客觀呼吸肌無力，不符合單純焦慮過度換氣。",
        "links": [
          [
            "tests:1",
            "against",
            "CO₂ 上升及客觀呼吸肌無力，不符合單純焦慮過度換氣"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 neuromuscular OSCE",
    "takeaway": "MG crisis 的 SpO₂ 可晚期才掉。"
  },
  "IM30": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：持續超過五分鐘且未恢復意識支持 status epilepticus；持續抽搐與低氧顯示需立即處理。",
        "links": [
          [
            "history:0",
            "support",
            "持續超過五分鐘且未恢復意識支持 status epilepticus"
          ],
          [
            "exam:0",
            "support",
            "持續抽搐與低氧顯示需立即處理"
          ],
          [
            "tests:3",
            "pending",
            "低藥物濃度提示誘因，不能因此停止找其他原因"
          ]
        ]
      },
      "癲癇後狀態": {
        "summary": "鑑別重點：抽搐仍持續，不能當作已結束的 postictal state。",
        "links": [
          [
            "exam:0",
            "against",
            "抽搐仍持續，不能當作已結束的 postictal state"
          ]
        ]
      },
      "低血糖": {
        "summary": "鑑別重點：glucose 96 不支持測量當下低血糖。",
        "links": [
          [
            "tests:0",
            "against",
            "glucose 96 不支持測量當下低血糖"
          ]
        ]
      },
      "心因性非癲癇發作": {
        "summary": "鑑別重點：持續動作不能單靠外觀可靠區分 PNES；舌側咬傷較支持癲癇，但確診仍需完整病史及適時 EEG。",
        "links": [
          [
            "history:0",
            "pending",
            "持續動作不能單靠外觀可靠區分 PNES"
          ],
          [
            "exam:5",
            "pending",
            "舌側咬傷較支持癲癇，但確診仍需完整病史及適時 EEG"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 seizure OSCE",
    "takeaway": "status epilepticus 以 ≥5 分鐘作為治療門檻。"
  },
  "SU01": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：會陰感覺變化加尿滯留是馬尾警訊；大型中央椎間盤突出與雙側缺損相符。",
        "links": [
          [
            "history:0",
            "support",
            "會陰感覺變化加尿滯留是馬尾警訊"
          ],
          [
            "tests:1",
            "support",
            "大型中央椎間盤突出與雙側缺損相符"
          ]
        ]
      },
      "單純腰椎扭傷": {
        "summary": "鑑別重點：單純扭傷不能充分解釋尿滯留與會陰感覺改變。",
        "links": [
          [
            "history:1",
            "against",
            "單純扭傷不能充分解釋尿滯留與會陰感覺改變"
          ]
        ]
      },
      "坐骨神經痛": {
        "summary": "鑑別重點：雙側症狀合併括約肌與會陰異常，超出一般單側神經根痛。",
        "links": [
          [
            "history:2",
            "against",
            "雙側症狀合併括約肌與會陰異常，超出一般單側神經根痛"
          ]
        ]
      },
      "髖部骨折": {
        "summary": "鑑別重點：脊椎病灶與神經表現更直接，未提供髖部影像不能宣稱已排除骨折。",
        "links": [
          [
            "tests:1",
            "pending",
            "脊椎病灶與神經表現更直接，未提供髖部影像不能宣稱已排除骨折"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣跌倒下背痛題型＋國際 red flags",
    "takeaway": "back pain＋urinary retention＋saddle anesthesia = cauda equina until proven otherwise。"
  },
  "SU02": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：深色尿與灰白便支持膽汁排出受阻；胰頭腫塊加 CBD 擴張支持惡性阻塞疑慮，仍需組織診斷。",
        "links": [
          [
            "history:2",
            "support",
            "深色尿與灰白便支持膽汁排出受阻"
          ],
          [
            "tests:0",
            "support",
            "胰頭腫塊加 CBD 擴張支持惡性阻塞疑慮，仍需組織診斷"
          ]
        ]
      },
      "膽結石": {
        "summary": "鑑別重點：影像以胰頭腫塊為主，未描述膽管石；結石與腫瘤仍可能共存。",
        "links": [
          [
            "tests:0",
            "pending",
            "影像以胰頭腫塊為主，未描述膽管石；結石與腫瘤仍可能共存"
          ]
        ]
      },
      "病毒性肝炎": {
        "summary": "鑑別重點：膽汁鬱積加機械性阻塞影像，病毒性肝炎不足以完整解釋。",
        "links": [
          [
            "tests:1",
            "against",
            "膽汁鬱積加機械性阻塞影像，病毒性肝炎不足以完整解釋"
          ]
        ]
      },
      "消化性潰瘍": {
        "summary": "鑑別重點：潰瘍不能解釋胰頭腫塊與膽管擴張。",
        "links": [
          [
            "tests:0",
            "against",
            "潰瘍不能解釋胰頭腫塊與膽管擴張"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣上腹痛體重下降題型＋英國 explanation station",
    "takeaway": "國際 OSCE 很重視『高度懷疑』與『確診』的差別。"
  },
  "SU03": {
    "sources": [
      {
        "label": "WSES 2020｜Appendicitis 診斷",
        "url": "https://doi.org/10.1186/s13017-020-00306-3"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：疼痛由臍周移至 RLQ 提供典型時間軸；腫大且發炎的 appendix 支持闌尾炎。",
        "links": [
          [
            "history:0",
            "support",
            "疼痛由臍周移至 RLQ 提供典型時間軸"
          ],
          [
            "tests:1",
            "support",
            "腫大且發炎的 appendix 支持闌尾炎"
          ]
        ]
      },
      "腸胃炎": {
        "summary": "鑑別重點：噁心可重疊；已見局部闌尾發炎，不宜只歸於腸胃炎。",
        "links": [
          [
            "history:1",
            "support",
            "噁心可重疊"
          ],
          [
            "tests:1",
            "against",
            "已見局部闌尾發炎，不宜只歸於腸胃炎"
          ]
        ]
      },
      "腎結石": {
        "summary": "鑑別重點：無血尿不能排除結石；本題影像病灶為闌尾，而非輸尿管。",
        "links": [
          [
            "history:2",
            "pending",
            "無血尿不能排除結石"
          ],
          [
            "tests:1",
            "against",
            "本題影像病灶為闌尾，而非輸尿管"
          ]
        ]
      },
      "急性膽囊炎": {
        "summary": "鑑別重點：McBurney 壓痛與右下腹局部徵象較支持闌尾來源。",
        "links": [
          [
            "exam:1",
            "against",
            "McBurney 壓痛與右下腹局部徵象較支持闌尾來源"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "加拿大 surgery station＋台灣急腹症",
    "takeaway": "analgesia 不應被無理由延遲。"
  },
  "SU04": {
    "sources": [
      {
        "label": "WSES Bologna｜Adhesive SBO 診斷",
        "url": "https://doi.org/10.1186/s13017-018-0185-2"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：停止排氣排便支持阻塞；明確 transition point 支持機械性小腸阻塞。",
        "links": [
          [
            "history:1",
            "support",
            "停止排氣排便支持阻塞"
          ],
          [
            "tests:1",
            "support",
            "明確 transition point 支持機械性小腸阻塞"
          ]
        ]
      },
      "急性胃腸炎": {
        "summary": "鑑別重點：完全停止排氣排便加 transition point，單純腸胃炎解釋不足。",
        "links": [
          [
            "history:1",
            "against",
            "完全停止排氣排便加 transition point，單純腸胃炎解釋不足"
          ]
        ]
      },
      "麻痺性腸阻塞": {
        "summary": "鑑別重點：局部 transition point 比一般瀰漫性 ileus 更支持機械性病變。",
        "links": [
          [
            "tests:1",
            "against",
            "局部 transition point 比一般瀰漫性 ileus 更支持機械性病變"
          ]
        ]
      },
      "胰臟炎": {
        "summary": "鑑別重點：影像已見腸道轉折點，胰臟炎不能單獨涵蓋；未給 lipase 不能排共存。",
        "links": [
          [
            "tests:1",
            "against",
            "影像已見腸道轉折點，胰臟炎不能單獨涵蓋；未給 lipase 不能排共存"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 bowel obstruction station",
    "takeaway": "真正高風險是 ischemia/strangulation/closed loop。"
  },
  "SU05": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：近期低位前切除提供吻合口風險；骨盆 collection 與腸外氣體使滲漏／腹內感染高度可疑。",
        "links": [
          [
            "history:0",
            "support",
            "近期低位前切除提供吻合口風險"
          ],
          [
            "tests:1",
            "support",
            "骨盆 collection 與腸外氣體使滲漏／腹內感染高度可疑"
          ],
          [
            "tests:0",
            "pending",
            "乳酸升高提示灌流壓力，但不能單獨定位感染"
          ]
        ]
      },
      "正常術後發炎": {
        "summary": "鑑別重點：高燒低血壓加 guarding，不宜歸為正常術後反應。",
        "links": [
          [
            "exam:0",
            "against",
            "高燒低血壓加 guarding，不宜歸為正常術後反應"
          ]
        ]
      },
      "單純 UTI": {
        "summary": "鑑別重點：骨盆積液與腸外氣體提示腹內來源，單純 UTI 解釋不足。",
        "links": [
          [
            "tests:1",
            "against",
            "骨盆積液與腸外氣體提示腹內來源，單純 UTI 解釋不足"
          ]
        ]
      },
      "藥物熱": {
        "summary": "鑑別重點：guarding 與腹內影像病灶不符單純藥物熱。",
        "links": [
          [
            "exam:1",
            "against",
            "guarding 與腹內影像病灶不符單純藥物熱"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "英國 postoperative deterioration station",
    "takeaway": "乾淨表皮傷口不能排除深部 leak。"
  },
  "SU06": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：單側無呼吸音與過度共鳴提示氣胸；合併休克與低氧使張力生理高度可疑。",
        "links": [
          [
            "exam:1",
            "support",
            "單側無呼吸音與過度共鳴提示氣胸"
          ],
          [
            "exam:0",
            "support",
            "合併休克與低氧使張力生理高度可疑"
          ],
          [
            "tests:0",
            "pending",
            "無 lung sliding 非氣胸專一徵，須合併整體臨床判斷"
          ]
        ]
      },
      "肺挫傷": {
        "summary": "鑑別重點：胸部創傷可造成挫傷；單側無呼吸音加過度共鳴，更需警覺胸膜腔氣體。",
        "links": [
          [
            "history:0",
            "support",
            "胸部創傷可造成挫傷"
          ],
          [
            "exam:1",
            "against",
            "單側無呼吸音加過度共鳴，更需警覺胸膜腔氣體"
          ]
        ]
      },
      "心包填塞": {
        "summary": "鑑別重點：頸靜脈上升可重疊；單側胸部徵象較支持氣胸；未給心包 echo。",
        "links": [
          [
            "exam:2",
            "support",
            "頸靜脈上升可重疊"
          ],
          [
            "exam:1",
            "against",
            "單側胸部徵象較支持氣胸；未給心包 echo"
          ]
        ]
      },
      "大量血胸": {
        "summary": "鑑別重點：血胸典型偏叩診濁音，本題過度共鳴較支持氣體；仍可合併出血。",
        "links": [
          [
            "exam:1",
            "against",
            "血胸典型偏叩診濁音，本題過度共鳴較支持氣體；仍可合併出血"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 trauma OSCE＋台灣胸外傷",
    "takeaway": "tension pneumothorax 是臨床診斷。"
  },
  "SU07": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：遠端動脈脈搏消失支持急性缺血；SFA 急性阻塞提供動脈病灶證據。",
        "links": [
          [
            "exam:1",
            "support",
            "遠端動脈脈搏消失支持急性缺血"
          ],
          [
            "tests:1",
            "support",
            "SFA 急性阻塞提供動脈病灶證據"
          ]
        ]
      },
      "DVT": {
        "summary": "鑑別重點：肢體不適可重疊；已見動脈阻塞，不能僅用靜脈栓塞解釋。",
        "links": [
          [
            "history:2",
            "support",
            "肢體不適可重疊"
          ],
          [
            "tests:1",
            "against",
            "已見動脈阻塞，不能僅用靜脈栓塞解釋"
          ]
        ]
      },
      "蜂窩性組織炎": {
        "summary": "鑑別重點：動脈脈搏消失不符合單純皮膚感染的解釋。",
        "links": [
          [
            "exam:1",
            "against",
            "動脈脈搏消失不符合單純皮膚感染的解釋"
          ]
        ]
      },
      "坐骨神經痛": {
        "summary": "鑑別重點：麻與無力可重疊；無遠端動脈訊號不能僅歸於神經根痛。",
        "links": [
          [
            "history:2",
            "support",
            "麻與無力可重疊"
          ],
          [
            "tests:0",
            "against",
            "無遠端動脈訊號不能僅歸於神經根痛"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "加拿大 vascular emergency station",
    "takeaway": "motor deficit 代表 limb threat 更嚴重。"
  },
  "SU08": {
    "sources": [
      {
        "label": "NICE NG158｜VTE／PE 診斷",
        "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：暫停抗凝與手術背景增加 VTE 疑慮；雙側 PE 加 RV strain 支持術後肺栓塞。",
        "links": [
          [
            "history:1",
            "support",
            "暫停抗凝與手術背景增加 VTE 疑慮"
          ],
          [
            "tests:0",
            "support",
            "雙側 PE 加 RV strain 支持術後肺栓塞"
          ]
        ]
      },
      "術後肺炎": {
        "summary": "鑑別重點：低氧可重疊；肺動脈栓塞病灶不能由單純肺炎解釋。",
        "links": [
          [
            "exam:0",
            "support",
            "低氧可重疊"
          ],
          [
            "tests:0",
            "against",
            "肺動脈栓塞病灶不能由單純肺炎解釋"
          ]
        ]
      },
      "脂肪栓塞": {
        "summary": "鑑別重點：術後低氧可重疊；CTPA 有典型血栓性 PE；未給脂肪栓塞的完整情境與其他徵象。",
        "links": [
          [
            "exam:0",
            "support",
            "術後低氧可重疊"
          ],
          [
            "tests:0",
            "against",
            "CTPA 有典型血栓性 PE；未給脂肪栓塞的完整情境與其他徵象"
          ]
        ]
      },
      "急性心衰竭": {
        "summary": "鑑別重點：喘與低氧可重疊；影像指向 PE 與右心負荷，不能只視為左心衰竭。",
        "links": [
          [
            "exam:0",
            "support",
            "喘與低氧可重疊"
          ],
          [
            "tests:0",
            "against",
            "影像指向 PE 與右心負荷，不能只視為左心衰竭"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "英國術後呼吸困難＋加拿大 PE competency",
    "takeaway": "術後 PE 常同時考 thrombosis vs bleeding trade-off。"
  },
  "SU09": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：劇烈腹背痛合併休克需警覺出血；大型 AAA 加疑腹內液體使破裂高度可疑，超音波仍非所有出血來源的確診。",
        "links": [
          [
            "exam:0",
            "support",
            "劇烈腹背痛合併休克需警覺出血"
          ],
          [
            "tests:0",
            "support",
            "大型 AAA 加疑腹內液體使破裂高度可疑，超音波仍非所有出血來源的確診"
          ]
        ]
      },
      "腎結石": {
        "summary": "鑑別重點：腰背痛可重疊；深度休克加搏動腫塊不宜只當單純腎絞痛。",
        "links": [
          [
            "history:0",
            "support",
            "腰背痛可重疊"
          ],
          [
            "exam:0",
            "against",
            "深度休克加搏動腫塊不宜只當單純腎絞痛"
          ]
        ]
      },
      "急性胰臟炎": {
        "summary": "鑑別重點：腹背痛可重疊；大型 AAA 與疑出血比胰臟病灶有更直接證據。",
        "links": [
          [
            "history:0",
            "support",
            "腹背痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "大型 AAA 與疑出血比胰臟病灶有更直接證據"
          ]
        ]
      },
      "主動脈剝離": {
        "summary": "鑑別重點：突發腹背痛可重疊；POCUS 顯示 aneurysm，未提供完整 aortic imaging，仍需區分破裂與剝離。",
        "links": [
          [
            "history:0",
            "support",
            "突發腹背痛可重疊"
          ],
          [
            "tests:0",
            "pending",
            "POCUS 顯示 aneurysm，未提供完整 aortic imaging，仍需區分破裂與剝離"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 vascular surgery OSCE",
    "takeaway": "ruptured AAA 的 definitive treatment 是 hemorrhage control。"
  },
  "SU10": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：RUQ tenderness 與 Murphy sign 支持膽囊來源；膽石、壁增厚與周圍液體支持急性膽囊炎。",
        "links": [
          [
            "exam:1",
            "support",
            "RUQ tenderness 與 Murphy sign 支持膽囊來源"
          ],
          [
            "tests:0",
            "support",
            "膽石、壁增厚與周圍液體支持急性膽囊炎"
          ]
        ]
      },
      "膽管炎": {
        "summary": "鑑別重點：沒有黃疸不能排除膽管炎；目前膽囊影像較直接，仍需膽管與膽汁鬱積資料。",
        "links": [
          [
            "history:2",
            "pending",
            "沒有黃疸不能排除膽管炎"
          ],
          [
            "tests:0",
            "pending",
            "目前膽囊影像較直接，仍需膽管與膽汁鬱積資料"
          ]
        ]
      },
      "肝炎": {
        "summary": "鑑別重點：局部膽囊發炎影像不能單由肝炎解釋。",
        "links": [
          [
            "tests:0",
            "against",
            "局部膽囊發炎影像不能單由肝炎解釋"
          ]
        ]
      },
      "胰臟炎": {
        "summary": "鑑別重點：腹痛可重疊；膽囊病灶受支持，但未給 lipase，不能排除膽石性胰臟炎。",
        "links": [
          [
            "history:0",
            "support",
            "腹痛可重疊"
          ],
          [
            "tests:0",
            "pending",
            "膽囊病灶受支持，但未給 lipase，不能排除膽石性胰臟炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 biliary OSCE",
    "takeaway": "cholecystitis 要和 cholangitis 分清 source control。"
  },
  "SU11": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：板狀腹與 rebound 提示腹膜炎；腹腔游離氣體與液體支持消化道穿孔，潰瘍來源需進一步確認。",
        "links": [
          [
            "exam:1",
            "support",
            "板狀腹與 rebound 提示腹膜炎"
          ],
          [
            "tests:1",
            "support",
            "腹腔游離氣體與液體支持消化道穿孔，潰瘍來源需進一步確認"
          ]
        ]
      },
      "急性胰臟炎": {
        "summary": "鑑別重點：胰臟炎可有腹膜刺激，但游離氣體需找穿孔來源。",
        "links": [
          [
            "exam:1",
            "pending",
            "胰臟炎可有腹膜刺激，但游離氣體需找穿孔來源"
          ]
        ]
      },
      "膽囊炎": {
        "summary": "鑑別重點：橫膈下游離氣體不符合一般單純膽囊炎。",
        "links": [
          [
            "tests:0",
            "against",
            "橫膈下游離氣體不符合一般單純膽囊炎"
          ]
        ]
      },
      "GERD": {
        "summary": "鑑別重點：GERD 不能解釋腹腔游離氣體及腹膜炎。",
        "links": [
          [
            "tests:1",
            "against",
            "GERD 不能解釋腹腔游離氣體及腹膜炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 perforated viscus OSCE",
    "takeaway": "free air＋peritonitis 是 surgical emergency。"
  },
  "SU12": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：疼痛且無法回納的疝塊支持嵌頓；小腸嵌入加阻塞症狀，需警覺絞窄；乳酸不能單獨判腸存活。",
        "links": [
          [
            "exam:1",
            "support",
            "疼痛且無法回納的疝塊支持嵌頓"
          ],
          [
            "tests:1",
            "support",
            "小腸嵌入加阻塞症狀，需警覺絞窄；乳酸不能單獨判腸存活"
          ]
        ]
      },
      "單純 reducible hernia": {
        "summary": "鑑別重點：已完全推不回，不符可回納疝氣。",
        "links": [
          [
            "history:0",
            "against",
            "已完全推不回，不符可回納疝氣"
          ]
        ]
      },
      "淋巴結炎": {
        "summary": "鑑別重點：影像顯示腸袢嵌入，不能只當淋巴結病變。",
        "links": [
          [
            "tests:1",
            "against",
            "影像顯示腸袢嵌入，不能只當淋巴結病變"
          ]
        ]
      },
      "睪丸扭轉": {
        "summary": "鑑別重點：鼠蹊疼痛可重疊，但原題主要為疝塊；仍應依陰囊檢查釐清。",
        "links": [
          [
            "exam:1",
            "pending",
            "鼠蹊疼痛可重疊，但原題主要為疝塊；仍應依陰囊檢查釐清"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 hernia station",
    "takeaway": "pain、skin change、lactate/obstruction signs 提示 strangulation。"
  },
  "SU14": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：數小時快速擴大提示侵襲性病程；筋膜氣體／液體加皮膚壞死徵象支持 NSTI。",
        "links": [
          [
            "history:1",
            "support",
            "數小時快速擴大提示侵襲性病程"
          ],
          [
            "tests:1",
            "support",
            "筋膜氣體／液體加皮膚壞死徵象支持 NSTI"
          ]
        ]
      },
      "蜂窩性組織炎": {
        "summary": "鑑別重點：暗紫皮膚、水泡與 crepitus 不宜只當單純蜂窩炎。",
        "links": [
          [
            "exam:1",
            "against",
            "暗紫皮膚、水泡與 crepitus 不宜只當單純蜂窩炎"
          ]
        ]
      },
      "DVT": {
        "summary": "鑑別重點：筋膜氣體及快速壞死不能由單純 DVT 解釋。",
        "links": [
          [
            "tests:1",
            "against",
            "筋膜氣體及快速壞死不能由單純 DVT 解釋"
          ]
        ]
      },
      "痛風": {
        "summary": "鑑別重點：病灶跨皮膚筋膜且有 crepitus，不符合單純關節晶體炎。",
        "links": [
          [
            "exam:1",
            "against",
            "病灶跨皮膚筋膜且有 crepitus，不符合單純關節晶體炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 surgical infection OSCE",
    "takeaway": "nec fasc 是 clinical diagnosis，影像不能延誤手術。"
  },
  "SU15": {
    "sources": [
      {
        "label": "NICE NG37｜複雜骨折與筋膜室評估",
        "url": "https://www.nice.org.uk/guidance/ng37/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：被動伸展痛及止痛無效是警訊；緊繃筋膜室配合壓力升高支持 compartment syndrome。",
        "links": [
          [
            "history:0",
            "support",
            "被動伸展痛及止痛無效是警訊"
          ],
          [
            "exam:0",
            "support",
            "緊繃筋膜室配合壓力升高支持 compartment syndrome"
          ],
          [
            "exam:1",
            "pending",
            "摸得到脈搏不能排除筋膜室缺血"
          ]
        ]
      },
      "DVT": {
        "summary": "鑑別重點：腫脹可重疊；筋膜室壓力升高與伸展痛提示不同機轉，不能只歸 DVT。",
        "links": [
          [
            "exam:0",
            "support",
            "腫脹可重疊"
          ],
          [
            "tests:0",
            "against",
            "筋膜室壓力升高與伸展痛提示不同機轉，不能只歸 DVT"
          ]
        ]
      },
      "單純術後疼痛": {
        "summary": "鑑別重點：被動伸展更痛、疼痛不成比例不宜視為一般術後疼痛。",
        "links": [
          [
            "history:0",
            "against",
            "被動伸展更痛、疼痛不成比例不宜視為一般術後疼痛"
          ]
        ]
      },
      "神經挫傷": {
        "summary": "鑑別重點：麻可重疊；緊繃筋膜室與壓力異常，不符單純神經挫傷的完整解釋。",
        "links": [
          [
            "history:1",
            "support",
            "麻可重疊"
          ],
          [
            "exam:0",
            "against",
            "緊繃筋膜室與壓力異常，不符單純神經挫傷的完整解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 orthopedics OSCE",
    "takeaway": "有 pulse 不能排除 compartment syndrome。"
  },
  "SU16": {
    "sources": [
      {
        "label": "NICE NG37｜複雜骨折與筋膜室評估",
        "url": "https://www.nice.org.uk/guidance/ng37/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：短縮外旋的姿態提示髖部骨折；X-ray 明確顯示 displaced femoral neck fracture。",
        "links": [
          [
            "exam:0",
            "support",
            "短縮外旋的姿態提示髖部骨折"
          ],
          [
            "tests:0",
            "support",
            "X-ray 明確顯示 displaced femoral neck fracture"
          ]
        ]
      },
      "髖挫傷": {
        "summary": "鑑別重點：已見骨折，不是單純軟組織挫傷。",
        "links": [
          [
            "tests:0",
            "against",
            "已見骨折，不是單純軟組織挫傷"
          ]
        ]
      },
      "骨盆骨折": {
        "summary": "鑑別重點：股骨頸骨折已證實；未提供完整骨盆影像，不排除合併受傷。",
        "links": [
          [
            "tests:0",
            "pending",
            "股骨頸骨折已證實；未提供完整骨盆影像，不排除合併受傷"
          ]
        ]
      },
      "腰椎壓迫性骨折": {
        "summary": "鑑別重點：短縮外旋與股骨頸影像病灶比腰椎病變更直接。",
        "links": [
          [
            "exam:0",
            "against",
            "短縮外旋與股骨頸影像病灶比腰椎病變更直接"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "英國 hip fracture OSCE",
    "takeaway": "老年髖部骨折 station 會考 perioperative risk 與 geriatric complications。"
  },
  "SU17": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：左側腹部撞擊使脾損傷需優先考慮；FAST 陽性結合休克支持腹內出血，但不能單靠 FAST 確定脾臟是唯一來源。",
        "links": [
          [
            "history:0",
            "support",
            "左側腹部撞擊使脾損傷需優先考慮"
          ],
          [
            "tests:0",
            "support",
            "FAST 陽性結合休克支持腹內出血，但不能單靠 FAST 確定脾臟是唯一來源"
          ]
        ]
      },
      "腎挫傷": {
        "summary": "鑑別重點：左側撞擊可傷腎；FAST 只顯示液體，不能單獨區分脾與其他器官出血，需後續定位。",
        "links": [
          [
            "history:0",
            "support",
            "左側撞擊可傷腎"
          ],
          [
            "tests:0",
            "pending",
            "FAST 只顯示液體，不能單獨區分脾與其他器官出血，需後續定位"
          ]
        ]
      },
      "胃穿孔": {
        "summary": "鑑別重點：腹部創傷可有腸胃道損傷；目前循環不穩與液體更需先警覺出血；無穿孔專一影像。",
        "links": [
          [
            "history:0",
            "support",
            "腹部創傷可有腸胃道損傷"
          ],
          [
            "exam:0",
            "pending",
            "目前循環不穩與液體更需先警覺出血；無穿孔專一影像"
          ]
        ]
      },
      "骨盆骨折": {
        "summary": "鑑別重點：休克可由骨盆出血造成；不能因 FAST 陽性忽略多處出血，需完整創傷評估。",
        "links": [
          [
            "exam:0",
            "support",
            "休克可由骨盆出血造成"
          ],
          [
            "tests:0",
            "pending",
            "不能因 FAST 陽性忽略多處出血，需完整創傷評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 trauma OSCE",
    "takeaway": "unstable blunt abdominal trauma＋positive FAST 通常不是 CT-first。"
  },
  "SU18": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：右上腹直接撞擊使肝損傷高度可疑；FAST RUQ 陽性結合休克支持腹內液體／出血；未能單靠此確定器官。",
        "links": [
          [
            "history:0",
            "support",
            "右上腹直接撞擊使肝損傷高度可疑"
          ],
          [
            "tests:0",
            "support",
            "FAST RUQ 陽性結合休克支持腹內液體／出血；未能單靠此確定器官"
          ]
        ]
      },
      "膽囊破裂": {
        "summary": "鑑別重點：右上腹撞擊可波及膽囊；FAST 液體不區分膽汁與血液，仍需手術／影像確認。",
        "links": [
          [
            "history:0",
            "support",
            "右上腹撞擊可波及膽囊"
          ],
          [
            "tests:0",
            "pending",
            "FAST 液體不區分膽汁與血液，仍需手術／影像確認"
          ]
        ]
      },
      "腎損傷": {
        "summary": "鑑別重點：創傷性休克可有多處來源；目前 RUQ 液體支持腹內病變，不能排除合併腎傷。",
        "links": [
          [
            "exam:0",
            "support",
            "創傷性休克可有多處來源"
          ],
          [
            "tests:0",
            "pending",
            "目前 RUQ 液體支持腹內病變，不能排除合併腎傷"
          ]
        ]
      },
      "單純腹壁挫傷": {
        "summary": "鑑別重點：休克與 FAST 陽性不符合只有腹壁挫傷的解釋。",
        "links": [
          [
            "exam:0",
            "against",
            "休克與 FAST 陽性不符合只有腹壁挫傷的解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 trauma OSCE",
    "takeaway": "急性出血初始 Hb 可尚未明顯下降。"
  },
  "SU19": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：GCS 降低與單側瞳孔變大提示顱內壓迫；雙凸硬腦膜外血腫加中線偏移提供直接診斷。",
        "links": [
          [
            "exam:0",
            "support",
            "GCS 降低與單側瞳孔變大提示顱內壓迫"
          ],
          [
            "tests:0",
            "support",
            "雙凸硬腦膜外血腫加中線偏移提供直接診斷"
          ]
        ]
      },
      "腦震盪": {
        "summary": "鑑別重點：已有結構性血腫與 mass effect，不能只診斷腦震盪。",
        "links": [
          [
            "tests:0",
            "against",
            "已有結構性血腫與 mass effect，不能只診斷腦震盪"
          ]
        ]
      },
      "硬腦膜下血腫": {
        "summary": "鑑別重點：本題影像定位為 epidural，與 subdural 分布不同。",
        "links": [
          [
            "tests:0",
            "against",
            "本題影像定位為 epidural，與 subdural 分布不同"
          ]
        ]
      },
      "蛛網膜下腔出血": {
        "summary": "鑑別重點：影像為硬腦膜外血腫，非單純蛛網膜下腔出血型態。",
        "links": [
          [
            "tests:0",
            "against",
            "影像為硬腦膜外血腫，非單純蛛網膜下腔出血型態"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 neurotrauma OSCE",
    "takeaway": "lucid interval 是 classic clue，但不是必有。"
  },
  "SU20": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：外傷後數週漸進變化符合慢性出血時間軸；新月形 chronic SDH 與 mass effect 支持結構性病變。",
        "links": [
          [
            "history:0",
            "support",
            "外傷後數週漸進變化符合慢性出血時間軸"
          ],
          [
            "tests:0",
            "support",
            "新月形 chronic SDH 與 mass effect 支持結構性病變"
          ]
        ]
      },
      "失智症": {
        "summary": "鑑別重點：認知與步態逐漸變差可重疊；有血腫壓迫，不能直接歸於退化性失智。",
        "links": [
          [
            "history:2",
            "support",
            "認知與步態逐漸變差可重疊"
          ],
          [
            "tests:0",
            "against",
            "有血腫壓迫，不能直接歸於退化性失智"
          ]
        ]
      },
      "正常壓力水腦": {
        "summary": "鑑別重點：步態不穩可重疊；血腫而非水腦影像提供更直接解釋。",
        "links": [
          [
            "exam:0",
            "support",
            "步態不穩可重疊"
          ],
          [
            "tests:0",
            "against",
            "血腫而非水腦影像提供更直接解釋"
          ]
        ]
      },
      "缺血性中風": {
        "summary": "鑑別重點：單側無力可重疊；已見慢性出血壓迫，不能只按缺血性中風解釋。",
        "links": [
          [
            "exam:0",
            "support",
            "單側無力可重疊"
          ],
          [
            "tests:0",
            "against",
            "已見慢性出血壓迫，不能只按缺血性中風解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 geriatric neurotrauma station",
    "takeaway": "老年 subtle neuro decline 要想到 chronic SDH。"
  },
  "SU21": {
    "sources": [
      {
        "label": "NICE NG37｜複雜骨折與筋膜室評估",
        "url": "https://www.nice.org.uk/guidance/ng37/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：骨外露表示與外界相通；脛骨幹骨折影像支持開放性骨折。",
        "links": [
          [
            "exam:0",
            "support",
            "骨外露表示與外界相通"
          ],
          [
            "tests:0",
            "support",
            "脛骨幹骨折影像支持開放性骨折"
          ]
        ]
      },
      "單純閉鎖性骨折": {
        "summary": "鑑別重點：骨外露不符合閉鎖性骨折。",
        "links": [
          [
            "exam:0",
            "against",
            "骨外露不符合閉鎖性骨折"
          ]
        ]
      },
      "筋膜室症候群": {
        "summary": "鑑別重點：脈搏存在不能排除共存 compartment syndrome，需持續痛覺／伸展痛評估。",
        "links": [
          [
            "exam:1",
            "pending",
            "脈搏存在不能排除共存 compartment syndrome，需持續痛覺／伸展痛評估"
          ]
        ]
      },
      "膝關節脫位": {
        "summary": "鑑別重點：已見脛骨骨折，未提供完整膝關節穩定度與影像，仍需排合併傷。",
        "links": [
          [
            "tests:0",
            "pending",
            "已見脛骨骨折，未提供完整膝關節穩定度與影像，仍需排合併傷"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 orthopedic trauma OSCE",
    "takeaway": "open fracture antibiotics 與 debridement timing 很重要。"
  },
  "SU22": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：密閉火場提供吸入暴露；口腔煙灰與進行性沙啞提示上呼吸道受傷風險。",
        "links": [
          [
            "history:0",
            "support",
            "密閉火場提供吸入暴露"
          ],
          [
            "exam:0",
            "support",
            "口腔煙灰與進行性沙啞提示上呼吸道受傷風險"
          ],
          [
            "tests:0",
            "pending",
            "COHb 升高支持合併 CO 暴露，但不取代 airway 評估"
          ]
        ]
      },
      "單純焦慮": {
        "summary": "鑑別重點：面部燒傷與煙灰、進行性聲音變化是客觀傷害線索，不宜只歸焦慮。",
        "links": [
          [
            "exam:0",
            "against",
            "面部燒傷與煙灰、進行性聲音變化是客觀傷害線索，不宜只歸焦慮"
          ]
        ]
      },
      "CO exposure only": {
        "summary": "鑑別重點：CO 暴露已受支持；「只有 CO」不能涵蓋進行性上呼吸道損傷。",
        "links": [
          [
            "tests:0",
            "support",
            "CO 暴露已受支持"
          ],
          [
            "exam:0",
            "against",
            "「只有 CO」不能涵蓋進行性上呼吸道損傷"
          ]
        ]
      },
      "氣喘": {
        "summary": "鑑別重點：咳嗽與呼吸症狀可重疊；口腔煙灰與上呼吸道變化不能只用氣喘解釋。",
        "links": [
          [
            "history:1",
            "support",
            "咳嗽與呼吸症狀可重疊"
          ],
          [
            "exam:0",
            "against",
            "口腔煙灰與上呼吸道變化不能只用氣喘解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 burn OSCE",
    "takeaway": "CO poisoning 時一般 pulse oximeter 可假正常。"
  },
  "SU23": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：短時間大量鮮血引流提示活動出血；Hb 快速下降配合休克支持失血。",
        "links": [
          [
            "history:0",
            "support",
            "短時間大量鮮血引流提示活動出血"
          ],
          [
            "tests:0",
            "support",
            "Hb 快速下降配合休克支持失血"
          ]
        ]
      },
      "敗血性休克": {
        "summary": "鑑別重點：低血壓可重疊；大量鮮血引流與 Hb 下降比單一感染病因更直接。",
        "links": [
          [
            "exam:0",
            "support",
            "低血壓可重疊"
          ],
          [
            "history:0",
            "against",
            "大量鮮血引流與 Hb 下降比單一感染病因更直接"
          ]
        ]
      },
      "疼痛反應": {
        "summary": "鑑別重點：重度低血壓及大量失血不符合單純疼痛反應。",
        "links": [
          [
            "exam:0",
            "against",
            "重度低血壓及大量失血不符合單純疼痛反應"
          ]
        ]
      },
      "肺栓塞": {
        "summary": "鑑別重點：術後心搏快可重疊；已見活動出血，不宜忽略或僅歸 PE；兩者可共存。",
        "links": [
          [
            "exam:0",
            "support",
            "術後心搏快可重疊"
          ],
          [
            "history:0",
            "against",
            "已見活動出血，不宜忽略或僅歸 PE；兩者可共存"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 postop emergency OSCE",
    "takeaway": "術後早期 shock 先想 bleeding until proven otherwise。"
  },
  "SU24": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：突然傷口液體增加提供裂開時間軸；筋膜裂開且可見腸道直接支持 evisceration。",
        "links": [
          [
            "history:0",
            "support",
            "突然傷口液體增加提供裂開時間軸"
          ],
          [
            "exam:0",
            "support",
            "筋膜裂開且可見腸道直接支持 evisceration"
          ]
        ]
      },
      "表淺 wound dehiscence": {
        "summary": "鑑別重點：已涉及筋膜及內臟，不是只有表淺皮膚裂開。",
        "links": [
          [
            "exam:0",
            "against",
            "已涉及筋膜及內臟，不是只有表淺皮膚裂開"
          ]
        ]
      },
      "切口感染": {
        "summary": "鑑別重點：感染可誘發裂開，但目前直接問題為筋膜開裂與腸外露。",
        "links": [
          [
            "exam:0",
            "pending",
            "感染可誘發裂開，但目前直接問題為筋膜開裂與腸外露"
          ]
        ]
      },
      "incisional hernia": {
        "summary": "鑑別重點：裸露腸道的急性傷口裂開不同於皮膚完整的切口疝氣。",
        "links": [
          [
            "exam:0",
            "against",
            "裸露腸道的急性傷口裂開不同於皮膚完整的切口疝氣"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 postoperative wound OSCE",
    "takeaway": "evisceration 不要在床邊硬塞回去。"
  },
  "SU25": {
    "sources": [
      {
        "label": "EAU｜Urolithiasis：感染性阻塞",
        "url": "https://uroweb.org/guidelines/urolithiasis/chapter/guidelines"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：膿尿與高燒寒顫支持感染；輸尿管石合併 hydronephrosis 顯示阻塞。",
        "links": [
          [
            "tests:0",
            "support",
            "膿尿與高燒寒顫支持感染"
          ],
          [
            "tests:1",
            "support",
            "輸尿管石合併 hydronephrosis 顯示阻塞"
          ]
        ]
      },
      "單純腎結石": {
        "summary": "鑑別重點：膿尿、寒顫與循環不穩，不符合 uncomplicated stone。",
        "links": [
          [
            "tests:0",
            "against",
            "膿尿、寒顫與循環不穩，不符合 uncomplicated stone"
          ]
        ]
      },
      "單純 pyelonephritis": {
        "summary": "鑑別重點：已存在阻塞，不能按單純無阻塞腎盂腎炎理解。",
        "links": [
          [
            "tests:1",
            "against",
            "已存在阻塞，不能按單純無阻塞腎盂腎炎理解"
          ]
        ]
      },
      "膽囊炎": {
        "summary": "鑑別重點：輸尿管阻塞病灶加泌尿證據，較膽囊來源直接。",
        "links": [
          [
            "tests:1",
            "against",
            "輸尿管阻塞病灶加泌尿證據，較膽囊來源直接"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 urology OSCE",
    "takeaway": "infected obstructed system 是 urologic emergency。"
  },
  "SU26": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：數小時內突發睪丸痛提高扭轉警覺；高位橫躺加 cremasteric reflex 消失支持高度臨床懷疑，未等於手術已證實。",
        "links": [
          [
            "history:0",
            "support",
            "數小時內突發睪丸痛提高扭轉警覺"
          ],
          [
            "exam:0",
            "support",
            "高位橫躺加 cremasteric reflex 消失支持高度臨床懷疑，未等於手術已證實"
          ]
        ]
      },
      "副睪炎": {
        "summary": "鑑別重點：無 dysuria 使感染較少支持，但不能單獨排除；高位橫躺更需先考慮扭轉。",
        "links": [
          [
            "history:1",
            "pending",
            "無 dysuria 使感染較少支持，但不能單獨排除"
          ],
          [
            "exam:0",
            "against",
            "高位橫躺更需先考慮扭轉"
          ]
        ]
      },
      "腹股溝疝氣": {
        "summary": "鑑別重點：原題提供睪丸位置異常而非可見疝塊，仍需完整腹股溝檢查。",
        "links": [
          [
            "exam:0",
            "pending",
            "原題提供睪丸位置異常而非可見疝塊，仍需完整腹股溝檢查"
          ]
        ]
      },
      "腎結石": {
        "summary": "鑑別重點：局部睪丸位置及反射變化不能僅用腎絞痛解釋。",
        "links": [
          [
            "exam:0",
            "against",
            "局部睪丸位置及反射變化不能僅用腎絞痛解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 adolescent surgery OSCE",
    "takeaway": "testicular torsion 是 time-sensitive salvage emergency。"
  },
  "SU27": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：壞死、crepitus 與惡臭提示壞死性感染；筋膜平面氣體支持 Fournier／NSTI 的方向。",
        "links": [
          [
            "exam:1",
            "support",
            "壞死、crepitus 與惡臭提示壞死性感染"
          ],
          [
            "tests:1",
            "support",
            "筋膜平面氣體支持 Fournier／NSTI 的方向"
          ]
        ]
      },
      "單純 cellulitis": {
        "summary": "鑑別重點：壞死及氣體不宜只當單純 cellulitis。",
        "links": [
          [
            "exam:1",
            "against",
            "壞死及氣體不宜只當單純 cellulitis"
          ]
        ]
      },
      "肛周膿瘍": {
        "summary": "鑑別重點：肛周膿瘍可為起點，但壞死與筋膜氣體提示已超出局部膿瘍。",
        "links": [
          [
            "exam:1",
            "pending",
            "肛周膿瘍可為起點，但壞死與筋膜氣體提示已超出局部膿瘍"
          ]
        ]
      },
      "陰囊炎": {
        "summary": "鑑別重點：筋膜氣體與休克不適合只歸於局限陰囊發炎。",
        "links": [
          [
            "tests:1",
            "against",
            "筋膜氣體與休克不適合只歸於局限陰囊發炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 urologic surgical infection OSCE",
    "takeaway": "Fournier 是 nec fasc 的 perineal form。"
  },
  "SU28": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：頸部術後短時間快速惡化符合血腫風險；緊繃腫脹合併 stridor 提示壓迫性 airway compromise。",
        "links": [
          [
            "history:0",
            "support",
            "頸部術後短時間快速惡化符合血腫風險"
          ],
          [
            "exam:0",
            "support",
            "緊繃腫脹合併 stridor 提示壓迫性 airway compromise"
          ]
        ]
      },
      "喉返神經麻痺": {
        "summary": "鑑別重點：聲音改變與 stridor 可重疊；喉返神經病變不能單獨解釋快速緊繃頸部腫脹。",
        "links": [
          [
            "exam:1",
            "support",
            "聲音改變與 stridor 可重疊"
          ],
          [
            "exam:0",
            "against",
            "喉返神經病變不能單獨解釋快速緊繃頸部腫脹"
          ]
        ]
      },
      "單純疼痛": {
        "summary": "鑑別重點：喘鳴與吞嚥困難不宜只當疼痛。",
        "links": [
          [
            "exam:1",
            "against",
            "喘鳴與吞嚥困難不宜只當疼痛"
          ]
        ]
      },
      "過敏反應": {
        "summary": "鑑別重點：上呼吸道症狀可重疊；局部術後腫脹支持血腫；仍需暴露時間軸與皮膚／循環評估。",
        "links": [
          [
            "exam:1",
            "support",
            "上呼吸道症狀可重疊"
          ],
          [
            "exam:0",
            "pending",
            "局部術後腫脹支持血腫；仍需暴露時間軸與皮膚／循環評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 endocrine surgery OSCE",
    "takeaway": "post-thyroidectomy neck hematoma 可在短時間致命。"
  },
  "SU29": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：胸管初始大量血液及持續出血支持大量血胸；深度休克提示失血性循環不穩。",
        "links": [
          [
            "history:1",
            "support",
            "胸管初始大量血液及持續出血支持大量血胸"
          ],
          [
            "exam:0",
            "support",
            "深度休克提示失血性循環不穩"
          ]
        ]
      },
      "單純 hemothorax": {
        "summary": "鑑別重點：出血量與持續速度加休克，使「單純少量穩定血胸」不足以描述嚴重度。",
        "links": [
          [
            "history:1",
            "against",
            "出血量與持續速度加休克，使「單純少量穩定血胸」不足以描述嚴重度"
          ]
        ]
      },
      "肺挫傷": {
        "summary": "鑑別重點：胸傷可合併肺挫傷；大量胸管血液不能只以挫傷相關低氧解釋。",
        "links": [
          [
            "history:0",
            "support",
            "胸傷可合併肺挫傷"
          ],
          [
            "history:1",
            "against",
            "大量胸管血液不能只以挫傷相關低氧解釋"
          ]
        ]
      },
      "心包填塞": {
        "summary": "鑑別重點：休克可重疊；出血來源明確需處理，但穿透傷仍可能合併心包傷，需評估。",
        "links": [
          [
            "exam:0",
            "support",
            "休克可重疊"
          ],
          [
            "history:1",
            "pending",
            "出血來源明確需處理，但穿透傷仍可能合併心包傷，需評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 chest trauma OSCE",
    "takeaway": "大量初始胸管出血＋持續快速出血要想到 thoracotomy indication。"
  },
  "SU30": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：劇烈嘔吐後胸痛提示食道壓力性受傷；食道外漏與縱膈氣體支持全層破裂。",
        "links": [
          [
            "history:0",
            "support",
            "劇烈嘔吐後胸痛提示食道壓力性受傷"
          ],
          [
            "tests:0",
            "support",
            "食道外漏與縱膈氣體支持全層破裂"
          ]
        ]
      },
      "Mallory-Weiss tear": {
        "summary": "鑑別重點：嘔吐後損傷可重疊；全層外漏不符僅黏膜裂傷。",
        "links": [
          [
            "history:0",
            "support",
            "嘔吐後損傷可重疊"
          ],
          [
            "tests:0",
            "against",
            "全層外漏不符僅黏膜裂傷"
          ]
        ]
      },
      "ACS": {
        "summary": "鑑別重點：急性胸痛可重疊；ACS 無法解釋食道外漏；仍需按症狀評估共存心臟病。",
        "links": [
          [
            "history:1",
            "support",
            "急性胸痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "ACS 無法解釋食道外漏；仍需按症狀評估共存心臟病"
          ]
        ]
      },
      "自發性氣胸": {
        "summary": "鑑別重點：皮下氣腫可重疊；直接食道 leak 支持來源，不只是原發胸膜氣體。",
        "links": [
          [
            "exam:1",
            "support",
            "皮下氣腫可重疊"
          ],
          [
            "tests:0",
            "against",
            "直接食道 leak 支持來源，不只是原發胸膜氣體"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 upper GI surgery OSCE",
    "takeaway": "vomiting＋chest pain＋subcutaneous emphysema 是 classic clue。"
  },
  "SU31": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：膽汁鬱積型檢驗支持阻塞；壺腹區 lesion 加 double-duct sign 支持壺腹周圍腫瘤疑慮；癌別仍需組織。",
        "links": [
          [
            "tests:0",
            "support",
            "膽汁鬱積型檢驗支持阻塞"
          ],
          [
            "tests:3",
            "support",
            "壺腹區 lesion 加 double-duct sign 支持壺腹周圍腫瘤疑慮；癌別仍需組織"
          ]
        ]
      },
      "胰頭癌": {
        "summary": "鑑別重點：胰頭癌也可造成 double-duct sign；本題位置在壺腹區，需 EUS／病理界定原發。",
        "links": [
          [
            "tests:3",
            "pending",
            "胰頭癌也可造成 double-duct sign；本題位置在壺腹區，需 EUS／病理界定原發"
          ]
        ]
      },
      "膽管癌": {
        "summary": "鑑別重點：膽管癌可造成阻塞，但病灶定位及組織尚需釐清，不能只靠黃疸區分。",
        "links": [
          [
            "tests:3",
            "pending",
            "膽管癌可造成阻塞，但病灶定位及組織尚需釐清，不能只靠黃疸區分"
          ]
        ]
      },
      "膽總管結石": {
        "summary": "鑑別重點：結石病史使 CBD stone 需考慮；本題有實質 lesion 與消瘦，不能只歸於結石。",
        "links": [
          [
            "history:10",
            "support",
            "結石病史使 CBD stone 需考慮"
          ],
          [
            "tests:3",
            "against",
            "本題有實質 lesion 與消瘦，不能只歸於結石"
          ]
        ]
      },
      "病毒性肝炎": {
        "summary": "鑑別重點：膽管擴張與壺腹病灶不符單純肝細胞性黃疸。",
        "links": [
          [
            "tests:2",
            "against",
            "膽管擴張與壺腹病灶不符單純肝細胞性黃疸"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "台灣專師口試常見壺腹癌／阻塞性黃疸題型＋國際 hepatobiliary OSCE",
    "takeaway": "OSCE 裡『無痛性黃疸』只是起點，尿色、糞色、搔癢、體重下降、發燒畏寒都要自己問出來。"
  },
  "PS01": {
    "sources": [
      {
        "label": "NICE NG222｜Depression 評估",
        "url": "https://www.nice.org.uk/guidance/ng222/chapter/Recommendations"
      },
      {
        "label": "NICE NG225｜Self-harm：心理社會評估與安全需求",
        "url": "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：低落與失去興趣提示憂鬱症候群；具體想法及可近危險物品表示需立即釐清安全需求。",
        "links": [
          [
            "history:0",
            "support",
            "低落與失去興趣提示憂鬱症候群"
          ],
          [
            "history:2",
            "support",
            "具體想法及可近危險物品表示需立即釐清安全需求"
          ],
          [
            "history:3",
            "pending",
            "過去自傷需納入評估，不可用單一分級預測未來行為"
          ]
        ]
      },
      "適應障礙": {
        "summary": "鑑別重點：有壓力事件不等於適應障礙；需補足憂鬱症狀、時間與功能損害。",
        "links": [
          [
            "history:0",
            "pending",
            "有壓力事件不等於適應障礙；需補足憂鬱症狀、時間與功能損害"
          ]
        ]
      },
      "雙相情緒障礙憂鬱期": {
        "summary": "鑑別重點：憂鬱症狀可完全重疊；未提供既往 mania／hypomania，確立單相前須補問。",
        "links": [
          [
            "history:0",
            "support",
            "憂鬱症狀可完全重疊"
          ],
          [
            "history:0",
            "pending",
            "未提供既往 mania／hypomania，確立單相前須補問"
          ]
        ]
      },
      "廣泛性焦慮症": {
        "summary": "鑑別重點：無望與死亡想法加失去興趣，不能只用擔憂症狀涵蓋。",
        "links": [
          [
            "exam:2",
            "against",
            "無望與死亡想法加失去興趣，不能只用擔憂症狀涵蓋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 psychiatry OSCE＋台灣精神專科護理情境",
    "takeaway": "精神科 OSCE 要直接、清楚地詢問 suicide risk，不要用模糊說法。"
  },
  "PS02": {
    "sources": [
      {
        "label": "NICE CG185｜Bipolar disorder 評估與鑑別",
        "url": "https://www.nice.org.uk/guidance/cg185/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：睡眠需求降低而不累比單純失眠更支持情緒高昂；grandiosity 與 flight of ideas 配合失控行為支持 mania 疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "睡眠需求降低而不累比單純失眠更支持情緒高昂"
          ],
          [
            "exam:2",
            "support",
            "grandiosity 與 flight of ideas 配合失控行為支持 mania 疑慮"
          ],
          [
            "history:2",
            "pending",
            "仍需確認持續時間、功能損害與住院需求以區分 mania／hypomania"
          ]
        ]
      },
      "ADHD": {
        "summary": "鑑別重點：需比較童年起持續特徵與此次明顯發作性變化，不能只憑活動量診斷 ADHD。",
        "links": [
          [
            "history:0",
            "pending",
            "需比較童年起持續特徵與此次明顯發作性變化，不能只憑活動量診斷 ADHD"
          ]
        ]
      },
      "物質誘發情緒障礙": {
        "summary": "鑑別重點：否認 stimulant 不等於完全排除，需可靠時間軸與必要檢測。",
        "links": [
          [
            "history:3",
            "pending",
            "否認 stimulant 不等於完全排除，需可靠時間軸與必要檢測"
          ]
        ]
      },
      "重鬱症": {
        "summary": "鑑別重點：誇大觀念與睡眠需求下降不符合單純重鬱發作。",
        "links": [
          [
            "exam:2",
            "against",
            "誇大觀念與睡眠需求下降不符合單純重鬱發作"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 bipolar OSCE",
    "takeaway": "躁症評估核心：sleep need、grandiosity、goal-directed activity、risk taking。"
  },
  "PS03": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：停 antipsychotic 提供惡化背景；幻聽與被害妄想支持 psychosis。",
        "links": [
          [
            "history:3",
            "support",
            "停 antipsychotic 提供惡化背景"
          ],
          [
            "exam:1",
            "support",
            "幻聽與被害妄想支持 psychosis"
          ],
          [
            "tests:0",
            "pending",
            "指令內容、既往遵從與具體對象是當下安全評估線索，不代表精神病患者普遍有暴力行為"
          ]
        ]
      },
      "物質誘發精神病": {
        "summary": "鑑別重點：否認近期 methamphetamine 不能完全排除物質相關，需時間軸及可靠檢測。",
        "links": [
          [
            "history:4",
            "pending",
            "否認近期 methamphetamine 不能完全排除物質相關，需時間軸及可靠檢測"
          ]
        ]
      },
      "躁症伴精神病症狀": {
        "summary": "鑑別重點：妄想可重疊；未給完整 mood episode／睡眠需求資料，不能單憑 psychosis 區分。",
        "links": [
          [
            "exam:2",
            "support",
            "妄想可重疊"
          ],
          [
            "exam:2",
            "pending",
            "未給完整 mood episode／睡眠需求資料，不能單憑 psychosis 區分"
          ]
        ]
      },
      "譫妄": {
        "summary": "鑑別重點：警覺環顧不等於注意力測試正常，需補 acute course、attention 與生理原因。",
        "links": [
          [
            "exam:0",
            "pending",
            "警覺環顧不等於注意力測試正常，需補 acute course、attention 與生理原因"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 psychosis OSCE",
    "takeaway": "command hallucination 要問內容、可控性、過去服從與 target。"
  },
  "PS05": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：大量飲酒後停用 36 小時符合戒斷時間軸；顫抖與自律神經活化支持 alcohol withdrawal。",
        "links": [
          [
            "history:0",
            "support",
            "大量飲酒後停用 36 小時符合戒斷時間軸"
          ],
          [
            "exam:1",
            "support",
            "顫抖與自律神經活化支持 alcohol withdrawal"
          ],
          [
            "exam:2",
            "pending",
            "視幻覺不等於已確立 DT，還要確認注意力與意識波動"
          ]
        ]
      },
      "譫妄": {
        "summary": "鑑別重點：戒斷可引起 delirium，但不是有幻覺就成立；需 attention／awareness 評估。",
        "links": [
          [
            "exam:2",
            "pending",
            "戒斷可引起 delirium，但不是有幻覺就成立；需 attention／awareness 評估"
          ]
        ]
      },
      "思覺失調症": {
        "summary": "鑑別重點：症狀與停止飲酒時間相關，使原發思覺失調的解釋較不足。",
        "links": [
          [
            "history:0",
            "against",
            "症狀與停止飲酒時間相關，使原發思覺失調的解釋較不足"
          ]
        ]
      },
      "甲狀腺風暴": {
        "summary": "鑑別重點：心搏快與高血壓可重疊；戒斷背景較直接，未給甲狀腺檢驗與病史。",
        "links": [
          [
            "exam:0",
            "support",
            "心搏快與高血壓可重疊"
          ],
          [
            "history:0",
            "pending",
            "戒斷背景較直接，未給甲狀腺檢驗與病史"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 substance withdrawal OSCE",
    "takeaway": "withdrawal treatment 核心是 benzodiazepine-based strategy；antipsychotic 不是主治療。"
  },
  "PS06": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：短時間達高峰與瀕死感符合 panic attack 樣態；反覆發作支持進一步評估，但仍須排除重要生理原因。",
        "links": [
          [
            "history:0",
            "support",
            "短時間達高峰與瀕死感符合 panic attack 樣態"
          ],
          [
            "history:2",
            "support",
            "反覆發作支持進一步評估，但仍須排除重要生理原因"
          ]
        ]
      },
      "ACS": {
        "summary": "鑑別重點：sinus tachycardia 不能排除 ACS；需依胸痛風險與適當 serial tests。",
        "links": [
          [
            "tests:0",
            "pending",
            "sinus tachycardia 不能排除 ACS；需依胸痛風險與適當 serial tests"
          ]
        ]
      },
      "肺栓塞": {
        "summary": "鑑別重點：SpO₂ 99% 不能單獨排除 PE，需依 VTE 風險與臨床機率。",
        "links": [
          [
            "exam:0",
            "pending",
            "SpO₂ 99% 不能單獨排除 PE，需依 VTE 風險與臨床機率"
          ]
        ]
      },
      "甲狀腺機能亢進": {
        "summary": "鑑別重點：未提供 thyroid results；反覆心悸仍需依病史評估內分泌原因。",
        "links": [
          [
            "tests:1",
            "pending",
            "未提供 thyroid results；反覆心悸仍需依病史評估內分泌原因"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 anxiety OSCE",
    "takeaway": "panic 是 diagnosis of exclusion in first/atypical presentations。"
  },
  "PS07": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：創傷後已三個月提供時間背景；intrusion 配合 avoidance 與 hyperarousal 支持 PTSD 方向，仍需功能及完整條件。",
        "links": [
          [
            "history:0",
            "support",
            "創傷後已三個月提供時間背景"
          ],
          [
            "history:1",
            "support",
            "intrusion 配合 avoidance 與 hyperarousal 支持 PTSD 方向，仍需功能及完整條件"
          ]
        ]
      },
      "急性壓力反應": {
        "summary": "鑑別重點：三個月後仍持續的症狀，時間範圍超出單純事件後短期急性反應。",
        "links": [
          [
            "history:0",
            "against",
            "三個月後仍持續的症狀，時間範圍超出單純事件後短期急性反應"
          ]
        ]
      },
      "廣泛性焦慮症": {
        "summary": "鑑別重點：明確創傷相關 flashback 與迴避，不能只以一般多領域擔憂解釋。",
        "links": [
          [
            "history:1",
            "against",
            "明確創傷相關 flashback 與迴避，不能只以一般多領域擔憂解釋"
          ]
        ]
      },
      "重鬱症": {
        "summary": "鑑別重點：低落可共存；創傷侵入與迴避是需另外解釋的特徵。",
        "links": [
          [
            "exam:0",
            "support",
            "低落可共存"
          ],
          [
            "history:1",
            "against",
            "創傷侵入與迴避是需另外解釋的特徵"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 PTSD OSCE",
    "takeaway": "trauma-informed care 要給控制感與選擇權。"
  },
  "PS08": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：不想要且反覆侵入的污染想法支持 obsession；反覆洗手以緩解焦慮且影響功能支持 compulsion。",
        "links": [
          [
            "history:0",
            "support",
            "不想要且反覆侵入的污染想法支持 obsession"
          ],
          [
            "history:1",
            "support",
            "反覆洗手以緩解焦慮且影響功能支持 compulsion"
          ]
        ]
      },
      "強迫型人格障礙": {
        "summary": "鑑別重點：本人覺得不合理且痛苦，較不像自我認同的長期人格特質；仍須完整人格史。",
        "links": [
          [
            "history:2",
            "against",
            "本人覺得不合理且痛苦，較不像自我認同的長期人格特質；仍須完整人格史"
          ]
        ]
      },
      "精神病": {
        "summary": "鑑別重點：本題描述 insight 尚存且無妄想，較不支持固定精神病性信念。",
        "links": [
          [
            "exam:0",
            "against",
            "本題描述 insight 尚存且無妄想，較不支持固定精神病性信念"
          ]
        ]
      },
      "廣泛性焦慮症": {
        "summary": "鑑別重點：特定 ritual 與 obsession 的循環，超過一般日常擔憂。",
        "links": [
          [
            "history:1",
            "against",
            "特定 ritual 與 obsession 的循環，超過一般日常擔憂"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 OCD OSCE",
    "takeaway": "OCD 通常有不同程度 insight。"
  },
  "PS09": {
    "sources": [
      {
        "label": "NICE NG225｜Self-harm：心理社會評估與安全需求",
        "url": "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：反覆自傷加關係敏感提供危機背景；數小時情緒劇變提示情緒調節困難，但不能只憑此確診人格障礙。",
        "links": [
          [
            "history:1",
            "support",
            "反覆自傷加關係敏感提供危機背景"
          ],
          [
            "history:3",
            "support",
            "數小時情緒劇變提示情緒調節困難，但不能只憑此確診人格障礙"
          ],
          [
            "tests:0",
            "pending",
            "否認死亡意圖仍需完整安全評估與長期人格／功能史"
          ]
        ]
      },
      "重鬱症": {
        "summary": "鑑別重點：快速波動不能替代持續性重鬱症候群，兩者仍可共存。",
        "links": [
          [
            "history:3",
            "pending",
            "快速波動不能替代持續性重鬱症候群，兩者仍可共存"
          ]
        ]
      },
      "雙相情緒障礙": {
        "summary": "鑑別重點：數小時情緒變化本身不足以確立持續數日的 mania／hypomania。",
        "links": [
          [
            "history:3",
            "against",
            "數小時情緒變化本身不足以確立持續數日的 mania／hypomania"
          ]
        ]
      },
      "急性壓力反應": {
        "summary": "鑑別重點：近期壓力可誘發危機，但反覆長期模式需要超出單一事件的評估。",
        "links": [
          [
            "history:1",
            "pending",
            "近期壓力可誘發危機，但反覆長期模式需要超出單一事件的評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 personality crisis OSCE",
    "takeaway": "self-harm ≠ 一定想死，但永遠需要 suicide risk assessment。"
  },
  "PS10": {
    "sources": [
      {
        "label": "NICE NG225｜Self-harm：心理社會評估與安全需求",
        "url": "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：道別訊息與衝突使意圖需嚴肅釐清；一小時內疑多藥暴露結合嗜睡支持急性中毒評估。",
        "links": [
          [
            "history:0",
            "support",
            "道別訊息與衝突使意圖需嚴肅釐清"
          ],
          [
            "history:2",
            "support",
            "一小時內疑多藥暴露結合嗜睡支持急性中毒評估"
          ]
        ]
      },
      "意外誤服": {
        "summary": "鑑別重點：道別訊息較不支持純意外，但意圖不能由旁觀推定，需安全下釐清。",
        "links": [
          [
            "history:0",
            "pending",
            "道別訊息較不支持純意外，但意圖不能由旁觀推定，需安全下釐清"
          ]
        ]
      },
      "癲癇後狀態": {
        "summary": "鑑別重點：嗜睡可重疊；多藥可能暴露較直接，仍需癲癇目擊與時間軸。",
        "links": [
          [
            "exam:0",
            "support",
            "嗜睡可重疊"
          ],
          [
            "history:1",
            "pending",
            "多藥可能暴露較直接，仍需癲癇目擊與時間軸"
          ]
        ]
      },
      "低血糖": {
        "summary": "鑑別重點：測量 glucose 正常，不支持當下低血糖解釋。",
        "links": [
          [
            "tests:0",
            "against",
            "測量 glucose 正常，不支持當下低血糖解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 toxicology＋psychiatry OSCE",
    "takeaway": "overdose OSCE 先救命，再做精神風險。"
  },
  "PS11": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：抗精神病藥加量提供 NMS 暴露背景；lead-pipe rigidity 與高熱、意識變化支持 NMS 疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "抗精神病藥加量提供 NMS 暴露背景"
          ],
          [
            "exam:1",
            "support",
            "lead-pipe rigidity 與高熱、意識變化支持 NMS 疑慮"
          ],
          [
            "tests:0",
            "pending",
            "CK 升高非專一，仍要評估感染與其他毒性"
          ]
        ]
      },
      "serotonin syndrome": {
        "summary": "鑑別重點：本題為 lead-pipe rigidity，未描述典型 clonus／hyperreflexia；需確認 serotonergic 暴露。",
        "links": [
          [
            "exam:1",
            "against",
            "本題為 lead-pipe rigidity，未描述典型 clonus／hyperreflexia；需確認 serotonergic 暴露"
          ]
        ]
      },
      "惡性高熱": {
        "summary": "鑑別重點：已知抗精神病藥加量，未提供誘發麻醉藥暴露或快速 ETCO₂ 變化。",
        "links": [
          [
            "history:0",
            "pending",
            "已知抗精神病藥加量，未提供誘發麻醉藥暴露或快速 ETCO₂ 變化"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：高熱與心搏快可重疊；藥物時間軸支持 NMS，但不能不查感染來源。",
        "links": [
          [
            "exam:0",
            "support",
            "高熱與心搏快可重疊"
          ],
          [
            "history:0",
            "pending",
            "藥物時間軸支持 NMS，但不能不查感染來源"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 medication safety OSCE",
    "takeaway": "NMS：fever＋rigidity＋autonomic instability＋altered mental status。"
  },
  "PS12": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：多個 serotonergic agents 提供誘因；clonus 與 hyperreflexia 在暴露背景下支持 serotonin toxicity。",
        "links": [
          [
            "history:0",
            "support",
            "多個 serotonergic agents 提供誘因"
          ],
          [
            "exam:1",
            "support",
            "clonus 與 hyperreflexia 在暴露背景下支持 serotonin toxicity"
          ]
        ]
      },
      "NMS": {
        "summary": "鑑別重點：clonus／hyperreflexia 比典型 lead-pipe rigidity 更支持 serotonin toxicity。",
        "links": [
          [
            "exam:1",
            "against",
            "clonus／hyperreflexia 比典型 lead-pipe rigidity 更支持 serotonin toxicity"
          ]
        ]
      },
      "甲狀腺風暴": {
        "summary": "鑑別重點：加藥後快速出現且有特定神經肌肉徵象，不宜只歸於 thyroid storm。",
        "links": [
          [
            "history:1",
            "against",
            "加藥後快速出現且有特定神經肌肉徵象，不宜只歸於 thyroid storm"
          ]
        ]
      },
      "酒精戒斷": {
        "summary": "鑑別重點：有 serotonergic 暴露，但未給飲酒及停酒史；不能以焦躁單獨判戒斷。",
        "links": [
          [
            "history:0",
            "pending",
            "有 serotonergic 暴露，但未給飲酒及停酒史；不能以焦躁單獨判戒斷"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 psychopharmacology OSCE",
    "takeaway": "serotonin syndrome 常較快 onset，hyperreflexia/clonus 很關鍵。"
  },
  "PS13": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：NSAID 加脫水可能降低 lithium 清除；血鋰升高配合神經症狀支持鋰毒性，嚴重度不能只看單次數值。",
        "links": [
          [
            "history:2",
            "support",
            "NSAID 加脫水可能降低 lithium 清除"
          ],
          [
            "tests:0",
            "support",
            "血鋰升高配合神經症狀支持鋰毒性，嚴重度不能只看單次數值"
          ]
        ]
      },
      "NMS": {
        "summary": "鑑別重點：共濟失調與粗顫配合鋰暴露更受支持；未提供 NMS 典型高熱與僵硬。",
        "links": [
          [
            "exam:0",
            "pending",
            "共濟失調與粗顫配合鋰暴露更受支持；未提供 NMS 典型高熱與僵硬"
          ]
        ]
      },
      "酒精戒斷": {
        "summary": "鑑別重點：顫抖可重疊；沒有停酒時間軸，已知鋰暴露與濃度較直接。",
        "links": [
          [
            "exam:0",
            "support",
            "顫抖可重疊"
          ],
          [
            "history:0",
            "pending",
            "沒有停酒時間軸，已知鋰暴露與濃度較直接"
          ]
        ]
      },
      "小腦中風": {
        "summary": "鑑別重點：ataxia 可重疊；鋰毒性可解釋多項症狀，但不能由此排除局灶病灶，需神經檢查。",
        "links": [
          [
            "exam:0",
            "support",
            "ataxia 可重疊"
          ],
          [
            "tests:0",
            "pending",
            "鋰毒性可解釋多項症狀，但不能由此排除局灶病灶，需神經檢查"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 mood stabilizer OSCE",
    "takeaway": "lithium toxicity 要看症狀、腎功能與 level，不只看單一數值。"
  },
  "PS14": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：限制進食與明顯減重支持 restrictive eating disorder；對體重的不相稱認知加消瘦支持 anorexia 方向。",
        "links": [
          [
            "history:0",
            "support",
            "限制進食與明顯減重支持 restrictive eating disorder"
          ],
          [
            "history:1",
            "support",
            "對體重的不相稱認知加消瘦支持 anorexia 方向"
          ],
          [
            "exam:0",
            "pending",
            "低心率、低血壓與低體溫提示醫療不穩，診斷仍需實際體重及完整條件"
          ]
        ]
      },
      "暴食症": {
        "summary": "鑑別重點：催吐可重疊；明顯低體重時須釐清 anorexia binge/purge subtype，不能只憑催吐叫 bulimia。",
        "links": [
          [
            "history:3",
            "support",
            "催吐可重疊"
          ],
          [
            "exam:1",
            "pending",
            "明顯低體重時須釐清 anorexia binge/purge subtype，不能只憑催吐叫 bulimia"
          ]
        ]
      },
      "重鬱症": {
        "summary": "鑑別重點：食慾及體重變化可重疊；持續怕胖與體重認知失真不只用重鬱解釋。",
        "links": [
          [
            "history:0",
            "support",
            "食慾及體重變化可重疊"
          ],
          [
            "history:1",
            "against",
            "持續怕胖與體重認知失真不只用重鬱解釋"
          ]
        ]
      },
      "甲狀腺機能亢進": {
        "summary": "鑑別重點：本題以心搏慢、低體溫及限制飲食為主，非典型甲亢表現；仍需 thyroid tests。",
        "links": [
          [
            "exam:0",
            "against",
            "本題以心搏慢、低體溫及限制飲食為主，非典型甲亢表現；仍需 thyroid tests"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 eating disorder OSCE",
    "takeaway": "飲食障礙 OSCE 常同時考 medical instability。"
  },
  "PS15": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：症狀與 stimulant 使用時間高度相關；檢測支持暴露，配合交感活化使物質相關精神病需優先評估。",
        "links": [
          [
            "history:2",
            "support",
            "症狀與 stimulant 使用時間高度相關"
          ],
          [
            "tests:0",
            "support",
            "檢測支持暴露，配合交感活化使物質相關精神病需優先評估"
          ]
        ]
      },
      "思覺失調症": {
        "summary": "鑑別重點：須追蹤停止暴露後的病程與既往症狀，不能單靠毒物陽性排除原發 psychosis。",
        "links": [
          [
            "history:2",
            "pending",
            "須追蹤停止暴露後的病程與既往症狀，不能單靠毒物陽性排除原發 psychosis"
          ]
        ]
      },
      "躁症": {
        "summary": "鑑別重點：睡少與活動增加可重疊；與物質時間相關，仍需獨立 mood episode 病史。",
        "links": [
          [
            "history:1",
            "support",
            "睡少與活動增加可重疊"
          ],
          [
            "history:2",
            "pending",
            "與物質時間相關，仍需獨立 mood episode 病史"
          ]
        ]
      },
      "譫妄": {
        "summary": "鑑別重點：體溫與自律神經異常需查生理原因；原題未給 attention／意識波動。",
        "links": [
          [
            "exam:0",
            "pending",
            "體溫與自律神經異常需查生理原因；原題未給 attention／意識波動"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 substance-induced psychosis OSCE",
    "takeaway": "時間關係對 substance-induced psychosis 很重要。"
  },
  "PS16": {
    "sources": [
      {
        "label": "NICE CG192｜產前產後心理健康評估",
        "url": "https://www.nice.org.uk/guidance/cg192/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：產後十天是急性精神症狀的重要背景；解組、妄想與 insight 差支持 postpartum psychosis 疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "產後十天是急性精神症狀的重要背景"
          ],
          [
            "exam:0",
            "support",
            "解組、妄想與 insight 差支持 postpartum psychosis 疑慮"
          ],
          [
            "history:3",
            "pending",
            "涉及嬰兒傷害的說法需當下安全評估，不用單一病名預測行為"
          ]
        ]
      },
      "產後憂鬱": {
        "summary": "鑑別重點：明確 psychosis 與解組，不能只當無精神病特徵的產後憂鬱。",
        "links": [
          [
            "exam:0",
            "against",
            "明確 psychosis 與解組，不能只當無精神病特徵的產後憂鬱"
          ]
        ]
      },
      "產後 blues": {
        "summary": "鑑別重點：解組、妄想及安全疑慮不是一般短暫 baby blues。",
        "links": [
          [
            "exam:0",
            "against",
            "解組、妄想及安全疑慮不是一般短暫 baby blues"
          ]
        ]
      },
      "OCD": {
        "summary": "鑑別重點：本題為妄想／幻聽且 insight 差，與自知不合理的侵入想法不同。",
        "links": [
          [
            "history:2",
            "against",
            "本題為妄想／幻聽且 insight 差，與自知不合理的侵入想法不同"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 perinatal psychiatry OSCE",
    "takeaway": "postpartum psychosis 是 psychiatric emergency。"
  },
  "PS17": {
    "sources": [
      {
        "label": "NICE NG222｜Depression 評估",
        "url": "https://www.nice.org.uk/guidance/ng222/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：持續低落無望與動作遲緩支持憂鬱症候群；對記憶困難非常在意配合情緒變化提示認知症狀需與憂鬱一起評估。",
        "links": [
          [
            "history:0",
            "support",
            "持續低落無望與動作遲緩支持憂鬱症候群"
          ],
          [
            "history:1",
            "support",
            "對記憶困難非常在意配合情緒變化提示認知症狀需與憂鬱一起評估"
          ],
          [
            "exam:1",
            "pending",
            "提示後改善非排除失智的充分證據，仍需客觀測驗與追蹤"
          ]
        ]
      },
      "阿茲海默症": {
        "summary": "鑑別重點：兩月快速變差提示需找可逆因素，但失智與憂鬱可共存，不能據此排除。",
        "links": [
          [
            "history:2",
            "pending",
            "兩月快速變差提示需找可逆因素，但失智與憂鬱可共存，不能據此排除"
          ]
        ]
      },
      "譫妄": {
        "summary": "鑑別重點：病程非典型數小時波動；仍需注意力、藥物與生理原因評估。",
        "links": [
          [
            "history:2",
            "pending",
            "病程非典型數小時波動；仍需注意力、藥物與生理原因評估"
          ]
        ]
      },
      "正常老化": {
        "summary": "鑑別重點：死亡想法與功能下降不是正常老化可直接解釋。",
        "links": [
          [
            "history:3",
            "against",
            "死亡想法與功能下降不是正常老化可直接解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 geriatric psychiatry OSCE",
    "takeaway": "depression 可呈現明顯認知症狀，需 longitudinal follow-up。"
  },
  "PS18": {
    "sources": [
      {
        "label": "NICE CG103｜Delirium 評估與鑑別",
        "url": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：已知 dementia 提供 BPSD 背景。",
        "links": [
          [
            "history:0",
            "support",
            "已知 dementia 提供 BPSD 背景"
          ],
          [
            "history:1",
            "pending",
            "兩天內急遽改變必須優先排除 superimposed delirium，不能直接定為單純 BPSD"
          ],
          [
            "history:2",
            "pending",
            "便秘可能造成不適，但需同時找感染、疼痛、尿滯留及藥物"
          ]
        ]
      },
      "譫妄": {
        "summary": "鑑別重點：急性偏離基線使 delirium 應優先評估；未提供正式 attention／awareness 檢查，尚不能排除。",
        "links": [
          [
            "history:1",
            "support",
            "急性偏離基線使 delirium 應優先評估"
          ],
          [
            "tests:0",
            "pending",
            "未提供正式 attention／awareness 檢查，尚不能排除"
          ]
        ]
      },
      "躁症": {
        "summary": "鑑別重點：躁動本身不足以診斷 mania，未提供獨立情緒高昂與睡眠需求下降。",
        "links": [
          [
            "exam:0",
            "pending",
            "躁動本身不足以診斷 mania，未提供獨立情緒高昂與睡眠需求下降"
          ]
        ]
      },
      "思覺失調症": {
        "summary": "鑑別重點：失智與急性變化更需找生理誘因，不能因行為異常就改診原發 psychosis。",
        "links": [
          [
            "history:0",
            "pending",
            "失智與急性變化更需找生理誘因，不能因行為異常就改診原發 psychosis"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 dementia behavior station",
    "takeaway": "BPSD 先找 unmet needs 與 medical triggers。"
  },
  "PS19": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：mutism、stupor、posturing 是 catatonia 線索；waxy flexibility 與 negativism 提供特徵性動作表現。",
        "links": [
          [
            "history:0",
            "support",
            "mutism、stupor、posturing 是 catatonia 線索"
          ],
          [
            "exam:0",
            "support",
            "waxy flexibility 與 negativism 提供特徵性動作表現"
          ],
          [
            "history:1",
            "pending",
            "catatonia 可與 mood disorder 共存，不是互斥病名"
          ]
        ]
      },
      "重鬱症": {
        "summary": "鑑別重點：重鬱可為 catatonia 的背景；單純重鬱的動作遲緩不足涵蓋蠟樣屈曲與姿勢固定。",
        "links": [
          [
            "history:1",
            "support",
            "重鬱可為 catatonia 的背景"
          ],
          [
            "exam:0",
            "against",
            "單純重鬱的動作遲緩不足涵蓋蠟樣屈曲與姿勢固定"
          ]
        ]
      },
      "NMS": {
        "summary": "鑑別重點：無明顯加藥降低部分藥物誘因疑慮，但不能完全排除 NMS，仍看高熱／僵硬／CK。",
        "links": [
          [
            "history:2",
            "pending",
            "無明顯加藥降低部分藥物誘因疑慮，但不能完全排除 NMS，仍看高熱／僵硬／CK"
          ]
        ]
      },
      "昏迷": {
        "summary": "鑑別重點：可觀察的姿勢及 negativism 不同於單純昏迷；仍需排神經與代謝病因。",
        "links": [
          [
            "exam:0",
            "against",
            "可觀察的姿勢及 negativism 不同於單純昏迷；仍需排神經與代謝病因"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 catatonia OSCE",
    "takeaway": "catatonia 是可治療且可能危及生命的 syndrome。"
  },
  "PS20": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：高度 arousal 與 pacing 表示需降刺激並評估當下安全。",
        "links": [
          [
            "exam:0",
            "support",
            "高度 arousal 與 pacing 表示需降刺激並評估當下安全"
          ],
          [
            "history:0",
            "pending",
            "現有資訊不足，這是症候群評估起點，尚不能指定唯一病因"
          ]
        ]
      },
      "躁症": {
        "summary": "鑑別重點：躁動不等於 mania，需持續的 mood episode、睡眠需求與功能改變。",
        "links": [
          [
            "exam:0",
            "pending",
            "躁動不等於 mania，需持續的 mood episode、睡眠需求與功能改變"
          ]
        ]
      },
      "物質中毒": {
        "summary": "鑑別重點：物質是候選原因但沒有暴露證據，需病史與適用檢測。",
        "links": [
          [
            "tests:1",
            "pending",
            "物質是候選原因但沒有暴露證據，需病史與適用檢測"
          ]
        ]
      },
      "譫妄": {
        "summary": "鑑別重點：生理異常加急性躁動需查 attention、病程與 hypoxia，不能以精神症狀排除 delirium。",
        "links": [
          [
            "exam:1",
            "pending",
            "生理異常加急性躁動需查 attention、病程與 hypoxia，不能以精神症狀排除 delirium"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 agitation management OSCE",
    "takeaway": "de-escalation 是 first-line；restrictions 必須是 least restrictive。"
  },
  "PS21": {
    "sources": [
      {
        "label": "NICE NG108｜決策能力評估框架（非台灣法律依據）",
        "url": "https://www.nice.org.uk/guidance/ng108/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：無法理解治療後果使特定決策能力需要正式評估；推理前後矛盾提示需釐清 weighing 能力。",
        "links": [
          [
            "history:0",
            "support",
            "無法理解治療後果使特定決策能力需要正式評估"
          ],
          [
            "history:2",
            "support",
            "推理前後矛盾提示需釐清 weighing 能力"
          ],
          [
            "tests:0",
            "pending",
            "先處理可逆的低氧／感染並提供溝通支持，再評估；拒絕本身不等於無能力"
          ]
        ]
      },
      "單純有能力拒絕": {
        "summary": "鑑別重點：能表達選擇是其中一項能力；仍需確認理解、體認及權衡，不能只憑說出拒絕就認定全部具備。",
        "links": [
          [
            "history:3",
            "support",
            "能表達選擇是其中一項能力"
          ],
          [
            "history:0",
            "pending",
            "仍需確認理解、體認及權衡，不能只憑說出拒絕就認定全部具備"
          ]
        ]
      },
      "譫妄": {
        "summary": "鑑別重點：注意力差與感染背景可有 delirium，需急性波動及意識評估，不能直接確診。",
        "links": [
          [
            "exam:0",
            "pending",
            "注意力差與感染背景可有 delirium，需急性波動及意識評估，不能直接確診"
          ]
        ]
      },
      "重鬱症": {
        "summary": "鑑別重點：否認死亡風險不能單獨證明重鬱，需情緒及自殺意念評估。",
        "links": [
          [
            "history:1",
            "pending",
            "否認死亡風險不能單獨證明重鬱，需情緒及自殺意念評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 capacity OSCE",
    "takeaway": "capacity 是 decision-specific、time-specific。"
  },
  "PS22": {
    "sources": [
      {
        "label": "NICE NG108｜決策能力評估框架（非台灣法律依據）",
        "url": "https://www.nice.org.uk/guidance/ng108/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：妄想影響拒藥理由，需要了解當事人的風險效益理解。",
        "links": [
          [
            "history:0",
            "support",
            "妄想影響拒藥理由，需要了解當事人的風險效益理解"
          ],
          [
            "tests:0",
            "pending",
            "精神病診斷不等於無決策能力，須針對本項決定評估並提供支持"
          ]
        ]
      },
      "單純不合作": {
        "summary": "鑑別重點：有明確妄想相關理由，不宜以不合作標籤取代病因與能力評估。",
        "links": [
          [
            "history:0",
            "against",
            "有明確妄想相關理由，不宜以不合作標籤取代病因與能力評估"
          ]
        ]
      },
      "藥物副作用": {
        "summary": "鑑別重點：曾有嚴重僵硬是合理顧慮，需共同評估替代方案；副作用與妄想可同時存在。",
        "links": [
          [
            "history:1",
            "support",
            "曾有嚴重僵硬是合理顧慮，需共同評估替代方案"
          ],
          [
            "history:0",
            "pending",
            "副作用與妄想可同時存在"
          ]
        ]
      },
      "人格問題": {
        "summary": "鑑別重點：人格標籤不能解釋當下 psychosis，也不能代替決策能力評估。",
        "links": [
          [
            "exam:0",
            "against",
            "人格標籤不能解釋當下 psychosis，也不能代替決策能力評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 medication refusal OSCE",
    "takeaway": "refusal 不是單純 compliance 問題。"
  },
  "PS23": {
    "sources": [
      {
        "label": "NICE NG225｜Self-harm：心理社會評估與安全需求",
        "url": "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：反覆死亡想法加無望需完整心理社會評估；具體想法及可近危險物品是當下安全需求線索。",
        "links": [
          [
            "history:0",
            "support",
            "反覆死亡想法加無望需完整心理社會評估"
          ],
          [
            "history:1",
            "support",
            "具體想法及可近危險物品是當下安全需求線索"
          ],
          [
            "history:2",
            "pending",
            "霸凌是壓力因素，憂鬱症診斷仍要確認症狀、時間及功能"
          ]
        ]
      },
      "適應障礙": {
        "summary": "鑑別重點：壓力事件可相關；不能只用壓力事件忽略死亡想法，需完整憂鬱與安全評估。",
        "links": [
          [
            "history:2",
            "support",
            "壓力事件可相關"
          ],
          [
            "history:0",
            "pending",
            "不能只用壓力事件忽略死亡想法，需完整憂鬱與安全評估"
          ]
        ]
      },
      "一般青春期情緒波動": {
        "summary": "鑑別重點：具體想法與可近危險物品不宜歸為一般青春期情緒。",
        "links": [
          [
            "history:1",
            "against",
            "具體想法與可近危險物品不宜歸為一般青春期情緒"
          ]
        ]
      },
      "焦慮症": {
        "summary": "鑑別重點：哭泣與無望不能單獨證明焦慮症，需獨立焦慮病史；也不能忽略安全需求。；死亡想法與無望需要獨立評估，不能只處理焦慮",
        "links": [
          [
            "exam:0",
            "pending",
            "哭泣與無望不能單獨證明焦慮症，需獨立焦慮病史；也不能忽略安全需求。"
          ],
          [
            "history:0",
            "against",
            "死亡想法與無望需要獨立評估，不能只處理焦慮"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 adolescent psychiatry OSCE",
    "takeaway": "兒青精神科 OSCE 常考 confidentiality 的界線。"
  },
  "PS24": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：病人在安全單獨環境揭露遭推打，是重要第一手線索；不同時期瘀青與敘述合併支持 IPV 高度疑慮，仍需同意下評估。",
        "links": [
          [
            "history:0",
            "support",
            "病人在安全單獨環境揭露遭推打，是重要第一手線索"
          ],
          [
            "exam:0",
            "support",
            "不同時期瘀青與敘述合併支持 IPV 高度疑慮，仍需同意下評估"
          ]
        ]
      },
      "意外受傷": {
        "summary": "鑑別重點：明確被推打的敘述不應只以意外假設取代；傷型本身不能單獨判定施暴者。",
        "links": [
          [
            "history:0",
            "against",
            "明確被推打的敘述不應只以意外假設取代"
          ],
          [
            "exam:0",
            "pending",
            "傷型本身不能單獨判定施暴者"
          ]
        ]
      },
      "自傷": {
        "summary": "鑑別重點：目前敘述為伴侶傷害，不能無據改認自傷。",
        "links": [
          [
            "history:0",
            "against",
            "目前敘述為伴侶傷害，不能無據改認自傷"
          ]
        ]
      },
      "一般家庭衝突": {
        "summary": "鑑別重點：害怕再次被傷害及肢體暴力，不能淡化為一般爭吵。",
        "links": [
          [
            "history:1",
            "against",
            "害怕再次被傷害及肢體暴力，不能淡化為一般爭吵"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 trauma-informed IPV OSCE",
    "takeaway": "IPV screening 必須注意 privacy 與安全。"
  },
  "PS25": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：事件後焦慮、警覺與哭泣支持創傷反應需照護。",
        "links": [
          [
            "exam:0",
            "support",
            "事件後焦慮、警覺與哭泣支持創傷反應需照護"
          ],
          [
            "history:0",
            "pending",
            "只接受部分檢查是自主決定，不是診斷證據；評估與檢查需逐項取得同意"
          ]
        ]
      },
      "panic attack": {
        "summary": "鑑別重點：急性強烈焦慮可重疊；只用 panic 標籤不足以涵蓋創傷後受傷、感染及生殖照護需求。",
        "links": [
          [
            "exam:0",
            "support",
            "急性強烈焦慮可重疊"
          ],
          [
            "tests:0",
            "against",
            "只用 panic 標籤不足以涵蓋創傷後受傷、感染及生殖照護需求"
          ]
        ]
      },
      "PTSD": {
        "summary": "鑑別重點：創傷相關表現可重疊，但未提供持續時間與全部條件，不能直接確診 PTSD。",
        "links": [
          [
            "exam:0",
            "pending",
            "創傷相關表現可重疊，但未提供持續時間與全部條件，不能直接確診 PTSD"
          ]
        ]
      },
      "急性精神病": {
        "summary": "鑑別重點：片段記憶可見創傷反應，不等同 psychosis，需看現實感與具體症狀。",
        "links": [
          [
            "history:1",
            "pending",
            "片段記憶可見創傷反應，不等同 psychosis，需看現實感與具體症狀"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 sexual assault OSCE",
    "takeaway": "trauma-informed care 的核心是 choice、control、consent。"
  },
  "PS26": {
    "sources": [
      {
        "label": "NICE CG185｜Bipolar disorder 評估與鑑別",
        "url": "https://www.nice.org.uk/guidance/cg185/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：睡少但不累支持睡眠需求下降；活動與消費增加加 elevated mood 提示 bipolar spectrum。",
        "links": [
          [
            "history:0",
            "support",
            "睡少但不累支持睡眠需求下降"
          ],
          [
            "history:1",
            "support",
            "活動與消費增加加 elevated mood 提示 bipolar spectrum"
          ],
          [
            "history:3",
            "pending",
            "需確認持續時間、明顯損害與住院／psychosis，以區分 hypomania 和 mania"
          ]
        ]
      },
      "原發性失眠": {
        "summary": "鑑別重點：睡少仍不累且活動增加，不符只有想睡卻睡不著的失眠。",
        "links": [
          [
            "history:0",
            "against",
            "睡少仍不累且活動增加，不符只有想睡卻睡不著的失眠"
          ]
        ]
      },
      "焦慮症": {
        "summary": "鑑別重點：目標導向活動與購物增加配合 elevated mood，不宜只歸擔憂。",
        "links": [
          [
            "history:1",
            "against",
            "目標導向活動與購物增加配合 elevated mood，不宜只歸擔憂"
          ]
        ]
      },
      "甲狀腺亢進": {
        "summary": "鑑別重點：需排 thyroid 與 stimulant；原題未提供陰性檢驗。",
        "links": [
          [
            "tests:0",
            "pending",
            "需排 thyroid 與 stimulant；原題未提供陰性檢驗"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 bipolar screening station",
    "takeaway": "失眠和 decreased need for sleep 不一樣。"
  },
  "PS27": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：對症狀高度焦慮及過度投入是 SSD 評估核心；功能受影響提示臨床負擔。",
        "links": [
          [
            "history:1",
            "support",
            "對症狀高度焦慮及過度投入是 SSD 評估核心"
          ],
          [
            "history:2",
            "support",
            "功能受影響提示臨床負擔"
          ],
          [
            "tests:0",
            "pending",
            "不能僅因檢查陰性診斷 SSD，需確認持續時間、反應程度並持續注意新警訊"
          ]
        ]
      },
      "裝病": {
        "summary": "鑑別重點：強烈擔憂不能證明故意偽造，也未提供外在利益動機，不應無據診斷裝病。",
        "links": [
          [
            "history:1",
            "pending",
            "強烈擔憂不能證明故意偽造，也未提供外在利益動機，不應無據診斷裝病"
          ]
        ]
      },
      "焦慮症": {
        "summary": "鑑別重點：焦慮可共存；需區分以身體症狀為焦點與跨領域擔憂，不是互斥。",
        "links": [
          [
            "history:1",
            "support",
            "焦慮可共存"
          ],
          [
            "history:0",
            "pending",
            "需區分以身體症狀為焦點與跨領域擔憂，不是互斥"
          ]
        ]
      },
      "未診斷器質性疾病": {
        "summary": "鑑別重點：目前未見新警訊不代表永遠無器質性疾病；SSD 與身體病可共存。",
        "links": [
          [
            "history:3",
            "pending",
            "目前未見新警訊不代表永遠無器質性疾病；SSD 與身體病可共存"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 somatic symptom OSCE",
    "takeaway": "症狀是真實的，重點是 excessive thoughts/behaviors 與功能損害。"
  },
  "PS28": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：超過六個月提供慢性時間條件；多領域且難控制的擔憂配合身體張力支持 GAD 方向。",
        "links": [
          [
            "history:0",
            "support",
            "超過六個月提供慢性時間條件"
          ],
          [
            "history:1",
            "support",
            "多領域且難控制的擔憂配合身體張力支持 GAD 方向"
          ]
        ]
      },
      "恐慌症": {
        "summary": "鑑別重點：持續多領域擔憂不同於主要以突發短暫高峰為主的 panic；可共存。",
        "links": [
          [
            "history:0",
            "against",
            "持續多領域擔憂不同於主要以突發短暫高峰為主的 panic；可共存"
          ]
        ]
      },
      "重鬱症": {
        "summary": "鑑別重點：疲倦與失眠可重疊；仍需低落、anhedonia 等 mood 病史，不能從焦慮排除憂鬱。",
        "links": [
          [
            "history:2",
            "support",
            "疲倦與失眠可重疊"
          ],
          [
            "history:1",
            "pending",
            "仍需低落、anhedonia 等 mood 病史，不能從焦慮排除憂鬱"
          ]
        ]
      },
      "甲狀腺亢進": {
        "summary": "鑑別重點：尚未提供 thyroid／物質排除結果，不能直接假設均正常。",
        "links": [
          [
            "tests:0",
            "pending",
            "尚未提供 thyroid／物質排除結果，不能直接假設均正常"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 anxiety OSCE",
    "takeaway": "GAD 是 chronic pervasive worry，不是 episodic panic。"
  },
  "PS29": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：dopamine-blocking 藥物加量後出現有時間關聯；主觀內在不安加反覆走動支持 akathisia 疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "dopamine-blocking 藥物加量後出現有時間關聯"
          ],
          [
            "history:1",
            "support",
            "主觀內在不安加反覆走動支持 akathisia 疑慮"
          ]
        ]
      },
      "躁症": {
        "summary": "鑑別重點：未見明顯 flight of ideas，加藥時間軸較支持副作用；仍需完整情緒史。",
        "links": [
          [
            "exam:1",
            "against",
            "未見明顯 flight of ideas，加藥時間軸較支持副作用；仍需完整情緒史"
          ]
        ]
      },
      "焦慮症": {
        "summary": "鑑別重點：焦慮與坐立難安可重疊；藥物關聯需評估，不能只把不適當成心理性。",
        "links": [
          [
            "history:1",
            "support",
            "焦慮與坐立難安可重疊"
          ],
          [
            "tests:0",
            "pending",
            "藥物關聯需評估，不能只把不適當成心理性"
          ]
        ]
      },
      "agitation from psychosis": {
        "summary": "鑑別重點：加藥後惡化可能是副作用，不能只因走動就判定精神病控制不佳。",
        "links": [
          [
            "history:0",
            "pending",
            "加藥後惡化可能是副作用，不能只因走動就判定精神病控制不佳"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 psychopharmacology OSCE",
    "takeaway": "akathisia 與 suicide distress 有關，不能只當 behavior problem。"
  },
  "PS30": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：反覆清晰視幻覺是 DLB 線索；parkinsonism 結合認知波動與 REM sleep 行為提示 DLB 可能。",
        "links": [
          [
            "history:1",
            "support",
            "反覆清晰視幻覺是 DLB 線索"
          ],
          [
            "exam:1",
            "support",
            "parkinsonism 結合認知波動與 REM sleep 行為提示 DLB 可能"
          ],
          [
            "tests:0",
            "pending",
            "仍需排急性 delirium 與藥物等可逆因素，非僅憑一項症狀確診"
          ]
        ]
      },
      "阿茲海默症": {
        "summary": "鑑別重點：清晰視幻覺、波動與 parkinsonism 組合較支持 DLB，但退化性病理可混合。",
        "links": [
          [
            "history:1",
            "pending",
            "清晰視幻覺、波動與 parkinsonism 組合較支持 DLB，但退化性病理可混合"
          ]
        ]
      },
      "譫妄": {
        "summary": "鑑別重點：波動可重疊；需區分長期模式與急性偏離基線，不能因疑 DLB 排除 delirium。",
        "links": [
          [
            "history:0",
            "support",
            "波動可重疊"
          ],
          [
            "tests:0",
            "pending",
            "需區分長期模式與急性偏離基線，不能因疑 DLB 排除 delirium"
          ]
        ]
      },
      "思覺失調症": {
        "summary": "鑑別重點：高齡認知問題與 parkinsonism 的組合，不宜只當原發 schizophrenia。",
        "links": [
          [
            "exam:1",
            "against",
            "高齡認知問題與 parkinsonism 的組合，不宜只當原發 schizophrenia"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "國際 geriatric neuropsychiatry OSCE",
    "takeaway": "DLB 的 visual hallucination、fluctuation、parkinsonism 很典型。"
  },
  "PE02": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：URI 後出現 barking cough 支持 croup；靜息 stridor 與 retraction 顯示明顯上呼吸道阻塞。",
        "links": [
          [
            "history:0",
            "support",
            "URI 後出現 barking cough 支持 croup"
          ],
          [
            "exam:1",
            "support",
            "靜息 stridor 與 retraction 顯示明顯上呼吸道阻塞"
          ]
        ]
      },
      "epiglottitis": {
        "summary": "鑑別重點：無 drooling／tripod 且非 toxic 外觀較少支持 epiglottitis，但病況改變需重評。",
        "links": [
          [
            "exam:2",
            "against",
            "無 drooling／tripod 且非 toxic 外觀較少支持 epiglottitis，但病況改變需重評"
          ]
        ]
      },
      "異物吸入": {
        "summary": "鑑別重點：沒有目擊 choking 不能完全排除異物，需看突發程度與局部徵象。",
        "links": [
          [
            "history:4",
            "pending",
            "沒有目擊 choking 不能完全排除異物，需看突發程度與局部徵象"
          ]
        ]
      },
      "細菌性氣管炎": {
        "summary": "鑑別重點：目前非 toxic 外觀較支持病毒性 croup；高熱、惡化或治療反應差需重新考慮細菌性病因。",
        "links": [
          [
            "exam:2",
            "pending",
            "目前非 toxic 外觀較支持病毒性 croup；高熱、惡化或治療反應差需重新考慮細菌性病因"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "Croup 看的是 stridor at rest、retraction、mental status 與 response，不是只看 SpO₂。"
  },
  "PE03": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：控制藥漏用與夜咳提示氣喘控制不佳；peak flow 約 35% 加低氧與呼吸費力支持 severe exacerbation。",
        "links": [
          [
            "history:4",
            "support",
            "控制藥漏用與夜咳提示氣喘控制不佳"
          ],
          [
            "tests:0",
            "support",
            "peak flow 約 35% 加低氧與呼吸費力支持 severe exacerbation"
          ]
        ]
      },
      "肺炎": {
        "summary": "鑑別重點：URI 可為誘因且可共存感染；雙側 wheeze 受支持，但未給影像不能排除肺炎。",
        "links": [
          [
            "history:3",
            "support",
            "URI 可為誘因且可共存感染"
          ],
          [
            "exam:2",
            "pending",
            "雙側 wheeze 受支持，但未給影像不能排除肺炎"
          ]
        ]
      },
      "異物吸入": {
        "summary": "鑑別重點：既有氣喘背景提供替代解釋，但不排除共存異物；仍需事件史與單側徵象。；無 choking 資料不等於已排除異物，需釐清起始事件及單側徵象",
        "links": [
          [
            "history:4",
            "pending",
            "既有氣喘背景提供替代解釋，但不排除共存異物；仍需事件史與單側徵象。"
          ],
          [
            "exam:2",
            "pending",
            "無 choking 資料不等於已排除異物，需釐清起始事件及單側徵象"
          ]
        ]
      },
      "anaphylaxis": {
        "summary": "鑑別重點：喘鳴可重疊；未提供急性過敏暴露與其他器官表現，不能靠 wheeze 區分。",
        "links": [
          [
            "exam:2",
            "support",
            "喘鳴可重疊"
          ],
          [
            "history:0",
            "pending",
            "未提供急性過敏暴露與其他器官表現，不能靠 wheeze 區分"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒科 severe asthma 同樣要看 speech、air entry、fatigue、CO₂ trend。"
  },
  "PE04": {
    "sources": [
      {
        "label": "NICE NG143｜兒童發燒與嚴重感染評估",
        "url": "https://www.nice.org.uk/guidance/ng143/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：局部肺音異常提示右下肺來源；葉性 consolidation 加高燒使肺炎受支持，細菌病原仍未確定。",
        "links": [
          [
            "exam:1",
            "support",
            "局部肺音異常提示右下肺來源"
          ],
          [
            "tests:0",
            "support",
            "葉性 consolidation 加高燒使肺炎受支持，細菌病原仍未確定"
          ]
        ]
      },
      "bronchiolitis": {
        "summary": "鑑別重點：局部而非瀰漫 findings 加高燒較不典型 bronchiolitis，仍需合併年齡。",
        "links": [
          [
            "exam:1",
            "against",
            "局部而非瀰漫 findings 加高燒較不典型 bronchiolitis，仍需合併年齡"
          ]
        ]
      },
      "氣喘": {
        "summary": "鑑別重點：無既往喘史且以局部 consolidation 為主，不能只當氣喘。",
        "links": [
          [
            "history:4",
            "against",
            "無既往喘史且以局部 consolidation 為主，不能只當氣喘"
          ]
        ]
      },
      "croup": {
        "summary": "鑑別重點：右下肺病灶不是典型上呼吸道 croup 表現。",
        "links": [
          [
            "exam:1",
            "against",
            "右下肺病灶不是典型上呼吸道 croup 表現"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒科 pneumonia 的 tachypnea 與 oxygenation 很重要。"
  },
  "PE05": {
    "sources": [
      {
        "label": "NICE NG143｜兒童發燒與嚴重感染評估",
        "url": "https://www.nice.org.uk/guidance/ng143/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：小月齡實測發燒需要年齡別風險評估；外觀嗜睡加灌流變差使嚴重感染需優先排除。",
        "links": [
          [
            "history:0",
            "support",
            "小月齡實測發燒需要年齡別風險評估"
          ],
          [
            "exam:0",
            "support",
            "外觀嗜睡加灌流變差使嚴重感染需優先排除"
          ],
          [
            "tests:0",
            "pending",
            "膿尿支持 UTI 疑慮，但不能單憑此排除 bacteremia／meningitis"
          ]
        ]
      },
      "單純 viral URI": {
        "summary": "鑑別重點：家人感冒可相關；外觀與灌流異常不宜僅以病毒 URI 解釋。",
        "links": [
          [
            "history:4",
            "support",
            "家人感冒可相關"
          ],
          [
            "exam:0",
            "against",
            "外觀與灌流異常不宜僅以病毒 URI 解釋"
          ]
        ]
      },
      "腸絞痛": {
        "summary": "鑑別重點：實測發燒加嗜睡不是單純腸絞痛可解釋。",
        "links": [
          [
            "history:0",
            "against",
            "實測發燒加嗜睡不是單純腸絞痛可解釋"
          ]
        ]
      },
      "疫苗反應": {
        "summary": "鑑別重點：原題未給近期接種時間，不能自行歸於疫苗反應。",
        "links": [
          [
            "history:0",
            "pending",
            "原題未給近期接種時間，不能自行歸於疫苗反應"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "小月齡嬰兒發燒的年齡本身就是風險分層核心。"
  },
  "PE06": {
    "sources": [
      {
        "label": "NICE NG240｜Meningitis 與 meningococcal disease",
        "url": "https://www.nice.org.uk/guidance/ng240/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：頸強直合併發燒意識改變支持腦膜刺激；中性球性 CSF、低糖高蛋白支持細菌性方向，仍需病原檢驗。",
        "links": [
          [
            "exam:1",
            "support",
            "頸強直合併發燒意識改變支持腦膜刺激"
          ],
          [
            "tests:1",
            "support",
            "中性球性 CSF、低糖高蛋白支持細菌性方向，仍需病原檢驗"
          ]
        ]
      },
      "viral meningitis": {
        "summary": "鑑別重點：腦膜刺激可重疊；本題 CSF 型態較支持細菌性，但初期與部分治療情況仍需病原確認。",
        "links": [
          [
            "exam:1",
            "support",
            "腦膜刺激可重疊"
          ],
          [
            "tests:1",
            "against",
            "本題 CSF 型態較支持細菌性，但初期與部分治療情況仍需病原確認"
          ]
        ]
      },
      "偏頭痛": {
        "summary": "鑑別重點：高燒加 GCS 下降與異常 CSF，不宜歸為單純偏頭痛。",
        "links": [
          [
            "exam:0",
            "against",
            "高燒加 GCS 下降與異常 CSF，不宜歸為單純偏頭痛"
          ]
        ]
      },
      "腦炎": {
        "summary": "鑑別重點：反應變慢可重疊；腦膜與腦炎可重疊，仍須病程、影像及適當病毒檢驗。",
        "links": [
          [
            "history:2",
            "support",
            "反應變慢可重疊"
          ],
          [
            "tests:1",
            "pending",
            "腦膜與腦炎可重疊，仍須病程、影像及適當病毒檢驗"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "懷疑 bacterial meningitis 時，diagnostic perfection 不能延誤 treatment。"
  },
  "PE07": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：短暫全身型發作支持 simple febrile pattern；24 小時只有一次且恢復基線，使單純型較受支持。",
        "links": [
          [
            "history:0",
            "support",
            "短暫全身型發作支持 simple febrile pattern"
          ],
          [
            "history:1",
            "support",
            "24 小時只有一次且恢復基線，使單純型較受支持"
          ],
          [
            "exam:1",
            "pending",
            "無頸強直不保證排除感染，仍依年齡、外觀及完整評估"
          ]
        ]
      },
      "複雜型熱性痙攣": {
        "summary": "鑑別重點：未達長時間、未描述局灶且僅一次，原題不支持 complex features。",
        "links": [
          [
            "history:0",
            "against",
            "未達長時間、未描述局灶且僅一次，原題不支持 complex features"
          ]
        ]
      },
      "細菌性腦膜炎": {
        "summary": "鑑別重點：目前恢復佳、無局灶與腦膜徵較少支持，但幼兒可不典型，不能絕對排除。",
        "links": [
          [
            "exam:1",
            "pending",
            "目前恢復佳、無局灶與腦膜徵較少支持，但幼兒可不典型，不能絕對排除"
          ]
        ]
      },
      "癲癇": {
        "summary": "鑑別重點：未有無熱發作史，單次發燒相關事件不足以診斷 epilepsy。",
        "links": [
          [
            "history:3",
            "pending",
            "未有無熱發作史，單次發燒相關事件不足以診斷 epilepsy"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "simple 的三個字：短、全身、24 小時內一次且恢復 baseline。"
  },
  "PE08": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：超過八分鐘未恢復意識支持 status epilepticus；局灶起始轉全身型加低氧是需即時處理的發作。",
        "links": [
          [
            "history:0",
            "support",
            "超過八分鐘未恢復意識支持 status epilepticus"
          ],
          [
            "history:1",
            "support",
            "局灶起始轉全身型加低氧是需即時處理的發作"
          ]
        ]
      },
      "simple febrile seizure": {
        "summary": "鑑別重點：持續超過治療門檻且未恢復，不宜當短暫單純熱性痙攣。",
        "links": [
          [
            "history:0",
            "against",
            "持續超過治療門檻且未恢復，不宜當短暫單純熱性痙攣"
          ]
        ]
      },
      "syncope": {
        "summary": "鑑別重點：長時間持續痙攣而未恢復，不符典型短暫暈厥。",
        "links": [
          [
            "history:0",
            "against",
            "長時間持續痙攣而未恢復，不符典型短暫暈厥"
          ]
        ]
      },
      "psychogenic nonepileptic event": {
        "summary": "鑑別重點：臨床動作本身不能完全區分 PNES，但既有 epilepsy／漏藥與持續低氧需先處理，必要時 EEG。",
        "links": [
          [
            "history:1",
            "pending",
            "臨床動作本身不能完全區分 PNES，但既有 epilepsy／漏藥與持續低氧需先處理，必要時 EEG"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒科 status 一樣先 seizure termination + ABC + reversible cause。"
  },
  "PE09": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：急性嘔吐水瀉與群聚支持腸胃道感染背景；無淚、乾黏膜與循環變差支持顯著脫水。",
        "links": [
          [
            "history:0",
            "support",
            "急性嘔吐水瀉與群聚支持腸胃道感染背景"
          ],
          [
            "exam:1",
            "support",
            "無淚、乾黏膜與循環變差支持顯著脫水"
          ]
        ]
      },
      "intussusception": {
        "summary": "鑑別重點：腹瀉早期可見腸套疊，仍須問陣發劇痛及血便，不能只憑腹瀉排除。",
        "links": [
          [
            "history:0",
            "pending",
            "腹瀉早期可見腸套疊，仍須問陣發劇痛及血便，不能只憑腹瀉排除"
          ]
        ]
      },
      "DKA": {
        "summary": "鑑別重點：本題 glucose 68 不支持典型高血糖 DKA；若有酸中毒仍須評估酮體及其他原因。",
        "links": [
          [
            "tests:0",
            "against",
            "本題 glucose 68 不支持典型高血糖 DKA；若有酸中毒仍須評估酮體及其他原因"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：灌流變差可見感染性循環問題；體液流失有證據，但不能由此排除共存 sepsis。",
        "links": [
          [
            "exam:0",
            "support",
            "灌流變差可見感染性循環問題"
          ],
          [
            "history:0",
            "pending",
            "體液流失有證據，但不能由此排除共存 sepsis"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒科 dehydration：濕尿布、眼淚、口乾、cap refill、mental status 都是高價值。"
  },
  "PE10": {
    "sources": [
      {
        "label": "RCH｜Intussusception",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/intussusception/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：陣發劇痛縮腳與間歇安靜提示間歇性阻塞；target／doughnut sign 支持腸套疊。",
        "links": [
          [
            "history:0",
            "support",
            "陣發劇痛縮腳與間歇安靜提示間歇性阻塞"
          ],
          [
            "tests:0",
            "support",
            "target／doughnut sign 支持腸套疊"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：黏液血便加陣發痛與影像病灶，不宜只當一般腸胃炎。",
        "links": [
          [
            "history:2",
            "against",
            "黏液血便加陣發痛與影像病灶，不宜只當一般腸胃炎"
          ]
        ]
      },
      "appendicitis": {
        "summary": "鑑別重點：右上腹 sausage mass 與 target sign 更支持套疊，不是典型闌尾病灶。",
        "links": [
          [
            "exam:1",
            "against",
            "右上腹 sausage mass 與 target sign 更支持套疊，不是典型闌尾病灶"
          ]
        ]
      },
      "incarcerated hernia": {
        "summary": "鑑別重點：原題明確未見嵌頓疝氣，且超音波支持套疊。",
        "links": [
          [
            "exam:2",
            "against",
            "原題明確未見嵌頓疝氣，且超音波支持套疊"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "classic triad 不一定全有；陣發疼痛＋lethargy 就要想到。"
  },
  "PE11": {
    "sources": [
      {
        "label": "WSES 2020｜Appendicitis 診斷",
        "url": "https://doi.org/10.1186/s13017-020-00306-3"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：疼痛由臍周移至 RLQ 提供時間軸；不可壓縮腫大 appendix 支持闌尾炎。",
        "links": [
          [
            "history:0",
            "support",
            "疼痛由臍周移至 RLQ 提供時間軸"
          ],
          [
            "tests:1",
            "support",
            "不可壓縮腫大 appendix 支持闌尾炎"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：無腹瀉且局部 appendix 異常，使單純腸胃炎較不支持。",
        "links": [
          [
            "history:2",
            "against",
            "無腹瀉且局部 appendix 異常，使單純腸胃炎較不支持"
          ]
        ]
      },
      "UTI": {
        "summary": "鑑別重點：UA 未支持 UTI；仍要合併採樣與培養需要判斷。",
        "links": [
          [
            "tests:2",
            "against",
            "UA 未支持 UTI；仍要合併採樣與培養需要判斷"
          ]
        ]
      },
      "ovarian torsion": {
        "summary": "鑑別重點：已有闌尾病灶，但 pregnancy test 陰性不能排除 ovarian torsion，需按骨盆症狀評估。",
        "links": [
          [
            "tests:1",
            "pending",
            "已有闌尾病灶，但 pregnancy test 陰性不能排除 ovarian torsion，需按骨盆症狀評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒童 appendicitis 可先超音波以降低 radiation。"
  },
  "PE12": {
    "sources": [
      {
        "label": "NICE NG18｜兒童 diabetes／DKA",
        "url": "https://www.nice.org.uk/guidance/ng18/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：酸血症與低 bicarbonate 提供代謝性酸中毒；高血酮結合高血糖支持 DKA。",
        "links": [
          [
            "tests:1",
            "support",
            "酸血症與低 bicarbonate 提供代謝性酸中毒"
          ],
          [
            "tests:2",
            "support",
            "高血酮結合高血糖支持 DKA"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：兩週多尿口渴與減重加酮酸中毒，腸胃炎不能完整解釋。",
        "links": [
          [
            "history:0",
            "against",
            "兩週多尿口渴與減重加酮酸中毒，腸胃炎不能完整解釋"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：未見明顯感染症狀不能排除感染誘因，但 DKA 有直接生化證據。",
        "links": [
          [
            "history:3",
            "pending",
            "未見明顯感染症狀不能排除感染誘因，但 DKA 有直接生化證據"
          ]
        ]
      },
      "HHS": {
        "summary": "鑑別重點：明顯 ketoacidosis 較不符單純 HHS，仍可依 osmolality 評估混合型。",
        "links": [
          [
            "tests:1",
            "against",
            "明顯 ketoacidosis 較不符單純 HHS，仍可依 osmolality 評估混合型"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒科 DKA 的關鍵是 gradual correction 與 cerebral injury surveillance。"
  },
  "PE13": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：glucose 32 直接支持低血糖；進食減少提供誘因線索，但仍需釐清內分泌、代謝及暴露原因。",
        "links": [
          [
            "exam:0",
            "support",
            "glucose 32 直接支持低血糖"
          ],
          [
            "history:0",
            "support",
            "進食減少提供誘因線索，但仍需釐清內分泌、代謝及暴露原因"
          ]
        ]
      },
      "seizure disorder": {
        "summary": "鑑別重點：意識改變可重疊；低血糖可誘發發作，不能未重評就診斷原發 epilepsy。",
        "links": [
          [
            "exam:1",
            "support",
            "意識改變可重疊"
          ],
          [
            "exam:0",
            "pending",
            "低血糖可誘發發作，不能未重評就診斷原發 epilepsy"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：感染也可造成低血糖，沒有完整感染資料，不能排除共存 sepsis。",
        "links": [
          [
            "exam:0",
            "pending",
            "感染也可造成低血糖，沒有完整感染資料，不能排除共存 sepsis"
          ]
        ]
      },
      "toxic ingestion": {
        "summary": "鑑別重點：可接觸降糖藥使中毒需考慮；暴露未證實，critical sample 需依時機及臨床情況取得，不延誤處理。",
        "links": [
          [
            "history:2",
            "support",
            "可接觸降糖藥使中毒需考慮"
          ],
          [
            "tests:1",
            "pending",
            "暴露未證實，critical sample 需依時機及臨床情況取得，不延誤處理"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "低血糖 OSCE 最怕漏掉『家裡誰有吃糖尿病藥』。"
  },
  "PE14": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：花生後十分鐘的急性暴露關聯明確；循環與呼吸受累結合蕁麻疹支持 anaphylaxis。",
        "links": [
          [
            "history:0",
            "support",
            "花生後十分鐘的急性暴露關聯明確"
          ],
          [
            "exam:0",
            "support",
            "循環與呼吸受累結合蕁麻疹支持 anaphylaxis"
          ]
        ]
      },
      "acute asthma": {
        "summary": "鑑別重點：喘鳴可重疊；皮膚黏膜及低血壓表現超出 isolated asthma。",
        "links": [
          [
            "exam:2",
            "support",
            "喘鳴可重疊"
          ],
          [
            "exam:1",
            "against",
            "皮膚黏膜及低血壓表現超出 isolated asthma"
          ]
        ]
      },
      "urticaria only": {
        "summary": "鑑別重點：已有低血壓、呼吸道與腹部症狀，不是只有 urticaria。",
        "links": [
          [
            "exam:0",
            "against",
            "已有低血壓、呼吸道與腹部症狀，不是只有 urticaria"
          ]
        ]
      },
      "foreign body aspiration": {
        "summary": "鑑別重點：進食後呼吸症狀可重疊；蕁麻疹與 lip swelling 更支持系統性過敏而非單一異物。",
        "links": [
          [
            "history:0",
            "support",
            "進食後呼吸症狀可重疊"
          ],
          [
            "exam:1",
            "against",
            "蕁麻疹與 lip swelling 更支持系統性過敏而非單一異物"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒童 anaphylaxis 第一線仍是 IM epinephrine，不是 antihistamine。"
  },
  "PE15": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：嬰兒規則且極快心率支持 tachyarrhythmia 疑慮；規則窄 QRS 且 P 不明顯支持 SVT 方向，仍須完整 ECG 判讀。",
        "links": [
          [
            "exam:0",
            "support",
            "嬰兒規則且極快心率支持 tachyarrhythmia 疑慮"
          ],
          [
            "tests:0",
            "support",
            "規則窄 QRS 且 P 不明顯支持 SVT 方向，仍須完整 ECG 判讀"
          ]
        ]
      },
      "sinus tachycardia": {
        "summary": "鑑別重點：本題規則窄 QRS、P 不明顯加突發病程較不像一般漸進 sinus tachycardia。",
        "links": [
          [
            "tests:0",
            "against",
            "本題規則窄 QRS、P 不明顯加突發病程較不像一般漸進 sinus tachycardia"
          ]
        ]
      },
      "ventricular tachycardia": {
        "summary": "鑑別重點：目前為窄 QRS 型態，比典型 VT 少支持；仍需專業 ECG 判讀特殊情形。",
        "links": [
          [
            "tests:0",
            "against",
            "目前為窄 QRS 型態，比典型 VT 少支持；仍需專業 ECG 判讀特殊情形"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：無發燒不能排除嬰兒感染，但 ECG 提供更直接的心律線索。",
        "links": [
          [
            "history:2",
            "pending",
            "無發燒不能排除嬰兒感染，但 ECG 提供更直接的心律線索"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "嬰兒 SVT 常以 feeding intolerance、irritability、tachypnea 表現。"
  },
  "PE16": {
    "sources": [
      {
        "label": "AHA 2024｜Kawasaki disease scientific statement",
        "url": "https://doi.org/10.1161/CIR.0000000000001295"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：持續五天高燒提供 KD 時間背景；多項黏膜皮膚與淋巴徵象支持 KD 臨床方向。",
        "links": [
          [
            "history:0",
            "support",
            "持續五天高燒提供 KD 時間背景"
          ],
          [
            "exam:1",
            "support",
            "多項黏膜皮膚與淋巴徵象支持 KD 臨床方向"
          ],
          [
            "tests:1",
            "pending",
            "echo 尚待評估，正常初次 echo 也不會單獨否定 KD"
          ]
        ]
      },
      "scarlet fever": {
        "summary": "鑑別重點：草莓舌與 rash 可重疊；非化膿性結膜炎與末端變化較支持 KD；仍需咽部及適當病原評估。",
        "links": [
          [
            "history:2",
            "support",
            "草莓舌與 rash 可重疊"
          ],
          [
            "history:1",
            "pending",
            "非化膿性結膜炎與末端變化較支持 KD；仍需咽部及適當病原評估"
          ]
        ]
      },
      "adenovirus infection": {
        "summary": "鑑別重點：紅眼發燒可重疊；完整黏膜與肢端徵象支持 KD，但仍需排感染模仿。",
        "links": [
          [
            "history:1",
            "support",
            "紅眼發燒可重疊"
          ],
          [
            "history:3",
            "pending",
            "完整黏膜與肢端徵象支持 KD，但仍需排感染模仿"
          ]
        ]
      },
      "MIS-C": {
        "summary": "鑑別重點：多系統發炎可重疊；需補 SARS-CoV-2 時間軸、器官受累及排除診斷，不可只靠 KD 外觀區分。",
        "links": [
          [
            "exam:1",
            "support",
            "多系統發炎可重疊"
          ],
          [
            "tests:0",
            "pending",
            "需補 SARS-CoV-2 時間軸、器官受累及排除診斷，不可只靠 KD 外觀區分"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "Kawasaki 不一定一開始 platelet 就高，fever duration + clinical criteria 是關鍵。"
  },
  "PE17": {
    "sources": [
      {
        "label": "RCH｜兒童 UTI 評估",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/Urinary_Tract_Infection_Guideline/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：高燒與腰痛提示上泌尿道感染；膿尿與 nitrite 陽性支持 UTI，培養仍待確認。",
        "links": [
          [
            "history:1",
            "support",
            "高燒與腰痛提示上泌尿道感染"
          ],
          [
            "tests:0",
            "support",
            "膿尿與 nitrite 陽性支持 UTI，培養仍待確認"
          ]
        ]
      },
      "appendicitis": {
        "summary": "鑑別重點：無 rebound 且泌尿證據較直接；若腹痛局部化仍需重新評估闌尾。",
        "links": [
          [
            "exam:2",
            "against",
            "無 rebound 且泌尿證據較直接；若腹痛局部化仍需重新評估闌尾"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：尿痛頻尿加 CVA tenderness，不宜只用腸胃炎解釋。",
        "links": [
          [
            "history:0",
            "against",
            "尿痛頻尿加 CVA tenderness，不宜只用腸胃炎解釋"
          ]
        ]
      },
      "vulvovaginitis": {
        "summary": "鑑別重點：高燒與腰痛超出單純局部 vulvovaginitis，需評估尿路來源。",
        "links": [
          [
            "history:1",
            "against",
            "高燒與腰痛超出單純局部 vulvovaginitis，需評估尿路來源"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒童 febrile UTI 的採尿方式與 culture 很重要。"
  },
  "PE18": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：孤立重度 thrombocytopenia 配合出血表現支持 ITP 方向；外觀良好且未見器官腫大使典型 ITP 較受支持，仍屬排除性評估。",
        "links": [
          [
            "tests:0",
            "support",
            "孤立重度 thrombocytopenia 配合出血表現支持 ITP 方向"
          ],
          [
            "exam:0",
            "support",
            "外觀良好且未見器官腫大使典型 ITP 較受支持，仍屬排除性評估"
          ]
        ]
      },
      "acute leukemia": {
        "summary": "鑑別重點：其餘血球大致正常且 smear 無 blasts 較少支持 leukemia，但非永久排除。",
        "links": [
          [
            "tests:0",
            "against",
            "其餘血球大致正常且 smear 無 blasts 較少支持 leukemia，但非永久排除"
          ]
        ]
      },
      "DIC": {
        "summary": "鑑別重點：凝血正常且外觀穩定，比消耗性凝血病少支持。",
        "links": [
          [
            "tests:1",
            "against",
            "凝血正常且外觀穩定，比消耗性凝血病少支持"
          ]
        ]
      },
      "IgA vasculitis": {
        "summary": "鑑別重點：明顯 thrombocytopenia 不符典型以非血小板減少性紫斑為主的 IgA vasculitis。",
        "links": [
          [
            "tests:0",
            "against",
            "明顯 thrombocytopenia 不符典型以非血小板減少性紫斑為主的 IgA vasculitis"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "ITP 的典型線索是 isolated thrombocytopenia + well-looking child。"
  },
  "PE19": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：多系血球異常與 blasts 使急性白血病高度可疑；淋巴結與肝脾腫大提供全身性病變線索，仍需骨髓／免疫分型。",
        "links": [
          [
            "tests:0",
            "support",
            "多系血球異常與 blasts 使急性白血病高度可疑"
          ],
          [
            "exam:1",
            "support",
            "淋巴結與肝脾腫大提供全身性病變線索，仍需骨髓／免疫分型"
          ]
        ]
      },
      "ITP": {
        "summary": "鑑別重點：不是孤立血小板下降；貧血、白血球異常與 blasts 超出典型 ITP。",
        "links": [
          [
            "tests:0",
            "against",
            "不是孤立血小板下降；貧血、白血球異常與 blasts 超出典型 ITP"
          ]
        ]
      },
      "viral illness": {
        "summary": "鑑別重點：發燒可重疊；持續症狀加 blasts 不能只當一般病毒感染。",
        "links": [
          [
            "history:2",
            "support",
            "發燒可重疊"
          ],
          [
            "tests:0",
            "against",
            "持續症狀加 blasts 不能只當一般病毒感染"
          ]
        ]
      },
      "juvenile idiopathic arthritis": {
        "summary": "鑑別重點：腿痛可重疊；血球異常及 blasts 不能單由 JIA 解釋。",
        "links": [
          [
            "history:1",
            "support",
            "腿痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "血球異常及 blasts 不能單由 JIA 解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "兒童 leukemia 常從骨痛、蒼白、瘀青、發燒與 HSM 開始。"
  },
  "PE20": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：餵食不佳與體重下降提示攝取不足風險；DAT weak positive 與血球資料提示溶血須評估。",
        "links": [
          [
            "history:2",
            "support",
            "餵食不佳與體重下降提示攝取不足風險"
          ],
          [
            "tests:1",
            "support",
            "DAT weak positive 與血球資料提示溶血須評估"
          ],
          [
            "tests:0",
            "pending",
            "未給精確 TSB 與出生小時數，不能指定治療閾值或直接稱生理性"
          ]
        ]
      },
      "biliary atresia": {
        "summary": "鑑別重點：早發黃疸可有多因；未提供 direct bilirubin、尿便色，不能排膽道閉鎖。",
        "links": [
          [
            "history:0",
            "pending",
            "早發黃疸可有多因；未提供 direct bilirubin、尿便色，不能排膽道閉鎖"
          ]
        ]
      },
      "neonatal sepsis": {
        "summary": "鑑別重點：嗜睡需警覺感染或膽紅素相關症狀；溶血證據不能排除共存感染，需完整外觀與感染評估。",
        "links": [
          [
            "history:4",
            "support",
            "嗜睡需警覺感染或膽紅素相關症狀"
          ],
          [
            "tests:1",
            "pending",
            "溶血證據不能排除共存感染，需完整外觀與感染評估"
          ]
        ]
      },
      "physiologic jaundice only": {
        "summary": "鑑別重點：有溶血線索與餵食風險，不能直接歸為只有生理性黃疸。",
        "links": [
          [
            "tests:1",
            "against",
            "有溶血線索與餵食風險，不能直接歸為只有生理性黃疸"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "新生兒黃疸一定要用『出生後幾小時』思考。"
  },
  "PE21": {
    "sources": [
      {
        "label": "NICE NG143｜兒童發燒與嚴重感染評估",
        "url": "https://www.nice.org.uk/guidance/ng143/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：延長破水與產程發燒是感染風險；低體溫、呼吸快與灌流差使 neonatal sepsis 需優先評估。",
        "links": [
          [
            "history:3",
            "support",
            "延長破水與產程發燒是感染風險"
          ],
          [
            "exam:0",
            "support",
            "低體溫、呼吸快與灌流差使 neonatal sepsis 需優先評估"
          ],
          [
            "exam:2",
            "pending",
            "低血糖可共存，不能用單一異常結束病因搜尋"
          ]
        ]
      },
      "normal newborn sleepiness": {
        "summary": "鑑別重點：灌流差、低張力與低體溫不是正常新生兒嗜睡的解釋。",
        "links": [
          [
            "exam:1",
            "against",
            "灌流差、低張力與低體溫不是正常新生兒嗜睡的解釋"
          ]
        ]
      },
      "hypoglycemia only": {
        "summary": "鑑別重點：glucose 42 需處理；不能以低血糖單獨涵蓋感染風險與多系統惡化。",
        "links": [
          [
            "exam:2",
            "support",
            "glucose 42 需處理"
          ],
          [
            "history:3",
            "against",
            "不能以低血糖單獨涵蓋感染風險與多系統惡化"
          ]
        ]
      },
      "pyloric stenosis": {
        "summary": "鑑別重點：奶量下降可重疊，但未提供典型漸進非膽汁噴射嘔吐與幽門影像。",
        "links": [
          [
            "history:0",
            "pending",
            "奶量下降可重疊，但未提供典型漸進非膽汁噴射嘔吐與幽門影像"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "新生兒 sepsis 可以是低體溫，不一定高燒。"
  },
  "PE22": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：吃花生時突發猛咳支持 aspiration 事件；單側 air entry 下降與局部 wheeze 使局部阻塞高度可疑。",
        "links": [
          [
            "history:0",
            "support",
            "吃花生時突發猛咳支持 aspiration 事件"
          ],
          [
            "exam:1",
            "support",
            "單側 air entry 下降與局部 wheeze 使局部阻塞高度可疑"
          ],
          [
            "tests:0",
            "pending",
            "單側 hyperinflation 支持但非專一，正常影像也不會排除異物"
          ]
        ]
      },
      "asthma": {
        "summary": "鑑別重點：單側局部 findings 加明確 choking，較不符合一般雙側氣喘。",
        "links": [
          [
            "exam:1",
            "against",
            "單側局部 findings 加明確 choking，較不符合一般雙側氣喘"
          ]
        ]
      },
      "croup": {
        "summary": "鑑別重點：進食當下突發且以下呼吸道單側徵象為主，不是典型 URI 後 barking cough。",
        "links": [
          [
            "history:0",
            "against",
            "進食當下突發且以下呼吸道單側徵象為主，不是典型 URI 後 barking cough"
          ]
        ]
      },
      "bronchiolitis": {
        "summary": "鑑別重點：沒有先行感冒且明確進食事件，使典型 bronchiolitis 較少支持。",
        "links": [
          [
            "history:3",
            "against",
            "沒有先行感冒且明確進食事件，使典型 bronchiolitis 較少支持"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "突然 onset + unilateral finding = foreign body until proven otherwise。"
  },
  "PE23": {
    "sources": [
      {
        "label": "RCH｜Paracetamol poisoning",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/paracetamol_poisoning/"
      },
      {
        "label": "NICE NG225｜Self-harm：心理社會評估與安全需求",
        "url": "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：已知單次服藥時間可配合適用 nomogram；適當時間濃度超過治療線支持毒性風險。",
        "links": [
          [
            "history:1",
            "support",
            "已知單次服藥時間可配合適用 nomogram"
          ],
          [
            "tests:0",
            "support",
            "適當時間濃度超過治療線支持毒性風險"
          ],
          [
            "tests:1",
            "pending",
            "早期 AST/ALT 正常不能排除後續肝損傷"
          ]
        ]
      },
      "salicylate poisoning": {
        "summary": "鑑別重點：否認共服不能完全排除 salicylate，應依症狀與必要檢測驗證。",
        "links": [
          [
            "history:2",
            "pending",
            "否認共服不能完全排除 salicylate，應依症狀與必要檢測驗證"
          ]
        ]
      },
      "viral hepatitis": {
        "summary": "鑑別重點：目前肝酵素正常且有確切藥物暴露，未支持病毒性病因；仍依病程再評估。",
        "links": [
          [
            "tests:1",
            "pending",
            "目前肝酵素正常且有確切藥物暴露，未支持病毒性病因；仍依病程再評估"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：已知大量 paracetamol 暴露及高濃度，不宜只當一般胃腸不適。",
        "links": [
          [
            "history:0",
            "against",
            "已知大量 paracetamol 暴露及高濃度，不宜只當一般胃腸不適"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "毒物 OSCE 要同時處理『毒』與『為什麼吞』。"
  },
  "PE24": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：尚不會站走的發展能力需與受傷機轉相符；不同癒合期 rib fractures 加其他傷害支持進一步保護評估。",
        "links": [
          [
            "history:1",
            "support",
            "尚不會站走的發展能力需與受傷機轉相符"
          ],
          [
            "tests:0",
            "support",
            "不同癒合期 rib fractures 加其他傷害支持進一步保護評估"
          ],
          [
            "history:0",
            "pending",
            "敘述不一致與多處傷害提示疑慮，不能由單一特徵判定施害者"
          ]
        ]
      },
      "單純意外跌落": {
        "summary": "鑑別重點：所述跌倒機轉與發展能力及多時期傷害不相稱，不能直接定為單純意外。",
        "links": [
          [
            "history:1",
            "against",
            "所述跌倒機轉與發展能力及多時期傷害不相稱，不能直接定為單純意外"
          ]
        ]
      },
      "bleeding disorder": {
        "summary": "鑑別重點：目前無明顯凝血病，但需依病史做適當檢測；凝血病也不能解釋所有受傷機轉。",
        "links": [
          [
            "tests:2",
            "against",
            "目前無明顯凝血病，但需依病史做適當檢測；凝血病也不能解釋所有受傷機轉"
          ]
        ]
      },
      "osteogenesis imperfecta": {
        "summary": "鑑別重點：多發骨折須考慮骨脆弱性，原題無完整家族、骨骼與代謝評估，不能憑傷型全排。",
        "links": [
          [
            "tests:0",
            "pending",
            "多發骨折須考慮骨脆弱性，原題無完整家族、骨骼與代謝評估，不能憑傷型全排"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "不會走的嬰兒出現特定部位 bruising 是重大 red flag。"
  },
  "PE25": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：突發疼痛伴高位橫躺支持扭轉；單側睪丸血流下降加臨床表現支持 ischemic torsion。",
        "links": [
          [
            "exam:0",
            "support",
            "突發疼痛伴高位橫躺支持扭轉"
          ],
          [
            "tests:0",
            "support",
            "單側睪丸血流下降加臨床表現支持 ischemic torsion"
          ]
        ]
      },
      "epididymitis": {
        "summary": "鑑別重點：無尿道症狀降低部分感染支持，但不能單獨排除；顯著血流下降更需考慮扭轉。",
        "links": [
          [
            "history:2",
            "pending",
            "無尿道症狀降低部分感染支持，但不能單獨排除"
          ],
          [
            "tests:0",
            "against",
            "顯著血流下降更需考慮扭轉"
          ]
        ]
      },
      "inguinal hernia": {
        "summary": "鑑別重點：未見嵌頓疝氣且睪丸血流下降，較支持睪丸自身病變。",
        "links": [
          [
            "exam:2",
            "against",
            "未見嵌頓疝氣且睪丸血流下降，較支持睪丸自身病變"
          ]
        ]
      },
      "renal colic": {
        "summary": "鑑別重點：睪丸位置異常與局部血流病變不能只用 renal colic 解釋。",
        "links": [
          [
            "exam:0",
            "against",
            "睪丸位置異常與局部血流病變不能只用 renal colic 解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "torsion is time-sensitive；典型臨床圖像時 surgical evaluation 優先。"
  },
  "PE26": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：大量蛋白尿支持腎性蛋白流失；低 albumin、高膽固醇與水腫構成 nephrotic pattern。",
        "links": [
          [
            "tests:0",
            "support",
            "大量蛋白尿支持腎性蛋白流失"
          ],
          [
            "tests:1",
            "support",
            "低 albumin、高膽固醇與水腫構成 nephrotic pattern"
          ]
        ]
      },
      "acute glomerulonephritis": {
        "summary": "鑑別重點：無顯著 hematuria 且大量蛋白尿較支持 nephrotic pattern，仍須血壓／腎功能追蹤。",
        "links": [
          [
            "tests:0",
            "against",
            "無顯著 hematuria 且大量蛋白尿較支持 nephrotic pattern，仍須血壓／腎功能追蹤"
          ]
        ]
      },
      "heart failure": {
        "summary": "鑑別重點：大量蛋白尿提供腎臟來源，單純心衰不能完整解釋。",
        "links": [
          [
            "tests:0",
            "against",
            "大量蛋白尿提供腎臟來源，單純心衰不能完整解釋"
          ]
        ]
      },
      "liver disease": {
        "summary": "鑑別重點：蛋白由尿中大量流失，使單純肝合成功能異常的解釋不足。",
        "links": [
          [
            "tests:0",
            "against",
            "蛋白由尿中大量流失，使單純肝合成功能異常的解釋不足"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "nephrotic child 可能外表很腫但 intravascular volume 不足。"
  },
  "PE27": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：下肢臀部 palpable purpura 為血管炎線索；腎臟尿液異常配合腹痛與關節症狀支持 IgA vasculitis。",
        "links": [
          [
            "exam:1",
            "support",
            "下肢臀部 palpable purpura 為血管炎線索"
          ],
          [
            "tests:0",
            "support",
            "腎臟尿液異常配合腹痛與關節症狀支持 IgA vasculitis"
          ],
          [
            "exam:1",
            "pending",
            "仍須確認 platelet count 等排除項目，不能由外觀推定正常"
          ]
        ]
      },
      "ITP": {
        "summary": "鑑別重點：ITP 通常為 thrombocytopenic purpura；原題未給血小板數，需實測區分。",
        "links": [
          [
            "exam:1",
            "pending",
            "ITP 通常為 thrombocytopenic purpura；原題未給血小板數，需實測區分"
          ]
        ]
      },
      "meningococcemia": {
        "summary": "鑑別重點：紫斑可重疊；穩定外觀較少支持侵襲性感染，但病況惡化時須重評，非絕對排除。",
        "links": [
          [
            "exam:1",
            "support",
            "紫斑可重疊"
          ],
          [
            "exam:0",
            "pending",
            "穩定外觀較少支持侵襲性感染，但病況惡化時須重評，非絕對排除"
          ]
        ]
      },
      "leukemia": {
        "summary": "鑑別重點：尿液與多系統表現較符合 IgA pattern，但沒有完整 CBC／smear，不能宣稱已排除 leukemia。",
        "links": [
          [
            "tests:0",
            "pending",
            "尿液與多系統表現較符合 IgA pattern，但沒有完整 CBC／smear，不能宣稱已排除 leukemia"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "IgA vasculitis 的腎臟併發症可延後出現，所以 follow-up 很重要。"
  },
  "PE28": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：drooling、吞嚥困難與含糊聲提示 supraglottic 病變；tripod 加 stridor 與高熱支持 threatened airway 的高度疑慮。",
        "links": [
          [
            "history:1",
            "support",
            "drooling、吞嚥困難與含糊聲提示 supraglottic 病變"
          ],
          [
            "exam:0",
            "support",
            "tripod 加 stridor 與高熱支持 threatened airway 的高度疑慮"
          ]
        ]
      },
      "croup": {
        "summary": "鑑別重點：缺少典型 barking cough 且高熱 drooling，使一般 croup 較不支持。",
        "links": [
          [
            "history:2",
            "against",
            "缺少典型 barking cough 且高熱 drooling，使一般 croup 較不支持"
          ]
        ]
      },
      "peritonsillar abscess": {
        "summary": "鑑別重點：吞嚥困難與含糊聲可重疊；stridor／tripod 提示更高 airway 風險；不能為區分病名而貿然刺激咽喉。",
        "links": [
          [
            "history:1",
            "support",
            "吞嚥困難與含糊聲可重疊"
          ],
          [
            "exam:0",
            "pending",
            "stridor／tripod 提示更高 airway 風險；不能為區分病名而貿然刺激咽喉"
          ]
        ]
      },
      "foreign body": {
        "summary": "鑑別重點：快速惡化可重疊；高熱與 drooling 支持感染方向，但仍需安全下的事件史。",
        "links": [
          [
            "history:0",
            "support",
            "快速惡化可重疊"
          ],
          [
            "exam:1",
            "pending",
            "高熱與 drooling 支持感染方向，但仍需安全下的事件史"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "drooling + tripod + toxic appearance = airway emergency。"
  },
  "PE29": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：明確熱湯暴露與短時間病程支持 scald；水泡與部分厚度傷口型態符合 partial-thickness burn。",
        "links": [
          [
            "history:0",
            "support",
            "明確熱湯暴露與短時間病程支持 scald"
          ],
          [
            "exam:2",
            "support",
            "水泡與部分厚度傷口型態符合 partial-thickness burn"
          ]
        ]
      },
      "chemical burn": {
        "summary": "鑑別重點：已知熱湯機轉，原題無化學品接觸證據。",
        "links": [
          [
            "history:0",
            "against",
            "已知熱湯機轉，原題無化學品接觸證據"
          ]
        ]
      },
      "cellulitis": {
        "summary": "鑑別重點：暴露後立即出現燙傷型態，不符合新發 cellulitis 的時間軸。",
        "links": [
          [
            "history:0",
            "against",
            "暴露後立即出現燙傷型態，不符合新發 cellulitis 的時間軸"
          ]
        ]
      },
      "non-accidental burn": {
        "summary": "鑑別重點：敘述與潑灑 pattern 相符提供支持，但不能單靠一致性完全排除非意外傷害。",
        "links": [
          [
            "history:3",
            "pending",
            "敘述與潑灑 pattern 相符提供支持，但不能單靠一致性完全排除非意外傷害"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "小孩 surface area 比例不同，TBSA 估算要用 pediatric method。"
  },
  "PE30": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：漸進非膽汁性噴射嘔吐支持胃出口阻塞；幽門肌增厚與管道延長支持 pyloric stenosis。",
        "links": [
          [
            "history:0",
            "support",
            "漸進非膽汁性噴射嘔吐支持胃出口阻塞"
          ],
          [
            "tests:1",
            "support",
            "幽門肌增厚與管道延長支持 pyloric stenosis"
          ]
        ]
      },
      "gastroesophageal reflux": {
        "summary": "鑑別重點：噴射性逐漸惡化加體重不增與幽門影像，不是單純生理 reflux。",
        "links": [
          [
            "history:0",
            "against",
            "噴射性逐漸惡化加體重不增與幽門影像，不是單純生理 reflux"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：無發燒不能完全排感染，但本題有明確胃出口病灶。",
        "links": [
          [
            "history:3",
            "pending",
            "無發燒不能完全排感染，但本題有明確胃出口病灶"
          ]
        ]
      },
      "intestinal malrotation with volvulus": {
        "summary": "鑑別重點：本題非膽汁性且幽門影像受支持；若出現綠色膽汁吐，仍須立即重新評估旋轉不良／腸扭轉。",
        "links": [
          [
            "history:0",
            "against",
            "本題非膽汁性且幽門影像受支持；若出現綠色膽汁吐，仍須立即重新評估旋轉不良／腸扭轉"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "兒科 OSCE 高頻題型｜教育訓練模擬",
    "takeaway": "pyloric stenosis 是『吐完還想喝』的 classic clue，且先 resuscitate 再開刀。"
  },
  "MY01": {
    "sources": [
      {
        "label": "NICE CG95｜胸痛與 ACS 鑑別",
        "url": "https://www.nice.org.uk/guidance/cg95/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：下顎放射與上腹壓迫仍可為缺血表現；動態 troponin 上升加缺血性 ECG 支持 NSTEMI 方向。",
        "links": [
          [
            "history:1",
            "support",
            "下顎放射與上腹壓迫仍可為缺血表現"
          ],
          [
            "tests:1",
            "support",
            "動態 troponin 上升加缺血性 ECG 支持 NSTEMI 方向"
          ]
        ]
      },
      "胃腸炎": {
        "summary": "鑑別重點：噁心可重疊；側壁缺血性 ECG 與 troponin 動態不能只以腸胃炎解釋。",
        "links": [
          [
            "history:2",
            "support",
            "噁心可重疊"
          ],
          [
            "tests:0",
            "against",
            "側壁缺血性 ECG 與 troponin 動態不能只以腸胃炎解釋"
          ]
        ]
      },
      "膽囊炎": {
        "summary": "鑑別重點：上腹不適可重疊；動態心肌傷害加缺血線索使單純膽囊病因不足。",
        "links": [
          [
            "history:1",
            "support",
            "上腹不適可重疊"
          ],
          [
            "tests:1",
            "against",
            "動態心肌傷害加缺血線索使單純膽囊病因不足"
          ]
        ]
      },
      "panic attack": {
        "summary": "鑑別重點：冷汗與近暈厥可重疊；客觀缺血性變化不能只歸於 panic。",
        "links": [
          [
            "history:2",
            "support",
            "冷汗與近暈厥可重疊"
          ],
          [
            "tests:0",
            "against",
            "客觀缺血性變化不能只歸於 panic"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Older women / diabetes / CKD 常沒有典型胸痛。"
  },
  "MY02": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：漏透析提供鉀蓄積背景；K 7.4 加 ECG 毒性支持嚴重高血鉀。",
        "links": [
          [
            "history:2",
            "support",
            "漏透析提供鉀蓄積背景"
          ],
          [
            "tests:1",
            "support",
            "K 7.4 加 ECG 毒性支持嚴重高血鉀"
          ]
        ]
      },
      "stroke": {
        "summary": "鑑別重點：對稱無力較支持系統性原因，但不能只靠此排除中風；已證實電解質異常需優先處理。",
        "links": [
          [
            "exam:1",
            "pending",
            "對稱無力較支持系統性原因，但不能只靠此排除中風"
          ],
          [
            "tests:1",
            "pending",
            "已找到電解質異常這個替代原因，仍需矯正後重評局灶神經症狀。"
          ]
        ]
      },
      "Guillain-Barré syndrome": {
        "summary": "鑑別重點：對稱無力可重疊；重度高血鉀較直接，若矯正後仍無力需評估反射與神經病變。",
        "links": [
          [
            "exam:1",
            "support",
            "對稱無力可重疊"
          ],
          [
            "tests:1",
            "pending",
            "重度高血鉀較直接，若矯正後仍無力需評估反射與神經病變"
          ]
        ]
      },
      "hypokalemia": {
        "summary": "鑑別重點：實測 K 7.4，與 hypokalemia 方向相反。",
        "links": [
          [
            "tests:1",
            "against",
            "實測 K 7.4，與 hypokalemia 方向相反"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Hyperkalemia 可以用 weakness + bradycardia 開場，不一定先告訴你腎衰竭。"
  },
  "MY03": {
    "sources": [
      {
        "label": "NICE NG243｜Adrenal insufficiency",
        "url": "https://www.nice.org.uk/guidance/ng243/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：長期 steroid 突停有 HPA 抑制風險；低 cortisol 加休克使 adrenal crisis 受支持。",
        "links": [
          [
            "history:0",
            "support",
            "長期 steroid 突停有 HPA 抑制風險"
          ],
          [
            "tests:1",
            "support",
            "低 cortisol 加休克使 adrenal crisis 受支持"
          ],
          [
            "tests:0",
            "pending",
            "高鉀還需找腎臟、藥物及 mineralocorticoid 問題，不能一概歸於中樞性抑制"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：嘔吐腹痛可重疊；突停 steroid 與低 cortisol 的風險不能只用腸胃炎涵蓋。",
        "links": [
          [
            "history:2",
            "support",
            "嘔吐腹痛可重疊"
          ],
          [
            "history:0",
            "against",
            "突停 steroid 與低 cortisol 的風險不能只用腸胃炎涵蓋"
          ]
        ]
      },
      "septic shock": {
        "summary": "鑑別重點：感染可能誘發且共存；低 cortisol 提示需考慮危象，但不排除感染性休克。",
        "links": [
          [
            "history:1",
            "support",
            "感染可能誘發且共存"
          ],
          [
            "tests:1",
            "pending",
            "低 cortisol 提示需考慮危象，但不排除感染性休克"
          ]
        ]
      },
      "DKA": {
        "summary": "鑑別重點：glucose 61，且未提供 ketone／酸血症，不支持典型 DKA。",
        "links": [
          [
            "tests:0",
            "against",
            "glucose 61，且未提供 ketone／酸血症，不支持典型 DKA"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Adrenal crisis 很容易被誤當 gastroenteritis 或 sepsis。"
  },
  "MY04": {
    "sources": [
      {
        "label": "NICE NG158｜VTE／PE 診斷",
        "url": "https://www.nice.org.uk/guidance/ng158/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：近期關節手術與不動提供 VTE 背景；雙側 central PE 直接支持肺栓塞。",
        "links": [
          [
            "history:1",
            "support",
            "近期關節手術與不動提供 VTE 背景"
          ],
          [
            "tests:2",
            "support",
            "雙側 central PE 直接支持肺栓塞"
          ],
          [
            "tests:1",
            "pending",
            "RV strain 提供負荷資訊，但風險分類仍要結合 hemodynamics"
          ]
        ]
      },
      "vasovagal syncope": {
        "summary": "鑑別重點：低氧、持續心搏快與低血壓加 PE 影像，不符單純短暫迷走反應。",
        "links": [
          [
            "exam:0",
            "against",
            "低氧、持續心搏快與低血壓加 PE 影像，不符單純短暫迷走反應"
          ]
        ]
      },
      "ACS": {
        "summary": "鑑別重點：胸痛與暈厥可重疊；PE 病灶已證實，不能只歸 ACS；仍可依 ECG／troponin 評估共存。",
        "links": [
          [
            "history:0",
            "support",
            "胸痛與暈厥可重疊"
          ],
          [
            "tests:2",
            "against",
            "PE 病灶已證實，不能只歸 ACS；仍可依 ECG／troponin 評估共存"
          ]
        ]
      },
      "aortic stenosis": {
        "summary": "鑑別重點：目前 echo 資訊為 RV strain，未給主動脈瓣狹窄；不可推定瓣膜已完整排除。",
        "links": [
          [
            "tests:1",
            "pending",
            "目前 echo 資訊為 RV strain，未給主動脈瓣狹窄；不可推定瓣膜已完整排除"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "PE 可以用 syncope 當主訴。"
  },
  "MY05": {
    "sources": [
      {
        "label": "NICE NG127｜急性神經症狀與轉介",
        "url": "https://www.nice.org.uk/guidance/ng127/chapter/recommendations-for-adults-aged-over-16"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：同向偏盲定位在視交叉後路徑；左 PCA 血管阻塞配合右側同向偏盲支持中風。",
        "links": [
          [
            "exam:1",
            "support",
            "同向偏盲定位在視交叉後路徑"
          ],
          [
            "tests:2",
            "support",
            "左 PCA 血管阻塞配合右側同向偏盲支持中風"
          ]
        ]
      },
      "migraine aura": {
        "summary": "鑑別重點：突然負性視野缺損比典型逐步發展 aura 更需警覺，但病史不能單獨排除。",
        "links": [
          [
            "history:0",
            "pending",
            "突然負性視野缺損比典型逐步發展 aura 更需警覺，但病史不能單獨排除"
          ]
        ]
      },
      "retinal detachment": {
        "summary": "鑑別重點：雙眼同一半視野受損較支持中樞病灶，不是單眼視網膜來源。",
        "links": [
          [
            "exam:1",
            "against",
            "雙眼同一半視野受損較支持中樞病灶，不是單眼視網膜來源"
          ]
        ]
      },
      "hypoglycemia": {
        "summary": "鑑別重點：glucose 118 不支持測量當下低血糖。",
        "links": [
          [
            "tests:0",
            "against",
            "glucose 118 不支持測量當下低血糖"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Stroke 可能只有 visual field deficit。"
  },
  "MY06": {
    "sources": [
      {
        "label": "NICE CG103｜Delirium 評估與鑑別",
        "url": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：急性波動且注意力差支持 delirium；右下肺浸潤加發燒咳痰提示感染來源。",
        "links": [
          [
            "exam:1",
            "support",
            "急性波動且注意力差支持 delirium"
          ],
          [
            "tests:1",
            "support",
            "右下肺浸潤加發燒咳痰提示感染來源"
          ],
          [
            "exam:0",
            "pending",
            "感染與多項器官變化需評估 sepsis，但不能只憑乳酸定義"
          ]
        ]
      },
      "acute psychosis": {
        "summary": "鑑別重點：明確 inattention 與急性波動，不宜只當原發精神病。",
        "links": [
          [
            "exam:1",
            "against",
            "明確 inattention 與急性波動，不宜只當原發精神病"
          ]
        ]
      },
      "ischemic stroke": {
        "summary": "鑑別重點：無局灶徵象不能排除 stroke；原題未給腦影像，需按症狀重評。",
        "links": [
          [
            "exam:3",
            "pending",
            "無局灶徵象不能排除 stroke；原題未給腦影像，需按症狀重評"
          ]
        ]
      },
      "dementia progression": {
        "summary": "鑑別重點：數小時偏離原基線，不是一般慢性失智進展可完整解釋。",
        "links": [
          [
            "history:0",
            "against",
            "數小時偏離原基線，不是一般慢性失智進展可完整解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Acute confusion in older adults often represents systemic illness."
  },
  "MY07": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：黃綠視覺變化在 digoxin 暴露下是毒性線索；濃度升高結合 AV block／ectopy 支持 toxicity，需留意抽血時機與腎功能。",
        "links": [
          [
            "history:2",
            "support",
            "黃綠視覺變化在 digoxin 暴露下是毒性線索"
          ],
          [
            "tests:1",
            "support",
            "濃度升高結合 AV block／ectopy 支持 toxicity，需留意抽血時機與腎功能"
          ]
        ]
      },
      "acute gastroenteritis": {
        "summary": "鑑別重點：食慾差與胃腸症狀可重疊；視覺及傳導異常不能只用胃腸炎解釋。",
        "links": [
          [
            "history:1",
            "support",
            "食慾差與胃腸症狀可重疊"
          ],
          [
            "history:2",
            "against",
            "視覺及傳導異常不能只用胃腸炎解釋"
          ]
        ]
      },
      "ACS": {
        "summary": "鑑別重點：心律異常可重疊；藥物毒性受支持，但未給完整 ischemia 評估，不能宣稱 ACS 已排除。",
        "links": [
          [
            "tests:0",
            "support",
            "心律異常可重疊"
          ],
          [
            "tests:1",
            "pending",
            "藥物毒性受支持，但未給完整 ischemia 評估，不能宣稱 ACS 已排除"
          ]
        ]
      },
      "hyperkalemia": {
        "summary": "鑑別重點：K 5.6 可影響心律且可共存；單純高鉀不足以解釋典型視覺與 digoxin 濃度線索。",
        "links": [
          [
            "tests:2",
            "support",
            "K 5.6 可影響心律且可共存"
          ],
          [
            "history:2",
            "against",
            "單純高鉀不足以解釋典型視覺與 digoxin 濃度線索"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Drug toxicity stations often hide inside GI complaints."
  },
  "MY08": {
    "sources": [
      {
        "label": "CDC｜Carbon monoxide clinical guidance",
        "url": "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：密閉燃氣暴露且全家同時不適支持共同毒物來源；COHb 上升配合病史支持 CO poisoning。",
        "links": [
          [
            "history:1",
            "support",
            "密閉燃氣暴露且全家同時不適支持共同毒物來源"
          ],
          [
            "tests:0",
            "support",
            "COHb 上升配合病史支持 CO poisoning"
          ],
          [
            "exam:0",
            "pending",
            "一般 pulse oximeter 正常讀值不能排除 CO 中毒"
          ]
        ]
      },
      "viral syndrome": {
        "summary": "鑑別重點：群聚症狀可重疊；離開環境改善與燃氣暴露，比一般病毒病程更支持環境毒物。",
        "links": [
          [
            "history:0",
            "support",
            "群聚症狀可重疊"
          ],
          [
            "history:2",
            "against",
            "離開環境改善與燃氣暴露，比一般病毒病程更支持環境毒物"
          ]
        ]
      },
      "migraine": {
        "summary": "鑑別重點：多名同住者同時頭痛與 COHb 上升，不能只歸個人 migraine。",
        "links": [
          [
            "history:0",
            "against",
            "多名同住者同時頭痛與 COHb 上升，不能只歸個人 migraine"
          ]
        ]
      },
      "food poisoning": {
        "summary": "鑑別重點：群聚噁心可重疊；COHb 上升與吸入暴露不宜只當食源性疾病。",
        "links": [
          [
            "history:0",
            "support",
            "群聚噁心可重疊"
          ],
          [
            "tests:0",
            "against",
            "COHb 上升與吸入暴露不宜只當食源性疾病"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "CO poisoning 最重要的 history 常是『其他人也不舒服嗎？』"
  },
  "MY09": {
    "sources": [
      {
        "label": "EAU｜Urolithiasis：感染性阻塞",
        "url": "https://uroweb.org/guidelines/urolithiasis/chapter/guidelines"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：膿尿 nitrite 與腰痛支持尿路感染；hydronephrosis 提示需排感染性阻塞。",
        "links": [
          [
            "tests:1",
            "support",
            "膿尿 nitrite 與腰痛支持尿路感染"
          ],
          [
            "tests:2",
            "support",
            "hydronephrosis 提示需排感染性阻塞"
          ],
          [
            "exam:0",
            "pending",
            "感染合併低血壓與乳酸升高高度危險；未給補液後 vasopressor 資料，嚴格 septic shock 條件待確認"
          ]
        ]
      },
      "influenza": {
        "summary": "鑑別重點：尿痛與單側腰痛加尿液異常，不宜只當 influenza。",
        "links": [
          [
            "history:0",
            "against",
            "尿痛與單側腰痛加尿液異常，不宜只當 influenza"
          ]
        ]
      },
      "adrenal crisis": {
        "summary": "鑑別重點：休克可重疊；泌尿感染證據較直接，但沒有 cortisol／steroid 病史不能全排危象。",
        "links": [
          [
            "exam:0",
            "support",
            "休克可重疊"
          ],
          [
            "tests:1",
            "pending",
            "泌尿感染證據較直接，但沒有 cortisol／steroid 病史不能全排危象"
          ]
        ]
      },
      "dehydration": {
        "summary": "鑑別重點：進食差可加重脫水；膿尿與寒顫表示感染不能被單純缺水取代。",
        "links": [
          [
            "history:3",
            "support",
            "進食差可加重脫水"
          ],
          [
            "tests:1",
            "against",
            "膿尿與寒顫表示感染不能被單純缺水取代"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Urosepsis 可用 flu-like symptoms 開場。"
  },
  "MY10": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：重度甲狀腺低下的生化證據明確；低體溫、bradycardia、低通氣與意識下降提示失代償 myxedema，病名不要求一定深昏迷。",
        "links": [
          [
            "tests:0",
            "support",
            "重度甲狀腺低下的生化證據明確"
          ],
          [
            "exam:0",
            "support",
            "低體溫、bradycardia、低通氣與意識下降提示失代償 myxedema，病名不要求一定深昏迷"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：感染可誘發且共存；明確重度甲低不能只用 sepsis 概括。",
        "links": [
          [
            "history:2",
            "support",
            "感染可誘發且共存"
          ],
          [
            "tests:0",
            "against",
            "明確重度甲低不能只用 sepsis 概括"
          ]
        ]
      },
      "stroke": {
        "summary": "鑑別重點：無局灶徵象不能排除 stroke，但多系統低代謝線索較直接，仍依神經評估。",
        "links": [
          [
            "exam:1",
            "pending",
            "無局灶徵象不能排除 stroke，但多系統低代謝線索較直接，仍依神經評估"
          ]
        ]
      },
      "sedative overdose": {
        "summary": "鑑別重點：低通氣與嗜睡可重疊；甲低受支持，原題未給可靠鎮靜藥暴露資料。",
        "links": [
          [
            "exam:0",
            "support",
            "低通氣與嗜睡可重疊"
          ],
          [
            "tests:0",
            "pending",
            "甲低受支持，原題未給可靠鎮靜藥暴露資料"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Myxedema coma is a syndrome, not necessarily coma."
  },
  "MY11": {
    "sources": [
      {
        "label": "WSES 2022｜Acute mesenteric ischemia",
        "url": "https://doi.org/10.1186/s13017-022-00443-x"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：AF 與停抗凝提供栓塞風險；SMA 栓塞配合 pain out of proportion 支持 mesenteric ischemia。",
        "links": [
          [
            "history:1",
            "support",
            "AF 與停抗凝提供栓塞風險"
          ],
          [
            "tests:1",
            "support",
            "SMA 栓塞配合 pain out of proportion 支持 mesenteric ischemia"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：噁心可重疊；血管栓塞不能由單純腸胃炎解釋。",
        "links": [
          [
            "history:2",
            "support",
            "噁心可重疊"
          ],
          [
            "tests:1",
            "against",
            "血管栓塞不能由單純腸胃炎解釋"
          ]
        ]
      },
      "pancreatitis": {
        "summary": "鑑別重點：劇痛可重疊；影像指向 SMA，而非胰臟病變；未給 lipase 不能排共存。",
        "links": [
          [
            "history:0",
            "support",
            "劇痛可重疊"
          ],
          [
            "tests:1",
            "against",
            "影像指向 SMA，而非胰臟病變；未給 lipase 不能排共存"
          ]
        ]
      },
      "bowel obstruction": {
        "summary": "鑑別重點：腸道症狀可重疊；SMA 阻塞支持血管原因，需影像區分共存機械性阻塞。",
        "links": [
          [
            "history:2",
            "support",
            "腸道症狀可重疊"
          ],
          [
            "tests:1",
            "pending",
            "SMA 阻塞支持血管原因，需影像區分共存機械性阻塞"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Pain out of proportion remains a high-yield clue."
  },
  "MY12": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：糞樣引流高度提示腸道交通；吻合口外漏與 collection 提供直接腹內感染證據。",
        "links": [
          [
            "exam:2",
            "support",
            "糞樣引流高度提示腸道交通"
          ],
          [
            "tests:1",
            "support",
            "吻合口外漏與 collection 提供直接腹內感染證據"
          ]
        ]
      },
      "postoperative atelectasis": {
        "summary": "鑑別重點：糞樣引流加腹膜徵不是單純 atelectasis 可解釋。",
        "links": [
          [
            "exam:2",
            "against",
            "糞樣引流加腹膜徵不是單純 atelectasis 可解釋"
          ]
        ]
      },
      "PE": {
        "summary": "鑑別重點：術後心搏快與呼吸快可重疊；已有腹內病灶，不能只歸 PE，但不排共存。",
        "links": [
          [
            "exam:0",
            "support",
            "術後心搏快與呼吸快可重疊"
          ],
          [
            "tests:1",
            "against",
            "已有腹內病灶，不能只歸 PE，但不排共存"
          ]
        ]
      },
      "UTI": {
        "summary": "鑑別重點：吻合口滲漏提供來源；沒有尿液資料不能直接改認 UTI。",
        "links": [
          [
            "tests:1",
            "against",
            "吻合口滲漏提供來源；沒有尿液資料不能直接改認 UTI"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Post-op deterioration requires source-control thinking."
  },
  "MY13": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：已知大型 AAA 加突發腹背痛提示破裂風險；大型瘤與疑游離液體結合休克使破裂高度可疑，最終出血定位仍待確認。",
        "links": [
          [
            "history:1",
            "support",
            "已知大型 AAA 加突發腹背痛提示破裂風險"
          ],
          [
            "tests:0",
            "support",
            "大型瘤與疑游離液體結合休克使破裂高度可疑，最終出血定位仍待確認"
          ]
        ]
      },
      "renal colic": {
        "summary": "鑑別重點：放射腹股溝疼痛可重疊；深度休克與已知 AAA 不能只以單純 renal colic 解釋。",
        "links": [
          [
            "history:0",
            "support",
            "放射腹股溝疼痛可重疊"
          ],
          [
            "exam:0",
            "against",
            "深度休克與已知 AAA 不能只以單純 renal colic 解釋"
          ]
        ]
      },
      "GI bleed": {
        "summary": "鑑別重點：貧血可重疊；腹內／後腹膜來源較可疑，原題沒有消化道出血症狀支持。",
        "links": [
          [
            "tests:1",
            "support",
            "貧血可重疊"
          ],
          [
            "tests:0",
            "pending",
            "腹內／後腹膜來源較可疑，原題沒有消化道出血症狀支持"
          ]
        ]
      },
      "lumbar strain": {
        "summary": "鑑別重點：休克與搏動腫塊不符合單純腰部拉傷。",
        "links": [
          [
            "exam:0",
            "against",
            "休克與搏動腫塊不符合單純腰部拉傷"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "AAA rupture can masquerade as back pain, renal colic, or syncope."
  },
  "MY14": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：數小時擴大支持侵襲性病程；筋膜氣體加水泡暗紫皮膚與劇痛支持 NSTI。",
        "links": [
          [
            "history:1",
            "support",
            "數小時擴大支持侵襲性病程"
          ],
          [
            "tests:1",
            "support",
            "筋膜氣體加水泡暗紫皮膚與劇痛支持 NSTI"
          ]
        ]
      },
      "cellulitis": {
        "summary": "鑑別重點：水泡、dusky change 與過度疼痛不宜只歸一般 cellulitis。",
        "links": [
          [
            "exam:1",
            "against",
            "水泡、dusky change 與過度疼痛不宜只歸一般 cellulitis"
          ]
        ]
      },
      "DVT": {
        "summary": "鑑別重點：crepitus 與筋膜氣體不能只用靜脈栓塞解釋。",
        "links": [
          [
            "exam:2",
            "against",
            "crepitus 與筋膜氣體不能只用靜脈栓塞解釋"
          ]
        ]
      },
      "gout": {
        "summary": "鑑別重點：病變跨皮膚筋膜且快速擴大，不是單純關節晶體炎。",
        "links": [
          [
            "exam:1",
            "against",
            "病變跨皮膚筋膜且快速擴大，不是單純關節晶體炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "NSTI is a surgical diagnosis and time-critical."
  },
  "MY15": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：劇烈嘔吐後突發胸痛符合食道損傷時間軸；遠端食道穿孔直接支持 Boerhaave。",
        "links": [
          [
            "history:0",
            "support",
            "劇烈嘔吐後突發胸痛符合食道損傷時間軸"
          ],
          [
            "tests:1",
            "support",
            "遠端食道穿孔直接支持 Boerhaave"
          ]
        ]
      },
      "ACS": {
        "summary": "鑑別重點：急性胸痛可重疊；ACS 不能單獨解釋食道穿孔。",
        "links": [
          [
            "history:0",
            "support",
            "急性胸痛可重疊"
          ],
          [
            "tests:1",
            "against",
            "ACS 不能單獨解釋食道穿孔"
          ]
        ]
      },
      "pancreatitis": {
        "summary": "鑑別重點：飲酒後腹胸痛可重疊；明確穿孔病灶不能只當胰臟炎。",
        "links": [
          [
            "history:2",
            "support",
            "飲酒後腹胸痛可重疊"
          ],
          [
            "tests:1",
            "against",
            "明確穿孔病灶不能只當胰臟炎"
          ]
        ]
      },
      "Mallory-Weiss tear": {
        "summary": "鑑別重點：嘔吐後黏膜損傷可重疊；全層穿孔不同於僅黏膜 Mallory-Weiss tear。",
        "links": [
          [
            "history:0",
            "support",
            "嘔吐後黏膜損傷可重疊"
          ],
          [
            "tests:1",
            "against",
            "全層穿孔不同於僅黏膜 Mallory-Weiss tear"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Severe chest pain after vomiting is not always cardiac."
  },
  "MY16": {
    "sources": [
      {
        "label": "NICE NG37｜複雜骨折與筋膜室評估",
        "url": "https://www.nice.org.uk/guidance/ng37/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：被動伸趾劇痛是 compartment 警訊；筋膜室壓力升高配合 tense limb 支持診斷。",
        "links": [
          [
            "exam:1",
            "support",
            "被動伸趾劇痛是 compartment 警訊"
          ],
          [
            "tests:0",
            "support",
            "筋膜室壓力升高配合 tense limb 支持診斷"
          ],
          [
            "exam:0",
            "pending",
            "遠端脈搏仍在不會排除此症候群"
          ]
        ]
      },
      "expected post-fracture pain": {
        "summary": "鑑別重點：疼痛持續升級且止痛無效，不宜當預期骨折痛。",
        "links": [
          [
            "history:0",
            "against",
            "疼痛持續升級且止痛無效，不宜當預期骨折痛"
          ]
        ]
      },
      "DVT": {
        "summary": "鑑別重點：腫脹可重疊；壓力升高與伸展痛是不同機轉，單純 DVT 解釋不足。",
        "links": [
          [
            "exam:2",
            "support",
            "腫脹可重疊"
          ],
          [
            "tests:0",
            "against",
            "壓力升高與伸展痛是不同機轉，單純 DVT 解釋不足"
          ]
        ]
      },
      "cellulitis": {
        "summary": "鑑別重點：被動伸展劇痛與緊繃 compartment 需優先評估，不宜只當皮膚感染。",
        "links": [
          [
            "exam:1",
            "against",
            "被動伸展劇痛與緊繃 compartment 需優先評估，不宜只當皮膚感染"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Pulses can remain present until late."
  },
  "MY17": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：subclavian line 後立即惡化提示醫源性氣胸；單側呼吸音消失合併休克低氧支持張力生理疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "subclavian line 後立即惡化提示醫源性氣胸"
          ],
          [
            "exam:1",
            "support",
            "單側呼吸音消失合併休克低氧支持張力生理疑慮"
          ],
          [
            "tests:0",
            "pending",
            "無 lung sliding 非專一，需綜合臨床而非單項確診"
          ]
        ]
      },
      "PE": {
        "summary": "鑑別重點：休克低氧可重疊；操作後立即單側胸部變化，氣胸機轉更直接。",
        "links": [
          [
            "exam:0",
            "support",
            "休克低氧可重疊"
          ],
          [
            "history:0",
            "against",
            "操作後立即單側胸部變化，氣胸機轉更直接"
          ]
        ]
      },
      "acute pulmonary edema": {
        "summary": "鑑別重點：單側呼吸音消失與胸廓不對稱不符典型雙側肺水腫。",
        "links": [
          [
            "exam:1",
            "against",
            "單側呼吸音消失與胸廓不對稱不符典型雙側肺水腫"
          ]
        ]
      },
      "ACS": {
        "summary": "鑑別重點：胸痛可重疊；客觀單側胸膜腔徵象不能只用 ACS 涵蓋。",
        "links": [
          [
            "history:1",
            "support",
            "胸痛可重疊"
          ],
          [
            "exam:1",
            "against",
            "客觀單側胸膜腔徵象不能只用 ACS 涵蓋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Iatrogenic tension pneumothorax may present as sudden post-procedure collapse."
  },
  "MY18": {
    "sources": [
      {
        "label": "EAU｜Urolithiasis：感染性阻塞",
        "url": "https://uroweb.org/guidelines/urolithiasis/chapter/guidelines"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：高燒與感染性尿液支持尿路來源；輸尿管石加 hydronephrosis 支持感染性阻塞。",
        "links": [
          [
            "tests:0",
            "support",
            "高燒與感染性尿液支持尿路來源"
          ],
          [
            "tests:1",
            "support",
            "輸尿管石加 hydronephrosis 支持感染性阻塞"
          ]
        ]
      },
      "simple renal colic": {
        "summary": "鑑別重點：高燒寒顫及休克不是 uncomplicated renal colic。",
        "links": [
          [
            "history:0",
            "against",
            "高燒寒顫及休克不是 uncomplicated renal colic"
          ]
        ]
      },
      "pyelonephritis": {
        "summary": "鑑別重點：已存在阻塞，需要在 pyelonephritis 之外辨認結構問題。",
        "links": [
          [
            "tests:1",
            "against",
            "已存在阻塞，需要在 pyelonephritis 之外辨認結構問題"
          ]
        ]
      },
      "musculoskeletal pain": {
        "summary": "鑑別重點：膿尿 nitrite 加高熱與阻塞，不符合單純肌肉骨骼痛。",
        "links": [
          [
            "tests:0",
            "against",
            "膿尿 nitrite 加高熱與阻塞，不符合單純肌肉骨骼痛"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Obstruction + infection = source-control emergency."
  },
  "MY19": {
    "sources": [
      {
        "label": "NICE CG185｜Bipolar disorder 評估與鑑別",
        "url": "https://www.nice.org.uk/guidance/cg185/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：睡眠需求明顯減少而不累支持情緒高昂；pressured speech 與 flight of ideas 配合冒險行為支持躁症方向。",
        "links": [
          [
            "history:0",
            "support",
            "睡眠需求明顯減少而不累支持情緒高昂"
          ],
          [
            "exam:0",
            "support",
            "pressured speech 與 flight of ideas 配合冒險行為支持躁症方向"
          ],
          [
            "history:2",
            "pending",
            "需確認持續時間與功能損害，不能只憑症狀片段確立 bipolar I"
          ]
        ]
      },
      "GAD": {
        "summary": "鑑別重點：誇大自信與風險消費不是典型多領域焦慮的完整解釋。",
        "links": [
          [
            "history:2",
            "against",
            "誇大自信與風險消費不是典型多領域焦慮的完整解釋"
          ]
        ]
      },
      "stimulant intoxication": {
        "summary": "鑑別重點：目前未有 stimulant evidence，但仍需可靠暴露史與檢測時窗判讀。",
        "links": [
          [
            "tests:0",
            "against",
            "目前未有 stimulant evidence，但仍需可靠暴露史與檢測時窗判讀"
          ]
        ]
      },
      "schizophrenia": {
        "summary": "鑑別重點：主要為情緒發作樣態；需補精神病症狀與 mood episode 的時間關係。",
        "links": [
          [
            "exam:0",
            "pending",
            "主要為情緒發作樣態；需補精神病症狀與 mood episode 的時間關係"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Decreased need for sleep is different from insomnia."
  },
  "MY20": {
    "sources": [
      {
        "label": "NICE CG103｜Delirium 評估與鑑別",
        "url": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：兩天內急性改變提供 delirium 時間軸；inattention 與意識波動支持 delirium。",
        "links": [
          [
            "history:0",
            "support",
            "兩天內急性改變提供 delirium 時間軸"
          ],
          [
            "exam:0",
            "support",
            "inattention 與意識波動支持 delirium"
          ],
          [
            "history:3",
            "pending",
            "opioid 與尿滯留是可能誘因，仍需完整生理評估"
          ]
        ]
      },
      "Lewy body dementia": {
        "summary": "鑑別重點：波動可重疊；此次急性偏離基線需先找誘因，不宜直接定為退化性 DLB。",
        "links": [
          [
            "history:1",
            "support",
            "波動可重疊"
          ],
          [
            "history:0",
            "against",
            "此次急性偏離基線需先找誘因，不宜直接定為退化性 DLB"
          ]
        ]
      },
      "schizophrenia": {
        "summary": "鑑別重點：注意力與意識程度波動較支持生理性混亂，不宜只當 schizophrenia。",
        "links": [
          [
            "exam:0",
            "against",
            "注意力與意識程度波動較支持生理性混亂，不宜只當 schizophrenia"
          ]
        ]
      },
      "major depression with psychotic features": {
        "summary": "鑑別重點：急性波動性病程需先找可逆原因，未提供持續 mood episode 證據。",
        "links": [
          [
            "history:0",
            "against",
            "急性波動性病程需先找可逆原因，未提供持續 mood episode 證據"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Delirium can include vivid hallucinations."
  },
  "MY21": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：haloperidol 增量提供誘因；全身僵硬、意識變化與高熱支持 NMS 疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "haloperidol 增量提供誘因"
          ],
          [
            "exam:1",
            "support",
            "全身僵硬、意識變化與高熱支持 NMS 疑慮"
          ],
          [
            "tests:0",
            "pending",
            "CK 升高與腎損傷表示併發症，並非 NMS 專一檢查"
          ]
        ]
      },
      "serotonin syndrome": {
        "summary": "鑑別重點：未使用 SSRI 不能排除所有 serotonergic 暴露；鉛管樣僵硬較典型 NMS，仍要查 clonus／reflex。",
        "links": [
          [
            "history:2",
            "pending",
            "未使用 SSRI 不能排除所有 serotonergic 暴露"
          ],
          [
            "exam:1",
            "against",
            "鉛管樣僵硬較典型 NMS，仍要查 clonus／reflex"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：未找到來源不等於沒有 sepsis，藥物毒性與感染需並行評估。",
        "links": [
          [
            "tests:1",
            "pending",
            "未找到來源不等於沒有 sepsis，藥物毒性與感染需並行評估"
          ]
        ]
      },
      "malignant catatonia": {
        "summary": "鑑別重點：mutism 與 rigidity 可重疊；藥物加量支持 NMS，但需評估 catatonia 前驅，兩者可重疊。",
        "links": [
          [
            "exam:1",
            "support",
            "mutism 與 rigidity 可重疊"
          ],
          [
            "history:0",
            "pending",
            "藥物加量支持 NMS，但需評估 catatonia 前驅，兩者可重疊"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Medication timeline is often the key."
  },
  "MY22": {
    "sources": [
      {
        "label": "NICE NG225｜Self-harm：心理社會評估與安全需求",
        "url": "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：增量後開始的時間關聯支持藥物副作用；主觀坐立難安配合踱步支持 akathisia。",
        "links": [
          [
            "history:0",
            "support",
            "增量後開始的時間關聯支持藥物副作用"
          ],
          [
            "history:1",
            "support",
            "主觀坐立難安配合踱步支持 akathisia"
          ],
          [
            "history:2",
            "pending",
            "死亡想法需當下安全評估，不能只說是副作用而忽略"
          ]
        ]
      },
      "panic disorder": {
        "summary": "鑑別重點：持續內在運動不安與加藥關聯不同於短暫 panic 高峰。",
        "links": [
          [
            "history:1",
            "against",
            "持續內在運動不安與加藥關聯不同於短暫 panic 高峰"
          ]
        ]
      },
      "mania": {
        "summary": "鑑別重點：原題沒有完整持續 elevated mood／目標導向活動，不能只因踱步判 mania。",
        "links": [
          [
            "history:0",
            "pending",
            "原題沒有完整持續 elevated mood／目標導向活動，不能只因踱步判 mania"
          ]
        ]
      },
      "agitated depression": {
        "summary": "鑑別重點：痛苦可伴憂鬱，仍需獨立 mood history；藥物時間軸較直接。",
        "links": [
          [
            "exam:1",
            "pending",
            "痛苦可伴憂鬱，仍需獨立 mood history；藥物時間軸較直接"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Akathisia can be intensely distressing and linked to suicidality."
  },
  "MY23": {
    "sources": [
      {
        "label": "NICE CG192｜產前產後心理健康評估",
        "url": "https://www.nice.org.uk/guidance/cg192/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：產後早期快速惡化提供典型背景；固定不合理信念與解組支持 postpartum psychosis 疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "產後早期快速惡化提供典型背景"
          ],
          [
            "history:1",
            "support",
            "固定不合理信念與解組支持 postpartum psychosis 疑慮"
          ],
          [
            "history:2",
            "pending",
            "需立即評估母嬰安全，不能由病名一概預測行為"
          ]
        ]
      },
      "postpartum blues": {
        "summary": "鑑別重點：妄想與解組不是一般短暫 blues 的表現。",
        "links": [
          [
            "exam:0",
            "against",
            "妄想與解組不是一般短暫 blues 的表現"
          ]
        ]
      },
      "postpartum depression": {
        "summary": "鑑別重點：本題 psychosis 明確，不能只以無精神病特徵的產後憂鬱概括。",
        "links": [
          [
            "history:1",
            "against",
            "本題 psychosis 明確，不能只以無精神病特徵的產後憂鬱概括"
          ]
        ]
      },
      "sleep deprivation": {
        "summary": "鑑別重點：睡眠不足不能充分解釋固定妄想與解組，需要完整診斷評估。",
        "links": [
          [
            "exam:0",
            "against",
            "睡眠不足不能充分解釋固定妄想與解組，需要完整診斷評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Postpartum psychosis is a psychiatric emergency."
  },
  "MY24": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：mutism、posturing 與 waxy flexibility 支持 catatonia 症候群；bipolar 可為背景，但仍需找精神科與生理病因。",
        "links": [
          [
            "exam:0",
            "support",
            "mutism、posturing 與 waxy flexibility 支持 catatonia 症候群"
          ],
          [
            "history:1",
            "support",
            "bipolar 可為背景，但仍需找精神科與生理病因"
          ]
        ]
      },
      "severe depression": {
        "summary": "鑑別重點：特定姿勢與蠟樣屈曲不等同一般動作遲緩；depression 可為共存病因。",
        "links": [
          [
            "exam:0",
            "against",
            "特定姿勢與蠟樣屈曲不等同一般動作遲緩；depression 可為共存病因"
          ]
        ]
      },
      "delirium": {
        "summary": "鑑別重點：急性變化需查 delirium；未提供 attention／awareness，不能只憑不說話區分。",
        "links": [
          [
            "history:0",
            "pending",
            "急性變化需查 delirium；未提供 attention／awareness，不能只憑不說話區分"
          ]
        ]
      },
      "negative symptoms of schizophrenia": {
        "summary": "鑑別重點：三天快速出現加特徵性動作症狀，不宜僅歸為慢性陰性症狀。",
        "links": [
          [
            "history:0",
            "against",
            "三天快速出現加特徵性動作症狀，不宜僅歸為慢性陰性症狀"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Catatonia is a motor-behavioral syndrome, not merely silence."
  },
  "MY25": {
    "sources": [
      {
        "label": "RCH｜Intussusception",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/intussusception/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：規律陣發哭鬧縮腳提示阻塞性腹痛；target sign 結合腫塊支持腸套疊。",
        "links": [
          [
            "history:0",
            "support",
            "規律陣發哭鬧縮腳提示阻塞性腹痛"
          ],
          [
            "tests:0",
            "support",
            "target sign 結合腫塊支持腸套疊"
          ]
        ]
      },
      "viral gastroenteritis": {
        "summary": "鑑別重點：黏液血便與 target sign 不宜只當病毒腸胃炎。",
        "links": [
          [
            "history:2",
            "against",
            "黏液血便與 target sign 不宜只當病毒腸胃炎"
          ]
        ]
      },
      "febrile illness": {
        "summary": "鑑別重點：規律痛發作、膽汁嘔吐與影像病灶，不是未定來源發燒可完整解釋。",
        "links": [
          [
            "history:0",
            "against",
            "規律痛發作、膽汁嘔吐與影像病灶，不是未定來源發燒可完整解釋"
          ]
        ]
      },
      "seizure disorder": {
        "summary": "鑑別重點：縮腳哭鬧的陣發行為有腹痛線索，不能直接等同 seizure，仍須看意識與動作型態。",
        "links": [
          [
            "history:0",
            "pending",
            "縮腳哭鬧的陣發行為有腹痛線索，不能直接等同 seizure，仍須看意識與動作型態"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Intussusception can look like episodic lethargy, not just abdominal pain."
  },
  "MY26": {
    "sources": [
      {
        "label": "NICE NG18｜兒童 diabetes／DKA",
        "url": "https://www.nice.org.uk/guidance/ng18/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：多尿口渴與減重提示新發 diabetes；酮體高與酸血症加高血糖支持 DKA。",
        "links": [
          [
            "history:0",
            "support",
            "多尿口渴與減重提示新發 diabetes"
          ],
          [
            "tests:1",
            "support",
            "酮體高與酸血症加高血糖支持 DKA"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：兩週滲透性症狀加酮酸中毒超出單純腸胃炎。",
        "links": [
          [
            "history:0",
            "against",
            "兩週滲透性症狀加酮酸中毒超出單純腸胃炎"
          ]
        ]
      },
      "appendicitis": {
        "summary": "鑑別重點：DKA 可表現腹痛，若局部徵象持續仍需重新評估闌尾，不能互斥。",
        "links": [
          [
            "tests:1",
            "pending",
            "DKA 可表現腹痛，若局部徵象持續仍需重新評估闌尾，不能互斥"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：呼吸快可重疊；酮酸中毒有直接證據，但感染可作誘因，仍需評估。",
        "links": [
          [
            "exam:0",
            "support",
            "呼吸快可重疊"
          ],
          [
            "tests:1",
            "pending",
            "酮酸中毒有直接證據，但感染可作誘因，仍需評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "DKA often presents through abdominal symptoms."
  },
  "MY27": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：進食花生時突發 choking 提供暴露事件；單側局部 wheeze 加 air trapping 支持異物阻塞。",
        "links": [
          [
            "history:0",
            "support",
            "進食花生時突發 choking 提供暴露事件"
          ],
          [
            "exam:1",
            "support",
            "單側局部 wheeze 加 air trapping 支持異物阻塞"
          ]
        ]
      },
      "asthma": {
        "summary": "鑑別重點：單側且有明確 choking，不宜只按一般雙側 asthma 解釋。",
        "links": [
          [
            "exam:1",
            "against",
            "單側且有明確 choking，不宜只按一般雙側 asthma 解釋"
          ]
        ]
      },
      "pneumonia": {
        "summary": "鑑別重點：未先發燒較少支持原發肺炎，但異物可繼發感染，非永久排除。",
        "links": [
          [
            "history:1",
            "pending",
            "未先發燒較少支持原發肺炎，但異物可繼發感染，非永久排除"
          ]
        ]
      },
      "croup": {
        "summary": "鑑別重點：局部下呼吸道徵象不同於典型 barking cough／上呼吸道 stridor。",
        "links": [
          [
            "exam:1",
            "against",
            "局部下呼吸道徵象不同於典型 barking cough／上呼吸道 stridor"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "The history often diagnoses it before the X-ray."
  },
  "MY28": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：貧血、血小板低與 blasts 使急性白血病高度可疑；淋巴及脾腫大支持全身性病變，仍待骨髓分型。",
        "links": [
          [
            "tests:0",
            "support",
            "貧血、血小板低與 blasts 使急性白血病高度可疑"
          ],
          [
            "exam:1",
            "support",
            "淋巴及脾腫大支持全身性病變，仍待骨髓分型"
          ]
        ]
      },
      "growing pains": {
        "summary": "鑑別重點：血球異常與全身徵象不符合良性 growing pains。",
        "links": [
          [
            "tests:0",
            "against",
            "血球異常與全身徵象不符合良性 growing pains"
          ]
        ]
      },
      "juvenile idiopathic arthritis": {
        "summary": "鑑別重點：夜間腿痛可重疊；blasts 與多系血球異常不能只以 JIA 解釋。",
        "links": [
          [
            "history:0",
            "support",
            "夜間腿痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "blasts 與多系血球異常不能只以 JIA 解釋"
          ]
        ]
      },
      "osteomyelitis": {
        "summary": "鑑別重點：發燒腿痛可重疊；白血病血液線索更直接；仍依局部徵象評估共存骨感染。",
        "links": [
          [
            "history:1",
            "support",
            "發燒腿痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "白血病血液線索更直接；仍依局部徵象評估共存骨感染"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Growing pains do not explain pallor, bruising, fever, or night pain."
  },
  "MY29": {
    "sources": [
      {
        "label": "NICE NG143｜兒童發燒與嚴重感染評估",
        "url": "https://www.nice.org.uk/guidance/ng143/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：延長破水及產程發燒提供感染風險；低體溫情境下 hypotonia 與灌流差使 neonatal sepsis 需優先評估。",
        "links": [
          [
            "history:3",
            "support",
            "延長破水及產程發燒提供感染風險"
          ],
          [
            "exam:1",
            "support",
            "低體溫情境下 hypotonia 與灌流差使 neonatal sepsis 需優先評估"
          ]
        ]
      },
      "normal newborn sleepiness": {
        "summary": "鑑別重點：低張力、灌流差與低體溫不是正常睡眠狀態。",
        "links": [
          [
            "exam:1",
            "against",
            "低張力、灌流差與低體溫不是正常睡眠狀態"
          ]
        ]
      },
      "feeding problem": {
        "summary": "鑑別重點：奶量少可為表現；合併全身生命徵象異常，不能只歸餵食技巧。",
        "links": [
          [
            "history:0",
            "support",
            "奶量少可為表現"
          ],
          [
            "exam:0",
            "against",
            "合併全身生命徵象異常，不能只歸餵食技巧"
          ]
        ]
      },
      "hypoglycemia only": {
        "summary": "鑑別重點：低血糖需要處理；暴露風險及全身變化不能只用低血糖概括。",
        "links": [
          [
            "exam:2",
            "support",
            "低血糖需要處理"
          ],
          [
            "history:3",
            "against",
            "暴露風險及全身變化不能只用低血糖概括"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Neonatal sepsis may present with hypothermia and poor feeding."
  },
  "MY30": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：抗生素後五分鐘急性發作符合暴露關聯；循環與呼吸受累配合喉頭症狀支持 anaphylaxis，即使皮膚表現不明顯。",
        "links": [
          [
            "history:0",
            "support",
            "抗生素後五分鐘急性發作符合暴露關聯"
          ],
          [
            "exam:0",
            "support",
            "循環與呼吸受累配合喉頭症狀支持 anaphylaxis，即使皮膚表現不明顯"
          ]
        ]
      },
      "vasovagal reaction": {
        "summary": "鑑別重點：持續低氧、喉頭症狀與心搏快，不符單純迷走性反應的完整解釋。",
        "links": [
          [
            "exam:0",
            "against",
            "持續低氧、喉頭症狀與心搏快，不符單純迷走性反應的完整解釋"
          ]
        ]
      },
      "acute asthma": {
        "summary": "鑑別重點：wheeze 可重疊；嚴重低血壓及喉頭症狀提示系統性反應，不只是 isolated asthma。",
        "links": [
          [
            "exam:1",
            "support",
            "wheeze 可重疊"
          ],
          [
            "exam:0",
            "against",
            "嚴重低血壓及喉頭症狀提示系統性反應，不只是 isolated asthma"
          ]
        ]
      },
      "panic attack": {
        "summary": "鑑別重點：客觀低氧與休克不宜歸為單純 panic。",
        "links": [
          [
            "exam:0",
            "against",
            "客觀低氧與休克不宜歸為單純 panic"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "Mystery OSCE｜模糊主訴、延後揭露關鍵線索",
    "takeaway": "Anaphylaxis can occur without obvious hives."
  },
  "MY31": {
    "sources": [
      {
        "label": "ESC 2025｜Myocarditis／Pericarditis 診斷框架",
        "url": "https://academic.oup.com/eurheartj/article/46/40/3952/8234483"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：friction rub 提供心包發炎線索；廣泛 ST elevation 與 PR depression 配合姿勢性胸痛支持 pericarditis。",
        "links": [
          [
            "exam:1",
            "support",
            "friction rub 提供心包發炎線索"
          ],
          [
            "tests:0",
            "support",
            "廣泛 ST elevation 與 PR depression 配合姿勢性胸痛支持 pericarditis"
          ],
          [
            "tests:1",
            "pending",
            "troponin 上升需評估合併心肌受累，不可只當無心肌 involvement"
          ]
        ]
      },
      "ACS": {
        "summary": "鑑別重點：廣泛變化與 PR depression 較符合炎症 pattern，但仍要依冠心風險與完整 ECG 排 ACS。",
        "links": [
          [
            "tests:0",
            "against",
            "廣泛變化與 PR depression 較符合炎症 pattern，但仍要依冠心風險與完整 ECG 排 ACS"
          ]
        ]
      },
      "pulmonary embolism": {
        "summary": "鑑別重點：pleuritic pain 可重疊；本題有心包炎證據，未給 CTPA，不能絕對排除 PE。",
        "links": [
          [
            "history:0",
            "support",
            "pleuritic pain 可重疊"
          ],
          [
            "tests:0",
            "pending",
            "本題有心包炎證據，未給 CTPA，不能絕對排除 PE"
          ]
        ]
      },
      "costochondritis": {
        "summary": "鑑別重點：心包摩擦音與 ECG 炎症 pattern 不是單純肋軟骨痛可解釋。",
        "links": [
          [
            "exam:1",
            "against",
            "心包摩擦音與 ECG 炎症 pattern 不是單純肋軟骨痛可解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Pericarditis 的 clue 常在 pain character + ECG。"
  },
  "MY32": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：polymorphic VT 與軸向扭轉支持 TdP 型態；QTc 延長加低 K／Mg 及藥物暴露支持 acquired long-QT 背景。",
        "links": [
          [
            "exam:1",
            "support",
            "polymorphic VT 與軸向扭轉支持 TdP 型態"
          ],
          [
            "tests:0",
            "support",
            "QTc 延長加低 K／Mg 及藥物暴露支持 acquired long-QT 背景"
          ]
        ]
      },
      "SVT": {
        "summary": "鑑別重點：目前為多形性 ventricular tachycardia，不是典型窄 QRS SVT。",
        "links": [
          [
            "exam:1",
            "against",
            "目前為多形性 ventricular tachycardia，不是典型窄 QRS SVT"
          ]
        ]
      },
      "atrial fibrillation": {
        "summary": "鑑別重點：扭轉的 ventricular pattern 不能僅以 AF 不規則性解釋。",
        "links": [
          [
            "exam:1",
            "against",
            "扭轉的 ventricular pattern 不能僅以 AF 不規則性解釋"
          ]
        ]
      },
      "ventricular fibrillation": {
        "summary": "鑑別重點：尚有可辨識的多形性 QRS，與無組織 VF 不同；節律可快速轉變。",
        "links": [
          [
            "exam:1",
            "against",
            "尚有可辨識的多形性 QRS，與無組織 VF 不同；節律可快速轉變"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Torsades 最重要是 rhythm + prolonged QT + trigger。"
  },
  "MY33": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：對稱上行無力與 DTR 減弱提示周邊神經病變；albuminocytologic dissociation 提供支持，需結合時程與神經傳導評估。",
        "links": [
          [
            "exam:0",
            "support",
            "對稱上行無力與 DTR 減弱提示周邊神經病變"
          ],
          [
            "tests:1",
            "support",
            "albuminocytologic dissociation 提供支持，需結合時程與神經傳導評估"
          ],
          [
            "tests:0",
            "pending",
            "FVC／NIF 惡化顯示呼吸肌風險，不單靠 SpO₂"
          ]
        ]
      },
      "stroke": {
        "summary": "鑑別重點：上行對稱且反射下降較不符單一腦部血管分布，但仍要完整神經定位。",
        "links": [
          [
            "exam:0",
            "against",
            "上行對稱且反射下降較不符單一腦部血管分布，但仍要完整神經定位"
          ]
        ]
      },
      "myasthenic crisis": {
        "summary": "鑑別重點：感覺麻刺與 DTR 下降不典型 MG，較支持周邊神經受累。",
        "links": [
          [
            "history:1",
            "against",
            "感覺麻刺與 DTR 下降不典型 MG，較支持周邊神經受累"
          ]
        ]
      },
      "spinal cord compression": {
        "summary": "鑑別重點：需查 sensory level、背痛與括約肌徵象；未提供脊髓影像不能只憑對稱性排壓迫。",
        "links": [
          [
            "exam:0",
            "pending",
            "需查 sensory level、背痛與括約肌徵象；未提供脊髓影像不能只憑對稱性排壓迫"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "GBS 最危險不是腿無力本身，而是 respiratory/autonomic failure。"
  },
  "MY34": {
    "sources": [
      {
        "label": "ISTH｜TTP guidelines",
        "url": "https://www.isth.org/page/ttpguidelines"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：MAHA、schistocytes 加重度 thrombocytopenia 支持 TMA；凝血接近正常使 TTP 方向較受支持。",
        "links": [
          [
            "tests:0",
            "support",
            "MAHA、schistocytes 加重度 thrombocytopenia 支持 TMA"
          ],
          [
            "tests:2",
            "support",
            "凝血接近正常使 TTP 方向較受支持"
          ],
          [
            "tests:3",
            "pending",
            "ADAMTS13 尚未回報，現階段是高度疑慮，非已確認缺乏"
          ]
        ]
      },
      "DIC": {
        "summary": "鑑別重點：凝血接近正常較少支持典型消耗性 DIC，但早期 DIC 仍需病程判斷。",
        "links": [
          [
            "tests:2",
            "against",
            "凝血接近正常較少支持典型消耗性 DIC，但早期 DIC 仍需病程判斷"
          ]
        ]
      },
      "ITP": {
        "summary": "鑑別重點：合併溶血與 schistocytes，不符合典型孤立 ITP。",
        "links": [
          [
            "tests:0",
            "against",
            "合併溶血與 schistocytes，不符合典型孤立 ITP"
          ]
        ]
      },
      "ischemic stroke": {
        "summary": "鑑別重點：短暫 aphasia 可重疊；單一缺血性中風不能涵蓋 MAHA 與血小板消耗。",
        "links": [
          [
            "exam:1",
            "support",
            "短暫 aphasia 可重疊"
          ],
          [
            "tests:0",
            "against",
            "單一缺血性中風不能涵蓋 MAHA 與血小板消耗"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "TTP 是 hematologic emergency。"
  },
  "MY35": {
    "sources": [
      {
        "label": "ADA／EASD 等 2024｜Hyperglycemic crises consensus",
        "url": "https://doi.org/10.2337/dci24-0032"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：SGLT2 用藥加感染／低攝取提供 euDKA 風險；明顯血酮結合酸血症支持 DKA，即使 glucose 未顯著高。",
        "links": [
          [
            "history:0",
            "support",
            "SGLT2 用藥加感染／低攝取提供 euDKA 風險"
          ],
          [
            "tests:2",
            "support",
            "明顯血酮結合酸血症支持 DKA，即使 glucose 未顯著高"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：明顯 high-gap acidosis 與高血酮不能僅以腸胃炎症狀概括。",
        "links": [
          [
            "tests:1",
            "against",
            "明顯 high-gap acidosis 與高血酮不能僅以腸胃炎症狀概括"
          ]
        ]
      },
      "lactic acidosis": {
        "summary": "鑑別重點：high-gap acidosis 可重疊；酮體明顯支持 ketosis，但無乳酸值，不能排除混合病因。",
        "links": [
          [
            "tests:1",
            "support",
            "high-gap acidosis 可重疊"
          ],
          [
            "tests:2",
            "pending",
            "酮體明顯支持 ketosis，但無乳酸值，不能排除混合病因"
          ]
        ]
      },
      "starvation ketosis": {
        "summary": "鑑別重點：低攝取可造成酮症；SGLT2 及 diabetes 加明顯酸中毒更需考慮 euDKA，不能只歸於飢餓。",
        "links": [
          [
            "history:1",
            "support",
            "低攝取可造成酮症"
          ],
          [
            "history:0",
            "pending",
            "SGLT2 及 diabetes 加明顯酸中毒更需考慮 euDKA，不能只歸於飢餓"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Euglycemic DKA 的陷阱就是血糖不夠高。"
  },
  "MY36": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：Ca 15.8 配合意識與脫水症狀提示重度高鈣危象；short QT 是相符線索。",
        "links": [
          [
            "tests:0",
            "support",
            "Ca 15.8 配合意識與脫水症狀提示重度高鈣危象"
          ],
          [
            "tests:1",
            "support",
            "short QT 是相符線索"
          ],
          [
            "tests:0",
            "pending",
            "需確認 albumin／ionized Ca 與病因，不能只憑癌症假設機轉"
          ]
        ]
      },
      "dehydration": {
        "summary": "鑑別重點：脫水可共存且加重高鈣；單純缺水不能取代明確重度高鈣的評估。",
        "links": [
          [
            "exam:2",
            "support",
            "脫水可共存且加重高鈣"
          ],
          [
            "tests:0",
            "against",
            "單純缺水不能取代明確重度高鈣的評估"
          ]
        ]
      },
      "delirium": {
        "summary": "鑑別重點：混亂可呈 delirium 表現；delirium 是症候群，不排斥高鈣為誘因。",
        "links": [
          [
            "exam:1",
            "support",
            "混亂可呈 delirium 表現"
          ],
          [
            "tests:0",
            "pending",
            "delirium 是症候群，不排斥高鈣為誘因"
          ]
        ]
      },
      "uremia": {
        "summary": "鑑別重點：AKI 可共存；高鈣已有直接證據，不能只以尿毒症解釋全部表現。",
        "links": [
          [
            "tests:2",
            "support",
            "AKI 可共存"
          ],
          [
            "tests:0",
            "against",
            "高鈣已有直接證據，不能只以尿毒症解釋全部表現"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Hypercalcemia 可用 constipation + dehydration + confusion 開場。"
  },
  "MY37": {
    "sources": [
      {
        "label": "RCH｜Paracetamol poisoning",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/paracetamol_poisoning/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：多日超量 acetaminophen 提供肝毒性暴露；INR 3.1 加新發 encephalopathy 與急性肝傷支持 ALF。",
        "links": [
          [
            "history:0",
            "support",
            "多日超量 acetaminophen 提供肝毒性暴露"
          ],
          [
            "tests:1",
            "support",
            "INR 3.1 加新發 encephalopathy 與急性肝傷支持 ALF"
          ],
          [
            "tests:2",
            "pending",
            "多次過量不能直接套單次已知時間的 nomogram，仍需完整毒理評估"
          ]
        ]
      },
      "viral hepatitis": {
        "summary": "鑑別重點：肝酵素高可重疊；藥物暴露更直接，但仍需病毒等其他 ALF 病因檢查。",
        "links": [
          [
            "tests:0",
            "support",
            "肝酵素高可重疊"
          ],
          [
            "history:0",
            "pending",
            "藥物暴露更直接，但仍需病毒等其他 ALF 病因檢查"
          ]
        ]
      },
      "cholangitis": {
        "summary": "鑑別重點：肝細胞損傷模式與急性腦病較突出；未給膽管影像，不能自行補膽道正常。",
        "links": [
          [
            "tests:0",
            "pending",
            "肝細胞損傷模式與急性腦病較突出；未給膽管影像，不能自行補膽道正常"
          ]
        ]
      },
      "hepatic encephalopathy from cirrhosis": {
        "summary": "鑑別重點：沒有已知肝硬化背景且為急性重傷，較不符單純慢性肝硬化 HE。",
        "links": [
          [
            "history:1",
            "against",
            "沒有已知肝硬化背景且為急性重傷，較不符單純慢性肝硬化 HE"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Acute liver failure = coagulopathy + encephalopathy without preexisting cirrhosis。"
  },
  "MY38": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：視覺如雪花配合不明酒精暴露提示 methanol；嚴重 high-gap metabolic acidosis 提高毒性代謝物疑慮。",
        "links": [
          [
            "history:1",
            "support",
            "視覺如雪花配合不明酒精暴露提示 methanol"
          ],
          [
            "tests:0",
            "support",
            "嚴重 high-gap metabolic acidosis 提高毒性代謝物疑慮"
          ],
          [
            "tests:2",
            "pending",
            "原題未保證已有實測 methanol，仍需適用檢測確認"
          ]
        ]
      },
      "ethanol intoxication": {
        "summary": "鑑別重點：單純 ethanol 不足解釋典型視覺毒性與嚴重高 gap acidosis。",
        "links": [
          [
            "tests:0",
            "against",
            "單純 ethanol 不足解釋典型視覺毒性與嚴重高 gap acidosis"
          ]
        ]
      },
      "migraine": {
        "summary": "鑑別重點：視覺症狀可重疊；嚴重代謝性酸中毒不宜只歸 migraine。",
        "links": [
          [
            "exam:1",
            "support",
            "視覺症狀可重疊"
          ],
          [
            "tests:0",
            "against",
            "嚴重代謝性酸中毒不宜只歸 migraine"
          ]
        ]
      },
      "carbon monoxide poisoning": {
        "summary": "鑑別重點：頭部／視覺不適可重疊；已知不明酒精攝取較直接，若有燃氣暴露仍需 COHb。",
        "links": [
          [
            "history:1",
            "support",
            "頭部／視覺不適可重疊"
          ],
          [
            "history:0",
            "pending",
            "已知不明酒精攝取較直接，若有燃氣暴露仍需 COHb"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Visual complaint + severe AG acidosis 是 methanol red flag。"
  },
  "MY39": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：凝血時間延長配合血小板下降支持消耗性凝血問題；低 fibrinogen 與高 D-dimer 加出血及敗血背景支持 DIC，仍需動態評分。",
        "links": [
          [
            "tests:1",
            "support",
            "凝血時間延長配合血小板下降支持消耗性凝血問題"
          ],
          [
            "tests:2",
            "support",
            "低 fibrinogen 與高 D-dimer 加出血及敗血背景支持 DIC，仍需動態評分"
          ]
        ]
      },
      "TTP": {
        "summary": "鑑別重點：凝血延長與低 fibrinogen 較支持 DIC，而非典型凝血近正常的 TTP。",
        "links": [
          [
            "tests:1",
            "against",
            "凝血延長與低 fibrinogen 較支持 DIC，而非典型凝血近正常的 TTP"
          ]
        ]
      },
      "ITP": {
        "summary": "鑑別重點：合併凝血與 fibrinogen 異常，不是孤立 ITP 的典型型態。",
        "links": [
          [
            "tests:1",
            "against",
            "合併凝血與 fibrinogen 異常，不是孤立 ITP 的典型型態"
          ]
        ]
      },
      "warfarin excess": {
        "summary": "鑑別重點：低 fibrinogen 與血小板消耗不宜僅歸 warfarin，仍需用藥史。",
        "links": [
          [
            "tests:2",
            "against",
            "低 fibrinogen 與血小板消耗不宜僅歸 warfarin，仍需用藥史"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "DIC 的診斷要看整體 coagulation pattern。"
  },
  "MY40": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：失代償肝硬化提供 HE 背景；便秘與疑 GI bleed 為可評估誘因。",
        "links": [
          [
            "history:0",
            "support",
            "失代償肝硬化提供 HE 背景"
          ],
          [
            "history:1",
            "support",
            "便秘與疑 GI bleed 為可評估誘因"
          ],
          [
            "tests:1",
            "pending",
            "ammonia 升高不單獨確診 HE，仍須排其他意識變化原因"
          ]
        ]
      },
      "delirium due to infection": {
        "summary": "鑑別重點：混亂可重疊；有腹水須依臨床評估 SBP 等感染，不能因疑 HE 排除 delirium／感染。",
        "links": [
          [
            "exam:0",
            "support",
            "混亂可重疊"
          ],
          [
            "exam:2",
            "pending",
            "有腹水須依臨床評估 SBP 等感染，不能因疑 HE 排除 delirium／感染"
          ]
        ]
      },
      "stroke": {
        "summary": "鑑別重點：原題缺完整局灶神經檢查與影像，不能用 asterixis 排除 stroke。",
        "links": [
          [
            "exam:0",
            "pending",
            "原題缺完整局灶神經檢查與影像，不能用 asterixis 排除 stroke"
          ]
        ]
      },
      "sedative intoxication": {
        "summary": "鑑別重點：肝病提高藥物敏感性，但未給鎮靜暴露資料，需完整 medication review。",
        "links": [
          [
            "history:0",
            "pending",
            "肝病提高藥物敏感性，但未給鎮靜暴露資料，需完整 medication review"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Hepatic encephalopathy treatment = treat brain + find trigger。"
  },
  "MY41": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：臉部充血與胸壁側枝靜脈提示回流阻塞；縱膈腫塊壓迫 SVC 直接支持 SVC syndrome。",
        "links": [
          [
            "exam:0",
            "support",
            "臉部充血與胸壁側枝靜脈提示回流阻塞"
          ],
          [
            "tests:0",
            "support",
            "縱膈腫塊壓迫 SVC 直接支持 SVC syndrome"
          ]
        ]
      },
      "anaphylaxis": {
        "summary": "鑑別重點：stridor 可重疊；固定縱膈壓迫與側枝循環不能只由急性過敏解釋。",
        "links": [
          [
            "exam:1",
            "support",
            "stridor 可重疊"
          ],
          [
            "tests:0",
            "against",
            "固定縱膈壓迫與側枝循環不能只由急性過敏解釋"
          ]
        ]
      },
      "heart failure": {
        "summary": "鑑別重點：上半身腫可重疊；局部 SVC 壓迫比整體心衰有直接影像證據。",
        "links": [
          [
            "history:2",
            "support",
            "上半身腫可重疊"
          ],
          [
            "tests:0",
            "against",
            "局部 SVC 壓迫比整體心衰有直接影像證據"
          ]
        ]
      },
      "angioedema": {
        "summary": "鑑別重點：擴張胸壁靜脈及腫塊阻塞不同於單純黏膜／皮下 angioedema。",
        "links": [
          [
            "exam:0",
            "against",
            "擴張胸壁靜脈及腫塊阻塞不同於單純黏膜／皮下 angioedema"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "SVC syndrome clues：face/neck swelling + venous collaterals + positional worsening。"
  },
  "MY42": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：極慢心率與低血壓提示有症狀 bradyarrhythmia；P 與 QRS dissociation 在此慢心率背景支持 complete AV block。",
        "links": [
          [
            "exam:0",
            "support",
            "極慢心率與低血壓提示有症狀 bradyarrhythmia"
          ],
          [
            "tests:0",
            "support",
            "P 與 QRS dissociation 在此慢心率背景支持 complete AV block"
          ]
        ]
      },
      "vasovagal syncope": {
        "summary": "鑑別重點：反覆無前兆暈厥加持續傳導異常，不能僅視為短暫迷走反應。",
        "links": [
          [
            "history:0",
            "against",
            "反覆無前兆暈厥加持續傳導異常，不能僅視為短暫迷走反應"
          ]
        ]
      },
      "sick sinus syndrome": {
        "summary": "鑑別重點：主要線索為房室解離，而非僅竇房結慢或停搏。",
        "links": [
          [
            "tests:0",
            "against",
            "主要線索為房室解離，而非僅竇房結慢或停搏"
          ]
        ]
      },
      "seizure": {
        "summary": "鑑別重點：心因性暈厥也可有短暫抽動；需目擊史，不能因暈倒直接診斷 epilepsy。",
        "links": [
          [
            "exam:0",
            "pending",
            "心因性暈厥也可有短暫抽動；需目擊史，不能因暈倒直接診斷 epilepsy"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Syncope + profound bradycardia = rhythm diagnosis first。"
  },
  "MY43": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：irregularly irregular 窄 QRS 支持 AF；極快心率合併休克與意識變化提示 hemodynamic instability。",
        "links": [
          [
            "tests:0",
            "support",
            "irregularly irregular 窄 QRS 支持 AF"
          ],
          [
            "exam:0",
            "support",
            "極快心率合併休克與意識變化提示 hemodynamic instability"
          ],
          [
            "exam:0",
            "pending",
            "需判斷 AF 是主要致因或其他休克的反應，不能只憑共時性確定因果"
          ]
        ]
      },
      "SVT": {
        "summary": "鑑別重點：不規則節律較支持 AF，而非一般規則型 SVT。",
        "links": [
          [
            "tests:0",
            "against",
            "不規則節律較支持 AF，而非一般規則型 SVT"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：sepsis 可誘發 AF，原題未提供感染評估，兩者不互斥。",
        "links": [
          [
            "exam:0",
            "pending",
            "sepsis 可誘發 AF，原題未提供感染評估，兩者不互斥"
          ]
        ]
      },
      "panic attack": {
        "summary": "鑑別重點：客觀 AF 與深度低血壓不能只歸 panic。",
        "links": [
          [
            "tests:0",
            "against",
            "客觀 AF 與深度低血壓不能只歸 panic"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Tachycardia management 先看 stability，不是先看藥名。"
  },
  "MY44": {
    "sources": [
      {
        "label": "WSES Bologna｜Adhesive SBO 診斷",
        "url": "https://doi.org/10.1186/s13017-018-0185-2"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：closed-loop 結構提供機械性阻塞證據；腸壁增強下降加持續劇痛與 guarding 提示缺血風險。",
        "links": [
          [
            "tests:0",
            "support",
            "closed-loop 結構提供機械性阻塞證據"
          ],
          [
            "tests:0",
            "support",
            "腸壁增強下降加持續劇痛與 guarding 提示缺血風險"
          ]
        ]
      },
      "simple ileus": {
        "summary": "鑑別重點：closed-loop 與低增強不符合一般單純 ileus。",
        "links": [
          [
            "tests:0",
            "against",
            "closed-loop 與低增強不符合一般單純 ileus"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：停止排氣與影像閉鎖袢，不能只用腸胃炎解釋。",
        "links": [
          [
            "history:1",
            "against",
            "停止排氣與影像閉鎖袢，不能只用腸胃炎解釋"
          ]
        ]
      },
      "constipation": {
        "summary": "鑑別重點：guarding 與低增強病灶不是單純便秘可完整解釋。",
        "links": [
          [
            "exam:1",
            "against",
            "guarding 與低增強病灶不是單純便秘可完整解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "SBO 變成 constant pain + systemic toxicity 要想到 strangulation。"
  },
  "MY45": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：左下腹痛與局部 guarding 提示局部腹內發炎；sigmoid diverticulitis 加膿瘍游離氣體支持複雜憩室炎／穿孔。",
        "links": [
          [
            "history:0",
            "support",
            "左下腹痛與局部 guarding 提示局部腹內發炎"
          ],
          [
            "tests:0",
            "support",
            "sigmoid diverticulitis 加膿瘍游離氣體支持複雜憩室炎／穿孔"
          ]
        ]
      },
      "constipation": {
        "summary": "鑑別重點：局部膿瘍與游離氣體不能只當便秘。",
        "links": [
          [
            "tests:0",
            "against",
            "局部膿瘍與游離氣體不能只當便秘"
          ]
        ]
      },
      "colitis": {
        "summary": "鑑別重點：腹痛可重疊；影像明確為憩室及其併發症，不只是泛稱 colitis。",
        "links": [
          [
            "history:0",
            "support",
            "腹痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "影像明確為憩室及其併發症，不只是泛稱 colitis"
          ]
        ]
      },
      "appendicitis": {
        "summary": "鑑別重點：病灶定位 sigmoid，而非原題支持的 appendix 發炎。",
        "links": [
          [
            "tests:0",
            "against",
            "病灶定位 sigmoid，而非原題支持的 appendix 發炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Older adult LLQ pain + sepsis can hide complicated diverticulitis。"
  },
  "MY46": {
    "sources": [
      {
        "label": "WSES 2023｜Sigmoid volvulus",
        "url": "https://doi.org/10.1186/s13017-023-00502-x"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：coffee-bean sign 提供 sigmoid volvulus 線索；whirl sign 配合嚴重腹脹及 obstipation 支持扭轉。",
        "links": [
          [
            "tests:0",
            "support",
            "coffee-bean sign 提供 sigmoid volvulus 線索"
          ],
          [
            "tests:1",
            "support",
            "whirl sign 配合嚴重腹脹及 obstipation 支持扭轉"
          ],
          [
            "exam:1",
            "pending",
            "當下無 rebound 不等於永遠沒有腸缺血"
          ]
        ]
      },
      "constipation": {
        "summary": "鑑別重點：長期便秘是背景；扭轉影像不能只用糞便滯留解釋。",
        "links": [
          [
            "history:0",
            "support",
            "長期便秘是背景"
          ],
          [
            "tests:1",
            "against",
            "扭轉影像不能只用糞便滯留解釋"
          ]
        ]
      },
      "small bowel obstruction": {
        "summary": "鑑別重點：obstipation 可重疊；本題影像定位與形態支持 sigmoid，需完整 CT 分辨小腸來源。",
        "links": [
          [
            "history:1",
            "support",
            "obstipation 可重疊"
          ],
          [
            "tests:0",
            "against",
            "本題影像定位與形態支持 sigmoid，需完整 CT 分辨小腸來源"
          ]
        ]
      },
      "toxic megacolon": {
        "summary": "鑑別重點：巨大腹脹可重疊；機械性扭轉證據較直接，未提供 severe colitis 背景。",
        "links": [
          [
            "exam:0",
            "support",
            "巨大腹脹可重疊"
          ],
          [
            "tests:1",
            "against",
            "機械性扭轉證據較直接，未提供 severe colitis 背景"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Volvulus management 取決於 bowel viability。"
  },
  "MY47": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：糖尿病與近期皮膚感染提供風險；epidural abscess 壓迫 thecal sac 直接支持脊椎硬膜外膿瘍。",
        "links": [
          [
            "history:0",
            "support",
            "糖尿病與近期皮膚感染提供風險"
          ],
          [
            "tests:0",
            "support",
            "epidural abscess 壓迫 thecal sac 直接支持脊椎硬膜外膿瘍"
          ]
        ]
      },
      "cauda equina from disc herniation": {
        "summary": "鑑別重點：尿滯留與雙腳無力可為 cauda equina 症候群；致因是膿瘍，而非原題提供的椎間盤突出。",
        "links": [
          [
            "history:1",
            "support",
            "尿滯留與雙腳無力可為 cauda equina 症候群"
          ],
          [
            "tests:0",
            "against",
            "致因是膿瘍，而非原題提供的椎間盤突出"
          ]
        ]
      },
      "lumbar strain": {
        "summary": "鑑別重點：發燒與客觀神經缺損，不宜當單純扭傷。",
        "links": [
          [
            "exam:0",
            "against",
            "發燒與客觀神經缺損，不宜當單純扭傷"
          ]
        ]
      },
      "Guillain-Barré syndrome": {
        "summary": "鑑別重點：雙側無力可重疊；已有局部壓迫病灶，不是單純周邊多發神經病。",
        "links": [
          [
            "exam:1",
            "support",
            "雙側無力可重疊"
          ],
          [
            "tests:0",
            "against",
            "已有局部壓迫病灶，不是單純周邊多發神經病"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Back pain + fever + neuro deficit is a red-flag triad, but not always all present。"
  },
  "MY48": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：抗凝暴露提供自發性出血風險；大型 retroperitoneal hematoma 加貧血與休克支持出血來源。",
        "links": [
          [
            "history:0",
            "support",
            "抗凝暴露提供自發性出血風險"
          ],
          [
            "tests:1",
            "support",
            "大型 retroperitoneal hematoma 加貧血與休克支持出血來源"
          ]
        ]
      },
      "hip fracture": {
        "summary": "鑑別重點：腹股溝痛及無力可重疊；後腹膜血腫有直接證據；未給髖部影像仍須按症狀排合併骨折。",
        "links": [
          [
            "history:2",
            "support",
            "腹股溝痛及無力可重疊"
          ],
          [
            "tests:1",
            "against",
            "後腹膜血腫有直接證據；未給髖部影像仍須按症狀排合併骨折"
          ]
        ]
      },
      "renal colic": {
        "summary": "鑑別重點：側腹痛可重疊；大型血腫與重度貧血不宜只用 renal colic 解釋。",
        "links": [
          [
            "exam:1",
            "support",
            "側腹痛可重疊"
          ],
          [
            "tests:1",
            "against",
            "大型血腫與重度貧血不宜只用 renal colic 解釋"
          ]
        ]
      },
      "DVT": {
        "summary": "鑑別重點：大腿不適可重疊；重度貧血與影像血腫不能僅歸 DVT。",
        "links": [
          [
            "history:2",
            "support",
            "大腿不適可重疊"
          ],
          [
            "tests:0",
            "against",
            "重度貧血與影像血腫不能僅歸 DVT"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Retroperitoneal bleed can be massive with little external clue。"
  },
  "MY49": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：不穩定骨盆環骨折提供出血風險；創傷後深度休克加貧血使出血需優先評估。",
        "links": [
          [
            "tests:1",
            "support",
            "不穩定骨盆環骨折提供出血風險"
          ],
          [
            "exam:0",
            "support",
            "創傷後深度休克加貧血使出血需優先評估"
          ],
          [
            "exam:2",
            "pending",
            "FAST 陰性不排除後腹膜或其他出血來源"
          ]
        ]
      },
      "isolated pelvic fracture": {
        "summary": "鑑別重點：已有顯著循環不穩，不能描述成沒有失血問題的 isolated fracture。",
        "links": [
          [
            "exam:0",
            "against",
            "已有顯著循環不穩，不能描述成沒有失血問題的 isolated fracture"
          ]
        ]
      },
      "neurogenic shock": {
        "summary": "鑑別重點：本題心搏快較符合代償，但不能只靠脈搏區分；仍需脊髓／出血評估。",
        "links": [
          [
            "exam:0",
            "pending",
            "本題心搏快較符合代償，但不能只靠脈搏區分；仍需脊髓／出血評估"
          ]
        ]
      },
      "intra-abdominal solid organ injury": {
        "summary": "鑑別重點：FAST 沒看到液體不能排除 solid-organ injury，骨盆傷也不代表唯一來源。",
        "links": [
          [
            "exam:2",
            "pending",
            "FAST 沒看到液體不能排除 solid-organ injury，骨盆傷也不代表唯一來源"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Pelvic bleeding can be retroperitoneal, FAST may be negative。"
  },
  "MY50": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：已知 ovarian cyst 提供扭轉風險；腫大卵巢及異常血流在突發單側痛背景下支持 torsion 疑慮，需婦科確認。",
        "links": [
          [
            "history:2",
            "support",
            "已知 ovarian cyst 提供扭轉風險"
          ],
          [
            "tests:1",
            "support",
            "腫大卵巢及異常血流在突發單側痛背景下支持 torsion 疑慮，需婦科確認"
          ]
        ]
      },
      "appendicitis": {
        "summary": "鑑別重點：右下腹痛可重疊；卵巢病灶較直接，但未有完整 appendix 影像不能排共存。",
        "links": [
          [
            "history:0",
            "support",
            "右下腹痛可重疊"
          ],
          [
            "tests:1",
            "against",
            "卵巢病灶較直接，但未有完整 appendix 影像不能排共存"
          ]
        ]
      },
      "ectopic pregnancy": {
        "summary": "鑑別重點：妊娠檢驗陰性較少支持異位妊娠，仍需結合時機與症狀判讀。",
        "links": [
          [
            "tests:0",
            "against",
            "妊娠檢驗陰性較少支持異位妊娠，仍需結合時機與症狀判讀"
          ]
        ]
      },
      "PID": {
        "summary": "鑑別重點：卵巢扭轉方向受支持；無 STI／分泌物／頸動痛完整資料，不能自行確立 PID。",
        "links": [
          [
            "tests:1",
            "pending",
            "卵巢扭轉方向受支持；無 STI／分泌物／頸動痛完整資料，不能自行確立 PID"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Ovarian torsion 是 clinical + imaging diagnosis，時間影響 ovarian salvage。"
  },
  "MY51": {
    "sources": [
      {
        "label": "NICE NG126｜妊娠位置與 ectopic pregnancy 診斷",
        "url": "https://www.nice.org.uk/guidance/NG126/chapter/diagnosis-of-viable-intrauterine-pregnancy-and-of-tubal-ectopic-pregnancy"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：pregnancy positive 加腹痛出血需確認妊娠位置；休克加 free fluid 使破裂性異位妊娠高度疑慮。",
        "links": [
          [
            "tests:0",
            "support",
            "pregnancy positive 加腹痛出血需確認妊娠位置"
          ],
          [
            "exam:0",
            "support",
            "休克加 free fluid 使破裂性異位妊娠高度疑慮"
          ],
          [
            "tests:1",
            "pending",
            "未見 IUP 與 free fluid 並非單獨確診，仍需婦產科影像／手術定位"
          ]
        ]
      },
      "miscarriage": {
        "summary": "鑑別重點：少量 spotting 可重疊；深度休克與腹內液體不宜只當 uncomplicated miscarriage。",
        "links": [
          [
            "history:1",
            "support",
            "少量 spotting 可重疊"
          ],
          [
            "exam:0",
            "against",
            "深度休克與腹內液體不宜只當 uncomplicated miscarriage"
          ]
        ]
      },
      "ovarian torsion": {
        "summary": "鑑別重點：劇痛近暈厥可重疊；妊娠陽性使 ectopic 必須優先釐清，但不排除妊娠合併扭轉。",
        "links": [
          [
            "history:2",
            "support",
            "劇痛近暈厥可重疊"
          ],
          [
            "tests:0",
            "pending",
            "妊娠陽性使 ectopic 必須優先釐清，但不排除妊娠合併扭轉"
          ]
        ]
      },
      "appendicitis": {
        "summary": "鑑別重點：下腹壓痛可重疊；妊娠陽性與休克液體需先找婦產出血原因，不能只當闌尾炎。",
        "links": [
          [
            "exam:1",
            "support",
            "下腹壓痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "妊娠陽性與休克液體需先找婦產出血原因，不能只當闌尾炎"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Pregnancy status is a vital sign in reproductive-age abdominal pain。"
  },
  "MY52": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：ERCP 後發生提供醫源性病變時間軸；後腹膜氣體／液體加 guarding 提示穿孔需高度評估，仍須定位與分型。",
        "links": [
          [
            "history:0",
            "support",
            "ERCP 後發生提供醫源性病變時間軸"
          ],
          [
            "tests:0",
            "support",
            "後腹膜氣體／液體加 guarding 提示穿孔需高度評估，仍須定位與分型"
          ]
        ]
      },
      "post-ERCP pancreatitis": {
        "summary": "鑑別重點：lipase 輕升可見處置後；氣體／液體與 guarding 提示不能只診斷 post-ERCP pancreatitis。",
        "links": [
          [
            "tests:1",
            "support",
            "lipase 輕升可見處置後"
          ],
          [
            "tests:0",
            "against",
            "氣體／液體與 guarding 提示不能只診斷 post-ERCP pancreatitis"
          ]
        ]
      },
      "cholangitis": {
        "summary": "鑑別重點：發燒可重疊；後腹膜氣體病灶不能只用膽管炎解釋。",
        "links": [
          [
            "exam:0",
            "support",
            "發燒可重疊"
          ],
          [
            "tests:0",
            "against",
            "後腹膜氣體病灶不能只用膽管炎解釋"
          ]
        ]
      },
      "ileus": {
        "summary": "鑑別重點：guarding 與後腹膜異常不宜當單純術後 ileus。",
        "links": [
          [
            "exam:1",
            "against",
            "guarding 與後腹膜異常不宜當單純術後 ileus"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Procedure complication requires timeline-based reasoning。"
  },
  "MY53": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：有人工關節使診斷框架為 prosthetic joint；關節液高 WBC 且培養陽性配合發燒局部症狀支持 PJI，仍依檢體與正式條件判讀。",
        "links": [
          [
            "history:0",
            "support",
            "有人工關節使診斷框架為 prosthetic joint"
          ],
          [
            "tests:1",
            "support",
            "關節液高 WBC 且培養陽性配合發燒局部症狀支持 PJI，仍依檢體與正式條件判讀"
          ]
        ]
      },
      "gout": {
        "summary": "鑑別重點：急性紅腫痛可重疊；培養支持感染，晶體病仍可共存，不能只因痛型分辨。",
        "links": [
          [
            "exam:1",
            "support",
            "急性紅腫痛可重疊"
          ],
          [
            "tests:1",
            "pending",
            "培養支持感染，晶體病仍可共存，不能只因痛型分辨"
          ]
        ]
      },
      "septic arthritis of native joint": {
        "summary": "鑑別重點：感染部位有植入物，因此不是 native joint 的分類。",
        "links": [
          [
            "history:0",
            "against",
            "感染部位有植入物，因此不是 native joint 的分類"
          ]
        ]
      },
      "DVT": {
        "summary": "鑑別重點：腫痛可重疊；關節液感染證據不能由單純 DVT 解釋。",
        "links": [
          [
            "exam:1",
            "support",
            "腫痛可重疊"
          ],
          [
            "tests:1",
            "against",
            "關節液感染證據不能由單純 DVT 解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Prosthetic joint infection requires hardware-aware management。"
  },
  "MY54": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：長期重症提供 acalculous cholecystitis 風險；膽囊壁厚與周圍液體、無結石配合 RUQ 痛提示此方向。",
        "links": [
          [
            "history:0",
            "support",
            "長期重症提供 acalculous cholecystitis 風險"
          ],
          [
            "tests:1",
            "support",
            "膽囊壁厚與周圍液體、無結石配合 RUQ 痛提示此方向"
          ],
          [
            "tests:1",
            "pending",
            "重症也可因水腫等出現壁厚，不能憑超音波單項確診"
          ]
        ]
      },
      "cholangitis": {
        "summary": "鑑別重點：膽汁鬱積可重疊；目前膽囊局部徵象較直接，仍需膽管與感染來源評估。",
        "links": [
          [
            "tests:0",
            "support",
            "膽汁鬱積可重疊"
          ],
          [
            "tests:1",
            "pending",
            "目前膽囊局部徵象較直接，仍需膽管與感染來源評估"
          ]
        ]
      },
      "hepatitis": {
        "summary": "鑑別重點：只有 mild cholestasis 不足以指定肝炎，需看肝酵素模式與病原。",
        "links": [
          [
            "tests:0",
            "pending",
            "只有 mild cholestasis 不足以指定肝炎，需看肝酵素模式與病原"
          ]
        ]
      },
      "line infection": {
        "summary": "鑑別重點：重症住院應檢視實際管路與培養，但 mechanical ventilation 本身不能證明 catheter-related bloodstream infection。；膽囊病灶有支持，但來源未必唯一，需培養及管路評估",
        "links": [
          [
            "history:0",
            "pending",
            "重症住院應檢視實際管路與培養，但 mechanical ventilation 本身不能證明 catheter-related bloodstream infection。"
          ],
          [
            "tests:1",
            "pending",
            "膽囊病灶有支持，但來源未必唯一，需培養及管路評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Acalculous cholecystitis is a classic critically ill patient trap。"
  },
  "MY55": {
    "sources": [
      {
        "label": "NICE NG39｜Major trauma 評估",
        "url": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：左側撞擊使脾傷需考慮；Hb 下降結合休克及 FAST 液體支持腹內出血。",
        "links": [
          [
            "history:0",
            "support",
            "左側撞擊使脾傷需考慮"
          ],
          [
            "tests:1",
            "support",
            "Hb 下降結合休克及 FAST 液體支持腹內出血"
          ],
          [
            "tests:0",
            "pending",
            "FAST 不能單獨定位脾傷，且原題間隔不清，不能確立 delayed rupture 分型"
          ]
        ]
      },
      "renal injury": {
        "summary": "鑑別重點：左側創傷可傷腎；液體未直接定位器官，需完整創傷評估，不應武斷排除。",
        "links": [
          [
            "history:0",
            "support",
            "左側創傷可傷腎"
          ],
          [
            "tests:0",
            "pending",
            "液體未直接定位器官，需完整創傷評估，不應武斷排除"
          ]
        ]
      },
      "gastritis": {
        "summary": "鑑別重點：休克與 Hb 下降、FAST 液體不能只用 gastritis 解釋。",
        "links": [
          [
            "exam:0",
            "against",
            "休克與 Hb 下降、FAST 液體不能只用 gastritis 解釋"
          ]
        ]
      },
      "rib fracture pain": {
        "summary": "鑑別重點：肩部疼痛可與胸壁傷重疊；貧血進展及腹內液體超出單純肋骨痛。",
        "links": [
          [
            "history:1",
            "support",
            "肩部疼痛可與胸壁傷重疊"
          ],
          [
            "tests:1",
            "against",
            "貧血進展及腹內液體超出單純肋骨痛"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Trauma patients can deteriorate after an initially benign exam。"
  },
  "MY56": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：幻聽與被害妄想支持 first-episode psychosis 症候群；一個月功能下降提供病程，但不能直接定為 schizophrenia。",
        "links": [
          [
            "history:1",
            "support",
            "幻聽與被害妄想支持 first-episode psychosis 症候群"
          ],
          [
            "history:0",
            "support",
            "一個月功能下降提供病程，但不能直接定為 schizophrenia"
          ],
          [
            "history:2",
            "pending",
            "cannabis 與症狀的時間關聯仍須釐清"
          ]
        ]
      },
      "bipolar mania": {
        "summary": "鑑別重點：psychosis 可伴 mania；需獨立 mood episode 與睡眠需求資料，原題不足以區分。",
        "links": [
          [
            "history:1",
            "support",
            "psychosis 可伴 mania"
          ],
          [
            "history:0",
            "pending",
            "需獨立 mood episode 與睡眠需求資料，原題不足以區分"
          ]
        ]
      },
      "substance-induced psychosis": {
        "summary": "鑑別重點：有 cannabis 暴露；曾使用不等於致因，需時間軸、劑量與停止後病程。",
        "links": [
          [
            "history:2",
            "support",
            "有 cannabis 暴露"
          ],
          [
            "history:2",
            "pending",
            "曾使用不等於致因，需時間軸、劑量與停止後病程"
          ]
        ]
      },
      "delirium": {
        "summary": "鑑別重點：目前無明顯代謝／delirium 原因，但仍需確認 attention、急性波動與完整病史。",
        "links": [
          [
            "tests:0",
            "against",
            "目前無明顯代謝／delirium 原因，但仍需確認 attention、急性波動與完整病史"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "First episode psychosis needs both psychiatric and medical screening。"
  },
  "MY57": {
    "sources": [
      {
        "label": "NICE CG192｜產前產後心理健康評估",
        "url": "https://www.nice.org.uk/guidance/cg192/chapter/Recommendations"
      },
      {
        "label": "NICE NG225｜Self-harm：心理社會評估與安全需求",
        "url": "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：持續兩週以上情緒與生理功能變化支持產後憂鬱方向；侵入想法令本人害怕且不想實踐，與 insight 尚存相符。",
        "links": [
          [
            "history:3",
            "support",
            "持續兩週以上情緒與生理功能變化支持產後憂鬱方向"
          ],
          [
            "history:0",
            "support",
            "侵入想法令本人害怕且不想實踐，與 insight 尚存相符"
          ],
          [
            "history:2",
            "pending",
            "沒有 active plan 不等於沒有安全需求，仍需完整心理社會評估"
          ]
        ]
      },
      "postpartum psychosis": {
        "summary": "鑑別重點：未見妄想幻聽且 insight 保留，較不支持 postpartum psychosis；仍需持續評估。",
        "links": [
          [
            "history:1",
            "against",
            "未見妄想幻聽且 insight 保留，較不支持 postpartum psychosis；仍需持續評估"
          ]
        ]
      },
      "OCD": {
        "summary": "鑑別重點：ego-dystonic 侵入想法可見 OCD；可能共存，須確認 obsession／compulsion 與 mood course，不需二擇一。",
        "links": [
          [
            "history:0",
            "support",
            "ego-dystonic 侵入想法可見 OCD"
          ],
          [
            "history:3",
            "pending",
            "可能共存，須確認 obsession／compulsion 與 mood course，不需二擇一"
          ]
        ]
      },
      "baby blues": {
        "summary": "鑑別重點：超過兩週且功能、睡眠食慾受影響，不能只當短暫 blues。",
        "links": [
          [
            "history:3",
            "against",
            "超過兩週且功能、睡眠食慾受影響，不能只當短暫 blues"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Content scary ≠ intent; insight and ego-dystonicity matter。"
  },
  "MY58": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：大量飲酒後三天停酒提供 severe withdrawal 時間背景；定向混亂與自律神經活化支持戒斷性 delirium 疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "大量飲酒後三天停酒提供 severe withdrawal 時間背景"
          ],
          [
            "exam:1",
            "support",
            "定向混亂與自律神經活化支持戒斷性 delirium 疑慮"
          ],
          [
            "exam:1",
            "pending",
            "仍需確認 attention／awareness 與其他急性病因，不能只由幻覺定 DT"
          ]
        ]
      },
      "delirium due to sepsis": {
        "summary": "鑑別重點：未見明顯感染來源不等於已排除 sepsis，發燒與 delirium 仍須生理評估。",
        "links": [
          [
            "tests:1",
            "pending",
            "未見明顯感染來源不等於已排除 sepsis，發燒與 delirium 仍須生理評估"
          ]
        ]
      },
      "schizophrenia": {
        "summary": "鑑別重點：急性定向混亂、自律神經活化與停酒時間軸，較不符單純原發 schizophrenia。",
        "links": [
          [
            "exam:1",
            "against",
            "急性定向混亂、自律神經活化與停酒時間軸，較不符單純原發 schizophrenia"
          ]
        ]
      },
      "serotonin syndrome": {
        "summary": "鑑別重點：出汗顫抖可重疊；原題有停酒背景，未提供 serotonergic 暴露與 clonus。",
        "links": [
          [
            "exam:2",
            "support",
            "出汗顫抖可重疊"
          ],
          [
            "history:0",
            "pending",
            "原題有停酒背景，未提供 serotonergic 暴露與 clonus"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Timeline after alcohol cessation is the key。"
  },
  "MY59": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：顯著呼吸抑制與意識下降符合 opioid toxidrome；pinpoint pupils 加可能暴露支持 opioid toxicity 疑慮。",
        "links": [
          [
            "exam:0",
            "support",
            "顯著呼吸抑制與意識下降符合 opioid toxidrome"
          ],
          [
            "exam:1",
            "support",
            "pinpoint pupils 加可能暴露支持 opioid toxicity 疑慮"
          ]
        ]
      },
      "benzodiazepine intoxication": {
        "summary": "鑑別重點：意識下降可重疊；極小瞳孔配合呼吸抑制較支持 opioid，但共服可能，不能二擇一。",
        "links": [
          [
            "exam:2",
            "support",
            "意識下降可重疊"
          ],
          [
            "exam:1",
            "pending",
            "極小瞳孔配合呼吸抑制較支持 opioid，但共服可能，不能二擇一"
          ]
        ]
      },
      "stroke": {
        "summary": "鑑別重點：pinpoint pupils 也需考慮腦幹病變；若處理後神經狀態未恢復需再評估。",
        "links": [
          [
            "exam:1",
            "pending",
            "pinpoint pupils 也需考慮腦幹病變；若處理後神經狀態未恢復需再評估"
          ]
        ]
      },
      "hypoglycemia": {
        "summary": "鑑別重點：本題 glucose 正常，不支持測量當下低血糖。",
        "links": [
          [
            "tests:0",
            "against",
            "本題 glucose 正常，不支持測量當下低血糖"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Naloxone goal is ventilation, not necessarily full arousal。"
  },
  "MY60": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：停用 opioid 的時間提供 withdrawal 背景；出汗 piloerection 與瞳孔擴大支持戒斷型態。",
        "links": [
          [
            "history:0",
            "support",
            "停用 opioid 的時間提供 withdrawal 背景"
          ],
          [
            "exam:1",
            "support",
            "出汗 piloerection 與瞳孔擴大支持戒斷型態"
          ]
        ]
      },
      "panic attack": {
        "summary": "鑑別重點：客觀 piloerection 與戒斷時間軸較不符只有 panic。",
        "links": [
          [
            "exam:1",
            "against",
            "客觀 piloerection 與戒斷時間軸較不符只有 panic"
          ]
        ]
      },
      "influenza": {
        "summary": "鑑別重點：腸胃及不適症狀可重疊；mydriasis 與停藥史提示戒斷，但仍依症狀排感染。",
        "links": [
          [
            "history:1",
            "support",
            "腸胃及不適症狀可重疊"
          ],
          [
            "exam:0",
            "pending",
            "mydriasis 與停藥史提示戒斷，但仍依症狀排感染"
          ]
        ]
      },
      "alcohol withdrawal": {
        "summary": "鑑別重點：已有 opioid 停藥時間，仍需完整飲酒史及神經肌肉／意識評估區分 alcohol withdrawal。",
        "links": [
          [
            "history:0",
            "pending",
            "已有 opioid 停藥時間，仍需完整飲酒史及神經肌肉／意識評估區分 alcohol withdrawal"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Withdrawal is miserable but usually not the same physiologic danger as severe alcohol withdrawal。"
  },
  "MY61": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：metoclopramide 後數小時出現符合急性藥物反應；持續頸部與眼肌收縮且清醒支持 acute dystonia。",
        "links": [
          [
            "history:0",
            "support",
            "metoclopramide 後數小時出現符合急性藥物反應"
          ],
          [
            "exam:0",
            "support",
            "持續頸部與眼肌收縮且清醒支持 acute dystonia"
          ]
        ]
      },
      "seizure": {
        "summary": "鑑別重點：全程清醒不能排除所有 focal seizure，但藥物時間軸與持續 dystonic posture 更受支持。",
        "links": [
          [
            "history:1",
            "pending",
            "全程清醒不能排除所有 focal seizure，但藥物時間軸與持續 dystonic posture 更受支持"
          ]
        ]
      },
      "tetanus": {
        "summary": "鑑別重點：短時間用藥後發作較支持副作用，未提供破傷風傷口、免疫與典型痙攣病程。",
        "links": [
          [
            "history:0",
            "against",
            "短時間用藥後發作較支持副作用，未提供破傷風傷口、免疫與典型痙攣病程"
          ]
        ]
      },
      "NMS": {
        "summary": "鑑別重點：生命徵象穩定且局部持續收縮，沒有典型高熱全身 rigidity 資料，較少支持 NMS。",
        "links": [
          [
            "exam:1",
            "against",
            "生命徵象穩定且局部持續收縮，沒有典型高熱全身 rigidity 資料，較少支持 NMS"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Acute dystonia can look dramatic but consciousness is preserved。"
  },
  "MY62": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：多年 dopamine-blocking 暴露提供遲發性風險；逐漸出現口頰舌 choreiform 動作支持 tardive dyskinesia。",
        "links": [
          [
            "history:0",
            "support",
            "多年 dopamine-blocking 暴露提供遲發性風險"
          ],
          [
            "exam:0",
            "support",
            "逐漸出現口頰舌 choreiform 動作支持 tardive dyskinesia"
          ]
        ]
      },
      "acute dystonia": {
        "summary": "鑑別重點：數月進展而非新藥後短時間出現，動作型態也較偏 choreiform。",
        "links": [
          [
            "history:1",
            "against",
            "數月進展而非新藥後短時間出現，動作型態也較偏 choreiform"
          ]
        ]
      },
      "Parkinson disease": {
        "summary": "鑑別重點：無典型 resting tremor 不能單獨排除 Parkinson，但口舌舞蹈樣動作更支持 TD。",
        "links": [
          [
            "exam:1",
            "against",
            "無典型 resting tremor 不能單獨排除 Parkinson，但口舌舞蹈樣動作更支持 TD"
          ]
        ]
      },
      "akathisia": {
        "summary": "鑑別重點：不自主口舌動作不同於主觀內在不安及為緩解不適而踱步。",
        "links": [
          [
            "exam:0",
            "against",
            "不自主口舌動作不同於主觀內在不安及為緩解不適而踱步"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "EPS type matters because management differs。"
  },
  "MY63": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：反覆暴食與催吐提供 eating-disorder 線索；低鉀與 alkalosis 配合牙蝕／Russell sign 支持排出行為後果。",
        "links": [
          [
            "history:0",
            "support",
            "反覆暴食與催吐提供 eating-disorder 線索"
          ],
          [
            "tests:0",
            "support",
            "低鉀與 alkalosis 配合牙蝕／Russell sign 支持排出行為後果"
          ],
          [
            "history:0",
            "pending",
            "正式 bulimia 仍需頻率、持續時間與非 anorexia 期間等完整條件"
          ]
        ]
      },
      "panic attack": {
        "summary": "鑑別重點：低鉀與代謝性鹼中毒及排出行為，不宜只當 panic。",
        "links": [
          [
            "tests:0",
            "against",
            "低鉀與代謝性鹼中毒及排出行為，不宜只當 panic"
          ]
        ]
      },
      "hyperthyroidism": {
        "summary": "鑑別重點：暴食後補償行為提供更直接病史；仍可依症狀查 thyroid。",
        "links": [
          [
            "history:0",
            "against",
            "暴食後補償行為提供更直接病史；仍可依症狀查 thyroid"
          ]
        ]
      },
      "SVT": {
        "summary": "鑑別重點：QT prolongation／ectopy 不等於 SVT；須由實際 rhythm strip 區分。；QT prolongation／ectopy 不等於 SVT；須由實際 rhythm strip 區分。",
        "links": [
          [
            "tests:1",
            "pending",
            "QT prolongation／ectopy 不等於 SVT；須由實際 rhythm strip 區分。"
          ],
          [
            "tests:1",
            "pending",
            "QT prolongation／ectopy 不等於 SVT；須由實際 rhythm strip 區分。"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Eating disorders can present through medical complications。"
  },
  "MY64": {
    "sources": [
      {
        "label": "NICE NG222｜Depression 評估",
        "url": "https://www.nice.org.uk/guidance/ng222/chapter/Recommendations"
      },
      {
        "label": "NICE NG225｜Self-harm：心理社會評估與安全需求",
        "url": "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：超過一個月低落無望支持憂鬱症候群評估；準備行為與可近危險物品表示需即時安全照護。",
        "links": [
          [
            "history:3",
            "support",
            "超過一個月低落無望支持憂鬱症候群評估"
          ],
          [
            "history:1",
            "support",
            "準備行為與可近危險物品表示需即時安全照護"
          ],
          [
            "history:0",
            "pending",
            "起初否認不能結束評估，也不能以單一量表或風險分級預測結果"
          ]
        ]
      },
      "adjustment disorder only": {
        "summary": "鑑別重點：壓力相關不排除重鬱，需完整症狀及功能，不能只貼適應障礙標籤。",
        "links": [
          [
            "history:3",
            "pending",
            "壓力相關不排除重鬱，需完整症狀及功能，不能只貼適應障礙標籤"
          ]
        ]
      },
      "GAD": {
        "summary": "鑑別重點：以 depressed／hopeless 為主且有具體安全疑慮，不能只用擔憂概括。",
        "links": [
          [
            "exam:0",
            "against",
            "以 depressed／hopeless 為主且有具體安全疑慮，不能只用擔憂概括"
          ]
        ]
      },
      "normal stress response": {
        "summary": "鑑別重點：準備行為與死亡想法不能淡化為一般正常壓力反應。",
        "links": [
          [
            "history:1",
            "against",
            "準備行為與死亡想法不能淡化為一般正常壓力反應"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Suicide risk often requires asking beyond the first denial。"
  },
  "MY65": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：創傷後三個月提供持續時間背景；事故惡夢、迴避與 hypervigilance 支持 PTSD 方向，仍需完整功能評估。",
        "links": [
          [
            "history:0",
            "support",
            "創傷後三個月提供持續時間背景"
          ],
          [
            "history:1",
            "support",
            "事故惡夢、迴避與 hypervigilance 支持 PTSD 方向，仍需完整功能評估"
          ]
        ]
      },
      "panic disorder": {
        "summary": "鑑別重點：創傷特定惡夢與迴避不只是反覆非預期 panic。",
        "links": [
          [
            "history:1",
            "against",
            "創傷特定惡夢與迴避不只是反覆非預期 panic"
          ]
        ]
      },
      "GAD": {
        "summary": "鑑別重點：症狀圍繞事故與再經驗，比一般多領域擔憂有更特定脈絡。",
        "links": [
          [
            "history:2",
            "against",
            "症狀圍繞事故與再經驗，比一般多領域擔憂有更特定脈絡"
          ]
        ]
      },
      "acute stress disorder": {
        "summary": "鑑別重點：三個月持續症狀超過 acute stress disorder 的時間範圍。",
        "links": [
          [
            "history:0",
            "against",
            "三個月持續症狀超過 acute stress disorder 的時間範圍"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Duration >1 month helps separate PTSD from acute stress disorder。"
  },
  "MY66": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：反覆清晰視幻覺提供 DLB 線索；parkinsonism 配合認知波動及 REM sleep 行為提示 DLB 方向。",
        "links": [
          [
            "history:1",
            "support",
            "反覆清晰視幻覺提供 DLB 線索"
          ],
          [
            "exam:1",
            "support",
            "parkinsonism 配合認知波動及 REM sleep 行為提示 DLB 方向"
          ],
          [
            "tests:0",
            "pending",
            "未見急性代謝誘因不等於完成所有排除，仍需完整長期認知病程"
          ]
        ]
      },
      "Alzheimer disease": {
        "summary": "鑑別重點：視空間、幻覺與 parkinsonism 組合較支持 DLB，但 mixed pathology 可共存。",
        "links": [
          [
            "exam:0",
            "pending",
            "視空間、幻覺與 parkinsonism 組合較支持 DLB，但 mixed pathology 可共存"
          ]
        ]
      },
      "delirium": {
        "summary": "鑑別重點：認知波動可重疊；需比較長期模式與急性惡化，不能只靠正常代謝檢驗排 delirium。",
        "links": [
          [
            "history:0",
            "support",
            "認知波動可重疊"
          ],
          [
            "tests:0",
            "pending",
            "需比較長期模式與急性惡化，不能只靠正常代謝檢驗排 delirium"
          ]
        ]
      },
      "late-onset psychosis": {
        "summary": "鑑別重點：神經退化型運動與認知表現不能只用晚發原發 psychosis 解釋。",
        "links": [
          [
            "exam:1",
            "against",
            "神經退化型運動與認知表現不能只用晚發原發 psychosis 解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "DLB clue cluster = visual hallucination + fluctuation + parkinsonism。"
  },
  "MY67": {
    "sources": [
      {
        "label": "NICE NG108｜決策能力評估框架（非台灣法律依據）",
        "url": "https://www.nice.org.uk/guidance/ng108/chapter/recommendations"
      },
      {
        "label": "NICE CG103｜Delirium 評估與鑑別",
        "url": "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：理解片段且無法連結自身風險，需正式特定決策能力評估；reasoning incoherent 提示需釐清權衡能力。",
        "links": [
          [
            "history:0",
            "support",
            "理解片段且無法連結自身風險，需正式特定決策能力評估"
          ],
          [
            "history:2",
            "support",
            "reasoning incoherent 提示需釐清權衡能力"
          ],
          [
            "tests:0",
            "pending",
            "先治療 delirium、改善溝通支持，再評估；不能由病名自動判無能力"
          ]
        ]
      },
      "competent refusal": {
        "summary": "鑑別重點：仍需理解、體認、權衡及表達的完整評估；拒絕可能有效，不能只由不同意醫療建議判定。",
        "links": [
          [
            "history:0",
            "pending",
            "仍需理解、體認、權衡及表達的完整評估；拒絕可能有效，不能只由不同意醫療建議判定"
          ]
        ]
      },
      "delirium": {
        "summary": "鑑別重點：已描述感染相關 delirium，可為能力波動的原因；delirium 與能力受影響可共存，非互斥選項。",
        "links": [
          [
            "tests:0",
            "support",
            "已描述感染相關 delirium，可為能力波動的原因"
          ],
          [
            "tests:0",
            "pending",
            "delirium 與能力受影響可共存，非互斥選項"
          ]
        ]
      },
      "dementia": {
        "summary": "鑑別重點：注意力差不能單獨確診 dementia，需基線、長期功能與可逆原因處理後重評。",
        "links": [
          [
            "exam:0",
            "pending",
            "注意力差不能單獨確診 dementia，需基線、長期功能與可逆原因處理後重評"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Capacity is decision-specific and time-specific。"
  },
  "MY68": {
    "sources": [
      {
        "label": "ESC 2025｜Myocarditis／Pericarditis 診斷框架",
        "url": "https://academic.oup.com/eurheartj/article/46/40/3952/8234483"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：troponin 上升表示心肌傷害；LV systolic dysfunction 加 URI 後胸痛心悸支持 myocarditis 疑慮。",
        "links": [
          [
            "tests:1",
            "support",
            "troponin 上升表示心肌傷害"
          ],
          [
            "tests:2",
            "support",
            "LV systolic dysfunction 加 URI 後胸痛心悸支持 myocarditis 疑慮"
          ],
          [
            "tests:0",
            "pending",
            "ST-T 變化不專一；本題未提供 CMR／EMB 或完整冠心評估，不能稱病因確診"
          ]
        ]
      },
      "asthma": {
        "summary": "鑑別重點：喘可重疊；單純 asthma 不能解釋 LV 功能下降與心肌傷害。",
        "links": [
          [
            "exam:2",
            "support",
            "喘可重疊"
          ],
          [
            "tests:2",
            "against",
            "單純 asthma 不能解釋 LV 功能下降與心肌傷害"
          ]
        ]
      },
      "anxiety": {
        "summary": "鑑別重點：客觀心肌傷害不宜只歸 anxiety。",
        "links": [
          [
            "tests:1",
            "against",
            "客觀心肌傷害不宜只歸 anxiety"
          ]
        ]
      },
      "pneumonia": {
        "summary": "鑑別重點：URI 背景可重疊；心肌功能異常不能只以肺炎涵蓋；感染也可能同時存在。",
        "links": [
          [
            "history:0",
            "support",
            "URI 背景可重疊"
          ],
          [
            "tests:2",
            "against",
            "心肌功能異常不能只以肺炎涵蓋；感染也可能同時存在"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Post-viral exercise intolerance + tachycardia should trigger myocarditis thinking。"
  },
  "MY69": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：hematuria、RBC casts 與 proteinuria 支持 nephritic process；低 complement 加鏈球菌後時間軸支持 postinfectious GN 方向。",
        "links": [
          [
            "tests:0",
            "support",
            "hematuria、RBC casts 與 proteinuria 支持 nephritic process"
          ],
          [
            "tests:1",
            "support",
            "低 complement 加鏈球菌後時間軸支持 postinfectious GN 方向"
          ],
          [
            "history:0",
            "pending",
            "仍需確立先前感染證據並追蹤 complement／腎功能以排其他 GN"
          ]
        ]
      },
      "nephrotic syndrome": {
        "summary": "鑑別重點：水腫可重疊；血尿與 RBC casts 加高血壓更支持 nephritic pattern，非典型單純 nephrotic。",
        "links": [
          [
            "exam:1",
            "support",
            "水腫可重疊"
          ],
          [
            "tests:0",
            "against",
            "血尿與 RBC casts 加高血壓更支持 nephritic pattern，非典型單純 nephrotic"
          ]
        ]
      },
      "UTI": {
        "summary": "鑑別重點：RBC casts 指向腎小球，單純 lower UTI 不足以解釋。",
        "links": [
          [
            "tests:0",
            "against",
            "RBC casts 指向腎小球，單純 lower UTI 不足以解釋"
          ]
        ]
      },
      "IgA vasculitis": {
        "summary": "鑑別重點：腎炎可重疊；低 complement 與感染時間軸較支持 postinfectious；原題未給典型 palpable purpura。",
        "links": [
          [
            "tests:0",
            "support",
            "腎炎可重疊"
          ],
          [
            "tests:1",
            "pending",
            "低 complement 與感染時間軸較支持 postinfectious；原題未給典型 palpable purpura"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "PSGN can present with hypertension and cola-colored urine。"
  },
  "MY70": {
    "sources": [
      {
        "label": "Perth Children’s Hospital｜HUS",
        "url": "https://pch.health.wa.gov.au/for-health-professionals/emergency-department-guidelines/haemolytic-uraemic-syndrome"
      },
      {
        "label": "ISTH｜TTP guidelines",
        "url": "https://www.isth.org/page/ttpguidelines"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：MAHA 與 thrombocytopenia 支持 TMA；AKI 加前驅血便使 HUS 方向受支持。",
        "links": [
          [
            "tests:0",
            "support",
            "MAHA 與 thrombocytopenia 支持 TMA"
          ],
          [
            "tests:1",
            "support",
            "AKI 加前驅血便使 HUS 方向受支持"
          ],
          [
            "history:0",
            "pending",
            "血便不等於已證實 STEC，仍需適用檢測與其他 TMA 鑑別"
          ]
        ]
      },
      "dehydration": {
        "summary": "鑑別重點：少尿可受缺水影響；溶血與血小板低不能由單純脫水解釋。",
        "links": [
          [
            "history:1",
            "support",
            "少尿可受缺水影響"
          ],
          [
            "tests:0",
            "against",
            "溶血與血小板低不能由單純脫水解釋"
          ]
        ]
      },
      "ITP": {
        "summary": "鑑別重點：合併 MAHA 與 AKI，不符合典型孤立 ITP。",
        "links": [
          [
            "tests:0",
            "against",
            "合併 MAHA 與 AKI，不符合典型孤立 ITP"
          ]
        ]
      },
      "TTP": {
        "summary": "鑑別重點：TMA 表現可重疊；腎傷及腹瀉背景支持 HUS，但仍需 ADAMTS13 等區分，不可只由年齡定論。",
        "links": [
          [
            "tests:0",
            "support",
            "TMA 表現可重疊"
          ],
          [
            "tests:1",
            "pending",
            "腎傷及腹瀉背景支持 HUS，但仍需 ADAMTS13 等區分，不可只由年齡定論"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Diarrhea + MAHA + thrombocytopenia + AKI = HUS pattern。"
  },
  "MY71": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：急性膽汁性嘔吐提示腸阻塞需優先評估；相符 malrotation／volvulus 影像支持中腸扭轉。",
        "links": [
          [
            "history:0",
            "support",
            "急性膽汁性嘔吐提示腸阻塞需優先評估"
          ],
          [
            "tests:0",
            "support",
            "相符 malrotation／volvulus 影像支持中腸扭轉"
          ]
        ]
      },
      "pyloric stenosis": {
        "summary": "鑑別重點：典型幽門狹窄為非膽汁性嘔吐，綠色膽汁吐需先找遠端阻塞。",
        "links": [
          [
            "history:0",
            "against",
            "典型幽門狹窄為非膽汁性嘔吐，綠色膽汁吐需先找遠端阻塞"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：腹脹壓痛與灌流差加扭轉影像，不宜只當腸胃炎。",
        "links": [
          [
            "exam:1",
            "against",
            "腹脹壓痛與灌流差加扭轉影像，不宜只當腸胃炎"
          ]
        ]
      },
      "NEC": {
        "summary": "鑑別重點：腹脹與全身不穩可重疊；目前影像較支持扭轉，原題未給 pneumatosis／早產 feeding 病程。",
        "links": [
          [
            "exam:1",
            "support",
            "腹脹與全身不穩可重疊"
          ],
          [
            "tests:0",
            "pending",
            "目前影像較支持扭轉，原題未給 pneumatosis／早產 feeding 病程"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Bilious vomiting in a neonate is surgical until proven otherwise。"
  },
  "MY72": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：早產與進食背景提供 NEC 風險；pneumatosis 配合血便、腹脹及全身不穩強烈支持 NEC，仍依完整分期評估。",
        "links": [
          [
            "history:0",
            "support",
            "早產與進食背景提供 NEC 風險"
          ],
          [
            "tests:0",
            "support",
            "pneumatosis 配合血便、腹脹及全身不穩強烈支持 NEC，仍依完整分期評估"
          ]
        ]
      },
      "milk protein allergy": {
        "summary": "鑑別重點：血便可重疊；腸壁積氣加全身惡化，不宜只歸食物蛋白過敏。",
        "links": [
          [
            "history:2",
            "support",
            "血便可重疊"
          ],
          [
            "tests:0",
            "against",
            "腸壁積氣加全身惡化，不宜只歸食物蛋白過敏"
          ]
        ]
      },
      "sepsis": {
        "summary": "鑑別重點：感染性全身變化可共存；腸壁積氣指向腸道病變，不能只以未定來源 sepsis 涵蓋。",
        "links": [
          [
            "exam:0",
            "support",
            "感染性全身變化可共存"
          ],
          [
            "tests:0",
            "against",
            "腸壁積氣指向腸道病變，不能只以未定來源 sepsis 涵蓋"
          ]
        ]
      },
      "intestinal obstruction": {
        "summary": "鑑別重點：腹脹可重疊；pneumatosis 與早產背景支持 NEC，但需影像排機械性原因與併發症。",
        "links": [
          [
            "exam:1",
            "support",
            "腹脹可重疊"
          ],
          [
            "tests:0",
            "pending",
            "pneumatosis 與早產背景支持 NEC，但需影像排機械性原因與併發症"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Prematurity + feeding intolerance + pneumatosis = NEC。"
  },
  "MY73": {
    "sources": [
      {
        "label": "NICE NG240｜Meningitis 與 meningococcal disease",
        "url": "https://www.nice.org.uk/guidance/ng240/chapter/recommendations"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：快速增加的不退色紫斑合併高燒是侵襲性感染警訊；休克與 coagulopathy 使 meningococcemia 高度可疑。",
        "links": [
          [
            "history:0",
            "support",
            "快速增加的不退色紫斑合併高燒是侵襲性感染警訊"
          ],
          [
            "exam:0",
            "support",
            "休克與 coagulopathy 使 meningococcemia 高度可疑"
          ],
          [
            "tests:1",
            "pending",
            "仍需病原證據及動態凝血評估，不能只由皮疹確診菌種或嚴格 shock 分型"
          ]
        ]
      },
      "ITP": {
        "summary": "鑑別重點：高燒休克與凝血異常不符精神佳的典型 isolated ITP。",
        "links": [
          [
            "exam:0",
            "against",
            "高燒休克與凝血異常不符精神佳的典型 isolated ITP"
          ]
        ]
      },
      "viral exanthem": {
        "summary": "鑑別重點：灌流明顯異常加紫斑，不宜只當良性 viral exanthem。",
        "links": [
          [
            "exam:2",
            "against",
            "灌流明顯異常加紫斑，不宜只當良性 viral exanthem"
          ]
        ]
      },
      "IgA vasculitis": {
        "summary": "鑑別重點：深度休克與高熱不符一般 IgA vasculitis 的完整解釋。",
        "links": [
          [
            "exam:0",
            "against",
            "深度休克與高熱不符一般 IgA vasculitis 的完整解釋"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Fever + rapidly progressive non-blanching rash = emergency。"
  },
  "MY74": {
    "sources": [
      {
        "label": "RCH｜Foreign body ingestion",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/Foreign_body_ingestion/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：吞嚥困難與 drooling 提示食道異物；食道 double-ring sign 支持 button battery，而非單純 coin。",
        "links": [
          [
            "history:1",
            "support",
            "吞嚥困難與 drooling 提示食道異物"
          ],
          [
            "tests:0",
            "support",
            "食道 double-ring sign 支持 button battery，而非單純 coin"
          ]
        ]
      },
      "coin ingestion": {
        "summary": "鑑別重點：double-ring／halo 是電池的重要影像線索，不宜只當硬幣。",
        "links": [
          [
            "tests:0",
            "against",
            "double-ring／halo 是電池的重要影像線索，不宜只當硬幣"
          ]
        ]
      },
      "foreign body aspiration": {
        "summary": "鑑別重點：影像定位在食道，需區分與氣道異物；兩者照護風險不同。",
        "links": [
          [
            "tests:0",
            "against",
            "影像定位在食道，需區分與氣道異物；兩者照護風險不同"
          ]
        ]
      },
      "caustic ingestion": {
        "summary": "鑑別重點：口腔無 burn 不排除食道損傷；電池本身可造成局部鹼性傷害，不代表沒有 caustic injury。",
        "links": [
          [
            "exam:1",
            "pending",
            "口腔無 burn 不排除食道損傷；電池本身可造成局部鹼性傷害，不代表沒有 caustic injury"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Esophageal button battery is time-critical even before severe symptoms。"
  },
  "MY75": {
    "sources": [
      {
        "label": "RCH｜Iron poisoning",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/iron_poisoning/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：疑大量 iron 暴露提供毒物線索；適當時機 serum iron 升高配合血性嘔吐與 acidosis 支持 iron toxicity。",
        "links": [
          [
            "history:0",
            "support",
            "疑大量 iron 暴露提供毒物線索"
          ],
          [
            "tests:0",
            "support",
            "適當時機 serum iron 升高配合血性嘔吐與 acidosis 支持 iron toxicity"
          ],
          [
            "tests:2",
            "pending",
            "原題僅說可能見錠劑，不能當作已拍到；劑量應以 elemental iron 評估"
          ]
        ]
      },
      "gastroenteritis": {
        "summary": "鑑別重點：嘔吐腹痛可重疊；升高 iron 及休克性表現不能只當一般腸胃炎。",
        "links": [
          [
            "history:2",
            "support",
            "嘔吐腹痛可重疊"
          ],
          [
            "tests:0",
            "against",
            "升高 iron 及休克性表現不能只當一般腸胃炎"
          ]
        ]
      },
      "acetaminophen overdose": {
        "summary": "鑑別重點：原題暴露偏 iron，但共服未完全排除，應依時機檢測 paracetamol。",
        "links": [
          [
            "history:0",
            "pending",
            "原題暴露偏 iron，但共服未完全排除，應依時機檢測 paracetamol"
          ]
        ]
      },
      "food poisoning": {
        "summary": "鑑別重點：嘔吐可重疊；毒物濃度與酸中毒使單純食物中毒解釋不足。",
        "links": [
          [
            "history:2",
            "support",
            "嘔吐可重疊"
          ],
          [
            "tests:0",
            "against",
            "毒物濃度與酸中毒使單純食物中毒解釋不足"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Pediatric poisoning often hides in household supplements。"
  },
  "MY76": {
    "sources": [
      {
        "label": "RCH｜Drowning",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/near_drowning/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：浸沒後發生呼吸障礙符合 drowning 事件；低氧與雙側 crackles 顯示呼吸受損，無 pulse loss 不代表沒有肺傷。",
        "links": [
          [
            "history:0",
            "support",
            "浸沒後發生呼吸障礙符合 drowning 事件"
          ],
          [
            "tests:0",
            "support",
            "低氧與雙側 crackles 顯示呼吸受損，無 pulse loss 不代表沒有肺傷"
          ]
        ]
      },
      "aspiration pneumonia": {
        "summary": "鑑別重點：嘔吐可增加 aspiration 疑慮，但不等於已發生細菌性 pneumonia，需結合時間與病程。；立即低氧不等於已發生細菌性 pneumonia，需依時間、發燒及後續病程判斷",
        "links": [
          [
            "history:1",
            "pending",
            "嘔吐可增加 aspiration 疑慮，但不等於已發生細菌性 pneumonia，需結合時間與病程。"
          ],
          [
            "exam:0",
            "pending",
            "立即低氧不等於已發生細菌性 pneumonia，需依時間、發燒及後續病程判斷"
          ]
        ]
      },
      "asthma": {
        "summary": "鑑別重點：以浸沒後 crackles 與低氧為主，不能只用 bronchospasm 解釋。",
        "links": [
          [
            "exam:1",
            "against",
            "以浸沒後 crackles 與低氧為主，不能只用 bronchospasm 解釋"
          ]
        ]
      },
      "panic reaction": {
        "summary": "鑑別重點：客觀 SpO₂ 86% 與肺部異常不宜只歸 panic。",
        "links": [
          [
            "exam:0",
            "against",
            "客觀 SpO₂ 86% 與肺部異常不宜只歸 panic"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Drowning management is driven by respiratory status。"
  },
  "MY77": {
    "sources": [
      {
        "label": "AHA 2024｜Kawasaki disease scientific statement",
        "url": "https://doi.org/10.1161/CIR.0000000000001295"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：持續六天發燒提供 KD 時間背景；口腔、結膜與 rash 加多項黏膜皮膚徵象支持 KD 方向。",
        "links": [
          [
            "history:0",
            "support",
            "持續六天發燒提供 KD 時間背景"
          ],
          [
            "exam:1",
            "support",
            "口腔、結膜與 rash 加多項黏膜皮膚徵象支持 KD 方向"
          ],
          [
            "tests:1",
            "pending",
            "echo 仍待評估，不能宣稱冠動脈已有病變"
          ]
        ]
      },
      "scarlet fever": {
        "summary": "鑑別重點：草莓舌與 rash 可重疊；結膜及肢端變化使 KD 較受支持，仍需咽部／病原資料。",
        "links": [
          [
            "exam:1",
            "support",
            "草莓舌與 rash 可重疊"
          ],
          [
            "history:1",
            "pending",
            "結膜及肢端變化使 KD 較受支持，仍需咽部／病原資料"
          ]
        ]
      },
      "adenovirus": {
        "summary": "鑑別重點：紅眼與發燒可重疊；多系統 KD 徵象較有支持，但感染並非只靠外觀排除。",
        "links": [
          [
            "exam:1",
            "support",
            "紅眼與發燒可重疊"
          ],
          [
            "history:1",
            "pending",
            "多系統 KD 徵象較有支持，但感染並非只靠外觀排除"
          ]
        ]
      },
      "MIS-C": {
        "summary": "鑑別重點：發炎指標高可重疊；未有明顯 COVID 史不等於已排除，需時間軸與其他器官受累評估。",
        "links": [
          [
            "tests:0",
            "support",
            "發炎指標高可重疊"
          ],
          [
            "history:2",
            "pending",
            "未有明顯 COVID 史不等於已排除，需時間軸與其他器官受累評估"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Prolonged fever + mucocutaneous findings requires Kawasaki consideration。"
  },
  "MY78": {
    "sources": [],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：COVID 後約四週提供相關時間背景；發燒、多系統發炎加 LV dysfunction 支持 MIS-C 疑慮。",
        "links": [
          [
            "history:0",
            "support",
            "COVID 後約四週提供相關時間背景"
          ],
          [
            "tests:2",
            "support",
            "發燒、多系統發炎加 LV dysfunction 支持 MIS-C 疑慮"
          ],
          [
            "history:0",
            "pending",
            "仍需符合完整條件、確認感染關聯並排除替代病因，不能只憑既往 COVID 定論"
          ]
        ]
      },
      "Kawasaki disease": {
        "summary": "鑑別重點：黏膜皮膚症狀可重疊；休克與心肌受累加 COVID 時間軸較提示 MIS-C，但仍需完整 KD 條件比較。",
        "links": [
          [
            "exam:1",
            "support",
            "黏膜皮膚症狀可重疊"
          ],
          [
            "exam:0",
            "pending",
            "休克與心肌受累加 COVID 時間軸較提示 MIS-C，但仍需完整 KD 條件比較"
          ]
        ]
      },
      "appendicitis": {
        "summary": "鑑別重點：多系統與心肌病變不能只用 isolated appendicitis 概括；腹痛仍可能需局部影像。",
        "links": [
          [
            "tests:2",
            "against",
            "多系統與心肌病變不能只用 isolated appendicitis 概括；腹痛仍可能需局部影像"
          ]
        ]
      },
      "septic shock": {
        "summary": "鑑別重點：感染性休克表現可重疊；MIS-C 為排除性評估方向，需同時排細菌感染，兩者不能單靠 rash 區分。",
        "links": [
          [
            "exam:0",
            "support",
            "感染性休克表現可重疊"
          ],
          [
            "history:0",
            "pending",
            "MIS-C 為排除性評估方向，需同時排細菌感染，兩者不能單靠 rash 區分"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "MIS-C often combines GI, mucocutaneous, shock, and cardiac findings。"
  },
  "MY79": {
    "sources": [
      {
        "label": "RCH｜Bone and joint infection",
        "url": "https://www.rch.org.au/clinicalguide/guideline_index/Bone_and_joint_infection/"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：固定骨性壓痛且 ROM 相對保留支持骨源病變；MRI 相符 osteomyelitis 加發燒支持骨感染。",
        "links": [
          [
            "exam:1",
            "support",
            "固定骨性壓痛且 ROM 相對保留支持骨源病變"
          ],
          [
            "tests:1",
            "support",
            "MRI 相符 osteomyelitis 加發燒支持骨感染"
          ],
          [
            "tests:2",
            "pending",
            "培養僅為 pending／可能陽性，不能宣稱菌種已確認"
          ]
        ]
      },
      "septic arthritis": {
        "summary": "鑑別重點：關節活動相對保留比典型 septic arthritis 少支持，但骨與關節感染可共存。",
        "links": [
          [
            "exam:1",
            "against",
            "關節活動相對保留比典型 septic arthritis 少支持，但骨與關節感染可共存"
          ]
        ]
      },
      "growing pains": {
        "summary": "鑑別重點：發燒、固定加重疼痛與 MRI 病灶不是良性 growing pains。",
        "links": [
          [
            "tests:1",
            "against",
            "發燒、固定加重疼痛與 MRI 病灶不是良性 growing pains"
          ]
        ]
      },
      "bone tumor": {
        "summary": "鑑別重點：固定進展性骨痛可重疊；MRI 支持感染方向，若病程不符仍須進一步排腫瘤。",
        "links": [
          [
            "history:0",
            "support",
            "固定進展性骨痛可重疊"
          ],
          [
            "tests:1",
            "pending",
            "MRI 支持感染方向，若病程不符仍須進一步排腫瘤"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "V1.5 Challenge Pack｜模糊主訴＋臨床陷阱",
    "takeaway": "Bone vs joint localization changes the differential and imaging。"
  },
  "MY80": {
    "sources": [
      {
        "label": "JTA／JES 2016｜Thyroid storm 診斷與管理",
        "url": "https://www.jstage.jst.go.jp/article/endocrj/63/12/63_EJ16-0336/_article"
      }
    ],
    "diagnoses": {
      "primary": {
        "summary": "本題判斷：甲狀腺檢驗與典型症狀支持 thyrotoxicosis；EF 下降及鬱血證據支持合併心衰。",
        "links": [
          [
            "tests:0",
            "support",
            "甲狀腺檢驗與典型症狀支持 thyrotoxicosis"
          ],
          [
            "tests:3",
            "support",
            "EF 下降及鬱血證據支持合併心衰"
          ],
          [
            "exam:0",
            "pending",
            "storm 需臨床多系統判斷；HR115、軟便或單側 crackles 不能自動套高分，且多項資料是模擬新增"
          ]
        ]
      },
      "Pneumonia": {
        "summary": "鑑別重點：局部浸潤與咳嗽發燒支持肺炎可能，且可作誘因；肺炎不能單獨涵蓋甲亢與心肌失代償，兩者可共存。",
        "links": [
          [
            "tests:2",
            "support",
            "局部浸潤與咳嗽發燒支持肺炎可能，且可作誘因"
          ],
          [
            "tests:0",
            "against",
            "肺炎不能單獨涵蓋甲亢與心肌失代償，兩者可共存"
          ]
        ]
      },
      "Infective endocarditis": {
        "summary": "鑑別重點：雜音與發燒使 IE 需考慮；未見 vegetation 不代表已排除 IE，cultures 仍待報，須依整體機率評估。",
        "links": [
          [
            "exam:3",
            "support",
            "雜音與發燒使 IE 需考慮"
          ],
          [
            "tests:3",
            "pending",
            "未見 vegetation 不代表已排除 IE，cultures 仍待報，須依整體機率評估"
          ]
        ]
      },
      "Acute heart failure": {
        "summary": "鑑別重點：EF40% 與鬱血支持心衰，這是共存問題而非錯誤 DD；心衰本身不能解釋所有甲亢線索，需找誘因與機轉。",
        "links": [
          [
            "tests:3",
            "support",
            "EF40% 與鬱血支持心衰，這是共存問題而非錯誤 DD"
          ],
          [
            "tests:0",
            "pending",
            "心衰本身不能解釋所有甲亢線索，需找誘因與機轉"
          ]
        ]
      },
      "Uncomplicated thyrotoxicosis": {
        "summary": "鑑別重點：生化甲亢可重疊；已有心衰及全身失代償疑慮，不宜輕率稱 uncomplicated；storm 仍需完整臨床條件。",
        "links": [
          [
            "tests:0",
            "support",
            "生化甲亢可重疊"
          ],
          [
            "tests:3",
            "against",
            "已有心衰及全身失代償疑慮，不宜輕率稱 uncomplicated；storm 仍需完整臨床條件"
          ]
        ]
      }
    },
    "reviewStatus": "教學推論・待專業覆核",
    "caseOrigin": "115年度考生回憶方向延伸；非官方試題",
    "takeaway": "不可漏掉 thyroid storm 與急性心衰竭；不能等待全部檢驗才開始處置。"
  }
};
