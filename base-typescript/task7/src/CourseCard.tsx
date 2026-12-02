import type { CourseModel } from "./courseDto";

export function CourseCard({ course }: { course: CourseModel }) {
  return (
    <li className="course">
      <span className="course__title">{course.title}</span>
      <span className="course__seats">мест: {course.seats}</span>
      <span
        className={
          course.available
            ? "course__badge course__badge--open"
            : "course__badge course__badge--closed"
        }
      >
        {course.available ? "запись открыта" : "мест нет"}
      </span>
    </li>
  );
}
