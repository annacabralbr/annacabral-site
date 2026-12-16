// Etapas do processo: as 4 sempre visíveis (título + explicação), para quem só passa o olho.
// No computador ficam lado a lado; em telas estreitas, uma embaixo da outra.
// Ao passar o mouse ou focar, a coluna ganha um fundo suave. Respeita "reduzir movimento".
import { useEffect, useRef, useState, startTransition } from "react"
import { nw } from "../lib/nowidow"
import { useReducedMotion } from "framer-motion"

interface Props {
    items: [string, string][]
    panelHeight?: number
}

const FONT = "'Inter Tight', 'Inter', system-ui, sans-serif"

export default function ProcessAccordion({ items, panelHeight = 360 }: Props) {
    const reduce = useReducedMotion()
    const [hover, setHover] = useState(-1)
    const [wide, setWide] = useState(true)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const m = () => ref.current && startTransition(() => setWide(ref.current!.offsetWidth >= 820))
        m()
        const ro = new ResizeObserver(m)
        if (ref.current) ro.observe(ref.current)
        return () => ro.disconnect()
    }, [])

    const border = "1px solid #DAD9D4"

    return (
        <ol
            ref={ref as any}
            style={{
                width: "100%",
                margin: 0,
                padding: 0,
                listStyle: "none",
                display: "grid",
                gridTemplateColumns: wide ? `repeat(${items.length}, minmax(0, 1fr))` : "1fr",
                border: wide ? border : "none",
                borderTop: border,
                background: "#FAFAF7",
            }}
        >
            {items.map(([title, body], i) => {
                const num = String(i + 1).padStart(2, "0")
                const on = hover === i
                return (
                    <li
                        key={i}
                        tabIndex={0}
                        onMouseEnter={() => setHover(i)}
                        onMouseLeave={() => setHover(-1)}
                        onFocus={() => setHover(i)}
                        onBlur={() => setHover(-1)}
                        style={{
                            minHeight: wide ? panelHeight : undefined,
                            padding: wide ? "28px 28px 32px" : "22px 0 26px",
                            borderLeft: wide && i > 0 ? border : "none",
                            borderBottom: wide ? "none" : border,
                            background: on && wide ? "#EDEDEA" : "transparent",
                            transition: reduce ? "none" : "background-color .4s",
                            display: "flex",
                            flexDirection: "column",
                            gap: wide ? 20 : 10,
                            color: "#15140F",
                            fontFamily: FONT,
                            outline: "none",
                        }}
                    >
                        <span style={{ fontSize: 13, color: "#73716C", letterSpacing: "0.08em" }}>{num}</span>
                        <span style={{ fontWeight: 700, fontSize: wide ? 28 : 22, letterSpacing: "-0.03em", lineHeight: 1.12 }}>{nw(title)}</span>
                        <span style={{ fontSize: wide ? 17 : 16, lineHeight: 1.55, color: "#3A3934", marginTop: wide ? "auto" : 0 }}>{nw(body)}</span>
                    </li>
                )
            })}
        </ol>
    )
}
