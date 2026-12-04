// Date helpers for <input type="date"> and display
export const toInputDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');
export const toDisplayDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', timeZone: 'UTC' }) : '';
