const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.hash));

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
function updateSection() {
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top < innerHeight * .4) current = i;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = 3;
  links.forEach((link,i) => {
    if (current === i) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', updateSection, {passive:true});
addEventListener('resize', updateSection);
updateSection();

const dots = [[14,17,3.5],[37,18,1.5],[46,12,1],[54,23,3.6],[65,17,2],[78,13,3.7],[89,29,1.1],[8,53,3.4],[14,41,1.1],[23,64,2.8],[35,61,1.5],[18,77,1.1],[29,73,1],[47,66,1],[89,45,2.7],[74,76,1.3],[61,80,1.9],[34,85,2.6],[12,31,1.8],[52,11,1.5],[83,59,1.5],[42,25,1.1]];
const confetti = document.querySelector('.confetti');
dots.forEach(([x,y,size],i) => {
  const style = 'left:'+x+'%;top:'+y+'%;width:'+size+'%;transform:rotate('+i*31+'deg)';
  confetti.insertAdjacentHTML('beforeend', size <= 1.3 ? '<i style="'+style+'"></i>' :
    '<svg style="'+style+'" viewBox="0 0 32 32"><path d="M13 4Q16 -2 19 4L22 9L28 10Q34 11 30 16L25 21L26 27Q27 33 21 30L16 27L10 30Q4 33 5 26L6 20L2 16Q-2 11 4 10L10 9Z"/></svg>');
});

const reports = [
  [6,'Các bước tạo, đổi tên, sao chép, di chuyển và khôi phục tệp trên Windows, kèm ảnh minh chứng trong File Explorer.'],
  [8,'AI tạo sinh ảnh hưởng thế nào đến hiệu suất sáng tạo và định vị thương hiệu cá nhân của những người làm nội dung Gen Z tại Hà Nội? Mình tìm kiếm và đánh giá các tài liệu xoay quanh câu hỏi này.'],
  [14,'Mình so sánh ba cách viết prompt khi tóm tắt tài liệu về tài sản thương hiệu, giải thích định vị và xây dựng câu hỏi ôn tập về nhận diện thương hiệu.'],
  [6,'Trong chiến dịch tái định vị thương hiệu thời trang bền vững EcoVibe, mình phụ trách chiến lược thương hiệu và điều phối nội dung qua Trello, Google Docs, Drive và Messenger.'],
  [0,'Quá trình lên ý tưởng và thiết kế infographic “7 ngày giảm nhựa vì môi trường xanh” dành cho sinh viên với sự hỗ trợ của ChatGPT, Gemini và Canva AI.'],
  [10,'Từ một nhiệm vụ học tập cụ thể, mình xem xét ranh giới giữa hỗ trợ và làm thay, cách ghi nguồn và những nguyên tắc cá nhân khi dùng AI.']
];
const dialog = document.querySelector('dialog');
const reader = dialog.querySelector('.reader');
const pages = dialog.querySelector('#pages');
const zoom = dialog.querySelector('#zoom');
function setZoom(value) {
  pages.classList.toggle('zoomed', value);
  zoom.setAttribute('aria-pressed', String(value));
  zoom.setAttribute('aria-label', value ? 'Thu nhỏ' : 'Phóng to');
}
zoom.onclick = () => {
  const pageTop = pages.getBoundingClientRect().top - reader.getBoundingClientRect().top;
  const scale = pages.offsetWidth;
  setZoom(!pages.classList.contains('zoomed'));
  if (pageTop < 0) reader.scrollTop += -pageTop * (pages.offsetWidth / scale - 1);
};
function openReport(link,index) {
  const n = index + 1;
  const [count,description] = reports[index];
  dialog.querySelector('#number').textContent = 'Bài ' + n + (count ? ' · '+count+' trang' : ' · DOCX');
  dialog.querySelector('#report-title').textContent = link.querySelector('span').textContent;
  dialog.querySelector('.intro p').textContent = description;
  dialog.querySelector('#download').href = link.href;
  zoom.hidden = !count;
  setZoom(false);
  pages.replaceChildren();
  if (!count) pages.append(document.querySelector('#report5').content.cloneNode(true));
  for (let i=1;i<=count;i++) {
    const img = new Image();
    img.loading = i===1 ? 'eager' : 'lazy';
    img.alt = 'Bài '+n+', trang '+i;
    img.style.aspectRatio = 'auto 210/297';
    img.src = 'files/'+n+'-'+i+'.jpg';
    pages.append(img);
  }
  dialog.showModal();
  reader.scrollTo(0,0);
  dialog.querySelector('#close').focus();
}
document.querySelectorAll('ol a').forEach((link,i) => {
  link.addEventListener('click',event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return;
    event.preventDefault();
    openReport(link,i);
  });
});
dialog.querySelector('#close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
dialog.onclose = () => pages.replaceChildren();
