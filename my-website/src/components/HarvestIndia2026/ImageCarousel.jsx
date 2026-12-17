import React from 'react';
import { Carousel } from '../HarvestVision2026/ImageCarousel.jsx';
import '../../assets/css/ImageCarousel.css';

const workshopFiles = import.meta.glob('../../assets/img/HarvestIndia2026/Workshop/*.jpg', {
  eager: true,
  import: 'default',
});
const invitedTalkFiles = import.meta.glob('../../assets/img/HarvestIndia2026/InvitedTalk/*.jpg', {
  eager: true,
  import: 'default',
});

// Photos are listed in the order they appear: opening, talks, paper
// presentations, then the audience. Duplicate and near-duplicate shots were
// left out when the photos were added.
const pick = (files, folder, nums) =>
  nums.map(
    (n) => files[`../../assets/img/HarvestIndia2026/${folder}/IMG_${String(n).padStart(2, '0')}.jpg`]
  );

const workshopImages = pick(workshopFiles, 'Workshop', [
  30, 32, 33, 36, 37, 38, 39, 0, 1, 2, 4, 5, 7, 8, 9, 10, 12, 13, 21, 15, 19, 20, 11, 17, 18,
]);

const invitedTalkImages = pick(invitedTalkFiles, 'InvitedTalk', [
  40, 41, 43, 44, 45, 46, 23, 24, 25, 26, 27, 28, 29,
]);

const ImageCarousel = () => {
  return (
    <section className="carousel-section" id="gallery">
      <h2 className="carousel-main-heading">Gallery</h2>
      <div className="carousel-grid">
        <Carousel images={workshopImages} label="Workshop" />
        <Carousel images={invitedTalkImages} label="Invited Talk: Dr. Sunita Choudhary" />
      </div>
    </section>
  );
};

export default ImageCarousel;
