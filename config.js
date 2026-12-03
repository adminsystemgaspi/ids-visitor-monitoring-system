/*
 * Konfigurasi frontend Visitor Monitoring System (GitHub Pages).
 *
 * API_URL = URL Web App Google Apps Script (berakhiran /exec).
 * URL ini memang harus diketahui browser agar halaman bisa memanggil backend,
 * dan sejak awal sudah dipakai publik (link/QR halaman Visitor, Security, Admin).
 * URL ini BUKAN kredensial: seluruh hak akses tetap diperiksa di backend
 * (login, token sesi, peran admin/security).
 *
 * JANGAN menaruh Spreadsheet ID, Folder ID, password, token, atau data lain di file ini.
 */
window.APP_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzcnjo7R__8oYsWpSCqfqYgDTJ_yYaB7OxkU8awM1F0BXQBVKFDSVxPjmNuyJ1Qk2TM/exec'
};
