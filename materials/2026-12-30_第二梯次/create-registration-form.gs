/**
 * 兩岸無人機足球青年領袖研習營（第二梯次）報名表單 — 自動建立腳本
 *
 * 使用方式：
 *   1. 到 https://script.google.com 新增專案，把這整份貼上
 *   2. 選擇函式 createForm → 執行（第一次會要求授權 Google 表單與試算表）
 *   3. 執行紀錄會印出：表單填寫連結、表單編輯連結、回覆試算表連結
 */

const PAYMENT_INFO = '報名成功後，請加入 LINE 報名群組，確認報名資料後將另行告知繳費方式與帳號。';
const DEADLINE = '2026年12月10日（四）';
const LINE_GROUP = 'https://line.me/ti/g/PKT2Kf-5pr';

function createForm() {
  const form = FormApp.create('兩岸無人機足球青年領袖研習營（第二梯次）報名表');
  form.setDescription([
    '📅 2026/12/30（三）～ 2027/1/4（一）六天五夜・廈門跨年梯次',
    '📍 集合：12/30 17:00 廈門探索酒店一樓大廳',
    '💰 費用 NT$2,980（含五晚住宿、餐食、旅遊交通、研習費；不含台灣至廈門五通碼頭交通費用）',
    '⏰ 報名截止：' + DEADLINE + '，限額 30 人，額滿即止',
    '',
    '填寫的證件資料僅用於酒店入住與當地接待登記，活動結束後刪除。',
    '有任何問題請在 LINE 報名群組詢問：' + LINE_GROUP,
  ].join('\n'));
  form.setConfirmationMessage(
    '報名資料已送出！請加入 LINE 報名群組：' + LINE_GROUP + '\n確認報名資料後，將在群組內告知繳費方式與帳號，完成繳費後才算正式錄取。');
  form.setProgressBar(true);

  // ── 1. 基本資料 ─────────────────────────────
  form.addSectionHeaderItem().setTitle('一、基本資料');
  form.addTextItem().setTitle('姓名').setHelpText('請與台胞證上的姓名一致').setRequired(true);
  form.addMultipleChoiceItem().setTitle('性別').setChoiceValues(['男', '女']).setRequired(true);
  form.addDateItem().setTitle('出生年月日').setIncludesYear(true).setRequired(true);
  form.addTextItem().setTitle('手機號碼')
    .setValidation(FormApp.createTextValidation()
      .requireTextMatchesPattern('^09[0-9]{8}$')
      .setHelpText('請輸入 09 開頭的 10 碼手機號碼，不加橫線').build())
    .setRequired(true);
  form.addTextItem().setTitle('LINE 顯示名稱')
    .setHelpText('方便我們在 LINE 報名群組裡找到你').setRequired(true);
  form.addTextItem().setTitle('Email')
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
  form.addTextItem().setTitle('就讀學校／服務單位');

  // ── 2. 證件資料 ─────────────────────────────
  form.addPageBreakItem().setTitle('二、證件資料')
    .setHelpText('酒店入住與當地接待登記需要，請正確填寫。');
  form.addTextItem().setTitle('台灣身分證字號')
    .setValidation(FormApp.createTextValidation()
      .requireTextMatchesPattern('^[A-Z][1289][0-9]{8}$')
      .setHelpText('格式：1 個大寫英文字母 + 9 碼數字').build())
    .setRequired(true);
  form.addTextItem().setTitle('台胞證號碼')
    .setValidation(FormApp.createTextValidation()
      .requireTextMatchesPattern('^[0-9]{8}$')
      .setHelpText('台胞證號碼為 8 碼數字').build())
    .setRequired(true);
  form.addDateItem().setTitle('台胞證有效期限')
    .setHelpText('請確認效期涵蓋 2027/1/4，台胞證請自行辦妥').setIncludesYear(true).setRequired(true);
  form.addMultipleChoiceItem().setTitle('是否第一次到大陸？')
    .setChoiceValues(['是', '否']).setRequired(true);

  // ── 3. 行程與住宿 ───────────────────────────
  form.addPageBreakItem().setTitle('三、行程與住宿');
  form.addMultipleChoiceItem().setTitle('預計前往廈門的方式')
    .setChoiceValues(['小三通（金門 → 廈門五通碼頭）', '搭機直飛廈門', '已在大陸，自行前往'])
    .showOtherOption(true).setRequired(true);
  form.addMultipleChoiceItem().setTitle('12/30 17:00 能準時到廈門探索酒店一樓大廳報到嗎？')
    .setChoiceValues(['可以', '會晚到（請在下方備註預計抵達時間）']).setRequired(true);
  form.addParagraphTextItem().setTitle('同行親友姓名')
    .setHelpText('希望同房或同組的夥伴，請填寫他們的姓名（對方也需各自報名）');

  // ── 4. 飲食與健康 ───────────────────────────
  form.addPageBreakItem().setTitle('四、飲食與健康');
  form.addMultipleChoiceItem().setTitle('飲食習慣')
    .setChoiceValues(['葷食', '素食']).setRequired(true);
  form.addCheckboxItem().setTitle('其他飲食禁忌')
    .setChoiceValues(['不吃牛肉', '不吃豬肉', '不吃海鮮']).showOtherOption(true);
  form.addParagraphTextItem().setTitle('過敏、疾病或需要特別照顧的事項');

  // ── 5. 緊急聯絡人 ───────────────────────────
  form.addPageBreakItem().setTitle('五、緊急聯絡人');
  form.addTextItem().setTitle('緊急聯絡人姓名').setRequired(true);
  form.addTextItem().setTitle('與報名者的關係').setRequired(true);
  form.addTextItem().setTitle('緊急聯絡人電話').setRequired(true);
  form.addMultipleChoiceItem().setTitle('報名者活動期間是否未滿 18 歲？')
    .setHelpText('未滿 18 歲者，需由家長或法定代理人同意後報名')
    .setChoiceValues(['否，已滿 18 歲', '是，家長／法定代理人已同意報名'])
    .setRequired(true);

  // ── 6. 繳費與同意事項 ───────────────────────
  form.addPageBreakItem().setTitle('六、繳費與同意事項');
  form.addSectionHeaderItem().setTitle('繳費說明')
    .setHelpText('費用 NT$2,980\n' + PAYMENT_INFO + '\n完成繳費後才算正式錄取，名額依繳費順序確認。');
  form.addCheckboxItem().setTitle('同意事項')
    .setChoiceValues([
      '我已詳閱活動簡章，了解費用不含台灣至廈門五通碼頭的交通費用',
      '我同意主辦單位為辦理本活動（住宿、接待、保險等）蒐集並使用以上個人資料',
    ])
    .setValidation(FormApp.createCheckboxValidation()
      .requireSelectExactly(2).setHelpText('兩項都需要勾選才能送出').build())
    .setRequired(true);
  form.addParagraphTextItem().setTitle('備註／想對我們說的話');

  // 回覆存到新的試算表
  const ss = SpreadsheetApp.create('第二梯次報名回覆');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('表單填寫連結：' + form.getPublishedUrl());
  Logger.log('表單編輯連結：' + form.getEditUrl());
  Logger.log('回覆試算表：' + ss.getUrl());
}

