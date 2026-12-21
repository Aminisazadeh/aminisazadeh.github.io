import AnimatedText from "@/components/AnimatedText"
import { GithubIcon } from "@/components/Icons"
import Layout from "@/components/Layout"
import Head from "next/head"
import Image from "next/image"
import Link from "next/link"
import React from 'react'
import { motion } from "framer-motion"
import proj_1 from "../../public/images/advanced_electronics.png"
import proj_2 from "../../public/images/energy_sustainability.png"
import proj_3 from "../../public/images/physics_fundamentals.png"
import proj_4 from "../../public/images/machine_learning.png"
import TransitionEffect from "@/components/TransitionEffect"


const FramerImage = motion(Image);

// Only link project artwork and titles when a real destination exists.
const ProjectLink = ({ href, className, children, ...props }) => href
  ? <Link href={href} className={className} {...props}>{children}</Link>
  : <div className={className.replace('cursor-pointer', '').replace('hover:underline', '')}>{children}</div>;

const FeaturedProject = ({ type, title, summary, tools, img, link, github }) => {
  return (
    <motion.article
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      viewport={{ once: true }}
      className="w-full flex flex-col xl:flex-row items-center justify-between rounded-3xl border border-solid bg-linear-to-br from-blue-300 via-cyan-300 to-indigo-300 shadow-2xl p-6 xl:p-12 text-black [.dark_&]:border-white"
    >
      <ProjectLink
        href={link}
        // target="_blank"
        className="w-full min-w-0 xl:w-1/2 cursor-pointer overflow-hidden rounded-lg"
      >
        <div className="relative w-full h-80 xl:h-140 rounded-lg bg-black/5">
          <FramerImage
            src={img}
            alt={title}
            fill
            className="object-contain p-2"
            priority
            whileHover={{scale:1.05}} transition={{duration:0.2}}
          />
        </div>
      </ProjectLink>

      <div className="w-full min-w-0 xl:w-1/2 flex flex-col items-center xl:items-start justify-between mt-6 xl:mt-0 xl:pl-6 text-center xl:text-left">
        <span className="text-pink-700 font-medium text-xl xs:text-base [.dark_&]:text-pink-900">
          {type}
        </span>

        <ProjectLink href={link} target="_blank" className="hover:underline underline-offset-2">
          <h2 className="my-2 w-full break-words text-3xl xl:text-4xl font-bold text-black">
            {title}
          </h2>
        </ProjectLink>

        {Array.isArray(summary) ? (
          <ul className="my-2 list-disc list-inside font-medium text-black sm:text-sm text-left mx-auto w-fit xl:w-full xl:mx-0">
            {summary.map((item, index) => (
              <li key={index} className="mb-1">
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="my-2 font-medium text-black sm:text-sm">
            {summary}
          </p>
        )}

        {tools && tools.length > 0 && (
          <div className="my-4 w-full rounded-xl border border-black/15 bg-black/5 p-4 shadow-md">
            <h3 className="mb-3 font-semibold text-black">
              Tools Used
            </h3>

            <div className="flex flex-wrap gap-2 justify-center xl:justify-start">
              {tools.map((tool, index) => (
                <span
                  key={index}
                  className="rounded-md border border-black/15 bg-white px-3 py-1 text-sm font-medium text-black shadow-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}

        {(github || link) && <div className="mt-2 flex items-center justify-center xl:justify-start">
          {github && <Link href={github} target="_blank" aria-label="Project GitHub repository" className="w-10 text-black">
            <GithubIcon />
          </Link>}

          {link && <Link
            href={link}
            // target="_blank"
            className="ml-4 rounded-lg text-black p-2 px-6 text-lg font-semibold border-2 border-solid border-[rgb(var(--foreground-rgb))] [.dark_&]:border-black"
          >
            Visit Project
          </Link>}
        </div>}
      </div>
    </motion.article>
  )
}

const FeaturedProject_reverse = ({ type, title, summary, tools, img, link, github }) => {
  return (
    <motion.article
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      viewport={{ once: true }}
      className="w-full flex flex-col-reverse xl:flex-row items-center justify-between rounded-3xl border border-solid bg-linear-to-br from-red-300 via-pink-300 to-rose-300 shadow-2xl p-6 xl:p-12 text-black [.dark_&]:border-white"
    >
      <div className="w-full min-w-0 xl:w-1/2 flex flex-col items-center xl:items-start justify-between mt-6 xl:mt-0 xl:pr-6 text-center xl:text-left">
        <span className="text-pink-700 font-medium text-xl xs:text-base [.dark_&]:text-pink-900">
          {type}
        </span>

        <ProjectLink href={link} target="_blank" className="hover:underline underline-offset-2">
          <h2 className="my-2 w-full break-words text-3xl xl:text-4xl font-bold text-black">
            {title}
          </h2>
        </ProjectLink>

        {Array.isArray(summary) ? (
          <ul className="my-2 list-disc list-inside font-medium text-black sm:text-sm text-left mx-auto w-fit xl:w-full xl:mx-0">
            {summary.map((item, index) => (
              <li key={index} className="mb-1">
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="my-2 font-medium text-black sm:text-sm">
            {summary}
          </p>
        )}

        {tools && tools.length > 0 && (
          <div className="my-4 w-full rounded-xl border border-black/15 bg-black/5 p-4 shadow-md">
            <h3 className="mb-3 font-semibold text-black">
              Tools Used
            </h3>

            <div className="flex flex-wrap gap-2 justify-center xl:justify-start">
              {tools.map((tool, index) => (
                <span
                  key={index}
                  className="rounded-md border border-black/15 bg-white px-3 py-1 text-sm font-medium text-black shadow-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}

        {(github || link) && <div className="mt-2 flex items-center justify-center xl:justify-start">
          {github && <Link href={github} target="_blank" aria-label="Project GitHub repository" className="w-10 text-black">
            <GithubIcon />
          </Link>}

          {link && <Link
            href={link}
            target="_blank"
            className="ml-4 rounded-lg text-black p-2 px-6 text-lg font-semibold border-2 border-solid border-[rgb(var(--foreground-rgb))] [.dark_&]:border-black"
          >
            Visit Project
          </Link>}
        </div>}
      </div>

      <ProjectLink
        href={link}
        target="_blank"
        className="w-full min-w-0 xl:w-1/2 cursor-pointer overflow-hidden rounded-lg"
      >
        <div className="relative w-full h-80 xl:h-160 rounded-lg bg-black/5">
          <FramerImage
            src={img}
            alt={title}
            fill
            className="object-contain p-2"
            whileHover={{scale:1.05}} transition={{duration:0.2}}
          />
        </div>
      </ProjectLink>
    </motion.article>
  )
}


const projects = () => {
  return (
    <>
      <Head>
        <title>Amin Isazadeh | Projects Page</title>
        <meta name="description" content="Research portfolio of Amin Isazadeh covering semiconductor packaging, thermal management, multiscale multiphysics, energy systems, and artificial intelligence." />
      </Head>

      <TransitionEffect />

      <main className="w-full mb-16 flex flex-col items-center justify-center">
        <Layout className="pt-16 sm:px-8 xs:px-4">
          <AnimatedText text="Insight Transcends Innovation!" className='text-4xl md:text-6xl mb-16 dark:text-light text-center' />

          <div className="grid grid-cols-12 gap-y-16 xl:gap-24">
            <div id="advanced-electronics" className="col-span-12">
              <FeaturedProject
                title="Advanced Electronics & Semiconductor Packaging"
                img={proj_1}
                summary={[
                  "Advanced semiconductor packaging research at Intel: capillary-driven flow under extreme confinement, analytical and integral reduced-order models, and epoxy dispensing experiments.",
                  "Multiscale transport and interface modeling using lattice Boltzmann methods (LBM), surface-energy minimization, level-set tracking, and ALE moving meshes.",
                  "ThermoMechanoSensing (TMS) for morphing microsurfaces, adaptive microchannel heat sinks, and sensing-to-actuation control.",
                  "Transient heat conduction in evolving domains and monolithic conjugate heat transfer (CHT) modeling for stationary and migrating hotspots.",
                  "Independent development of AminTopo: parallel, adjoint-based thermal-hydraulic topology optimization of heat sinks with volumetric heat generation, including Pareto trade-offs.",
                  "Multiphase micro/nanochannel cooling for high-heat-flux (HHF) electronics and semiconductor packaging.",
                  "Thermal–mechanical design using CFD and finite element analysis (FEA), CAD, design of experiments, and experimental validation.",
                  "Multiscale microchannel heat sink analysis for data communication (Datacom) facilities."
                ]}
                tools={[
                  "OpenFOAM",
                  "ANSYS Fluent",
                  "ANSYS Icepak",
                  "ANSYS Mechanical",
                  "ANSYS Workbench",
                  "COMSOL",
                  "FEniCSx/DOLFINx",
                  "Palabos",
                  "UT-LBM",
                  "Surface Evolver",
                  "PETSc",
                  "MPI",
                  "JAX",
                  "MATLAB",
                  "Python",
                  "C++",
                  "Julia",
                  "Simulink",
                  "EES",
                  "SolidWorks",
                  "CATIA",
                  "AutoCAD",
                  "SpaceClaim",
                  "DesignModeler",
                  "ANSYS Meshing",
                  "ICEM-CFD",
                  "Gmsh",
                  "GAMBIT",
                  "CFD-Post",
                  "ParaView",
                  "Tecplot",
                  "Shell/Bash",
                  "HPC",
                  "Git/GitHub"
                ]}
                type="Research Division"
              />
            </div>

            <div id="energy-sustainability" className="col-span-12">
              <FeaturedProject_reverse
                title="Energy and Sustainability"
                img={proj_2}
                summary={[
                  "Continuous Commissioning (CCx) and performance deficiency detection in healthcare and large-scale thermal systems.",
                  "Data center commissioning in San Jose: field testing, thermal validation, and rack-to-central-plant thermal analysis.",
                  "HVAC and central plant optimization for energy and operating-cost reduction, with 21% lower energy use intensity (EUI) and 30–70% energy savings reported for the data center commissioning work.",
                  "Commercial building energy modeling, system optimization, and performance assessment.",
                  "Machine learning and deep learning for thermal and power load prediction in mission-critical facilities.",
                  "Air-cooled and liquid-cooled data center thermal management, airflow containment, and rack-to-facility cooling.",
                  "Multiscale cooling strategies, including heat pipes and vapor chambers for efficient heat transport.",
                  "Datacom facility performance metrics (PUE, WUE, CUE, and EUI) and sustainable energy-reduction strategies.",
                  "Thermal management and energy efficiency of mission-critical environments."
                ]}
                tools={[
                  "EES",
                  "EnergyPlus",
                  "WinAM",
                  "Carrier",
                  "NIST REFPROP",
                  "Simulink",
                  "Python",
                  "MATLAB",
                  "R",
                  "JMP",
                  "AutoCAD",
                  "OpenFOAM",
                  "ANSYS Fluent",
                  "Git/GitHub",
                  "HPC"
                ]}
                type="Research Division"
              />
            </div>

            <div id="physics-fundamentals" className="col-span-12">
              <FeaturedProject
                title="Physics Fundamentals"
                img={proj_3}
                summary={[
                  "Density functional theory (DFT) studies of molecular energetics, electron density, vibrational properties, and force-field parameterization.",
                  "Molecular dynamics (MD) and reactive atomistic simulations of interfacial transport, adsorption, phase behavior, and material response.",
                  "Lennard–Jones (LJ) fluid transport simulation.",
                  "Carbon nanotube (CNT) tensile-failure simulation.",
                  "Polymer-in-water molecular dynamics simulation.",
                  "Nanosheared electrolyte transport under confinement.",
                  "Reactive silicon dioxide (SiO2) deformation and fracture simulation.",
                  "Water adsorption in cracked silica.",
                  "Free-energy profile reconstruction with umbrella sampling.",
                  "Reactive molecular dynamics of carbon nanotubes in polymerizing media.",
                  "Mesoscale confined multiphase transport using the lattice Boltzmann method (LBM), including Knudsen-number analysis and continuum validity.",
                  "Capillary-driven flow under extreme confinement, surface-energy minimization, and analytical/integral reduced-order modeling.",
                  "Multiphase interface reconstruction, level-set tracking, and arbitrary Lagrangian–Eulerian (ALE) moving meshes.",
                  "Bubble growth and collapse under pressure perturbations, Rayleigh collapse, and pressure-wave interactions.",
                  "Immersed bubble stability in quiescent liquid.",
                  "Spherical harmonics, FFT, and wavelet mode analysis of deformable particles and asymmetric bubble dynamics.",
                  "Non-spherical particle rheology and stress/strain-rate amplification in bubble systems.",
                  "Exact analytical transient heat conduction in fixed and evolving domains, including periodic heat loading and thickness actuation.",
                  "Catalytic combustion and micro-combustion in high-porosity fibrous aluminum oxide (Al2O3) media.",
                  "Piston pump structural analysis using finite element analysis (FEA)."
                ]}
                tools={[
                  "LAMMPS",
                  "Gaussian16",
                  "Quantum ESPRESSO",
                  "OVITO",
                  "VESTA",
                  "VMD",
                  "AtomEye",
                  "Palabos",
                  "UT-LBM",
                  "Surface Evolver",
                  "OpenFOAM",
                  "ANSYS Fluent",
                  "MATLAB",
                  "Python",
                  "Julia",
                  "Shell/Bash",
                  "CATIA",
                  "SolidWorks",
                  "ANSYS Mechanical APDL",
                  "DesignModeler",
                  "SpaceClaim",
                  "Tecplot",
                  "ParaView"
                ]}
                link="/projects_details/lennard_jones_fluid"
                type="Research Division"
              />
            </div>

            <div id="machine-learning-ai" className="col-span-12">
              <FeaturedProject_reverse
                title="Machine Learning and AI"
                img={proj_4}
                summary={[
                  "Physics-informed neural networks (PINNs) for deformable-particle dynamics and two-phase micro/nanochannel cooling.",
                  "Surrogate and reduced-order modeling for physics-based engineering analysis and design.",
                  "Machine learning and ensemble deep learning for building energy modeling, thermal and power load prediction using mission-critical data (99% reported prediction accuracy on evaluated data in the Berkeley Lab collaboration).",
                  "Statistical data analysis, time-series prediction, and fault detection and diagnosis (FDD) for mission-critical building systems.",
                  "Scientific computing and intelligent engineering design integrating numerical physics, optimization, and automatic differentiation.",
                  "Parallel scientific computing, sensitivity analysis, and workflow automation supporting independently developed engineering optimization tools.",
                  "Planning Domain Definition Language (PDDL)-based automated planning.",
                  "Bayesian networks, Bayesian statistics, and probabilistic inference.",
                  "Monte Carlo methods for statistical analysis and uncertainty quantification.",
                  "Deep learning for dynamic hand-gesture recognition using recurrent neural networks (LSTM).",
                  "Quantum algorithms for network-flow optimization.",
                  "Quantum Fourier Transform (QFT)-based algorithm development."
                ]}
                tools={[
                  "Python",
                  "MATLAB",
                  "R",
                  "Julia",
                  "Google Colab",
                  "Qiskit",
                  "LaTeX",
                  "HPC",
                  "Git/GitHub",
                  "Bayesian Networks",
                  "Monte Carlo Methods",
                  "PINNs",
                  "LSTM",
                  "scikit-learn",
                  "TensorFlow/Keras",
                  "JAX",
                  "PETSc",
                  "MPI",
                  "C++",
                  "Shell/Bash"
                ]}
                type="Research Division"
              />
            </div>
          </div>
        </Layout>
      </main>
    </>
  )
}

export default projects
