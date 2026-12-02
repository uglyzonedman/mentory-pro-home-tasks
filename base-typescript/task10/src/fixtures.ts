import validJson from "./courses.json";
import invalidJson from "./invalid-courses.json";
import emptyJson from "./empty-courses.json";

export type FixtureName = "valid" | "empty" | "invalid";

export const fixtures: Record<FixtureName, { label: string; data: unknown }> = {
  valid: { label: "courses.json (валидный)", data: validJson },
  empty: { label: "empty-courses.json (пустой)", data: emptyJson },
  invalid: { label: "invalid-courses.json (повреждённый)", data: invalidJson },
};
