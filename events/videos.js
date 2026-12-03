const filters = document.querySelectorAll('[data-video-filter]');
const videos = document.querySelectorAll('[data-video-category]');
const videoCount = document.querySelector('[data-video-count]');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.videoFilter;
    let count = 0;
    filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    videos.forEach((card) => {
      card.hidden = category !== 'all' && card.dataset.videoCategory !== category;
      if (!card.hidden) count += 1;
      if (card.hidden) {
        card.querySelector('video')?.pause();
        const frame = card.querySelector('iframe');
        if (frame) {
          frame.dataset.src = frame.getAttribute('src') || frame.dataset.src;
          frame.removeAttribute('src');
        }
      } else {
        const frame = card.querySelector('iframe');
        if (frame?.dataset.src && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
      }
    });
    videoCount.textContent = `${count} ${count === 1 ? 'video' : 'videos'}`;
  });
});
