import React from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { acceptedPapers, affiliationsOf } from './acceptedPapers.js';
import charlesHeadshot from '../../assets/img/HarvestVision2027/HeadShots/CharlesElliottHeadshot.jpg';
import '../../assets/css/CallForPosters.css';

const Agenda = () => {
  return (
    <section className="call-for-posters" id="program">
      <Container>
        <h2>Agenda</h2>

        <Row className="section-box">
          <Col xs={12} lg={12}>
            <h3>Keynote Talk</h3>
            <div className="keynote-speaker">
              <img
                src={charlesHeadshot}
                alt="Charles Elliott"
                className="keynote-headshot"
              />
              <ul>
                <li><b>Speaker:</b> Charles Elliott, Google Labs</li>
                <li><b>Title:</b> <span className="tbd">TBD</span></li>
                <li><b>When:</b> January 4, 2027 (Afternoon), 1 hour</li>
                <li><b>Where:</b> Edelweiss Room, Hilton Orlando Lake Buena Vista, Disney Springs, Florida</li>
              </ul>
            </div>
            <p>
              <b>Abstract:</b> <span className="tbd">TBD</span>
            </p>
            <p>
              The keynote explores the intersection of high-performance computing, AI, and
              agriculture, drawing on Google&rsquo;s perspective on the opportunities and
              challenges across these fields.
            </p>
            <p>
              <b>Speaker Bio:</b> Charles Elliott leads Science Product Strategy initiatives at
              Google Labs, shaping AI products for scientific research. He partners with
              scientists, universities, and R&amp;D teams to turn AI advances into practical
              tools for discovery.
            </p>
            <p>
              Previously, Charles worked at Emory University in Genomics research and served as
              Field CTO at Google Cloud, advising education, research, and public sector
              leaders. There, he helped schools, colleges, and ed-tech companies apply
              generative AI to personalize learning and improve accessibility. He brings over 15
              years of experience, starting with a consulting career in data, analytics, and AI.
              His work spans early childhood education, machine learning applications, genomics,
              and high-performance computing.
            </p>
          </Col>
        </Row>

        <Row className="section-box">
          <Col xs={12} lg={12}>
            <h3>Accepted Papers</h3>
            <ol className="accepted-papers">
              {acceptedPapers.map((paper) => (
                <li key={paper.title} className="accepted-paper">
                  <h4 className="accepted-paper-title">{paper.title}</h4>
                  <div className="accepted-paper-authors">
                    {paper.authors.map((a) => a.name).join(', ')}
                  </div>
                  <div className="accepted-paper-affiliations">
                    {affiliationsOf(paper).join(' · ')}
                  </div>
                  <details className="accepted-paper-abstract">
                    <summary>Abstract</summary>
                    <p>{paper.abstract}</p>
                  </details>
                </li>
              ))}
            </ol>
          </Col>
        </Row>

        <Row className="section-box">
          <Col xs={12} lg={12}>
            <h3>Program <span className="tbd">TBD</span></h3>
            <p>
              The HARVEST-Vision 2027 schedule &mdash; invited talks, accepted paper
              presentations, and discussion sessions &mdash; will be posted here once the WACV
              2027 schedule is finalized.
            </p>
            <p>
              For a sense of what to expect, see the{' '}
              <Link to="/past-events/harvest-vision-2026">HARVEST-Vision 2026 agenda</Link> from
              the previous HARVEST-Vision edition.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Agenda;
