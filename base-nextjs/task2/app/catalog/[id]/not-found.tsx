import Link from "next/link";

const NotFound = () => {
  return (
    <section className="not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h2 className="not-found__title">Курс не найден</h2>
      <p className="status">
        Возможно, его убрали из каталога или в ссылке опечатка.
      </p>
      <Link href="/catalog" className="not-found__link">
        Вернуться в каталог
      </Link>
    </section>
  );
};

export default NotFound;
