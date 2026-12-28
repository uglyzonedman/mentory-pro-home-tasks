import courses from "@/src/consts/courses.json";

// Локальный переключатель: true — загрузчик падает, и страница курса показывает error.tsx.
// Чтобы увидеть восстановление, верните false, сохраните файл и нажмите «Повторить».
const SIMULATE_ERROR: boolean = false;

// Временная задержка, чтобы был виден loading.tsx.
const DELAY_MS = 800;

export const getCourse = async (id: string) => {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));

  if (SIMULATE_ERROR) {
    throw new Error("Искусственная ошибка загрузки курса");
  }

  return courses.find((course) => course.id === id);
};
