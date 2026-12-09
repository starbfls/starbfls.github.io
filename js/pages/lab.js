import { setupRoomNavigation } from './room-navigation.js';
setupRoomNavigation('lab');

const stations = {
  compute: {
    title: '计算工作站',
    description: '终端、代码与仿真窗口。这里留给算法、程序和反复调试的小实验。',
  },
  robot: {
    title: '机器人实验台',
    description: '机械臂、伺服关节与末端夹爪。下方可以开启模型演示，观察连杆怎样一起运动。',
  },
  servers: {
    title: '机柜与网络',
    description: '机架设备、配线与理线槽。把计算、存储和连接，整齐地安放在工作台旁。',
  },
};
const scene = document.querySelector('#lab-scene');
for (const button of document.querySelectorAll('button[data-station]')) {
  button.addEventListener('click', () => {
    const selected = button.dataset.station;
    scene.dataset.station = selected;
    document.querySelector('#station-title').textContent = stations[selected].title;
    document.querySelector('#station-description').textContent = stations[selected].description;
    document
      .querySelectorAll('button[data-station]')
      .forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  });
}
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const demoButton = document.querySelector('#robot-demo');
let running = false;
function updateDemo() {
  if (motionPreference.matches) running = false;
  scene.classList.toggle('is-running', running);
  demoButton.setAttribute('aria-pressed', String(running));
  demoButton.disabled = motionPreference.matches;
  demoButton.textContent = running ? '暂停模型演示' : '机械臂模型演示';
  document.querySelector('#robot-status').textContent = motionPreference.matches
    ? '已按系统设置减少动态效果'
    : running
      ? '正在演示机械臂模型，非真实设备连接'
      : '模型处于静止状态';
}
demoButton.addEventListener('click', () => {
  running = !running;
  updateDemo();
});
motionPreference.addEventListener('change', updateDemo);
updateDemo();
