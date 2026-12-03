'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Pose {
  id: 'idle' | 'sense' | 'actuate'
  label: string
  stage: string
  theta1: number
  theta2: number
  theta3: number
}

const POSES: Pose[] = [
  { id: 'idle', label: 'IDLE', stage: 'HOME FRAME', theta1: -48, theta2: 38, theta3: 18 },
  { id: 'sense', label: 'SENSE', stage: 'TARGET LOCK', theta1: -64, theta2: 52, theta3: 8 },
  { id: 'actuate', label: 'ACTUATE', stage: 'END-EFFECTOR', theta1: -34, theta2: 64, theta3: -14 },
]

function degToRad(deg: number) {
  return (deg * Math.PI) / 180
}

export function HeroSchematic() {
  const [poseIndex, setPoseIndex] = useState(1)
  const active = POSES[poseIndex]

  // Compute 3-DOF planar arm kinematics in SVG coordinates (base at x=56, y=124)
  const base = { x: 56, y: 124 }
  const l1 = 56
  const l2 = 46
  const l3 = 28

  const a1 = degToRad(active.theta1)
  const a2 = degToRad(active.theta1 + active.theta2)
  const a3 = degToRad(active.theta1 + active.theta2 + active.theta3)

  const j1 = {
    x: base.x + l1 * Math.cos(a1),
    y: base.y + l1 * Math.sin(a1),
  }
  const j2 = {
    x: j1.x + l2 * Math.cos(a2),
    y: j1.y + l2 * Math.sin(a2),
  }
  const ee = {
    x: j2.x + l3 * Math.cos(a3),
    y: j2.y + l3 * Math.sin(a3),
  }

  // Normalized coordinates relative to base (in mm-equivalent display units)
  const normX = Math.round((ee.x - base.x) * 2.2)
  const normY = Math.round((base.y - ee.y) * 2.2)

  return (
    <div className="border border-rule bg-paper-elevated p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rule">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle whitespace-nowrap">
          3-DOF KINEMATIC
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent whitespace-nowrap">
          {active.stage}
        </span>
      </div>

      <div className="pt-3 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-[1.35fr_0.85fr] gap-3 items-center">
          {/* Vector Kinematic Frame */}
          <svg
            viewBox="0 0 230 146"
            className="w-full h-auto border border-rule/80 bg-paper"
            role="img"
            aria-label={`Interactive 3-DOF robotic manipulator kinematic diagram in ${active.label} state`}
          >
          {/* Subtle coordinate grid */}
          <defs>
            <pattern id="hero-draft-grid" width="18" height="18" patternUnits="userSpaceOnUse">
              <path
                d="M 18 0 L 0 0 0 18"
                fill="none"
                stroke="#D6D0C4"
                strokeWidth="0.6"
                strokeOpacity="0.65"
              />
            </pattern>
          </defs>
          <rect width="230" height="146" fill="url(#hero-draft-grid)" />

          {/* Reference axes */}
          <line x1="20" y1="124" x2="212" y2="124" stroke="#B5AEA0" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="56" y1="18" x2="56" y2="136" stroke="#B5AEA0" strokeWidth="0.9" strokeDasharray="3 3" />

          {/* Reach arc */}
          <circle
            cx={base.x}
            cy={base.y}
            r="96"
            fill="none"
            stroke="#D6D0C4"
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />

          {/* Base mount */}
          <rect x="42" y="124" width="28" height="8" fill="#141413" />
          <line x1="34" y1="132" x2="78" y2="132" stroke="#141413" strokeWidth="1.2" />

          {/* Links */}
          <line
            x1={base.x}
            y1={base.y}
            x2={j1.x}
            y2={j1.y}
            stroke="#141413"
            strokeWidth="2.4"
            className="transition-all duration-300"
          />
          <line
            x1={j1.x}
            y1={j1.y}
            x2={j2.x}
            y2={j2.y}
            stroke="#141413"
            strokeWidth="2"
            className="transition-all duration-300"
          />
          <line
            x1={j2.x}
            y1={j2.y}
            x2={ee.x}
            y2={ee.y}
            stroke="#C2410C"
            strokeWidth="1.8"
            className="transition-all duration-300"
          />

          {/* Joints */}
          <circle cx={base.x} cy={base.y} r="4" fill="#FAF9F5" stroke="#141413" strokeWidth="1.6" />
          <circle cx={j1.x} cy={j1.y} r="3.6" fill="#FAF9F5" stroke="#141413" strokeWidth="1.5" className="transition-all duration-300" />
          <circle cx={j2.x} cy={j2.y} r="3.2" fill="#FAF9F5" stroke="#141413" strokeWidth="1.5" className="transition-all duration-300" />

          {/* End effector & crosshair */}
          <g className="transition-all duration-300">
            <circle cx={ee.x} cy={ee.y} r="4.5" fill="#C2410C" />
            <circle cx={ee.x} cy={ee.y} r="9" fill="none" stroke="#C2410C" strokeWidth="0.9" strokeDasharray="2 2" />
          </g>

          {/* Coordinate readout label */}
          <text
            x="148"
            y="22"
            fontFamily="var(--font-mono), monospace"
            fontSize="8.5"
            fill="#4E4A44"
          >
            {`EE(${normX}, ${normY})`}
          </text>
        </svg>

          {/* Joint Angle Readouts */}
          <div className="grid grid-cols-3 sm:grid-cols-1 gap-1.5 font-mono text-[11px]">
            <div className="border border-rule bg-paper px-2.5 py-1.5 flex items-center justify-between gap-2">
              <span className="text-[10px] text-ink-subtle">θ₁</span>
              <span className="text-ink font-medium">{active.theta1}°</span>
            </div>
            <div className="border border-rule bg-paper px-2.5 py-1.5 flex items-center justify-between gap-2">
              <span className="text-[10px] text-ink-subtle">θ₂</span>
              <span className="text-ink font-medium">{active.theta2}°</span>
            </div>
            <div className="border border-rule bg-paper px-2.5 py-1.5 flex items-center justify-between gap-2">
              <span className="text-[10px] text-ink-subtle">θ₃</span>
              <span className="text-accent font-medium">{active.theta3}°</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Control loop states">
          {POSES.map((pose, idx) => (
            <button
              key={pose.id}
              type="button"
              onClick={() => setPoseIndex(idx)}
              aria-pressed={poseIndex === idx}
              className={cn(
                'py-2 px-2 font-mono text-[10px] tracking-[0.1em] border transition-colors min-h-[36px] whitespace-nowrap',
                poseIndex === idx
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper text-ink-muted border-rule hover:border-ink hover:text-ink'
              )}
            >
              {pose.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
