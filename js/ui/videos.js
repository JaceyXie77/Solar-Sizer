// ============================================================
// PRODUCT VIDEOS MODAL — related YouTube videos for a product
// ============================================================
import { esc } from '../utils/helpers.js';
import { t } from '../i18n/t.js';
import { getProductVideos, hasProductVideos, youtubeWatchUrl, youtubeThumbUrl } from '../data/videos.js';

export { getProductVideos, hasProductVideos };

export function videoActionBtn(model) {
  if (!hasProductVideos(model)) return '';
  const safe = esc(model).replace(/'/g, '&#39;');
  return `<button class="pc-btn-video" onclick="event.stopPropagation();window.openProductVideos('${safe}')">` + t('video.btn','Video') + `</button>`;
}

export function openProductVideos(model) {
  const videos = getProductVideos(model);
  const titleEl = document.getElementById('videoModalTitle');
  const bodyEl = document.getElementById('videoModalBody');
  if (!titleEl || !bodyEl) return;

  titleEl.textContent = t('video.modal.title_dynamic','{model} \u2014 Videos', {model: model});

  if (!videos.length) {
    bodyEl.innerHTML = '<p class="video-empty">' + t('video.empty','No related videos found for this product yet.') + '</p>';
  } else {
    bodyEl.innerHTML = '<div class="video-list">' + videos.map(function(v) {
      const url = youtubeWatchUrl(v.id);
      const thumb = youtubeThumbUrl(v.id);
      const vidKey = v.i18nKey || ('video.' + v.id);
      const title = t(vidKey, v.title);
      return (
        '<a class="video-item" href="' + url + '" target="_blank" rel="noopener noreferrer">' +
          '<div class="video-thumb-wrap">' +
            '<img class="video-thumb" src="' + thumb + '" alt="' + esc(title) + '" loading="lazy">' +
            '<span class="video-play-btn" aria-hidden="true">\u25b6</span>' +
          '</div>' +
          '<div class="video-meta">' +
            '<div class="video-title">' + esc(title) + '</div>' +
            '<div class="video-open">' + t('video.watch_link','Watch on YouTube \u2192') + '</div>' +
          '</div>' +
        '</a>'
      );
    }).join('') + '</div>';
  }

  document.getElementById('videoModal').classList.add('open');
}

export function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  if (modal) modal.classList.remove('open');
}

export function onVideoModalBackdrop(e) {
  if (e.target === e.currentTarget) closeVideoModal();
}
