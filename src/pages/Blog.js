import React from 'react';
import '../App.css';
import './Pages.css';
import Footer from '../components/layout/Footer';
import blogPosts from '../data/blog';

const TOPIC_COLOURS = {
  'Neurosymbolic AI': '#b85c38',
  'Reinforcement learning': '#1f6f78',
  'Safety and assurance': '#2f4b7c',
  'Policy and industry': '#8a6a2b',
  'Human reasoning': '#6b3f69',
  'Robotics': '#3f6b4f',
};

const topicStyle = (topic) => ({ '--topic': TOPIC_COLOURS[topic] || '#8f3f24' });

const PostMeta = ({ post }) => (
  <p className='blog-meta'>
    <span>{post.source}</span>
    {post.readTime && <span>{post.readTime}</span>}
  </p>
);

/* Decorative figure for the lead article: a learned network feeding a rule tree. */
const NeuralToSymbolicFigure = () => (
  <svg className='blog-featured-figure' viewBox='0 0 340 260' role='presentation' aria-hidden='true'>
    <g className='blog-figure-links'>
      {[40, 100, 160, 220].map((y1) => [70, 130, 190].map((y2) => (
        <line key={`${y1}-${y2}`} x1='36' y1={y1} x2='112' y2={y2} />
      )))}
      {[70, 130, 190].map((y) => <line key={y} x1='112' y1={y} x2='186' y2='130' />)}
    </g>
    <g className='blog-figure-rules'>
      <path d='M186 130 H232 M232 70 V190 M232 70 H276 M232 130 H276 M232 190 H276' />
    </g>
    <g className='blog-figure-nodes'>
      {[40, 100, 160, 220].map((y) => <circle key={y} cx='36' cy={y} r='8' />)}
      {[70, 130, 190].map((y) => <circle key={y} cx='112' cy={y} r='8' />)}
    </g>
    <circle className='blog-figure-core' cx='186' cy='130' r='13' />
    <g className='blog-figure-symbols'>
      {[70, 130, 190].map((y) => <rect key={y} x='276' y={y - 13} width='26' height='26' rx='4' />)}
    </g>
  </svg>
);

export default function Blog() {
  const [featured, ...otherPosts] = blogPosts;

  return (
    <>
      <div className='blog-body'>
        <header className='page-hero blog-hero'>
          <h1>Blog</h1>
          <p>Essays from CAV-Lab on safe AI, reasoning and the road to trustworthy autonomous driving.</p>
        </header>

        <article className='blog-featured' style={topicStyle(featured.topic)}>
          <div className='blog-featured-copy'>
            <span className='blog-tag'>Latest article</span>
            <h2>{featured.title}</h2>
            <p className='blog-summary'>{featured.body}</p>
            <div className='blog-featured-footer'>
              <a className='blog-button' href={featured.url} target='_blank' rel='noopener noreferrer'>
                Read the article
              </a>
              <PostMeta post={featured} />
            </div>
          </div>
          <div className='blog-featured-art'>
            <NeuralToSymbolicFigure />
          </div>
        </article>

        <h2 className='blog-section-title'>More articles</h2>
        <div className='blog-grid'>
          {otherPosts.map((post) => (
            <article className='blog-card' key={post.title} style={topicStyle(post.topic)}>
              <span className='blog-tag'>{post.topic}</span>
              <h3>
                <a href={post.url} target='_blank' rel='noopener noreferrer'>{post.title}</a>
              </h3>
              <p className='blog-summary'>{post.body}</p>
              <PostMeta post={post} />
            </article>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
