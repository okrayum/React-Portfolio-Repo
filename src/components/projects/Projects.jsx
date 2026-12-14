import React from 'react';
import "./Projects.css";

const Projects = () => (
  <section id="projects" className="projects" aria-labelledby="selected-work-heading">
    <h2 id="selected-work-heading" className="aboutName">Selected Work</h2>
    <div className="divider" aria-hidden="true"></div>
    <div className="work-grid">
      <article className="work-card">
        <p className="work-type">Open source · JavaScript</p>
        <h3>CesiumJS</h3>
        <p>I removed the voxel jitter option from CesiumJS. The contribution was reviewed and merged into the open-source project.</p>
        <a href="https://github.com/CesiumGS/cesium/pull/12146">View merged CesiumJS contribution</a>
      </article>
      <article className="work-card">
        <p className="work-type">Team capstone · React / TypeScript</p>
        <h3>StudyFlow</h3>
        <p>I contributed React and TypeScript UI work and tests to this team capstone. This pull request is a sample of my testing work.</p>
        <a href="https://github.com/Alforoan/studyflow/pull/269">View StudyFlow work sample</a>
      </article>
      <article className="work-card">
        <p className="work-type">Workflow automation · Python</p>
        <h3>Canvas automation</h3>
        <p>Built Python scripts with the Canvas API that cut the time it took to apply grade adjustments by about 90%.</p>
      </article>
    </div>
  </section>
);

export default Projects;
