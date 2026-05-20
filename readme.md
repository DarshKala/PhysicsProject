# Quantum Physics Lab - Interactive Simulations

Welcome to the Quantum Physics Lab! This repository contains a collection of interactive, web-based simulations designed to make abstract concepts in quantum mechanics, solid-state physics, and nanoscience intuitive and visual.

## 🏗️ Project Architecture & Code Logic

The project is built using vanilla web technologies (HTML5, CSS3, JavaScript) to ensure maximum compatibility and performance without the overhead of heavy frameworks.

- **Frontend Structure:** Each simulation is housed in its own HTML file within the `simulations/` directory. The UI features a left-side canvas for visualization and a right-side control panel to manipulate physical parameters in real-time.
- **Rendering Engine:** The simulations utilize the HTML5 `<canvas>` API for high-performance 2D rendering. Visuals such as wave functions, particle movements, and energy band diagrams are calculated and redrawn on every frame using `requestAnimationFrame`.
- **Physics Logic:** The core mathematical models (e.g., Schrödinger equation solutions, Fermi-Dirac statistics, diode equations) are implemented in JavaScript. The physics logic runs continuously in the animation loop, dynamically responding to user inputs from sliders and buttons.
- **AI Integration:** An AI Tutor (`ai-chat.js`) is integrated into a sidebar panel across all simulations, providing context-aware guidance and answering questions related to the specific topic.

## 🌌 Core Concepts Used in Simulations

The overarching concept uniting these simulations is the visualization of **quantum mechanical phenomena** and **solid-state physics principles**. 
- **Wave-Particle Duality:** Particles exhibit wave-like behavior, visualized through oscillating wave functions.
- **Quantization:** Energy levels and states are not continuous but discrete, shown clearly in potential wells and atomic bands.
- **Statistical Mechanics:** Macroscopic properties emerge from the statistical distribution of particles across energy states (Fermi-Dirac).
- **Semiconductor Physics:** The behavior of electrons and holes in lattices underpins modern electronics (diodes, solar cells).

---

## 🔬 Step-by-Step Explanation of Each Simulation

### 1. Energy Band Theory (`band-theory.html`)
* **Concept:** How atomic energy levels split and merge to form continuous bands in solids, determining if a material is a conductor, semiconductor, or insulator.
* **How it works:** The simulation draws a Valence Band (filled with electrons) and a Conduction Band (empty at 0K). The gap between them is the Band Gap (Eg). By adjusting the temperature, you can see electrons thermally excite and jump to the conduction band, leaving behind holes in the valence band.
* **User Controls:** Change material type (Conductor, Si, Ge, Diamond), adjust Band Gap directly, and modify Temperature to see its effect on carrier concentration.

### 2. de Broglie Wavelength (`de-broglie.html`)
* **Concept:** Louis de Broglie's hypothesis that matter has wave-like properties (λ = h/p).
* **How it works:** It visualizes a moving particle as a wave packet. It beautifully distinguishes between Phase Velocity (speed of the individual wave crests) and Group Velocity (speed of the overall wave packet/particle). 
* **User Controls:** Select particle mass (Electron, Proton, Alpha, Baseball), and adjust Kinetic Energy or Velocity. The simulation calculates the resulting wavelength and compares it to physical scales (atomic spacing, visible light).

### 3. Fermi-Dirac Distribution (`fermi-dirac.html`)
* **Concept:** Describes the probability of an electron occupying a specific energy state at thermal equilibrium.
* **How it works:** A graph plots the probability function f(E) against Energy. At Absolute Zero (0K), it acts as a perfect step function at the Fermi Level (Ef). As temperature increases, the step smooths out, showing electrons gaining thermal energy and occupying higher energy states.
* **User Controls:** Adjust Temperature (T) and Fermi Energy (Ef). You can also toggle a Density of States (DOS) overlay.

### 4. Nano Surface-to-Volume Ratio (`nano-surface.html`)
* **Concept:** Why nanomaterials are highly reactive. As size decreases, the ratio of surface area to volume skyrockets.
* **How it works:** A 3D visual of a cube (or sphere) is shown. When you click "Split", it divides the volume into smaller particles. The simulation dynamically calculates and graphs how the Surface-to-Volume (S/V) ratio and the percentage of surface atoms increase exponentially as particle size drops to the nanoscale.
* **User Controls:** Change initial size, perform splits, and toggle between cube and sphere shapes.

### 5. Particle in a Box (`particle-in-box.html`)
* **Concept:** An infinite potential well confining a particle, demonstrating quantized energy levels and zero-point energy.
* **How it works:** The canvas displays an infinite potential well. Inside, it plots the wave function `ψ(x)` and the probability density `|ψ|²`. An energy level diagram on the right shows the quadratic spacing of energy states `(E ∝ n²)`. 
* **User Controls:** Change the quantum number (n), box width (L), and particle mass. You can also toggle a "Superposition Mode" to see how multiple states combine and evolve over time.

### 6. PN Junction Diode (`pn-junction.html`)
* **Concept:** The foundational building block of modern electronics, formed by joining P-type and N-type semiconductors.
* **How it works:** Visualizes the junction, the depletion region, and the energy band diagram (Ec, Ev, Ef). By applying a bias voltage, you can observe the depletion region widening (Reverse Bias) or shrinking (Forward Bias), allowing majority carriers (electrons and holes) to drift across the junction. It simultaneously plots the classic Diode I-V curve.
* **User Controls:** Adjust Bias Voltage, Temperature, and Doping Concentration.

### 7. Quantum Gates & Bloch Sphere (`quantum-gates.html`)
* **Concept:** Quantum computing principles, visualizing qubit states and unitary transformations (gates).
* **How it works:** Renders a 3D Bloch sphere where the qubit state `|ψ⟩` is represented as a vector. Applying gates (X, Y, Z, H, S, T) rotates the vector around the sphere's axes. A probability bar chart dynamically updates to show the likelihood of measuring `|0⟩` or `|1⟩`.
* **User Controls:** Apply various quantum gates, manually adjust the polar (θ) and azimuthal (φ) angles, and "Measure" the qubit to collapse its state.

### 8. Quantum Tunnelling (`quantum-tunnelling.html`)
* **Concept:** The strictly quantum phenomenon where a particle passes through a potential barrier higher than its own kinetic energy.
* **How it works:** Simulates a wave packet approaching a potential barrier (V₀). Upon hitting the barrier, part of the wave reflects, while an evanescent wave decays exponentially *inside* the barrier. A small fraction emerges on the other side as a transmitted wave. It plots a graph of Transmission Probability (T) vs. Barrier Width.
* **User Controls:** Adjust Particle Energy (E), Barrier Height (V₀), and Barrier Width (a). Watch how transmission drops exponentially as width or height increases.

### 9. Solar Cell Simulator (`solar-cell.html`)
* **Concept:** The Photovoltaic effect; converting light energy into electrical energy using a PN junction.
* **How it works:** Incoming photons (color-coded by wavelength) hit the cell. If their energy exceeds the band gap, they are absorbed, creating an electron-hole pair that is swept away by the junction's electric field, driving a current through an external load resistor. It plots the Power curve and I-V curve, highlighting the Maximum Power Point.
* **User Controls:** Modify Light Intensity, Wavelength, Band Gap, Temperature, and Load Resistance. It calculates Open-Circuit Voltage (Voc), Short-Circuit Current (Isc), Fill Factor (FF), and overall Efficiency (η).
