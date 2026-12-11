import React from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import { acceptedPapers, affiliationsOf } from './acceptedPapers.js';
import vinayHeadshot from '../../assets/img/HarvestIndia2026/HeadShots/VinayNamboodiriHeadshot.png';
import sunitaHeadshot from '../../assets/img/HarvestIndia2026/HeadShots/SunitaChoudharyHeadshot.jpg';
import '../../assets/css/CallForPosters.css';

const PAPER_SESSION_START = 11 * 60; // 11:00, after the morning break
const PAPER_SLOT_MINUTES = 24; // 20 min presentation + 4 min Q&A

const clock = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

const papers = acceptedPapers.map((p, i) => {
  const start = PAPER_SESSION_START + i * PAPER_SLOT_MINUTES;
  return {
    time: `${clock(start)} - ${clock(start + PAPER_SLOT_MINUTES)}`,
    title: p.title,
    authors: p.authors.map((a) => a.name).join(', '),
  };
});
const paperSessionEnd = PAPER_SESSION_START + papers.length * PAPER_SLOT_MINUTES;

// Matches the official HiPC 2026 AM workshop slot (9:00 - 13:00) and conference breaks.
const schedule = [
  { time: '08:00 - 08:30', title: 'Registration' },
  { time: '09:00 - 09:05', title: 'Opening Remarks' },
  { time: '09:05 - 10:00', title: 'Keynote Talk: Dr. Vinay Namboodiri, Google DeepMind India & University of Bath' },
  { time: '10:00 - 10:30', title: 'Invited Talk: Dr. Sunita Choudhary, ICRISAT' },
  { time: '10:30 - 11:00', title: 'Break' },
  {
    time: `${clock(PAPER_SESSION_START)} - ${clock(paperSessionEnd)}`,
    title: 'Paper Session (20 min presentation + 4 min Q&A per paper)',
    papers,
  },
  { time: `${clock(paperSessionEnd)} - 14:00`, title: 'Lunch' },
];

