import React from 'react';
import { Carousel } from '../HarvestVision2026/ImageCarousel.jsx';
import '../../assets/css/ImageCarousel.css';

const files = import.meta.glob('../../assets/img/HarvestIndia2026/*/IMG_*.jpg', {
  eager: true,
  import: 'default',
});

// The day in order: each part has its folder, the caption shown on its photos,
// and its photos in order. Duplicate and near-duplicate shots were left out
// when the photos were added.
const parts = [
  { folder: 'Opening', caption: 'Opening Remarks: Dr. Dhabaleswar Panda', nums: [30] },
  { folder: 'Keynote', caption: 'Keynote: Dr. Vinay Namboodiri', nums: [32, 33, 36, 37, 38, 39] },
  {
    folder: 'InvitedTalk',
    caption: 'Invited Talk: Dr. Sunita Choudhary',
    nums: [40, 41, 43, 44, 45, 46, 23, 24, 25, 26, 27, 28, 29],
  },
  {
    folder: 'Workshop',
    caption: 'Workshop',
    nums: [0, 1, 2, 4, 5, 7, 8, 9, 10, 12, 13, 21, 15, 19, 20, 11, 17, 18],
  },
];

const photos = parts.flatMap(({ folder, caption, nums }) =>
  nums.map((n) => ({
    src: files[`../../assets/img/HarvestIndia2026/${folder}/IMG_${String(n).padStart(2, '0')}.jpg`],
    caption,
  }))
);

const ImageCarousel = () => {
  return (
    <section className="carousel-section" id="gallery">
      <h2 className="carousel-main-heading">Gallery</h2>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <Carousel
          images={photos.map((p) => p.src)}
          captions={photos.map((p) => p.caption)}
          label="HARVEST-India 2026"
        />
      </div>
    </section>
  );
};

export default ImageCarousel;
