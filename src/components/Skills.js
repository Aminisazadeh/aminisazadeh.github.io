import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedText from './AnimatedText'

const skillsData = [
  {
    "pillar": "Advanced Electronics",
    "categories": [
      {
        "name": "Near-Source Cooling",
        "subSkills": [
          {
            "name": "Microchannel Heat Sinks & Cold Plates"
          },
          {
            "name": "Near-Junction Cooling"
          },
          {
            "name": "High-Heat-Flux (HHF) Design"
          },
          {
            "name": "Hotspot Mitigation"
          },
          {
            "name": "Thermal-Hydraulic Trade-offs"
          }
        ]
      },
      {
        "name": "Adaptive & Optimal Design",
        "subSkills": [
          {
            "name": "ThermoMechanoSensing (TMS)"
          },
          {
            "name": "Morphing Microsurfaces"
          },
          {
            "name": "Field-Aware Sensing & Actuation"
          },
          {
            "name": "PID-Based Adaptive Control"
          },
          {
            "name": "Topology Optimization (AminTopo)"
          },
          {
            "name": "Adjoint Sensitivities & MMA"
          },
          {
            "name": "Multiobjective Pareto Optimization"
          }
        ]
      },
      {
        "name": "Packaging & Reliability",
        "subSkills": [
          {
            "name": "2.5D / 3D-IC Packaging & Chiplets"
          },
          {
            "name": "Semiconductor Assembly Modeling"
          },
          {
            "name": "Microgap Capillary-Driven Flow"
          },
          {
            "name": "Epoxy Dispensing & Testing"
          },
          {
            "name": "Interface Stress & Warpage"
          },
          {
            "name": "Fit & Tolerance Analysis"
          },
          {
            "name": "JEDEC Thermal Metrics (θJA/θJC)"
          }
        ]
      },
      {
        "name": "Engineering Design & V&V",
        "subSkills": [
          {
            "name": "CAD (SolidWorks, CATIA, AutoCAD)"
          },
          {
            "name": "Prototyping, Drafting & Fabrication"
          },
          {
            "name": "DFM & Design of Experiments"
          },
          {
            "name": "DAQ & Instrumentation"
          },
          {
            "name": "Simulation-to-Test Correlation"
          },
          {
            "name": "Feasibility & Root-Cause Analysis"
          }
        ]
      }
    ]
  },
  {
    "pillar": "Energy and Sustainability",
    "categories": [
      {
        "name": "Datacenter Infrastructure",
        "subSkills": [
          {
            "name": "Air Cooling (CRAC/CRAH)"
          },
          {
            "name": "Liquid Cooling (DLC/DRC/Immersion)"
          },
          {
            "name": "Rear-Door Heat Exchangers"
          },
          {
            "name": "Hot/Cold Aisle Containment"
          },
          {
            "name": "Rack-to-Facility Integration"
          },
          {
            "name": "Heat Pipes & Vapor Chambers"
          }
        ]
      },
      {
        "name": "Performance Metrics & KPIs",
        "subSkills": [
          {
            "name": "PUE (Power Usage Effectiveness)"
          },
          {
            "name": "WUE (Water Usage Effectiveness)"
          },
          {
            "name": "CUE (Carbon Usage Effectiveness)"
          },
          {
            "name": "Energy Use Intensity (EUI) Reduction"
          }
        ]
      },
      {
        "name": "HVAC & Plant Systems",
        "subSkills": [
          {
            "name": "Chillers & Cooling Towers"
          },
          {
            "name": "Central Plant & HVAC Optimization"
          },
          {
            "name": "Continuous Commissioning (CC)"
          },
          {
            "name": "Economizer / Free Cooling"
          },
          {
            "name": "Field Testing & Thermal Validation"
          }
        ]
      },
      {
        "name": "Analysis Software",
        "subSkills": [
          {
            "name": "EnergyPlus"
          },
          {
            "name": "Engineering Equation Solver (EES)"
          },
          {
            "name": "NIST REFPROP"
          },
          {
            "name": "WinAM"
          }
        ]
      }
    ]
  },
  {
    "pillar": "Physics Fundamentals",
    "categories": [
      {
        "name": "Fluid Dynamics & Multiphase",
        "subSkills": [
          {
            "name": "Bubble Collapse & Re-entrant Jets"
          },
          {
            "name": "Rayleigh-Plesset Analysis"
          },
          {
            "name": "Non-Spherical Particle Rheology"
          },
          {
            "name": "Multiphase Flow & Boiling"
          },
          {
            "name": "CFD, CHT & FSI"
          },
          {
            "name": "Level-Set Tracking & ALE"
          },
          {
            "name": "AMR / ATA"
          }
        ]
      },
      {
        "name": "Multiscale Physics",
        "subSkills": [
          {
            "name": "MD (LAMMPS)"
          },
          {
            "name": "DFT (Gaussian16, Quantum ESPRESSO)"
          },
          {
            "name": "LBM (Palabos, UT-LBM)"
          },
          {
            "name": "Surface Evolver & Energy Minimization"
          },
          {
            "name": "Knudsen Number & Continuum Validity"
          },
          {
            "name": "Interfacial Transport & Adsorption"
          },
          {
            "name": "Molecular Energetics & Vibrations"
          },
          {
            "name": "OVITO & VESTA"
          }
        ]
      },
      {
        "name": "Numerical Methods & Tools",
        "subSkills": [
          {
            "name": "OpenFOAM & COMSOL"
          },
          {
            "name": "ANSYS Fluent / Icepak / Mechanical"
          },
          {
            "name": "FEniCSx / DOLFINx"
          },
          {
            "name": "Custom Solvers & UDF/UDE"
          },
          {
            "name": "Gmsh / Ansys Mesh / ICEM"
          },
          {
            "name": "ParaView & Tecplot"
          },
          {
            "name": "SpaceClaim & DesignModeler"
          }
        ]
      },
      {
        "name": "Thermodynamics & Combustion",
        "subSkills": [
          {
            "name": "Microscale Thermodynamics"
          },
          {
            "name": "Analytical Transient Heat Conduction"
          },
          {
            "name": "Evolving-Domain Heat Transfer"
          },
          {
            "name": "Analytical & Integral ROMs"
          },
          {
            "name": "Catalytic Micro-Combustion"
          },
          {
            "name": "Porous Media Transport"
          }
        ]
      }
    ]
  },
  {
    "pillar": "Machine Learning and AI",
    "categories": [
      {
        "name": "Scientific Computing & AI",
        "subSkills": [
          {
            "name": "Physics-Informed Neural Networks (PINNs)"
          },
          {
            "name": "Surrogate / Reduced-Order Models"
          },
          {
            "name": "Uncertainty & Sensitivity Analysis"
          },
          {
            "name": "Bayesian Inference"
          },
          {
            "name": "Monte Carlo Simulations"
          },
          {
            "name": "FFT & Wavelet Analysis"
          }
        ]
      },
      {
        "name": "Data Analytics",
        "subSkills": [
          {
            "name": "Fault Detection & Diagnosis (FDD)"
          },
          {
            "name": "Ensemble Regression Models"
          },
          {
            "name": "Time-Series Prediction (LSTM)"
          },
          {
            "name": "Mission-Critical Data Analytics"
          }
        ]
      },
      {
        "name": "Quantum Computing",
        "subSkills": [
          {
            "name": "Quantum Algorithms (Grover’s, Shor’s)"
          },
          {
            "name": "Network Flow Optimization"
          },
          {
            "name": "Qiskit"
          }
        ]
      },
      {
        "name": "Programming & HPC",
        "subSkills": [
          {
            "name": "Python, MATLAB & Simulink"
          },
          {
            "name": "C++ / Julia / R"
          },
          {
            "name": "PETSc & MPI"
          },
          {
            "name": "JAX & Automatic Differentiation"
          },
          {
            "name": "Git / GitHub & Shell/Bash"
          },
          {
            "name": "HPC & Workflow Automation"
          }
        ]
      }
    ]
  }
]

