import { CompareCourses } from "@/components/compare-courses";
import { publishedCourses } from "@/data/courses";
export const metadata = { title: "Compare" };
type Props={searchParams:Promise<{a?:string;b?:string}>};export default async function ComparePage({searchParams}:Props) {const{a,b}=await searchParams;return <main className="screen shell"><div className="screen-intro"><p className="eyebrow">Decision support</p><h1>Compare the experience, not a winner.</h1><p>Choose two courses for the trip you are actually planning. The URL keeps the pairing shareable.</p></div><CompareCourses courses={publishedCourses} initialA={a} initialB={b}/></main>; }
