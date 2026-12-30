import { NAME, FULL_NAME, VERSION, ORCID } from './util.js'

export const KEYWORDS = ['construction dust', 'dust allergy', 'human respiratory wellbeing', 'PM10', 'air quality monitoring', 'Edge AI', 'Edge IoT', 'Internet of Things',
  'quantum computing', 'QAOA', 'quantum optimisation', 'PennyLane', 'multi-agent systems', 'agentic AI', 'digital twin', 'Satellite-as-a-Service',
  'space monitoring', 'Earth observation', 'Sentinel-2', 'remote sensing', 'smart cities', 'climate tech', 'environmental monitoring',
  'public health', 'developing nations', 'sustainable construction', 'open research software', 'AI-generated']

export default function AboutPage() {
  return <>
    <div className="pagehead"><div><h2>About {NAME}</h2><p>{FULL_NAME}. Version {VERSION}.</p></div></div>
    <main>
      <section className="notice"><h2>AI-generated tool. Ongoing work.</h2>
        <p>{NAME} was produced with substantial help from AI systems: parts of the code, the simulation, the 3D scenes and the text were AI-generated and then reviewed by the author. It is an <b>ongoing research prototype</b>, not a finished or validated product.</p>
        <ul>
          <li>Site dust, sensor signals, agent decisions and the 3D scenes come from a <b>simulation</b>. They are not measurements of any real house, street, builder or person.</li>
          <li>Information in this tool may be incomplete or wrong. Check every number against its source before relying on it.</li>
          <li>Do not use it for medical or allergy advice, health decisions, worker safety, fines, legal claims, permits or public accusations.</li>
          <li>The software and its content are provided <b>“as is”, without warranty of any kind</b>. To the extent the law allows, the author and contributors accept <b>no responsibility or liability</b> for any loss, harm, error or misuse arising from it. Sections 7 and 8 of the Apache License 2.0 set out the full terms.</li>
          <li>Anyone who connects real sensors or cameras is responsible for consent, privacy, calibration and local law.</li>
        </ul></section>
      <div className="two">
        <section><h2>The core problem</h2>
          <p>Construction, demolition and drilling put fine mineral dust into the air that neighbours, workers and children breathe. Dust exposure is linked in the medical literature to allergic and respiratory symptoms, and dry drilling or cutting of rock can release crystalline silica. In fast-growing cities, especially in developing nations, there are few monitors and nobody can say which site made the dust or whether control worked.</p>
          <p>{NAME} explores one possible approach to that <b>human dust-allergy and respiratory-exposure problem</b>: combine Edge-IoT sensors at the site, sensors on the street, negotiating AI agents with a quantum-optimisation step, and space monitoring through a Satellite-as-a-Service layer, so that dust can be attributed and controlled. It has not been tested on people or real sites, and it does not claim any health benefit.</p></section>
        <section><h2>We are looking for collaborators</h2>
          <p><b>DustOrbit AI is the idea of Pavan Manjunath</b> (ORCID <a href={ORCID} target="_blank" rel="noreferrer">0000-0002-2694-8807</a>). I am looking for collaboration to advance this research, and everyone is welcome to refer to it, download it and extend it. Contributions are especially welcome on:</p>
          <ul><li>Real measurements beside a certified PM10 monitor at a building site</li>
            <li>Extending the space layer into a <b>Satellite-as-a-Service</b> offering for city-wide monitoring of new construction</li>
            <li>Partnerships with public-health and allergy researchers (with ethics approval) to study dust exposure and wellbeing</li>
            <li>Edge-IoT hardware, device security and a real database</li>
            <li>Running the quantum step on real hardware and on larger problems</li></ul>
          <p>See <code>CONTRIBUTING.md</code> and <code>ROADMAP.md</code> in the repository.</p></section>
      </div>
      <div className="two">
        <section><h2>Cite this software</h2>
          <p>Use the metadata in <code>CITATION.cff</code> (GitHub’s “Cite this repository” button reads it). DOI (all versions): <a href="https://doi.org/10.5281/zenodo.25784870" target="_blank" rel="noreferrer">10.5281/zenodo.25784870</a>.</p>
          <pre className="code">{`Manjunath, P. (2026). ${NAME}: ${FULL_NAME}
(Version ${VERSION}) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25784870`}</pre>
          <p>Author: Pavan Manjunath, ORCID <a href={ORCID} target="_blank" rel="noreferrer">0000-0002-2694-8807</a></p></section>
        <section><h2>Licences and data credits</h2>
          <ul><li>Code: Apache License 2.0. Text and figures: CC BY 4.0. Derived air data: ODbL 1.0. Climate normals: CC BY-SA 4.0.</li>
            <li>Reference-city air data: CPCB, through the India CPCB Air Quality archive by V. Matthew (ODbL 1.0).</li>
            <li>Satellite imagery: Copernicus Sentinel-2 via Earth Search. Basemap: Esri World Imagery.</li></ul>
          <h3>Keywords</h3><p className="tags-list">{KEYWORDS.map(k => <span key={k}>{k}</span>)}</p></section>
      </div>
    </main>
  </>
}
