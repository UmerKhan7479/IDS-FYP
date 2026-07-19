const videos = import.meta.glob('../videos/*.mp4', { eager: true, import: 'default' });

const videoAssets = {};

for (const path in videos) {
  // path is like "../videos/fire_detection.mp4"
  const name = path.split('/').pop().replace('.mp4', '');
  videoAssets[name] = videos[path];
}

export default videoAssets;
