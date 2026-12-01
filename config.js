/*
 * LINE 小幫手畫面的設定檔（和 index.html 放在同一個資料夾）
 * 這兩個值不是密碼：任何人打開畫面都看得到，所以可以放在公開的網頁空間。
 * 真正的秘密（Channel secret、Channel access token）只放在 Apps Script 的「指令碼屬性」。
 */
window.LIFF_CONFIG = {
  LIFF_ID: '2012906046-dhGsJ15c',          // LINE Developers → LINE Login 頻道 → LIFF 分頁
  API_URL: 'https://script.google.com/macros/s/AKfycbwogH0bc8Kux8bZg1-zZepvfCKqnRyg6Y5Z601pEqVRNH8huAmzrau-S3CEmGD6A5lK1w/exec'    // Apps Script 部署後的網址（結尾是 /exec）
};
