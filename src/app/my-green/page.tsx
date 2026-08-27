import { MyGreenLibrary } from "@/components/my-green-library";
import { ScreenCover } from "@/components/screen-cover";
import { getCourse, publishedCourses } from "@/data/courses";
export const metadata = { title: "My Green" };
export default function MyGreenPage() { return <main className="screen shell"><ScreenCover course={getCourse("royal-county-down")!} eyebrow="Your golf geography" title="My Green" introduction="A quiet record of the courses you want to play and the places you remember."/><MyGreenLibrary courses={publishedCourses} /></main>; }
