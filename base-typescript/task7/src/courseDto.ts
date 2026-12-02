export interface CourseDto {
  course_id: string;
  course_title: string;
  seats_available: number;
}

export interface CourseModel {
  id: string;
  title: string;
  seats: number;
  available: boolean;
}

export function isCourseDto(value: unknown): value is CourseDto {
  if (typeof value !== "object" || value === null) return false;
  if (
    !("course_id" in value) ||
    !("course_title" in value) ||
    !("seats_available" in value)
  ) {
    return false;
  }

  const { course_id, course_title, seats_available } = value;
  return (
    typeof course_id === "string" &&
    course_id.trim() !== "" &&
    typeof course_title === "string" &&
    course_title.trim() !== "" &&
    typeof seats_available === "number" &&
    Number.isInteger(seats_available) &&
    seats_available >= 0
  );
}

export function toCourseModel(dto: Readonly<CourseDto>): CourseModel {
  return {
    id: dto.course_id,
    title: dto.course_title,
    seats: dto.seats_available,
    available: dto.seats_available > 0,
  };
}
