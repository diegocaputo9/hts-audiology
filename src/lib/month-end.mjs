/**
 * True during the last ten days of the month at the clinic, whatever the visitor's own time zone.
 * @param {Date} [now]
 */
export function isMonthEnding(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now);
  const [year, month, day] = ['year', 'month', 'day'].map(type => Number(parts.find(part => part.type === type)?.value));
  return day > new Date(Date.UTC(year, month, 0)).getUTCDate() - 10;
}