// Positions are relative to the measured canvas, not the viewport.
const box = (x, y, width, height) => ({ x, y, width, height })
const overlaps = (a, b, gap = 10) =>
  Math.abs(a.x - b.x) < (a.width + b.width) / 2 + gap &&
  Math.abs(a.y - b.y) < (a.height + b.height) / 2 + gap
const labelWidth = (name, min, max, font) =>
  Math.max(min, Math.min(max, Math.ceil(name.length * font + 28)))
const inside = (b, width, height) =>
  b.x - b.width / 2 >= 10 && b.x + b.width / 2 <= width - 10 &&
  b.y - b.height / 2 >= 10 && b.y + b.height / 2 <= height - 10

const layout = (width, height, pillarIndex, categoryIndex) => {
  const center = box(width / 2, height / 2, 228, 144)
  const pillars = skillsData.map((group, i) => box(
    width * (i % 2 === 0 ? 0.25 : 0.75),
    height * (i < 2 ? 0.27 : 0.73),
    labelWidth(group.pillar, 220, 270, 9), 64
  ))
  if (pillarIndex === null) return { center, pillars, categories: [], satellites: [] }
  const group = skillsData[pillarIndex]
  const p = pillars[pillarIndex]
  const dx = Math.min(190, width * 0.126)
  const dy = 104
  const categories = group.categories.map((c, i) => box(
    p.x + (i % 2 === 0 ? -dx : dx),
    p.y + (i < 2 ? -dy : dy),
    labelWidth(c.name, 130, 224, 6.8), 40
  ))
  if (categoryIndex === null) return { center, pillars, categories, satellites: [] }
  const active = categories[categoryIndex]
  const skills = group.categories[categoryIndex].subSkills
  const blocked = [center, ...pillars, ...categories]
  const satellites = []
  // Walk an ellipse around the active category. Where a badge would collide
  // or leave the canvas, use the closest available angle on a nearby orbit.
  const radii = [1, 1.25, 1.5, 1.8, 2.15, 2.5, 3, 3.5]
  const angularDistance = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))
  // Rotate the first desired point toward the available side of the canvas.
  const offset = Math.atan2((height / 2 - active.y) / 160, (width / 2 - active.x) / 245)
  skills.forEach((skill, index) => {
    const desired = offset + index * 2 * Math.PI / skills.length
    const w = labelWidth(skill.name, 100, 246, 6.2)
    const h = 36
    const candidates = []
    radii.forEach(r => {
      for (let j = 0; j < 72; j++) {
        const theta = j * Math.PI / 36
        const b = box(active.x + 244 * r * Math.cos(theta), active.y + 126 * r * Math.sin(theta), w, h)
        if (inside(b, width, height) && !blocked.some(o => overlaps(b, o))) {
          candidates.push({ b, score: angularDistance(theta, desired) * 1.5 + (r - 1) * 3 })
        }
      }
    })
    candidates.sort((a, b) => a.score - b.score)
    if (candidates.length) {
      const b = candidates[0].b
      satellites.push(b)
      blocked.push(b)
    }
  })
  return { center, pillars, categories, satellites }
}

