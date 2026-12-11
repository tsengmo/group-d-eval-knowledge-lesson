import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runDGroupIntegration } from '../src/dGroupPipeline.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXPORT_DIR = path.resolve(__dirname, '../data/exports');
fs.mkdirSync(EXPORT_DIR, { recursive: true });

const result = runDGroupIntegration({
  date: '2026-12-09',
  topic: '冬季手作芳香包與懷舊分享',
  level: '進階',
  participants: [
    { caseId: 'Case_A01', engagement: '高', note: '手部精細動作穩定，主動協助同儕' },
    { caseId: 'Case_B03', engagement: '中', note: '經口頭引導可完成裝袋，情緒愉悅' }
  ],
  deadlines: [
    { caseId: 'Case_A01', assessmentType: '三個月定期複評', dueDate: '2026-12-17' },
    { caseId: 'Case_B03', assessmentType: '半年照顧計畫檢討', dueDate: '2027-02-10' }
  ]
});

const outPath = path.join(EXPORT_DIR, '2026-12-09_D組T4+T2整合報告.json');
fs.writeFileSync(outPath, JSON.stringify(result, null, 2), 'utf8');

console.log('=== D組 T4+T2 評鑑歸檔與活動教案整合 ===');
console.log('歸檔建議：', result.activityRecordDraft.suggestedFolder);
console.log('活動紀錄草稿：', result.activityRecordDraft.summaryText);
console.log('\n連動 B2 評估到期與活動佐證：');
result.linkedAssessments.forEach((a) => {
  console.log(`- ${a.caseId} (${a.urgency}): ${a.b2EvidenceLink}`);
});
console.log('\n✅ 已匯出至：', outPath);
