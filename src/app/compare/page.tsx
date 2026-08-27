import { CompareCourses } from "@/components/compare-courses";
import { ScreenCover } from "@/components/screen-cover";
import { getCourse, publishedCourses } from "@/data/courses";
export const metadata = { title: "Compare" };
type Props={searchParams:Promise<{a?:string;b?:string}>};export default async function ComparePage({searchParams}:Props) {const{a,b}=await searchParams;return <main className="screen shell"><ScreenCover course={getCourse("le-golf-national-albatros")!} eyebrow="Decision support" title="Compare the experience, not a winner." introduction="Choose two courses for the trip you are actually planning. The URL keeps the pairing shareable."/><CompareCourses courses={publishedCourses} initialA={a} initialB={b}/></main>; }
