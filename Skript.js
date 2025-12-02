const flavors = [
  'Ваніль', 'Шоколад', 'Полуниця', 'М’ята',
  'Фісташка', 'Синя магія', 'Кокос', 'Чорниця'
];

document.getElementById('flavorBtn').addEventListener('click', () => {
  const random = Math.floor(Math.random() * flavors.length);
  document.getElementById('flavorText').textContent = `Сьогоднішній смак: ${flavors[random]} 🍨`;
});

function randomPhone() {
  let num = "+380";
  for (let i = 0; i < 9; i++) {
    num += Math.floor(Math.random() * 10);
  }
  return num;
}

document.getElementById('phoneNumber').textContent = "Телефон: " + randomPhone();
function createSquare() {
  const square = document.createElement("div");
  square.classList.add("square");

  // случайная позиция по X
  square.style.left = Math.random() * window.innerWidth + "px";

  // случайный цвет свечения
  const colors = ["#00ffff", "#ff00ff", "#ffff00", "#ff6600", "#8400ff"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  square.style.background = color;
  square.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}, 0 0 40px ${color}`;

  // случайная длительность падения
  const duration = Math.random() * 3 + 2; // 2–5 секунд
  square.style.animationDuration = duration + "s";

  document.querySelector(".neon-rain").appendChild(square);

  // удаляем квадрат после анимации
  setTimeout(() => {
    square.remove();
  }, duration * 1000);
}

// запускаем дождь
setInterval(createSquare, 200); // каждые 0.2 сек новый квадрат