export function fmtJPY(n, decimals = 0) {
  if (n === null || n === undefined) return '—';
  return '¥' + Number(n).toLocaleString('ja-JP', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function fmtPct(n, decimals = 2) {
  if (n === null || n === undefined) return '—';
  const sign = n >= 0 ? '+' : '';
  return sign + Number(n).toFixed(decimals) + '%';
}

export function fmtChange(n) {
  if (n === null || n === undefined) return '—';
  const sign = n >= 0 ? '+' : '';
  return sign + Math.round(n).toLocaleString('ja-JP');
}

export function fmtLargeJPY(n) {
  if (n >= 1_000_000_000_000) return '¥' + (n / 1_000_000_000_000).toFixed(1) + '兆';
  if (n >= 100_000_000) return '¥' + (n / 100_000_000).toFixed(0) + '億';
  if (n >= 10_000) return '¥' + (n / 10_000).toFixed(0) + '万';
  return '¥' + n.toLocaleString('ja-JP');
}

export function fmtMarketCapB(billions) {
  return '¥' + billions.toLocaleString('ja-JP') + '億';
}

export function fmtVolume(v) {
  if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + 'M';
  if (v >= 1_000) return (v / 1_000).toFixed(0) + 'K';
  return v.toString();
}

export function fmtJSTTime(ts) {
  return new Date(ts).toLocaleTimeString('ja-JP', {
    timeZone: 'Asia/Tokyo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function fmtJSTDate(ts) {
  return new Date(ts).toLocaleDateString('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export function getChangeColor(n) {
  if (n > 0) return '#00ff88';
  if (n < 0) return '#ff3344';
  return '#ffaa00';
}

export function timeAgoEn(ts) {
  const diff = (Date.now() - ts) / 1000;
  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function fmtJPYBillions(n) {
  if (Math.abs(n) >= 1000) return (n / 1000).toFixed(1) + 'T';
  return n.toFixed(1) + 'B';
}

export function timeAgoJa(ts) {
  const diff = (Date.now() - ts) / 1000;
  if (diff < 60) return `${Math.floor(diff)}秒前`;
  if (diff < 3600) return `${Math.floor(diff / 60)}分前`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}時間前`;
  return `${Math.floor(diff / 86400)}日前`;
}

export function fmtUptime(startTs) {
  const elapsed = Math.floor((Date.now() - startTs) / 1000);
  const h = Math.floor(elapsed / 3600).toString().padStart(2, '0');
  const m = Math.floor((elapsed % 3600) / 60).toString().padStart(2, '0');
  const s = (elapsed % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
}