// ═══════════════════════════════════════════════
// 自動截止：表單已建立後，執行一次 setupAutoClose 即可
// ═══════════════════════════════════════════════

const FORM_TITLE = '兩岸無人機足球青年領袖研習營（第二梯次）報名表';
const CLOSE_AT = new Date('2026-12-10T23:59:00+08:00'); // 台灣時間 12/10 23:59 截止
const MAX_RESPONSES = 0; // 收滿幾份就自動關閉；0 = 不限（只看截止時間）

function findForm_() {
  const files = DriveApp.getFilesByType(MimeType.GOOGLE_FORMS);
  while (files.hasNext()) {
    const f = files.next();
    if (f.getName() === FORM_TITLE) return FormApp.openById(f.getId());
  }
  throw new Error('找不到表單：' + FORM_TITLE);
}

function setupAutoClose() {
  const form = findForm_();

  // 把表單說明裡的截止日更新成 DEADLINE
  form.setDescription(form.getDescription()
    .replace(/報名截止：[^，]+/, '報名截止：' + DEADLINE));
  form.setCustomClosedFormMessage(
    '報名已截止，感謝你的支持！\n已報名者請留意 LINE 報名群組公告：' + LINE_GROUP);

  // 清掉舊的觸發條件，避免重複
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });

  ScriptApp.newTrigger('closeForm').timeBased().at(CLOSE_AT).create();
  if (MAX_RESPONSES > 0) {
    ScriptApp.newTrigger('checkQuota').forForm(form).onFormSubmit().create();
  }

  Logger.log('已設定自動截止：' + CLOSE_AT.toString() +
    (MAX_RESPONSES > 0 ? '；收滿 ' + MAX_RESPONSES + ' 份也會關閉' : ''));
  Logger.log('目前回覆數：' + form.getResponses().length);
}

function closeForm() {
  findForm_().setAcceptingResponses(false);
  Logger.log('表單已關閉');
}

function checkQuota() {
  const form = findForm_();
  if (MAX_RESPONSES > 0 && form.getResponses().length >= MAX_RESPONSES) {
    form.setAcceptingResponses(false);
  }
}
