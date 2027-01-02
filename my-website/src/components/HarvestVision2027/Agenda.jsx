import React from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import { acceptedPapers, affiliationsOf } from './acceptedPapers.js';
import charlesHeadshot from '../../assets/img/HarvestVision2027/HeadShots/CharlesElliottHeadshot.jpg';
import '../../assets/css/CallForPosters.css';

const sessionPapers = (session) => acceptedPapers.filter((p) => p.session === session);
const oralPapers = acceptedPapers.filter((p) => !p.posterOnly);
const posterPapers = acceptedPapers.filter((p) => p.posterOnly);

const schedule = [
  {
    time: '1:00 – 2:00 PM',
    title: 'Opening remarks from the organizers, followed by a keynote from Charles Elliott, Google Labs',
  },
  { time: '2:00 – 3:00 PM', title: 'Paper Session 1', papers: sessionPapers(1) },
  { time: '3:00 – 3:45 PM', title: 'Coffee Break' },
  { time: '3:45 – 5:00 PM', title: 'Paper Session 2', papers: sessionPapers(2) },
];

const PaperList = ({ papers }) => (
  <ol className="accepted-papers">
    {papers.map((paper) => (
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
        {(paper.slides || paper.poster) && (
          <div className="accepted-paper-files">
            {paper.slides && (
              <a href={paper.slides} target="_blank" rel="noopener noreferrer">
                📄 View Slides (PDF)
              </a>
            )}
            {paper.poster && (
              <a href={paper.poster} target="_blank" rel="noopener noreferrer">
                📄 View Poster (PDF)
              </a>
            )}
          </div>
        )}
      </li>
    ))}
  </ol>
);

const Agenda = () => {
  return (
    <section className="call-for-posters" id="program">
      <Container>
        <h2>Agenda</h2>

        <Row className="section-box">
          <Col xs={12} lg={12}>
            <h3>Workshop Program</h3>
            <p>
              <b>January 4, 2027, 1:00 &ndash; 5:00 PM</b> &middot; Edelweiss Room, Hilton Orlando
              Lake Buena Vista, Disney Springs, Florida
            </p>
            <ul>
              {schedule.map((item) => (
                <li key={item.time}>
                  <b>{item.time}:</b> {item.title}
                  {item.papers && (
                    <ul>
                      {item.papers.map((p) => (
                        <li key={p.title}>
                          <b>{p.time}:</b> <i>{p.title}</i>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </Col>
        </Row>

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
                <li>
                  <b>Title:</b> From Petabytes to Field-Scale Insight: High-Performance Computing,
                  AI, and Agriculture with Google Earth AI
                </li>
                <li>
                  <b>When:</b> January 4, 2027, 1:00 &ndash; 2:00 PM (following opening remarks)
                </li>
                <li><b>Where:</b> Edelweiss Room, Hilton Orlando Lake Buena Vista, Disney Springs, Florida</li>
              </ul>
            </div>
            <p>
              <b>Abstract:</b> Advancing global food security and climate resilience requires
              transforming petabytes of heterogeneous satellite, weather, and socioeconomic data
              into timely, field-level agricultural intelligence. Historically, bridging
              planetary-scale sensing and local agricultural decisions has been constrained by
              heavy computational and storage demands, fragmented data pipelines, persistent
              cloud cover, and scarce ground-truth labels&mdash;particularly across complex
              smallholder landscapes.
            </p>
            <p>
              In this talk, I will share Google&rsquo;s perspective on the opportunities and
              challenges at the intersection of high-performance computing, computer vision, and
              agriculture through Google Earth AI, our family of geospatial foundation models and
              Gemini-powered reasoning agents. Drawing on published research and real-world
              deployments, I will examine how foundation models and planetary-scale cloud compute
              are reshaping core agricultural bottlenecks: AlphaEarth Foundations compressing
              multi-sensor observations into 10-meter embeddings with 16&times; lower storage
              requirements than tested AI baselines to power pan-tropical commodity mapping;
              high-resolution computer vision pipelines spanning Remote Sensing Foundations
              (RSFM) and parallelized Google Earth Engine processing (Farmscapes) alongside
              country-scale smallholder field segmentation and in-season crop monitoring (ALU and
              AMED); and WeatherNext 3 delivering hourly global forecasts at up to 5-kilometer
              resolution without the supercomputing cost and lag of traditional numerical weather
              prediction. I will also discuss how Gemini-powered orchestration, via the
              Geospatial Reasoning Agent and Planetary Prediction Engine, automates multi-step
              spatial workflows and super-resolution food security downscaling. Finally, I will
              highlight open technical challenges for the community, including seasonal
              distribution shift, imagery freshness, evaluating geospatial agents, and elevating
              on-the-ground validation as foundation models shift the bottleneck from compute to
              verification.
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
            <PaperList papers={oralPapers} />
          </Col>
        </Row>

        <Row className="section-box">
          <Col xs={12} lg={12}>
            <h3>Poster-Only Papers</h3>
            <PaperList papers={posterPapers} />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Agenda;