const nodeStyle = b => ({
  position: 'absolute', left: b.x - b.width / 2, top: b.y - b.height / 2,
  width: b.width, height: b.height
})

const Orbit = ({ center, radiusX, radiusY, color }) => (
  <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0 }} transition={{ duration: 0.24 }} aria-hidden="true"
    className="pointer-events-none absolute rounded-full"
    style={{
      ...nodeStyle(box(center.x, center.y, 2 * radiusX, 2 * radiusY)),
      border: `3px solid rgba(${color},0.3)`,
      background: `repeating-radial-gradient(ellipse, rgba(${color},0.10) 4px, transparent 8px, transparent 35px)`
    }}
  />
)

const Level3Skill = ({ name, position, origin }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, x: origin.x - position.x, y: origin.y - position.y }}
    animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
    exit={{ opacity: 0, scale: 0 }} transition={{ duration: 0.3 }}
    data-skill-label
    style={nodeStyle(position)}
    className='z-30 flex items-center justify-center rounded-full font-bold bg-red-600 text-white px-3 text-center text-[11px] leading-tight shadow-lg'
  >{name}</motion.div>
)

const DesktopOrbit = () => {
  const canvas = React.useRef(null)
  const [size, setSize] = useState({ width: 0, height: 1000 })
  const [pillar, setPillar] = useState(null)
  const [category, setCategory] = useState(null)
  React.useEffect(() => {
    const el = canvas.current
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize({ width, height })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const { width, height } = size
  const positions = React.useMemo(() => layout(width, height, pillar, category), [width, height, pillar, category])
  const { center, pillars, categories, satellites } = positions
  const close = () => { setPillar(null); setCategory(null) }
  const openPillar = i => {
    if (pillar !== i) { setPillar(i); setCategory(null) }
  }
  const active = category === null ? null : categories[category]
  const activeGroup = pillar === null ? null : skillsData[pillar]
  const buttonClass = 'absolute flex items-center justify-center text-center rounded-full font-bold text-white shadow-xl cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

  return (
    <div ref={canvas} data-orbit-stage
      className='hidden xl:flex w-full h-[1000px] relative items-center justify-center rounded-full'
      style={{ background: 'repeating-radial-gradient(rgba(var(--foreground-rgb), 0.15) 4px, transparent 8px, transparent 100px)' }}
      onMouseLeave={close}
      onClick={event => { if (event.target === event.currentTarget) close() }}
      onKeyDown={event => { if (event.key === 'Escape') close() }}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) close()
      }}
    >
      {width > 0 && <>
        <div className='absolute inset-0 overflow-hidden pointer-events-none' aria-hidden="true">
        <AnimatePresence>
          {pillar !== null && <Orbit key={`pillar-ring-${pillar}`} center={pillars[pillar]} radiusX={250} radiusY={250} color="59,130,246" />}
          {active && <Orbit key={`category-ring-${pillar}-${category}`} center={active} radiusX={244} radiusY={126} color="239,68,68" />}
        </AnimatePresence>
        </div>
        <div data-skill-center style={nodeStyle(center)}
          className='z-40 flex items-center justify-center rounded-full font-black bg-[rgb(var(--foreground-rgb))] text-[rgb(var(--background-start-rgb))] text-3xl shadow-2xl'>PHYSICS</div>
        {skillsData.map((group, i) => (
          <motion.button type="button" key={group.pillar} data-skill-pillar
            initial={{ x: center.x - pillars[i].x, y: center.y - pillars[i].y, opacity: 0 }}
            whileInView={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }} viewport={{ once: true }}
            style={nodeStyle(pillars[i])}
            aria-expanded={pillar === i}
            onMouseEnter={() => openPillar(i)} onFocus={() => openPillar(i)}
            onClick={() => openPillar(i)}
            className='z-20 flex items-center justify-center rounded-full font-black bg-[rgb(var(--foreground-rgb))] text-[rgb(var(--background-start-rgb))] text-sm uppercase tracking-tighter whitespace-nowrap shadow-2xl cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
          >{group.pillar}</motion.button>
        ))}
        <AnimatePresence>
          {activeGroup && activeGroup.categories.map((c, i) => (
            <motion.button type="button" key={`${pillar}-${c.name}`} data-skill-category
              initial={{ opacity: 0, scale: 0, x: pillars[pillar].x - categories[i].x, y: pillars[pillar].y - categories[i].y }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0 }} transition={{ duration: 0.27 }}
              style={nodeStyle(categories[i])}
              aria-expanded={category === i}
              onMouseEnter={() => setCategory(i)} onFocus={() => setCategory(i)} onClick={() => setCategory(i)}
              className={buttonClass + ' z-20 bg-blue-600 px-3 text-xs leading-tight'}
            >{c.name}</motion.button>
          ))}
        </AnimatePresence>
        <AnimatePresence>
          {active && activeGroup.categories[category].subSkills.map((s, i) =>
            satellites[i] && <Level3Skill key={`${pillar}-${category}-${s.name}`} name={s.name} position={satellites[i]} origin={active} />
          )}
        </AnimatePresence>
      </>}
    </div>
  )
}

