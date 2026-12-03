/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { personalInfo } from '@/data/portfolio'

export const alt = `${personalInfo.name} — ${personalInfo.title}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  let portraitSrc: string | null = null
  try {
    const imgPath = path.join(process.cwd(), 'public', 'images', 'profile.jpg')
    const buffer = await readFile(imgPath)
    portraitSrc = `data:image/jpeg;base64,${buffer.toString('base64')}`
  } catch {
    portraitSrc = null
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#111214',
          color: '#E8E6E1',
          padding: '44px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Outer architectural frame */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'row',
            border: '1px solid rgba(232, 230, 225, 0.16)',
            backgroundColor: '#181A1D',
            padding: '44px',
            justifyContent: 'space-between',
            alignItems: 'stretch',
          }}
        >
          {/* Left Editorial Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: portraitSrc ? '680px' : '100%',
              paddingRight: '32px',
            }}
          >
            {/* Top label */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  backgroundColor: '#E07A4B',
                }}
              />
              <span
                style={{
                  fontSize: '16px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#E07A4B',
                }}
              >
                ROBOTICS &amp; AI ENGINEERING · CAIR, IIT MANDI
              </span>
            </div>

            {/* Name & summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div
                style={{
                  fontSize: '68px',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  color: '#E8E6E1',
                }}
              >
                {personalInfo.name}
              </div>

              <div
                style={{
                  fontSize: '25px',
                  lineHeight: 1.4,
                  color: '#B2AEA6',
                }}
              >
                B.Tech CSE (Robotics &amp; AI) · 9.06 CGPA · Research Intern at CAIR, IIT Mandi
              </div>
            </div>

            {/* Bottom spec chips */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                gap: '12px',
                borderTop: '1px solid rgba(232, 230, 225, 0.14)',
                paddingTop: '24px',
              }}
            >
              {['Underwater Path Planning', 'ESP32 & Embedded IoT', "SemiXthon'26 · 2nd Place"].map(
                (label) => (
                  <div
                    key={label}
                    style={{
                      padding: '10px 16px',
                      border: '1px solid rgba(232, 230, 225, 0.18)',
                      backgroundColor: '#111214',
                      fontSize: '16px',
                      color: '#E8E6E1',
                    }}
                  >
                    {label}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Right Portrait Plate */}
          {portraitSrc && (
            <div
              style={{
                width: '320px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: '1px solid rgba(232, 230, 225, 0.16)',
                backgroundColor: '#111214',
                padding: '14px',
              }}
            >
              <img
                src={portraitSrc}
                alt={personalInfo.name}
                width={290}
                height={395}
                style={{
                  width: '290px',
                  height: '395px',
                  objectFit: 'cover',
                  objectPosition: 'top',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  letterSpacing: '0.12em',
                  color: '#918D85',
                  paddingTop: '10px',
                }}
              >
                <span>PORTFOLIO</span>
                <span>LPU · IIT MANDI</span>
              </div>
            </div>
          )}
        </div>
      </div>
    ),
    { ...size }
  )
}