const Agenda = () => {
  return (
    <section className="call-for-posters" id="program">
      <Container>
        <h2>Agenda</h2>

        <Row className="section-box">
          <Col xs={12} lg={12}>
            <h3>Program</h3>
            <p>
              <b>Wednesday, December 16, 2026</b> &middot; Bengaluru, India &middot; Room{' '}
              <span className="tbd">TBD</span>
            </p>
            <ul>
              {schedule.map((item) => (
                <li key={item.time}>
                  <b>{item.time}:</b> {item.title}
                  {item.papers && (
                    <ul>
                      {item.papers.map((p) => (
                        <li key={p.title}>
                          {p.time && <b>{p.time}:</b>} <i>{p.title}</i> &mdash; {p.authors}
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
                src={vinayHeadshot}
                alt="Vinay Namboodiri"
                className="keynote-headshot"
              />
              <ul>
                <li>
                  <b>Speaker:</b> Dr. Vinay Namboodiri, Google DeepMind India &amp; University
                  of Bath
                </li>
                <li>
                  <b>Title:</b> From Fields to Crops: Scalable Deep Learning for Real-World
                  Agricultural Intelligence in the Global South
                </li>
                <li><b>When:</b> Wednesday, December 16, 2026, 9:05 AM &ndash; 10:00 AM</li>
                <li><b>Where:</b> Bengaluru, India</li>
              </ul>
            </div>
            <p>
              <b>Abstract:</b> Addressing global challenges in food security, climate
              resilience, and agricultural policy requires highly accurate, scalable, and timely
              land use data, particularly within the complex smallholder systems of the Global
              South. This talk presents two complementary national-scale frameworks designed to
              bridge these critical data gaps. First, we introduce the first deployed multiple
              country-scale agricultural mapping system that moves beyond simple field
              delineation to segment intricate landscape mosaics&mdash;including fields, trees,
              and water bodies&mdash;refined with novel post-processing heuristics for
              real-world consistency. Second, we present a deep learning framework for
              farm-level, in-season, multi-crop identification across India. Utilizing
              integrated Sentinel-1 and Sentinel-2 satellite imagery alongside national-scale
              boundary data, this system successfully identifies 12 major crops as early as two
              months into the growing season, achieving high agreement with official census
              statistics. Together, these systems demonstrate how combining multi-modal
              satellite observation, automated temporal algorithms, and highly scalable
              inference pipelines can deliver actionable, open-access insights for
              transformative agricultural monitoring and policy-making at a national scale.
            </p>
            <p>
              <b>Speaker Bio:</b> Vinay Namboodiri is a visiting Faculty Researcher at Google
              DeepMind India and a Senior Lecturer in Computer Vision at the University of Bath.
              Previously he worked at the Department of Computer Science and Engineering at IIT
              Kanpur, Bell Labs Antwerp, been a Postdoctoral Fellow in KU Leuven and obtained a
              Ph.D. supervised by Prof. Subhasis Chaudhuri. He is interested in research in
              Computer Vision and Machine Learning. He has served as an Area Chair for the
              following computer vision and machine learning conferences: CVPR, ICCV, ECCV,
              NeurIPS, ICLR, WACV, BMVC and served as Senior AC/Lead AC for ICCV 2025 and CVPR
              2026. He is an Action Editor for TMLR. He has graduated 13 PhD students with five
              of the students receiving awards for their dissertations. He has published more
              than 150 publications.
            </p>
          </Col>
        </Row>

        <Row className="section-box">
          <Col xs={12} lg={12}>
            <h3>Invited Talk</h3>
            <div className="keynote-speaker">
              <img
                src={sunitaHeadshot}
                alt="Sunita Choudhary"
                className="keynote-headshot"
              />
              <ul>
                <li>
                  <b>Speaker:</b> Dr. Sunita Choudhary, Scientist &ndash; Crop Physiology and
                  Modelling, International Crops Research Institute for the Semi-Arid Tropics
                  (ICRISAT)
                </li>
                <li>
                  <b>Title:</b> High Throughput Phenotyping for Agriculture R&amp;D: Use Cases at
                  ICRISAT
                </li>
                <li><b>When:</b> Wednesday, December 16, 2026, 10:00 AM &ndash; 10:30 AM</li>
              </ul>
            </div>
            <p>
              <b>Abstract:</b> <span className="tbd">TBD</span>
            </p>
            <p>
              <b>Speaker Bio:</b> Sunita Choudhary is a Scientist in Crop Physiology and
              Modelling in the Accelerated Crop Improvement research program at the International
              Crops Research Institute for the Semi-Arid Tropics (ICRISAT), Hyderabad, India, with
              over 12 years of experience in public and private agricultural R&amp;D. Her
              expertise is in plant growth dynamics of cereals and legumes under abiotic stress.
              Her work translates knowledge of crop adaptation to abiotic stress into efficient
              phenotyping techniques using high-tech phenomics tools, and she co-develops these
              assays with key stakeholders such as breeding programs, integrating them into the
              breeding pipeline to accelerate genetic gain in crop improvement.
            </p>
            <p>
              Early in her career she focused on C4 cereal adaptation to drought across
              agro-ecologies, precision phenotyping, and grain nutrition and quality assessment,
              and played a significant role in delivering the Aquamax drought product through an
              industry partnership. For the last five years she has worked on advancing UAV
              applications for sustainable agriculture and developing AI/ML applications; she is
              a DGCA-certified drone pilot working toward AI-based solutions for agriculture.
            </p>
            <p>
              Before joining ICRISAT in 2018, she was an Associate Scientist at Corteva
              Agriscience, Hyderabad (2012&ndash;2018), and a Postdoctoral Research Associate at
              North Carolina State University, USA (2010&ndash;2012). She received her Ph.D. in
              Genetics (Plant Physiology) from ICRISAT&ndash;Osmania University (2011), an M.Sc.
              in Plant Breeding &amp; Genetics from CCS Haryana Agricultural University (2005,
              Gold Medal), and a B.Sc. in Agriculture from Indira Gandhi Agricultural University
              (2003). She has supervised several PhD students, 12 master&rsquo;s students, and many interns,
              and has published 35 research articles and 3 book chapters (h-index 23).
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
                </li>
              ))}
            </ol>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Agenda;