const MobileSkillGroup = ({ pillar, categories }) => {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className='w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/40 dark:bg-zinc-900/30 p-4 sm:p-5'>
      <h3 className='text-lg sm:text-xl font-bold mb-4 text-center'>{pillar}</h3>

      <div className='space-y-3'>
        {categories.map((category, index) => (
          <div
            key={`${pillar}-${category.name}`}
            className='rounded-xl border border-zinc-300 dark:border-zinc-700 overflow-hidden'
          >
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              aria-expanded={openIndex === index}
              className='w-full text-left px-4 py-3 font-semibold bg-white dark:bg-zinc-800/70'
            >
              {category.name}
            </button>

            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className='overflow-hidden'
                >
                  <div className='px-4 py-4 flex flex-wrap gap-2 bg-zinc-50 dark:bg-zinc-900'>
                    {category.subSkills.map((skill) => (
                      <span
                        key={`${category.name}-${skill.name}`}
                        className='inline-flex min-w-0 max-w-full break-words rounded-full bg-red-600 text-white text-xs sm:text-sm font-medium px-3 py-1.5'
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}

const Skills = () => (
  <div className='w-full flex flex-col items-center justify-center py-2'>
    <h2 className='font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-6 md:mb-10 w-full text-center'>
      <AnimatedText text="Specialized Expertise" className='mb-4' />
    </h2>
    <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4 xl:hidden'>
      {skillsData.map(group => <MobileSkillGroup key={group.pillar} pillar={group.pillar} categories={group.categories} />)}
    </div>
    <DesktopOrbit />
  </div>
)

export default Skills
