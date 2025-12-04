export const playSound = (soundPath: string, volume: number = 0.2) => {
  try {
    const audio = new Audio(soundPath);
    audio.volume = volume;
    audio.play().catch((error) => {
      console.error("Ошибка воспроизведения звука:", error);
    });
  } catch (error) {
    console.error("Ошибка создания аудио:", error);
  }
};
