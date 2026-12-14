import React from 'react';
import './Skills.css';
import { FaHtml5, FaCss3, FaJs, FaReact, FaNodeJs, FaDatabase, FaGithub, FaGit, FaServer } from 'react-icons/fa';
import { BiLogoMongodb } from 'react-icons/bi';
import { SiJira, SiPython } from 'react-icons/si';

const skills = [
  ['HTML5', FaHtml5], ['CSS', FaCss3], ['JavaScript', FaJs],
  ['React', FaReact], ['Node.js', FaNodeJs], ['Databases', FaDatabase],
  ['GitHub', FaGithub], ['Python', SiPython], ['Git', FaGit],
  ['MongoDB', BiLogoMongodb], ['REST APIs', FaServer], ['Jira', SiJira],
];

const SkillsGrid = () => (
  <ul className="grid-container" aria-label="Technical skills">
    {skills.map(([name, Icon]) => (
      <li className="grid-item" key={name}>
        <Icon size={24} aria-hidden="true" />
        <span>{name}</span>
      </li>
    ))}
  </ul>
);

export default SkillsGrid;