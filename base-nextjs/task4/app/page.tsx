import Link from "next/link";

const HomePage = () => {
  return (
    <>
      <h1>Главная</h1>
      <p className="text">
        Добро пожаловать. Перейдите в <Link href="/catalog">каталог</Link>.
      </p>
    </>
  );
};

export default HomePage;
