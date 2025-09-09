"use client";

import { useState, useMemo } from "react";
import CaseStudyCard from "@/components/CaseStudyCard";
import { CaseStudy } from "@/lib/fetchCaseStudies";

interface Props {
  caseStudies: CaseStudy[];
}

export default function CaseStudiesClient({ caseStudies }: Props) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCaseStudies = useMemo(() => {
    if (!searchTerm) return caseStudies;
    return caseStudies.filter((study) =>
      study.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, caseStudies]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          Nuestros Estudios de Caso
        </h1>
        <p className="text-xl text-gray-500">
          Mira cómo hemos ayudado a empresas a simplificar la gestión de
          propiedades.
        </p>
      </div>

      <div className="mb-8 flex justify-center">
        <input
          type="text"
          placeholder="Buscar estudios de caso..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCaseStudies.map((study) => (
          <CaseStudyCard
            key={study.id}
            title={study.title}
            description={study.description}
            image={study.image}
            link={study.link}
          />
        ))}
      </div>
    </div>
  );
}
