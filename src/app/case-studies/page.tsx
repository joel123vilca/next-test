import { fetchCaseStudies } from "@/lib/fetchCaseStudies";
import CaseStudiesClient from "./CaseStudiesClient";

export default async function Page() {
  const caseStudies = await fetchCaseStudies();

  if (caseStudies.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600">No hay estudios de caso disponibles.</p>
      </div>
    );
  }

  return <CaseStudiesClient caseStudies={caseStudies} />;
}
