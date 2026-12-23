window.TELEGRAM_REPORTS={"reports":[],"sources":{},"status":[{"name":"Business Incognita","url":"https://t.me/s/businessincognita","username":"businessincognita","checked":"2026-12-23T11:02:24+00:00","state":"network_error","message":"<urlopen error [WinError 10051] Сделана попытка выполнить операцию на сокете при отключенной сети>"},{"name":"Экспертосфера","url":"https://t.me/s/expertosphere","username":"expertosphere","checked":"2026-12-23T11:03:07+00:00","state":"network_error","message":"<urlopen error [WinError 10051] Сделана попытка выполнить операцию на сокете при отключенной сети>"},{"name":"Frontier","url":"https://t.me/s/frontier_trends","username":"frontier_trends","checked":"2026-12-23T11:03:49+00:00","state":"network_error","message":"<urlopen error [WinError 10051] Сделана попытка выполнить операцию на сокете при отключенной сети>"},{"name":"Telegram user session","state":"not_configured","message":"TELEGRAM_API_ID не задан","checked":"2026-12-23T11:04:32+00:00"}]};
if (window.REPORT_ARCHIVE) {
  window.REPORT_ARCHIVE.reports = window.REPORT_ARCHIVE.reports || [];
  window.REPORT_ARCHIVE.sources = window.REPORT_ARCHIVE.sources || {};
  window.REPORT_ARCHIVE.reports.push(...window.TELEGRAM_REPORTS.reports);
  Object.assign(window.REPORT_ARCHIVE.sources, window.TELEGRAM_REPORTS.sources);
  if (window.RESEARCH_ARCHIVE) Object.assign(window.RESEARCH_ARCHIVE.sources, window.TELEGRAM_REPORTS.sources);
}
