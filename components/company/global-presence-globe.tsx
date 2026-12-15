'use client'

import { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import 'echarts-gl'

const markets: [string, number, number][] = [
  ['USA', -98, 39], ['Australia', 134, -25], ['New Zealand', 174, -41], ['Sweden', 15, 62],
  ['South Africa', 24, -29], ['Uganda', 32, 1], ['Kenya', 38, 0], ['Tanzania', 35, -6],
  ['Lebanon', 35.9, 33.9], ['Syria', 38, 35], ['Jordan', 36, 31], ['UAE', 54, 24],
  ['Oman', 57, 21], ['Kuwait', 47.5, 29.3], ['Saudi Arabia', 45, 24], ['Malaysia', 102, 4],
  ['Hong Kong', 114.2, 22.3], ['Nepal', 84, 28], ['Bangladesh', 90, 24], ['Sri Lanka', 80.7, 7.9],
]

export function GlobalPresenceGlobe() {
  const host = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const element = host.current
    if (!element) return
    const canvas = document.createElement('canvas')
    if (!canvas.getContext('webgl') && !canvas.getContext('experimental-webgl')) {
      setFallback(true)
      return
    }

    let chart: echarts.ECharts | undefined
    try {
      chart = echarts.init(element, undefined, { renderer: 'canvas' })
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      chart.setOption({
        backgroundColor: 'transparent',
        globe: {
          baseTexture: '/img/globe/earth.jpg',
          shading: 'lambert',
          baseColor: '#102d4d',
          atmosphere: { show: true, glowPower: 5, glowColor: '#73b7e9' },
          light: { ambient: { intensity: 1 }, main: { intensity: 4, alpha: 35, beta: 35, shadow: false } },
          viewControl: { autoRotate: !reduced, autoRotateSpeed: 2, autoRotateAfterStill: 3, targetCoord: [78, 18], distance: 170 },
        },
        tooltip: { formatter: (params: { name?: string }) => `<strong>${params.name ?? 'Market listed by Autopack'}</strong><br/>Export market listed in company content` },
        series: [{
          type: 'scatter3D', coordinateSystem: 'globe',
          data: markets.map(([name, longitude, latitude]) => ({ name, value: [longitude, latitude, 0] })),
          symbolSize: 8,
          itemStyle: { color: '#e88962', opacity: 0.95, borderColor: '#fff2d8', borderWidth: 1 },
          label: { show: false },
          emphasis: { label: { show: true, formatter: '{b}', color: '#fff', fontSize: 12, backgroundColor: 'rgba(9,27,45,.78)', padding: [6, 8] }, itemStyle: { color: '#ffd19b' } },
        }],
      })
      const resize = () => chart?.resize()
      const observer = new ResizeObserver(resize)
      observer.observe(element)
      window.addEventListener('resize', resize)
      return () => { observer.disconnect(); window.removeEventListener('resize', resize); chart?.dispose() }
    } catch {
      chart?.dispose()
      setFallback(true)
    }
  }, [])

  return (
    <div className="global-globe-wrap">
      {fallback ? (
        <div className="global-globe-fallback" role="img" aria-label="Export markets listed by Autopack">
          <span className="global-globe-fallback__earth" aria-hidden="true">◎</span>
          <p>Export markets listed by Autopack</p>
          <ul>{markets.map(([name]) => <li key={name}>{name}</li>)}</ul>
        </div>
      ) : <div ref={host} className="global-globe" role="img" aria-label="Interactive globe showing export markets listed by Autopack" />}
      <p className="global-globe-note">Locations reflect the markets listed in Autopack’s supplied company content.</p>
    </div>
  )
}
