'use strict';
/*
 * «Обновить сейчас»: ставит запрос в приёмник заявок (Netlify Forms),
 * локальный Synergy Services Agent забирает его, обновляет источники,
 * добавляет 1–2 гипотезы и публикует дашборд. Страница ждёт
 * refresh-status.json.
 *
 * Приёмник заявок может быть на другом хосте (app/runtime-config.js):
 * тогда запрос отправляется cross-origin в режиме no-cors, а статус
 * читается с текущего (резервного) адреса дашборда.
 */
(function () {
  const form = document.getElementById('refresh-form');
  const button = document.getElementById('refresh-now');
  const status = document.getElementById('refresh-status');
  const stamp = document.getElementById('stamp');
  if (!form || !button || !status) return;

  const RUNTIME = window.SYNERGY_RUNTIME || {};
  const ENDPOINT = typeof RUNTIME.refreshEndpoint === 'string' ? RUNTIME.refreshEndpoint.trim() : '';
  const STATUS_URL = typeof RUNTIME.refreshStatusUrl === 'string' && RUNTIME.refreshStatusUrl
    ? RUNTIME.refreshStatusUrl
    : 'app/refresh-status.json';
  const REQUEST_KEY = 'synergy-refresh-request';
  const LAST_KEY = 'synergy-refresh-last';
  const POLL_MS = 5000;
  const MAX_WAIT_MS = 30 * 60 * 1000;
  const STALE_RUN_MS = 3 * 60 * 60 * 1000;
  const COOLDOWN_MS = 10 * 60 * 1000;
  let timer = null;
  let polling = false;

  const fmt = value => {
    if (!value) return '—';
    const d = new Date(value);
    if (Number.isNaN(+d)) return String(value);
    return d.toLocaleDateString('ru-RU') + ', ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };
  const store = {
    get(key) { try { return localStorage.getItem(key) || ''; } catch { return ''; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} },
    remove(key) { try { localStorage.removeItem(key); } catch {} }
  };
  const readRequest = () => store.get(REQUEST_KEY);
  const saveRequest = value => store.set(REQUEST_KEY, value);
  const clearRequest = () => store.remove(REQUEST_KEY);

  const setStatus = (text, kind = '') => {
    status.textContent = text;
    status.dataset.kind = kind;
  };
  const setRunning = text => {
    button.disabled = true;
    button.textContent = 'Обновление идёт…';
    button.setAttribute('aria-busy', 'true');
    setStatus(text, 'running');
  };
  const setIdle = () => {
    button.disabled = false;
    button.textContent = 'Обновить сейчас';
    button.removeAttribute('aria-busy');
  };

  const isCooldown = data => data && (data.outcome === 'cooldown' || data.state === 'cooldown');
  const publicationFailed = data =>
    data && (data.outcome === 'publication_error' || data.publication_state === 'failed');
  const cooldownLeft = () => {
    const last = Number(store.get(LAST_KEY) || 0);
    if (!last) return 0;
    return Math.max(0, COOLDOWN_MS - (Date.now() - last));
  };
  const RECENT_MS = 6 * 60 * 60 * 1000;
  const isRecent = data => {
    const ts = Date.parse((data && (data.updated_at || data.finished_at)) || '');
    return Number.isFinite(ts) && Date.now() - ts < RECENT_MS;
  };
  const cooldownActive = data => {
    const until = Date.parse((data && data.cooldown_until) || '');
    return Number.isFinite(until) && until > Date.now();
  };

  const showDone = (data, reload) => {
    if (isCooldown(data)) {
      setIdle();
      clearRequest();
      setStatus(data.message || 'Обновление уже выполнялось недавно. Повторите через несколько минут.', 'running');
      return;
    }
    if (data.state === 'error' || publicationFailed(data)) {
      setIdle();
      clearRequest();
      setStatus(
        data.message || (publicationFailed(data)
          ? 'Данные обновлены локально, но публичная версия не обновлена.'
          : 'Агент не смог завершить обновление.'),
        'error'
      );
      return;
    }
    const count = Number(data.hypothesis_count || (data.new_hypotheses || []).length || 0);
    const partial = data.partial === true;
    setIdle();
    if (data.checked && stamp) stamp.textContent = 'Дата обновления · ' + fmt(data.checked);
    clearRequest();
    if (reload) {
      const hypotheses = count > 0 ? ' · новых гипотез: ' + count : ' · новых гипотез нет';
      setStatus(
        'Готово' + hypotheses + (partial ? ' · часть источников недоступна' : '') + '. Загружаю все вкладки…',
        partial ? 'running' : 'done'
      );
      setTimeout(() => location.reload(), 1400);
    } else {
      setStatus('', 'done');
    }
  };

  async function fetchStatus() {
    try {
      const response = await fetch(STATUS_URL + '?ts=' + Date.now(), {
        cache: 'no-store',
        headers: { 'Accept': 'application/json' }
      });
      if (!response.ok) return null;
      return await response.json();
    } catch {
      return null;
    }
  }

  async function poll(requestedAt) {
    if (polling) return;
    polling = true;
    try {
      const data = await fetchStatus();
      const matched = data && (
        data.requested_at === requestedAt ||
        (data.finished_at && new Date(data.finished_at) >= new Date(requestedAt))
      );
      if (matched && data.finished_at) {
        showDone(data, true);
        return;
      }
      if (data && data.state === 'running') {
        setRunning(data.message || 'ИИ-агент обновляет источники и гипотезы…');
      } else if (data && data.state === 'queued') {
        setRunning('Запрос в очереди. ИИ-агент скоро начнёт обновление…');
      } else {
        setRunning('Запрос отправлен. ИИ-агент обновляет источники и гипотезы…');
      }
      if (Date.now() - new Date(requestedAt).getTime() > MAX_WAIT_MS) {
        setIdle();
        setStatus('Обновление идёт дольше обычного. Проверьте статус позже.', 'running');
        clearRequest();
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(() => poll(requestedAt), POLL_MS);
    } finally {
      polling = false;
    }
  }

  async function send(body) {
    const target = ENDPOINT || '/';
    let crossOrigin = false;
    try {
      crossOrigin = new URL(target, location.href).origin !== location.origin;
    } catch {
      crossOrigin = false;
    }
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      cache: 'no-store'
    };
    if (crossOrigin) {
      // Netlify Forms принимает заявку с другого хоста. Ответ opaque —
      // поэтому факт доставки подтверждает только появление статуса.
      await fetch(target, { ...options, mode: 'no-cors' });
      return;
    }
    const response = await fetch(target, options);
    if (!response.ok) throw new Error('HTTP ' + response.status);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    const wait = cooldownLeft();
    if (wait > 0) {
      const minutes = Math.max(1, Math.ceil(wait / 60000));
      setIdle();
      setStatus(`Обновление уже выполнялось недавно. Повторите через ${minutes} мин.`, 'running');
      return;
    }
    const requestedAt = new Date().toISOString();
    const body = new URLSearchParams(new FormData(form));
    body.set('form-name', 'refresh-now');
    body.set('requested_at', requestedAt);
    body.set('source', 'dashboard');
    button.disabled = true;
    button.textContent = 'Отправляю…';
    setStatus('Отправляю запрос ИИ-агенту…');
    try {
      await send(body);
      store.set(LAST_KEY, String(Date.now()));
      saveRequest(requestedAt);
      setRunning('Запрос принят. ИИ-агент обновляет источники и гипотезы…');
      poll(requestedAt);
    } catch (error) {
      setIdle();
      setStatus('Не удалось отправить запрос. Попробуйте ещё раз.', 'error');
    }
  });

  (async function init() {
    const data = await fetchStatus();
    const requested = readRequest();
    const runningFresh = data && data.state === 'running' && data.updated_at &&
      Date.now() - new Date(data.updated_at).getTime() < STALE_RUN_MS;
    if (requested) {
      const matched = data && (
        data.requested_at === requested ||
        (data.finished_at && new Date(data.finished_at) >= new Date(requested))
      );
      if (matched && data.finished_at) {
        showDone(data, true);
      } else {
        setRunning('ИИ-агент обновляет источники и гипотезы…');
        poll(requested);
      }
      return;
    }
    if (runningFresh) {
      setRunning(data.message || 'Идёт обновление источников и гипотез…');
      poll(data.requested_at || new Date().toISOString());
      return;
    }
    if (data && data.finished_at) {
      if (isCooldown(data) && cooldownActive(data)) {
        setStatus(data.message || 'Обновление уже выполнялось недавно. Повторите через несколько минут.', 'running');
      } else if ((data.state === 'error' || publicationFailed(data)) && isRecent(data)) {
        setStatus(data.message || 'Прошлое обновление завершилось с ошибкой.', 'error');
      } else if (data.state === 'done') {
        setStatus('', 'done');
      }
    }
  })();
})();
