import { zhTW } from "./zh-TW.js";
import { en } from "./en.js";
const catalogs = { "zh-TW": zhTW, en };
let locale = "zh-TW";
export function setLocale(next) { locale = catalogs[next] ? next : "zh-TW"; if (typeof document !== "undefined") document.documentElement.lang = locale; }
export function getLocale() { return locale; }
const patterns = [
  [/^Page (\d+) of (\d+)$/, (m) => "第 " + m[1] + " 頁，共 " + m[2] + " 頁"],
  [/^(\d+) pages?$/, (m) => m[1] + " 頁"],
  [/^Page (\d+)$/, (m) => "第 " + m[1] + " 頁"],
  [/^Delete page (\d+)$/, (m) => "刪除第 " + m[1] + " 頁"],
  [/^After page (.+)$/, (m) => "在第 " + m[1] + " 頁之後"],
  [/^All pages \((.+)\)$/, (m) => "所有頁面（" + m[1] + "）"],
  [/^Current page \((.+)\)$/, (m) => "目前頁面（" + m[1] + "）"],
  [/^Current page (.+) \((.+)\)$/, (m) => "目前頁面 " + m[1] + "（" + m[2] + "）"],
  [/^All (.+) pages cropped\.$/, (m) => "已裁切全部 " + m[1] + " 頁。"],
  [/^Choose a PDF smaller than (.+) MB\.$/, (m) => "請選擇小於 " + m[1] + " MB 的 PDF。"],
  [/^Choose a file smaller than (.+) MB\.$/, (m) => "請選擇小於 " + m[1] + " MB 的檔案。"],
  [/^Choose a page between 1 and (.+)\.$/, (m) => "請選擇 1 至 " + m[1] + " 之間的頁面。"],
  [/^Delete saved signature (.+)$/, (m) => "刪除已儲存的簽名 " + m[1]],
  [/^Each page as its own PDF \((.+) files\)$/, (m) => "每頁各自一份 PDF（" + m[1] + " 個檔案）"],
  [/^Edit text: (.+)$/, (m) => "編輯文字：" + m[1]],
  [/^Export to (.+)$/, (m) => "匯出為 " + m[1]],
  [/^Exported to (.+)\.$/, (m) => "已匯出為 " + m[1] + "。"],
  [/^Exporting to (.+)$/, (m) => "正在匯出為 " + m[1]],
  [/^Fields on page (.+) \((.+) in all\)$/, (m) => "第 " + m[1] + " 頁的欄位（共 " + m[2] + " 個）"],
  [/^File size reduced from (.+) to (.+)\.$/, (m) => "檔案大小已從 " + m[1] + " 縮小至 " + m[2] + "。"],
  [/^Go to signature on page (.+)$/, (m) => "前往第 " + m[1] + " 頁的簽名"],
  [/^Insert after page (.+)$/, (m) => "插入在第 " + m[1] + " 頁之後"],
  [/^Link to page (.+) \((.+)\)$/, (m) => "連結到第 " + m[1] + " 頁（" + m[2] + "）"],
  [/^Link to page (.+)$/, (m) => "連結到第 " + m[1] + " 頁"],
  [/^Link to (.+)$/, (m) => "連結到 " + m[1]],
  [/^Move selected (.+)$/, (m) => "移動所選 " + m[1]],
  [/^New file: (.+)$/, (m) => "新檔案：" + m[1]],
  [/^No fields on page (.+)$/, (m) => "第 " + m[1] + " 頁沒有欄位"],
  [/^Old file: (.+)$/, (m) => "舊檔案：" + m[1]],
  [/^Only the first (.+) comments are listed\.$/, (m) => "僅列出前 " + m[1] + " 則註解。"],
  [/^Only the first (.+) of (.+) bookmarks are listed\.$/, (m) => "僅列出 " + m[2] + " 個書籤中的前 " + m[1] + " 個。"],
  [/^Open tool: (.+)$/, (m) => "開啟工具：" + m[1]],
  [/^Options for (.+)$/, (m) => m[1] + " 的選項"],
  [/^Page number \(1 to (.+)\)$/, (m) => "頁碼（1 至 " + m[1] + "）"],
  [/^Page numbers added to (.+)\.$/, (m) => "已將頁碼新增至 " + m[1] + "。"],
  [/^Page (.+) downloaded as a new PDF\.$/, (m) => "第 " + m[1] + " 頁已下載為新的 PDF。"],
  [/^Preparing page (.+) of (.+)…$/, (m) => "準備第 " + m[1] + " 頁，共 " + m[2] + " 頁…"],
  [/^Reading pages \((.+) of (.+)\)…$/, (m) => "讀取頁面中（" + m[1] + " / " + m[2] + "）…"],
  [/^Recognizing page (.+) \((.+) of (.+)\)…$/, (m) => "辨識第 " + m[1] + " 頁中（" + m[2] + " / " + m[3] + "）…"],
  [/^Rendering page (.+) of (.+)…$/, (m) => "轉譯第 " + m[1] + " 頁，共 " + m[2] + " 頁…"],
  [/^Renamed to (.+)\.$/, (m) => "已重新命名為 " + m[1] + "。"],
  [/^Rotate page (.+) clockwise$/, (m) => "順時針旋轉第 " + m[1] + " 頁"],
  [/^Rotate page (.+) counterclockwise$/, (m) => "逆時針旋轉第 " + m[1] + " 頁"],
  [/^Saved a copy as (.+)\.$/, (m) => "已儲存副本為 " + m[1] + "。"],
  [/^Saved to Puter as (.+)\.$/, (m) => "已儲存到 Puter，名稱為 " + m[1] + "。"],
  [/^Signed in as (.+)$/, (m) => "已以 " + m[1] + " 登入"],
  [/^Start with (.+)$/, (m) => "從 " + m[1] + " 開始"],
  [/^Status set to (.+)\.$/, (m) => "狀態已設定為 " + m[1] + "。"],
  [/^Text recognition failed: (.+)$/, (m) => "文字辨識失敗：" + m[1]],
  [/^Watermark added to (.+)\.$/, (m) => "已將浮水印新增至 " + m[1] + "。"],
  [/^(.+) PDFs downloaded as a ZIP\.$/, (m) => "已將 " + m[1] + " 份 PDF 下載為 ZIP。"],
  [/^(.+) PDFs, downloaded together as a ZIP\.$/, (m) => m[1] + " 份 PDF，一起下載為 ZIP。"],
  [/^(.+) added to (.+)\.$/, (m) => "已將 " + m[1] + " 新增至 " + m[2] + "。"],
  [/^(.+) failed, (.+) need a manual check, (.+) passed$/, (m) => m[1] + " 失敗、" + m[2] + " 需要人工檢查、" + m[3] + " 通過"],
  [/^(.+) has unsaved changes\. Save them to Puter before leaving, or leave and discard them\.$/, (m) => m[1] + " 有未儲存的變更。離開前請儲存到 Puter，或離開並捨棄。"],
  [/^(.+) height in points$/, (m) => m[1] + " 高度（點）"],
  [/^(.+) width in points$/, (m) => m[1] + " 寬度（點）"],
  [/^(.+) is larger than 100 MB\.$/, (m) => m[1] + " 大於 100 MB。"],
  [/^(.+) is larger than 20 MB\.$/, (m) => m[1] + " 大於 20 MB。"],
  [/^(.+) is no longer in your Puter cloud\.$/, (m) => m[1] + " 已不在您的 Puter 雲端中。"],
  [/^(.+) is not a PDF\. Open a PDF, or PNG and JPEG pictures\.$/, (m) => m[1] + " 不是 PDF。請開啟 PDF，或 PNG 與 JPEG 圖片。"],
  [/^(.+) is password protected\. Enter its password to open it\.$/, (m) => m[1] + " 受密碼保護。請輸入密碼以開啟。"],
  [/^(.+) is the newer version$/, (m) => m[1] + " 是較新的版本"],
  [/^(.+) pages cropped\.$/, (m) => "已裁切 " + m[1] + " 頁。"],
  [/^(.+) pages deleted\.$/, (m) => "已刪除 " + m[1] + " 頁。"],
  [/^(.+) pages duplicated\.$/, (m) => "已複製 " + m[1] + " 頁。"],
  [/^(.+) pages moved\.$/, (m) => "已移動 " + m[1] + " 頁。"],
  [/^(.+) pictures added as pages\.$/, (m) => "已將 " + m[1] + " 張圖片新增為頁面。"],
  [/^(.+) rotation in degrees$/, (m) => m[1] + " 旋轉角度（度）"],
  [/^(.+) stroke width in points$/, (m) => m[1] + " 筆畫寬度（點）"],
  [/^(.+): signature field$/, (m) => m[1] + "：簽名欄位"],
  [/^A file named (.+) is already in that folder\. Choose another name\.$/, (m) => "該資料夾已有名為 " + m[1] + " 的檔案。請選擇其他名稱。"],
  [/^Delete (.+) from your Puter cloud\? This cannot be undone\.$/, (m) => "從您的 Puter 雲端刪除 " + m[1] + "？此操作無法復原。"],
  [/^Remove (.+) from this PDF\? You can undo this while the PDF is open\.$/, (m) => "從此 PDF 移除 " + m[1] + "？PDF 開啟期間可復原。"],
  [/^Choose a valid (.+)\.$/, (m) => "請選擇有效的 " + m[1] + "。"],
  [/^Choose (.+)\.$/, (m) => "請選擇 " + m[1] + "。"],
  [/^Draw (.+)\.$/, (m) => "請繪製 " + m[1] + "。"],
  [/^Write something in the (.+)\.$/, (m) => "請在 " + m[1] + " 中寫些內容。"],
  [/^Unknown step: (.+)$/, (m) => "未知步驟：" + m[1]],
  [/^Unsupported signature format (.+)\.$/, (m) => "不支援的簽名格式 " + m[1] + "。"],
  [/^"(.+)" is not a signature field\.$/, (m) => "「" + m[1] + "」不是簽名欄位。"],
  [/^"(.+)" is already signed\.$/, (m) => "「" + m[1] + "」已簽署。"],
  [/^"(.+)" has no widget to sign\.$/, (m) => "「" + m[1] + "」沒有可簽署的小工具。"],
  [/^There is no form field named "(.+)"\.$/, (m) => "沒有名為「" + m[1] + "」的表單欄位。"],
  [/^Pages must be between 1 and (.+)\.$/, (m) => "頁面必須介於 1 至 " + m[1] + "。"],
  [/^Choose a page between 1 and (.+)\.$/, (m) => "請選擇 1 至 " + m[1] + " 之間的頁面。"],
  [/^Keep the bookmark name under (.+) characters\.$/, (m) => "書籤名稱請保持在 " + m[1] + " 個字元以內。"],
  [/^Keep each header or footer under (.+) characters\.$/, (m) => "每個頁首或頁尾請保持在 " + m[1] + " 個字元以內。"],
  [/^The (header|footer) is too wide for page (.+)\. Use shorter text or a smaller size\.$/, (m) => (m[1] === "header" ? "頁首" : "頁尾") + "對第 " + m[2] + " 頁太寬，請使用較短文字或較小大小。"],
  [/^The (header|footer) is too tall for page (.+)\. Choose a smaller size\.$/, (m) => (m[1] === "header" ? "頁首" : "頁尾") + "對第 " + m[2] + " 頁太高，請選擇較小大小。"],
  [/^Header and footer entries overlap on page (.+)\. Use shorter text, a smaller size, or fewer positions\.$/, (m) => "頁首與頁尾項目在第 " + m[1] + " 頁重疊，請使用較短文字、較小大小或較少位置。"],
  [/^The page number is too wide for page (.+)\. Choose a smaller size or shorter format\.$/, (m) => "頁碼對第 " + m[1] + " 頁太寬，請選擇較小大小或較短格式。"],
  [/^The page number is too tall for page (.+)\. Choose a smaller size\.$/, (m) => "頁碼對第 " + m[1] + " 頁太高，請選擇較小大小。"],
  [/^This digital ID file could not be read: (.+)$/, (m) => "無法讀取此數位身分證檔案：" + m[1]],
  [/^Choose a valid (.+) color\.$/, (m) => "請選擇有效的 " + m[1] + " 顏色。"],
  [/^Unsupported hash (.+)\.$/, (m) => "不支援的雜湊 " + m[1] + "。"],
  [/^Keep the signature under (.+) characters\.$/, (m) => "簽名請保持在 " + m[1] + " 個字元以內。"],
  [/^Keep the stamp under (.+) characters\.$/, (m) => "印章請保持在 " + m[1] + " 個字元以內。"],
  [/^Choose fewer than (.+) pages per part\.$/, (m) => "每個部分請選擇少於 " + m[1] + " 頁。"],
  [/^Enter page numbers between 2 and (.+) where new parts begin\.$/, (m) => "請輸入 2 至 " + m[1] + " 之間、新部分開始的頁碼。"],
  [/^Split into at most (.+) files\.$/, (m) => "最多分割為 " + m[1] + " 個檔案。"],
  [/^Split into at most (.+) files\. Choose more pages per part or fewer split points\.$/, (m) => "最多分割為 " + m[1] + " 個檔案。請增加每部分頁數或減少分割點。"],
  [/^Unsupported key type (.+)\.$/, (m) => "不支援的金鑰類型 " + m[1] + "。"],
  [/^Unsupported export format: (.+)$/, (m) => "不支援的匯出格式：" + m[1]],
  [/^Duplicate package part (.+)\.$/, (m) => "套件部分重複：" + m[1] + "。"],
  [/^The field holds (.+) characters\. Choose a limit of at least (.+), or shorten its value first\.$/, (m) => "欄位有 " + m[1] + " 個字元。請選擇至少 " + m[2] + " 的上限，或先縮短其值。"],
  [/^(.+) certificate signatures$/, (m) => m[1] + " 個憑證簽名"],
  [/^Close (.+) panel$/, (m) => "關閉 " + m[1] + " 面板"],
  [/^Page (.+) actions$/, (m) => "第 " + m[1] + " 頁動作"],
  [/^Close (.+) editor$/, (m) => "關閉 " + m[1] + " 編輯器"],
  [/^Choose a text size from (.+) to (.+) pt\.$/, (m) => "請選擇 " + m[1] + " 至 " + m[2] + " pt 的文字大小。"],
  [/^(.+): a signature field\. Sign it with Sign with a certificate\.$/, (m) => m[1] + "：簽名欄位。請以憑證簽署。"],
  [/^(.+): this field type is not editable here\.$/, (m) => m[1] + "：此欄位類型無法在此編輯。"],
  [/^Delete (.+) pages\?$/, (m) => "刪除 " + m[1] + " 頁？"],
  [/^Remove pages (.+)\? Bookmarks and links to them will go to a neighbouring page\. You can undo this while the PDF is open\.$/, (m) => "移除頁面 " + m[1] + "？指向它們的書籤與連結將改至相鄰頁面。PDF 開啟期間可復原。"],
  [/^(.+) match(?:es)? found\. Choose the ones to mark\.$/, (m) => "找到 " + m[1] + " 個相符項目，請選擇要標記的。"],
  [/^(.+) match(?:es)? marked for redaction\. Choose Apply redactions to remove them\.$/, (m) => "已標記 " + m[1] + " 個相符項目待遮蔽，請選擇套用遮蔽以移除。"],
  [/^Move (.+) down$/, (m) => "下移 " + m[1]],
  [/^Page (.+) downloaded as a (.+) picture\.$/, (m) => "第 " + m[1] + " 頁已下載為 " + m[2] + " 圖片。"],
  [/^(.+) pages downloaded as (.+) pictures in a ZIP\.$/, (m) => m[1] + " 頁已下載為 ZIP 中的 " + m[2] + " 圖片。"],
  [/^Delete reply(?: by (.+))?\?$/, (m) => "刪除回覆" + (m[1] ? "（" + m[1] + "）" : "") + "？"],
  [/^Fields are visited (.+) by (.+)\.$/, (m) => "欄位以 " + m[1] + " × " + m[2] + " 順序造訪。"],
  [/^Fields are already visited (.+) by (.+)\.$/, (m) => "欄位已以 " + m[1] + " × " + m[2] + " 順序造訪。"],
  [/^Figure (.+) on page (.+)$/, (m) => "第 " + m[2] + " 頁的圖 " + m[1]],
  [/^This file claims compliance with PDF\/A-(.+)\. Edits keep that claim only if the result still complies\.$/, (m) => "此檔案宣稱符合 PDF/A-" + m[1] + "。僅當結果仍符合時，編輯才會保留該宣稱。"],
  [/^PDF\/A-(.+) check$/, (m) => "PDF/A-" + m[1] + " 檢查"],
  [/^Saved as PDF\/A-(.+)$/, (m) => "已儲存為 PDF/A-" + m[1]],
  [/^(.+) processed; (.+) could not be: (.+)$/, (m) => m[1] + " 已處理；" + m[2] + " 無法處理：" + m[3]],
  [/^Recognized text removed from (.+) pages?\.$/, (m) => "已從 " + m[1] + " 頁移除辨識文字。"],
  [/^Drawing slide (.+) of (.+)…$/, (m) => "繪製投影片 " + m[1] + " / " + m[2] + "…"],
  [/^Keep (.+) proportions$/, (m) => "保持 " + m[1] + " 比例"],
  [/^Rotate (.+) counterclockwise 90 degrees$/, (m) => "逆時針旋轉 " + m[1] + " 90 度"],
  [/^Rotate (.+) clockwise 90 degrees$/, (m) => "順時針旋轉 " + m[1] + " 90 度"],
  [/^(.+) \(web link, not followed\)$/, (m) => m[1] + "（網路連結，不跟隨）"],
  [/^Page (.+) could not be prepared for printing\. Please try again\.$/, (m) => "無法準備第 " + m[1] + " 頁列印，請重試。"],
  [/^Use saved signature (.+)$/, (m) => "使用已儲存的簽名 " + m[1]],
  [/^Text (.+) in points$/, (m) => "文字 " + m[1] + "（點）"],
  [/^(.+) position in PDF points, measured from the page origin at bottom left\.$/, (m) => m[1] + " 位置（PDF 點，自頁面左下原點測量）。"],
  [/^Opened (.+)\. One PDF opens at a time; to put several files into one PDF, use Combine files in Tools\.$/, (m) => "已開啟 " + m[1] + "。一次開啟一份 PDF；若要將多個檔案合併為一份 PDF，請使用工具中的合併檔案。"],
  [/^(.+) is larger than 20 MB\. Leave it out, or make it smaller, and try again\.$/, (m) => m[1] + " 大於 20 MB。請將其排除或縮小後重試。"],
  [/^(.+) is not a PNG or JPEG picture that can be read\. Leave it out and try again\.$/, (m) => m[1] + " 不是可讀取的 PNG 或 JPEG 圖片。請將其排除後重試。"],
  [/^This digital ID expired on (.+)\. Choose another one to sign with\.$/, (m) => "此數位身分證已於 " + m[1] + " 過期，請選擇其他身分證簽署。"],
  [/^This digital ID is valid from (.+)\. Choose another one to sign with\.$/, (m) => "此數位身分證自 " + m[1] + " 起有效，請選擇其他身分證簽署。"],
  [/^Sign as (.+)$/, (m) => "以 " + m[1] + " 簽署"],
  [/^(.+): signature field \(on page\)$/, (m) => m[1] + "：簽名欄位（頁面上）"],
  [/^(.+): signature field$/, (m) => m[1] + "：簽名欄位"],
  [/^Rename (.+)$/, (m) => "重新命名 " + m[1]],

];
export function t(text) {
  if (typeof text !== "string" || locale === "en") return text;
  const hit = catalogs[locale][text];
  if (hit) return hit;
  for (const [re, fn] of patterns) { const m = text.match(re); if (m) return fn(m); }
  return text;
}
export function observeTranslations(rootNode = document.body) {
  if (locale === "en" || typeof MutationObserver === "undefined" || !rootNode) return null;
  const ATTRS = ["aria-label", "title", "placeholder"];
  const translateText = (node) => {
    const raw = node.nodeValue; if (!raw) return;
    const trimmed = raw.trim(); if (!trimmed) return;
    const v = t(trimmed);
    if (v !== trimmed) node.nodeValue = raw.replace(trimmed, v);
  };
  const translateAttrs = (node) => {
    if (node.nodeType !== 1) return;
    for (const a of ATTRS) { const v = node.getAttribute?.(a); if (v) { const nv = t(v); if (nv !== v) node.setAttribute(a, nv); } }
  };
  const walk = (node) => {
    if (node.nodeType === 3) { translateText(node); return; }
    if (node.nodeType !== 1) return;
    translateAttrs(node);
    node.childNodes?.forEach(walk);
  };
  // Batch mutations and apply them while disconnected: translating a node
  // must not retrigger this observer, and an attribute change on a large
  // container must not re-walk its whole subtree for every mutation
  // (that made first render quadratic and the page appear blank).
  const pendingAdded = new Set();
  const pendingSelf = new Set();
  let scheduled = false;
  const obs = new MutationObserver((ms) => {
    for (const m of ms) {
      if (m.type === "childList") m.addedNodes.forEach((n) => pendingAdded.add(n));
      else pendingSelf.add(m.target);
    }
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const added = [...pendingAdded]; pendingAdded.clear();
      const self = [...pendingSelf]; pendingSelf.clear();
      obs.disconnect();
      try {
        for (const n of added) if (n.isConnected) walk(n);
        for (const n of self) {
          if (!n.isConnected) continue;
          if (n.nodeType === 3) translateText(n);
          else if (n.nodeType === 1) translateAttrs(n);
        }
      } finally {
        obs.observe(rootNode, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
      }
    });
  });
  const translateTitle = () => {
    const cur = document.title;
    let next = cur.replace(/ · PDF Editor$/, " · PDF 編輯器（非官方台灣繁體中文版）");
    if (next === "PDF Editor") next = "PDF 編輯器（非官方台灣繁體中文版）";
    if (next !== cur) document.title = next;
  };
  translateTitle();
  const titleEl = document.querySelector("title");
  if (titleEl) new MutationObserver(translateTitle).observe(titleEl, { childList: true, characterData: true, subtree: true });
  walk(rootNode);
  obs.observe(rootNode, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  return obs;
}
