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
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#D6D0C4" strokeWidth="0.6" strokeOpacity="0.6" />
          </pattern>
        </defs>
        <rect width="460" height="280" fill="url(#grid-edumic)" />

        <text x="20" y="24" fontFamily="var(--font-mono), monospace" fontSize="9.5" fill="#69635B">
          SYS.ARCH // EDUMIC REAL-TIME PIPELINE
        </text>

        {/* Stage 1: Acoustic Input & Filter */}
        <rect x="20" y="54" width="118" height="78" fill="#FAF9F5" stroke="#141413" strokeWidth="1.2" />
        <text x="30" y="74" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#C2410C">
          01 / ACQUISITION
        </text>
        <text x="30" y="94" fontFamily="var(--font-sans), sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
          Classroom Mic
        </text>
        <text x="30" y="112" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#4E4A44">
          Noise Filtering
        </text>

        <path d="M138 93H168" stroke="#141413" strokeWidth="1.2" />
        <polygon points="168,89 175,93 168,97" fill="#141413" />

        {/* Stage 2: ESP32 */}
        <rect x="175" y="54" width="110" height="78" fill="#FAF9F5" stroke="#141413" strokeWidth="1.2" />
        <text x="185" y="74" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#C2410C">
          02 / EDGE MCU
        </text>
        <text x="185" y="94" fontFamily="var(--font-sans), sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
          ESP32 Node
        </text>
        <text x="185" y="112" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#4E4A44">
          Stream + Preproc
        </text>

        <path d="M285 93H315" stroke="#141413" strokeWidth="1.2" />
        <polygon points="315,89 322,93 315,97" fill="#141413" />

        {/* Stage 3: Speech + NLP */}
        <rect x="322" y="54" width="118" height="78" fill="#FAF9F5" stroke="#C2410C" strokeWidth="1.4" />
        <text x="332" y="74" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#C2410C">
          03 / PYTHON NLP
        </text>
        <text x="332" y="94" fontFamily="var(--font-sans), sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
          Speech → Text
        </text>
        <text x="332" y="112" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#4E4A44">
          NLP Extraction
        </text>

        {/* Branch down to Outputs */}
        <path d="M381 132V156H85V178" fill="none" stroke="#B5AEA0" strokeWidth="1.1" />
        <path d="M230 156V178" fill="none" stroke="#B5AEA0" strokeWidth="1.1" />
        <path d="M381 156V178" fill="none" stroke="#B5AEA0" strokeWidth="1.1" />

        {/* Outputs */}
        <rect x="20" y="178" width="130" height="68" fill="#F6F4EF" stroke="#B5AEA0" strokeWidth="1" />
        <text x="30" y="200" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#4E4A44">
          OUTPUT // A
        </text>
        <text x="30" y="220" fontFamily="var(--font-sans), sans-serif" fontSize="11" fontWeight="600" fill="#141413">
          Lecture Summaries
        </text>

        <rect x="165" y="178" width="130" height="68" fill="#F6F4EF" stroke="#B5AEA0" strokeWidth="1" />
        <text x="175" y="200" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#4E4A44">
          OUTPUT // B
        </text>
        <text x="175" y="220" fontFamily="var(--font-sans), sans-serif" fontSize="11" fontWeight="600" fill="#141413">
          Key Formulas &amp; MCQs
        </text>

        <rect x="310" y="178" width="130" height="68" fill="#F6F4EF" stroke="#B5AEA0" strokeWidth="1" />
        <text x="320" y="200" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#4E4A44">
          OUTPUT // C
        </text>
        <text x="320" y="220" fontFamily="var(--font-sans), sans-serif" fontSize="11" fontWeight="600" fill="#141413">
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
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#D6D0C4" strokeWidth="0.6" strokeOpacity="0.6" />
          </pattern>
        </defs>
        <rect width="460" height="280" fill="url(#grid-medivue)" />

        <text x="20" y="24" fontFamily="var(--font-mono), monospace" fontSize="9.5" fill="#69635B">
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
            <rect x="20" y={sensor.y} width="124" height="36" fill="#FAF9F5" stroke="#141413" strokeWidth="1.1" />
            <text x="32" y={sensor.y + 22} fontFamily="var(--font-mono), monospace" fontSize="9.5" fill="#141413">
              {sensor.label}
            </text>
            <line x1="144" y1={sensor.y + 18} x2="178" y2="136" stroke="#B5AEA0" strokeWidth="1.1" />
          </g>
        ))}

        {/* MCU Core */}
        <rect x="178" y="84" width="122" height="104" fill="#FAF9F5" stroke="#141413" strokeWidth="1.4" />
        <text x="190" y="106" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#C2410C">
          EMBEDDED CORE
        </text>
        <text x="190" y="128" fontFamily="var(--font-sans), sans-serif" fontSize="12" fontWeight="600" fill="#141413">
          Arduino / ESP32
        </text>
        <text x="190" y="148" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#4E4A44">
          Continuous Sampling
        </text>
        <text x="190" y="164" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#4E4A44">
          Anomaly Thresholds
        </text>

        {/* Output Triggers */}
        <path d="M300 116H330" stroke="#C2410C" strokeWidth="1.3" />
        <polygon points="330,112 337,116 330,120" fill="#C2410C" />

        <path d="M300 158H330" stroke="#141413" strokeWidth="1.2" />
        <polygon points="330,154 337,158 330,162" fill="#141413" />

        <rect x="337" y="84" width="104" height="58" fill="#F7E8E1" stroke="#C2410C" strokeWidth="1.2" />
        <text x="347" y="106" fontFamily="var(--font-mono), monospace" fontSize="8.5" fill="#9A3412">
          CRITICAL EVENT
        </text>
        <text x="347" y="124" fontFamily="var(--font-sans), sans-serif" fontSize="11" fontWeight="600" fill="#141413">
          Emergency Alert
        </text>

        <rect x="337" y="154" width="104" height="58" fill="#FAF9F5" stroke="#141413" strokeWidth="1.1" />
        <text x="347" y="176" fontFamily="var(--font-mono), monospace" fontSize="8.5" fill="#69635B">
          CAREGIVER CHANNEL
        </text>
        <text x="347" y="194" fontFamily="var(--font-sans), sans-serif" fontSize="11" fontWeight="600" fill="#141413">
          Instant Dispatch
        </text>
      </svg>
    )
  }

  return null
}
