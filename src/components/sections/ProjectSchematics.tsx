import { ProjectDiagramId } from '@/data/portfolio'

interface ProjectSchematicProps {
  diagramId: ProjectDiagramId
  title: string
}

export function ProjectSchematic({ diagramId, title }: ProjectSchematicProps) {
  if (diagramId === 'edumic') {
    return (
      <svg
        viewBox="0 0 460 280"
        className="w-full h-full"
        role="img"
        aria-label={`System architecture diagram for ${title}`}
      >
        <defs>
          <pattern id="grid-edumic" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="var(--border)"
              strokeWidth="0.6"
              strokeOpacity="0.6"
            />
          </pattern>
        </defs>
        <rect width="460" height="280" fill="url(#grid-edumic)" />

        <text
          x="20"
          y="24"
          fontFamily="var(--font-mono), monospace"
          fontSize="9.5"
          fill="var(--text-subtle)"
        >
          SYS.ARCH // EDUMIC REAL-TIME PIPELINE
        </text>

        {/* Stage 1: Acoustic Input & Filter */}
        <rect
          x="20"
          y="54"
          width="118"
          height="78"
          fill="var(--surface-2)"
          stroke="var(--text)"
          strokeWidth="1.2"
        />
        <text x="30" y="74" fontFamily="var(--font-mono), monospace" fontSize="9" fill="var(--accent)">
          01 / ACQUISITION
        </text>
        <text
          x="30"
          y="94"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11.5"
          fontWeight="600"
          fill="var(--text)"
        >
          Classroom Mic
        </text>
        <text
          x="30"
          y="112"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          fill="var(--text-muted)"
        >
          Noise Filtering
        </text>

        <path d="M138 93H168" stroke="var(--text)" strokeWidth="1.2" />
        <polygon points="168,89 175,93 168,97" fill="var(--text)" />

        {/* Stage 2: ESP32 */}
        <rect
          x="175"
          y="54"
          width="110"
          height="78"
          fill="var(--surface-2)"
          stroke="var(--text)"
          strokeWidth="1.2"
        />
        <text x="185" y="74" fontFamily="var(--font-mono), monospace" fontSize="9" fill="var(--accent)">
          02 / EDGE MCU
        </text>
        <text
          x="185"
          y="94"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11.5"
          fontWeight="600"
          fill="var(--text)"
        >
          ESP32 Node
        </text>
        <text
          x="185"
          y="112"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          fill="var(--text-muted)"
        >
          Stream + Preproc
        </text>

        <path d="M285 93H315" stroke="var(--text)" strokeWidth="1.2" />
        <polygon points="315,89 322,93 315,97" fill="var(--text)" />

        {/* Stage 3: Speech + NLP */}
        <rect
          x="322"
          y="54"
          width="118"
          height="78"
          fill="var(--surface-2)"
          stroke="var(--accent)"
          strokeWidth="1.4"
        />
        <text x="332" y="74" fontFamily="var(--font-mono), monospace" fontSize="9" fill="var(--accent)">
          03 / PYTHON NLP
        </text>
        <text
          x="332"
          y="94"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11.5"
          fontWeight="600"
          fill="var(--text)"
        >
          Speech → Text
        </text>
        <text
          x="332"
          y="112"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          fill="var(--text-muted)"
        >
          NLP Extraction
        </text>

        {/* Branch down to Outputs */}
        <path d="M381 132V156H85V178" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
        <path d="M230 156V178" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
        <path d="M381 156V178" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />

        {/* Outputs */}
        <rect
          x="20"
          y="178"
          width="130"
          height="68"
          fill="var(--bg)"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
        <text
          x="30"
          y="200"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          fill="var(--text-muted)"
        >
          OUTPUT // A
        </text>
        <text
          x="30"
          y="220"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="var(--text)"
        >
          Lecture Summaries
        </text>

        <rect
          x="165"
          y="178"
          width="130"
          height="68"
          fill="var(--bg)"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
        <text
          x="175"
          y="200"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          fill="var(--text-muted)"
        >
          OUTPUT // B
        </text>
        <text
          x="175"
          y="220"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="var(--text)"
        >
          Key Formulas &amp; MCQs
        </text>

        <rect
          x="310"
          y="178"
          width="130"
          height="68"
          fill="var(--bg)"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
        <text
          x="320"
          y="200"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          fill="var(--text-muted)"
        >
          OUTPUT // C
        </text>
        <text
          x="320"
          y="220"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="var(--text)"
        >
          Cloud Web Archive
        </text>
      </svg>
    )
  }

  if (diagramId === 'medivue') {
    return (
      <svg
        viewBox="0 0 460 280"
        className="w-full h-full"
        role="img"
        aria-label={`System architecture diagram for ${title}`}
      >
        <defs>
          <pattern id="grid-medivue" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="var(--border)"
              strokeWidth="0.6"
              strokeOpacity="0.6"
            />
          </pattern>
        </defs>
        <rect width="460" height="280" fill="url(#grid-medivue)" />

        <text
          x="20"
          y="24"
          fontFamily="var(--font-mono), monospace"
          fontSize="9.5"
          fill="var(--text-subtle)"
        >
          SYS.ARCH // MEDIVUE TELEMETRY &amp; ALERT LOOP
        </text>

        {/* Sensor Column */}
        {[
          { y: 46, label: 'HEART RATE' },
          { y: 94, label: 'SpO2 OXIMETRY' },
          { y: 142, label: 'BODY TEMP' },
          { y: 190, label: 'FALL DETECTION' },
        ].map((sensor) => (
          <g key={sensor.label}>
            <rect
              x="20"
              y={sensor.y}
              width="124"
              height="36"
              fill="var(--surface-2)"
              stroke="var(--text)"
              strokeWidth="1.1"
            />
            <text
              x="32"
              y={sensor.y + 22}
              fontFamily="var(--font-mono), monospace"
              fontSize="9.5"
              fill="var(--text)"
            >
              {sensor.label}
            </text>
            <line
              x1="144"
              y1={sensor.y + 18}
              x2="178"
              y2="136"
              stroke="var(--border-strong)"
              strokeWidth="1.1"
            />
          </g>
        ))}

        {/* MCU Core */}
        <rect
          x="178"
          y="84"
          width="122"
          height="104"
          fill="var(--surface-2)"
          stroke="var(--text)"
          strokeWidth="1.4"
        />
        <text x="190" y="106" fontFamily="var(--font-mono), monospace" fontSize="9" fill="var(--accent)">
          EMBEDDED CORE
        </text>
        <text
          x="190"
          y="128"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="12"
          fontWeight="600"
          fill="var(--text)"
        >
          Arduino / ESP32
        </text>
        <text
          x="190"
          y="148"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          fill="var(--text-muted)"
        >
          Continuous Sampling
        </text>
        <text
          x="190"
          y="164"
          fontFamily="var(--font-mono), monospace"
          fontSize="9"
          fill="var(--text-muted)"
        >
          Anomaly Thresholds
        </text>

        {/* Output Triggers */}
        <path d="M300 116H330" stroke="var(--accent)" strokeWidth="1.3" />
        <polygon points="330,112 337,116 330,120" fill="var(--accent)" />

        <path d="M300 158H330" stroke="var(--text)" strokeWidth="1.2" />
        <polygon points="330,154 337,158 330,162" fill="var(--text)" />

        <rect
          x="337"
          y="84"
          width="104"
          height="58"
          fill="var(--accent-tint)"
          stroke="var(--accent)"
          strokeWidth="1.2"
        />
        <text
          x="347"
          y="106"
          fontFamily="var(--font-mono), monospace"
          fontSize="8.5"
          fill="var(--accent-hover)"
        >
          CRITICAL EVENT
        </text>
        <text
          x="347"
          y="124"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="var(--text)"
        >
          Emergency Alert
        </text>

        <rect
          x="337"
          y="154"
          width="104"
          height="58"
          fill="var(--surface-2)"
          stroke="var(--text)"
          strokeWidth="1.1"
        />
        <text
          x="347"
          y="176"
          fontFamily="var(--font-mono), monospace"
          fontSize="8.5"
          fill="var(--text-subtle)"
        >
          CAREGIVER CHANNEL
        </text>
        <text
          x="347"
          y="194"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="var(--text)"
        >
          Instant Dispatch
        </text>
      </svg>
    )
  }

  return null
}
