import coursesJson from "./courses.json";
import invalidJson from "./invalid-courses.json";
import { CourseSource } from "./CourseSource";

const validInput: unknown = coursesJson;
const invalidInput: unknown = invalidJson;

export default function App() {
  return (
    <main>
      <h1>Проверка JSON</h1>
      <CourseSource name="courses.json" input={validInput} />
      <CourseSource name="invalid-courses.json" input={invalidInput} />
    </main>
  );
}
