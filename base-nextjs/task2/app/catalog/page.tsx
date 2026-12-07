import courses from "@/src/consts/courses.json";

const CatalogPage = () => {
  return (
    <>
      <p className="status">Всего курсов: {courses.length}</p>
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
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.title}</td>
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

export default CatalogPage;
