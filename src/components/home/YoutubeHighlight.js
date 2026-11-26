import React from 'react';
import './YoutubeHighlight.css';

const youtubeHighlights = [
    {
        videoId: '46nfew-IQ2Y',
        title: 'Can AI Ever Be a "Careful and Competent Driver"?',
        paragraphs: [
            'As automated vehicle pilots advance and the Automated Vehicles Act 2024 opens a route to authorisation, this webinar asks what evidence can show that an AI driver is safe enough.',
            'The discussion examines what "careful and competent" means for AI drivers, whether a single metric can suffice, and how simulation, real-world testing, operator evidence, and public confidence shape the safety case.',
        ],
        url: 'https://youtu.be/46nfew-IQ2Y',
    },
    {
        videoId: 'nuHHnWmESXM',
        title: 'Embodied AI: Invisible Cues',
        paragraphs: [
            'This webinar brings together experts from Waymo, Wayve, Fusion Processing Ltd, ITS Leeds, RiDC, and TH Ingolstadt to explore how embodied artificial intelligence can enable safer, more inclusive, and more human-centred autonomous systems.',
            'The panel covers technical foundations, human factors and inclusivity, and AI safety, forming part of an ongoing research dialogue on safe and trusted AI for autonomous mobility.',
        ],
        url: 'https://www.youtube.com/watch?v=nuHHnWmESXM',
    },
];

function YoutubeHighlight() {
    return (
        <>
            {youtubeHighlights.map((highlight) => (
                <article className="youtube-highlight-card" key={highlight.videoId}>
                    <div className="youtube-highlight-media">
                        <iframe
                            className="youtube-highlight-frame"
                            src={`https://www.youtube.com/embed/${highlight.videoId}`}
                            title={highlight.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            loading="lazy"
                        />
                    </div>
                    <div className="youtube-highlight-copy">
                        <h2 className="youtube-highlight-title">{highlight.title}</h2>
                        {highlight.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                        <a
                            className="youtube-highlight-link"
                            href={highlight.url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Watch on YouTube
                        </a>
                    </div>
                </article>
            ))}
        </>
    );
}

export default YoutubeHighlight;
