import confetti from 'canvas-confetti';

export class ConfettiManager {
  // Fire multi-cannon grand birthday burst
  public static triggerGrandCelebration() {
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: number = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      // side cannons
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#f43f5e', '#ec4899', '#8b5cf6', '#3b82f6', '#eab308']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#10b981', '#06b6d4', '#f97316', '#a855f7', '#f43f5e']
      });
    }, 250);
  }

  // Single burst pop for gifts or balloon pop
  public static triggerPopBurst(x = 0.5, y = 0.5) {
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { x, y },
      zIndex: 9999,
      colors: ['#ffd700', '#ff69b4', '#00ffff', '#ff4500']
    });
  }
}
