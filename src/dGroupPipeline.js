/**
 * Capstone D組：T4（評鑑知識庫與到期提醒）＋ T2（分級教案與活動紀錄）整合管線
 * 流程：
 * 1. T2 依功能分級生成教案與團體活動紀錄草稿
 * 2. T4 自動將產出標註對應評鑑指標（B5/B7 團體活動、B2 個案服務計畫）與歸檔建議
 * 3. 同步連動該個案即將到期之定期評估，產出「活動表現佐證＋評估提醒」整合報告
 */

export function runDGroupIntegration({ date, topic, level, participants, deadlines }) {
  // 1. T2 分級教案與紀錄草稿
  const lessonDraft = {
    topic,
    level,
    stages: [
      `引起動機：以懷舊音樂搭配深呼吸暖身（10分鐘）`,
      `主要活動：${topic}（${level}級分組操作，25分鐘）`,
      `綜合活動：分享作品與正向回饋（10分鐘）`
    ],
    safetyNote: '活動前確認吞嚥與輪椅煞車安全；須由社工／照服員審閱後實施。'
  };

  const activityRecordDraft = {
    date,
    topic,
    evaluationTag: 'B5 / B7 團體活動紀錄',
    suggestedFolder: '評鑑佐證資料/B 專業照護品質/B5_B7_團體活動',
    summaryText: `${date} 辦理「${topic}」（${level}級），共 ${participants.length} 位長輩參與。` +
      participants.map((p) => `${p.caseId}（參與度：${p.engagement}，${p.note}）`).join('；')
  };

  // 2. T4 連動 B2 個案評估到期提醒與活動成效連結
  const linkedAssessments = deadlines.map((d) => {
    const matched = participants.find((p) => p.caseId === d.caseId);
    const refMs = new Date(date).getTime();
    const dueMs = new Date(d.dueDate).getTime();
    const daysLeft = Math.ceil((dueMs - refMs) / (24 * 60 * 60 * 1000));

    return {
      caseId: d.caseId,
      assessmentType: d.assessmentType,
      dueDate: d.dueDate,
      daysLeft,
      urgency: daysLeft <= 0 ? '已逾期' : daysLeft <= 30 ? `30天內到期（剩${daysLeft}天）` : '正常',
      b2EvidenceLink: matched
        ? `可引用 ${date}「${topic}」參與表現（${matched.engagement}：${matched.note}）作為 B2 個案服務計畫佐證。`
        : '本期尚無該活動參與紀錄，請補充其他日常觀察。'
    };
  });

  return {
    date,
    reviewStatus: 'DRAFT（AI 草擬，須由社工／業務負責人審閱確認）',
    lessonDraft,
    activityRecordDraft,
    linkedAssessments
  };
}
