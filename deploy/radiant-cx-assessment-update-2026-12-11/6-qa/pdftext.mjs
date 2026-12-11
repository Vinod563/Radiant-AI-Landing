// Pull visible text out of a @react-pdf/renderer PDF (Flate streams, hex/literal strings in TJ/Tj).
import zlib from 'zlib'
export function pdfText(buf) {
  const s = buf.toString('latin1'); let out = ''
  const re = /stream\r?\n/g; let m
  while ((m = re.exec(s))) {
    const start = m.index + m[0].length, end = s.indexOf('endstream', start)
    if (end < 0) break
    let data; try { data = zlib.inflateSync(Buffer.from(s.slice(start, end), 'latin1')).toString('latin1') } catch { continue }
    for (const t of data.matchAll(/\[(.*?)\]\s*TJ|<([0-9a-fA-F]+)>\s*Tj|\((.*?)\)\s*Tj/g)) {
      const chunk = t[1] ?? (t[2] ? `<${t[2]}>` : `(${t[3]})`)
      for (const p of chunk.matchAll(/<([0-9a-fA-F]+)>|\(((?:\\.|[^\\)])*)\)|(-?\d+(?:\.\d+)?)/g)) {
        if (p[1]) out += Buffer.from(p[1], 'hex').toString('latin1')
        else if (p[2] !== undefined) out += p[2].replace(/\\(.)/g, '$1')
        else if (p[3] && Number(p[3]) < -200) out += ' '
      }
      out += '\n'
    }
  }
  return out
}
