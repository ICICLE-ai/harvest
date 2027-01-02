import React from 'react';
import { Carousel } from '../HarvestVision2026/ImageCarousel.jsx';
import '../../assets/css/ImageCarousel.css';

// Only these two patterns are bundled. Google_Drive_Picks/ (every photo that
// looked like this workshop) is deliberately left out; copy a photo from
// there into Drive/ to use it.
const files = {
  ...import.meta.glob('../../assets/img/HarvestIndia2026/*/IMG_*.jpg', {
    eager: true,
    import: 'default',
  }),
  ...import.meta.glob('../../assets/img/HarvestIndia2026/Drive/*.jpg', {
    eager: true,
    import: 'default',
  }),
};

const DIR = '../../assets/img/HarvestIndia2026';

// Phone photos taken by the organizers: <folder>/IMG_NN.jpg
const phone = (folder, nums) =>
  nums.map((n) => files[`${DIR}/${folder}/IMG_${String(n).padStart(2, '0')}.jpg`]);

// Photos by the HiPC conference photographers, picked out of the shared Google
// Drive (which also covers the other workshops): Drive/<camera file name>.jpg
const drive = (names) => names.map((name) => files[`${DIR}/Drive/${name}.jpg`]);

// The day in order: each part has the caption shown on its photos and its
// photos in order. Duplicate and near-duplicate shots were left out when the
// photos were added.
const parts = [
  {
    caption: 'Opening Remarks: Dr. Hari Subramoni',
    photos: drive(['SAN00108']),
  },
  {
    caption: 'Opening Remarks: Dr. Dhabaleswar Panda',
    photos: drive(['SAN00116']),
  },
  {
    caption: 'Keynote: Dr. Vinay Namboodiri',
    photos: [
      ...drive(['SAN00163', 'SAN00159', 'SAN00168']),
      ...phone('Keynote', [32, 33, 36, 37, 38, 39]),
    ],
  },
  {
    caption: 'Invited Talk: Dr. Sunita Choudhary',
    photos: phone('InvitedTalk', [40, 41, 43, 44, 45, 46, 23, 24, 25, 26, 27, 28, 29]),
  },
  {
    caption: 'Workshop',
    photos: [
      ...drive(['SAN00161', 'SAN00165', 'SAN00160', 'SAN00167']),
      ...drive(['SAN00260', 'SAN00261', 'SAN00344', 'SAN00340', 'SAN00346', 'SAN00349']),
      ...drive(['SAN00350', 'SAN00341', 'SAN00342', 'SAN00347', 'SAN00352', 'SAN00353']),
      ...drive(['DSC01609', 'DSC01612', 'DSC01614']),
      ...drive(['SAN00444', 'SAN00445', 'SAN00448', 'SAN00452', 'SAN00455', 'SAN00461', 'SAN00463']),
      ...phone('Workshop', [0, 1, 2, 4, 5, 7, 8, 9, 10, 12, 13, 21, 15, 19, 20, 11, 17, 18]),
    ],
  },
];

const photos = parts.flatMap(({ caption, photos: srcs }) =>
  srcs.map((src) => ({ src, caption }))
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
