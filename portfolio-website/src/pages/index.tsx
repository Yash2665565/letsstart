import React from 'react';
import Header from '../components/Header';
import ProjectCard from '../components/ProjectCard';
import './styles/main.css';

const projects = [
    {
        title: 'Project One',
        description: 'Description of Project One',
        link: '#',
    },
    {
        title: 'Project Two',
        description: 'Description of Project Two',
        link: '#',
    },
    {
        title: 'Project Three',
        description: 'Description of Project Three',
        link: '#',
    },
];

const HomePage = () => {
    return (
        <div>
            <Header />
            <main>
                <h1>My Portfolio</h1>
                <div className="project-list">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default HomePage;