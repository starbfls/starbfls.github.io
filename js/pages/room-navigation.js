import { ROOM_DEFINITIONS } from '../config.js';

/** 所有静态房间共享同一份导航，新增空间不会遗漏手机菜单。 */
export function setupRoomNavigation(currentTheme) {
  const navigation = document.querySelector('.room-header nav');
  const menu = document.createElement('details');
  menu.className = 'room-switcher';
  const summary = document.createElement('summary');
  summary.textContent = '切换房间';
  const links = document.createElement('div');
  links.className = 'room-switcher-links';
  for (const room of ROOM_DEFINITIONS) {
    if (!room.page) continue;
    const link = document.createElement('a');
    link.href = room.page;
    link.textContent = room.name;
    if (room.theme === currentTheme) link.setAttribute('aria-current', 'page');
    links.append(link);
  }
  menu.append(summary, links);
  navigation.firstElementChild.replaceWith(menu);
  document.addEventListener('pointerdown', (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menu.open = false;
      summary.focus();
      event.stopPropagation();
    }
  });
}
