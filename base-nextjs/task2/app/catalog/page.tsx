import { CourseCatalog } from "@/src/components/CourseCatalog";
import courses from "@/src/consts/courses.json";

const CatalogPage = () => {
  return <CourseCatalog courses={courses} />;
};

export default CatalogPage;
