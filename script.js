let currentPage = 0;
const pages = document.querySelectorAll('.page');

function showPage(index) {
  pages.forEach((page, i) => {
    page.style.transform = (i === index) ? 'rotateY(0deg)' : 'rotateY(180deg)';
  });
}

function flipPage(direction) {
  currentPage += direction;
  if (currentPage < 0) currentPage = 0;
  if (currentPage >= pages.length) currentPage = pages.length -1;
  showPage(currentPage);
}

// Initialize
showPage(currentPage);