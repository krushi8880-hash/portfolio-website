// Escape text, then turn *Latin name* into an italic botanical name.
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const bot = (s: string) => esc(s).replace(/\*([^*]+)\*/g, '<i class="bot">$1</i>');
