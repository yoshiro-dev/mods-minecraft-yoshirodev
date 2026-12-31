// Docsify settings and small accessibility/performance helpers
function mediaPlugin(hook) {
  hook.doneEach(function () {
    document.querySelectorAll('.markdown-section img').forEach(function (img, index) {
      if (index > 0) img.loading = 'lazy'; // the first image (banner) loads right away
    });
    document.querySelectorAll('.markdown-section video').forEach(function (video) {
      video.controls = true;
      video.preload = 'metadata';
    });
  });
}

window.$docsify = {
  name: 'yoshiro-dev Mods',
  loadSidebar: true,
  alias: { '/.*/_sidebar.md': '/_sidebar.md' },
  auto2top: true,
  search: { placeholder: 'Search the wiki', noData: 'No results', depth: 3 },
  plugins: [mediaPlugin]
};

document.querySelector('.skip').addEventListener('click', function () {
  const main = document.querySelector('.markdown-section');
  if (!main) return;
  main.tabIndex = -1;
  main.focus();
});
