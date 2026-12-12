import { LABOR_LINE } from '../data/laborLine.js'

// Company line: white through the semicolon, orange after it.
export default function LaborLine({ text = LABOR_LINE }) {
  const i = text.indexOf(';')
  if (i < 0) return <span className="text-signal">{text}</span>
  return (
    <>
      <span className="text-white">{text.slice(0, i + 1)}</span>
      <span className="text-signal">{text.slice(i + 1)}</span>
    </>
  )
}
