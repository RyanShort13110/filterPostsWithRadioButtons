
jQuery(function($) {
  const $posts = $('.et_pb_post'); // divi blog post wrapper
  const $filters = $('.post-filters input[type="checkbox"]');

  // step 1: assign data-category based on ALL linked category tags
  $posts.each(function() {
    const categories = $(this).find('.post-meta a[rel="tag"]').map(function() {
      return $(this).text().trim().toLowerCase();
    }).get();

    if (categories.length > 0) {
      $(this).attr('data-category', categories.join(' '));
    }
  });

  // step 2: the filtering logic
  function filterPosts() {
    const selected = $filters.filter(':checked').map(function() {
      return this.value.toLowerCase();
    }).get();

    $posts.each(function() {
      const postCategories = ($(this).attr('data-category') || '').split(' ');
      const show = selected.length === 0 || selected.some(cat => postCategories.includes(cat));
      $(this).toggle(show);
    });
  }

  $filters.on('change', filterPosts);
});


document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('ul.post-categories').forEach((ul) => {
    // Create viewport + track wrappers
    const viewport = document.createElement('div');
    viewport.className = 'pc-viewport';
    const track = document.createElement('div');
    track.className = 'pc-track';

    // Insert viewport before UL and move UL inside track
    ul.parentNode.insertBefore(viewport, ul);
    viewport.appendChild(track);
    track.appendChild(ul);

    // Duplicate the list once for seamless loop
//     const clone = ul.cloneNode(true);
//     clone.setAttribute('aria-hidden', 'true');
//     track.appendChild(clone);
  });
});