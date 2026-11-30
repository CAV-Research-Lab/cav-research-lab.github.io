import React from 'react';
import { Link } from 'react-router-dom';
import '../../App.css';
import './AboutUs.css';
import agilityCar from '../../assets/images/home/agility_car.JPG';

const researchStrands = [
    {
        title: 'Neurosymbolic decision-making',
        body: 'Driving policies that pair deep reinforcement learning with logic rules, so that unsafe actions are ruled out while the system learns as well as when it drives.',
    },
    {
        title: 'Reasoning for foundation models',
        body: 'Vision-language-action models fine-tuned against Highway Code rules, so that a model able to describe the rules also follows them.',
    },
    {
        title: 'Safety assurance and regulation',
        body: 'Methods and evidence for showing that an AI driver meets the careful and competent driver standard, developed with regulators and standards bodies.',
    },
    {
        title: 'Trustworthy perception and localisation',
        body: 'Logic-informed vision that holds up under adversarial attack, and camera-based positioning for places where GPS is unavailable.',
    },
    {
        title: 'Safe continual learning',
        body: 'Learning agents that keep improving after deployment without losing the skills they already have.',
    },
    {
        title: 'Robotics in hazardous environments',
        body: 'Learning-based control and teleoperation for space, nuclear and off-road robots, including operation under communication delay.',
    },
];

const partnerRoutes = [
    {
        title: 'Industry',
        body: 'Joint research projects, sponsored PhDs and knowledge transfer partnerships on autonomy, safe AI and connected mobility.',
    },
    {
        title: 'Government and regulators',
        body: 'Independent technical advice and expert evidence on the safety, certification and regulation of automated driving.',
    },
    {
        title: 'Researchers and students',
        body: 'PhD and postdoctoral research in neurosymbolic AI, reinforcement learning and safety assurance.',
    },
];

function AboutUs() {
    return (
    <section className="about-us-section">
        <div className="about-inner">
            <h1 className="section-title"><span className="orange_underline">About Us</span></h1>

            <div className="about-lead-grid">
                <div className="about-copy">
                    <p className="about-lead">
                        We study how autonomous vehicles and robots can make decisions that people can understand, test and trust.
                    </p>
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
                <figure className="about-figure">
                    <img src={agilityCar} alt="Agility, a scaled autonomous test vehicle, in the CAV-Lab laboratory" loading="lazy" decoding="async" />
                    <figcaption>Agility, the lab's scaled test vehicle for running AI driving algorithms in real time.</figcaption>
                </figure>
            </div>

            <h2 className="about-subtitle">What we work on</h2>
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
