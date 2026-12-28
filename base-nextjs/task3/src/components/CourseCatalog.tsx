"use client";

import Link from "next/link";
import { useState } from "react";

type Course = {
  id: string;
  title: string;
  category: string;
  seats: number;
};

type CourseCatalogProps = {
  courses: Course[];
};

export const CourseCatalog = ({ courses }: CourseCatalogProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <>
      <input
        type="search"
        className="search"
        placeholder="Введите название курса"
        aria-label="Поиск по названию курса"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <p className="status">Найдено курсов: {filteredCourses.length}</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Курс</th>
              <th>Категория</th>
              <th>Мест</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.map((course) => (
              <tr key={course.id}>
                <td>
                  <Link href={`/catalog/${course.id}`}>{course.title}</Link>
                </td>
                <td>
                  <span className="badge">{course.category}</span>
                </td>
                <td className={course.seats === 0 ? "seats--empty" : undefined}>
                  {course.seats === 0 ? "нет мест" : course.seats}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
