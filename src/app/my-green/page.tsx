import { MyGreenLibrary } from "@/components/my-green-library";
import { publishedCourses } from "@/data/courses";
export const metadata = { title: "My Green" };
export default function MyGreenPage() { return <main className="screen shell"><div className="screen-intro"><p className="eyebrow">Your golf geography</p><h1>My Green</h1><p>A quiet record of the courses you want to play and the places you remember.</p></div><MyGreenLibrary courses={publishedCourses} /></main>; }
