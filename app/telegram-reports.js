window.TELEGRAM_REPORTS={"reports":[],"sources":{},"status":[{"name":"Business Incognita","url":"https://t.me/s/businessincognita","username":"businessincognita","checked":"2026-12-16T10:00:01+00:00","state":"preview_disabled","message":"Публичный предпросмотр закрыт. Добавьте @synergy_analytics_bot администратором в канал или настройте Telethon по README."},{"name":"Экспертосфера","url":"https://t.me/s/expertosphere","username":"expertosphere","checked":"2026-12-16T10:00:02+00:00","state":"preview_disabled","message":"Публичный предпросмотр закрыт. Добавьте @synergy_analytics_bot администратором в канал или настройте Telethon по README."},{"name":"Frontier","url":"https://t.me/s/frontier_trends","username":"frontier_trends","checked":"2026-12-16T10:00:03+00:00","state":"preview_disabled","message":"Публичный предпросмотр закрыт. Добавьте @synergy_analytics_bot администратором в канал или настройте Telethon по README."},{"name":"Telegram user session","state":"not_configured","message":"TELEGRAM_API_ID не задан","checked":"2026-12-16T10:00:05+00:00"}]};
if (window.REPORT_ARCHIVE) {
  window.REPORT_ARCHIVE.reports = window.REPORT_ARCHIVE.reports || [];
  window.REPORT_ARCHIVE.sources = window.REPORT_ARCHIVE.sources || {};
  window.REPORT_ARCHIVE.reports.push(...window.TELEGRAM_REPORTS.reports);
  Object.assign(window.REPORT_ARCHIVE.sources, window.TELEGRAM_REPORTS.sources);
  if (window.RESEARCH_ARCHIVE) Object.assign(window.RESEARCH_ARCHIVE.sources, window.TELEGRAM_REPORTS.sources);
}
