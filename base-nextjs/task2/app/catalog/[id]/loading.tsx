export default function CourseLoading() {
  return (
    <>
      <p className="status" role="status">
        Загружаем курс…
      </p>
      <div className="course" aria-hidden="true">
        <div className="skeleton skeleton--title" />
        <div className="course__facts">
          <div className="skeleton skeleton--fact" />
          <div className="skeleton skeleton--fact" />
        </div>
      </div>
    </>
  );
}
