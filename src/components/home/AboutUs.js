import React from 'react';
import { Link } from 'react-router-dom';
import '../../App.css';
import './AboutUs.css';

const researchStrands = [
    {
        title: 'Safe and trustworthy AI',
        body: 'AI for vehicles and robots that behaves safely in situations it has not met before, and whose decisions can be explained and checked.',
    },
    {
        title: 'Automated driving and intelligent mobility',
        body: 'Decision-making, perception and control for self-driving and connected vehicles, from motorways to busy city streets.',
    },
    {
        title: 'Safety assurance and certification',
        body: 'Methods and evidence for showing that an automated system is safe enough to deploy, and for monitoring it once it is in service.',
    },
    {
        title: 'Regulation, standards and policy',
        body: 'Research that informs how automated vehicles are approved and regulated, including what a careful and competent AI driver should mean in practice.',
    },
    {
        title: 'Independent expert analysis',
        body: 'Impartial technical assessment of how automated driving and driver assistance systems work, where their limits lie and why failures occur.',
    },
    {
        title: 'Robotics and autonomous systems',
        body: 'Learning-based control and autonomy for robots working in space, nuclear, logistics and other demanding environments.',
    },
];

const partnerRoutes = [
    {
        title: 'Industry',
        body: 'Joint research projects, sponsored PhDs and knowledge transfer partnerships on autonomy, safe AI and connected mobility.',
    },
    {
        title: 'Government and regulators',
        body: 'Independent advice and evidence on the safety, certification and regulation of automated vehicles and AI.',
    },
    {
        title: 'Legal professionals',
        body: 'Expert witness reports and independent technical opinion on automated driving and driver assistance technology.',
    },
    {
        title: 'Researchers and students',
        body: 'Collaborative research, and PhD and postdoctoral positions in safe AI and autonomous systems.',
    },
];

function AboutUs() {
    return (
    <section className="about-us-section">
        <div className="about-inner">
            <h1 className="section-title"><span className="orange_underline">About Us</span></h1>

            <div className="about-lead-grid">
                <p className="about-lead">
                    We study how autonomous vehicles and robots can make decisions that people can understand, test and trust.
                </p>
                <div className="about-copy">
                    <p>
                        CAV-Lab is a research group in the School of Engineering at the University of Surrey, founded in 2016 by
                        Professor Saber Fallah. Our work is funded by EPSRC, Innovate UK, Horizon Europe and industry partners.
                    </p>
                    <p>
                        The research reaches beyond the laboratory. We have contributed to the UK Geospatial Commission report on
                        location data for self-driving vehicles, to the ISO draft standard on minimal risk manoeuvres, and to the
                        Driver and Vehicle Standards Agency's work on certifying self-driving vehicles.
                    </p>
                </div>
            </div>

            <h2 className="about-subtitle">Our expertise</h2>
            <ul className="about-strands">
                {researchStrands.map(({ title, body }) => (
                    <li key={title}>
                        <h3>{title}</h3>
                        <p>{body}</p>
                    </li>
                ))}
            </ul>
            <Link className="about-link" to="/research">See our research projects</Link>

            <div className="about-partner">
                <h2>Work with us</h2>
                <div className="about-routes">
                    {partnerRoutes.map(({ title, body }) => (
                        <div key={title}>
                            <h3>{title}</h3>
                            <p>{body}</p>
                        </div>
                    ))}
                </div>
                <a className="about-contact" href="mailto:s.fallah@surrey.ac.uk">Contact Professor Fallah</a>
            </div>
        </div>
    </section>
    );
}

export default AboutUs;
