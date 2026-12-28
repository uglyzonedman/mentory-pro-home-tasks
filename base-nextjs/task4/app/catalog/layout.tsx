const CatalogLayout = ({ children }: LayoutProps<"/catalog">) => {
  return (
    <>
      <h1>Каталог курсов</h1>
      {children}
    </>
  );
};

export default CatalogLayout;
