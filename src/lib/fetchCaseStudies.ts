export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
}

export async function fetchCaseStudies(): Promise<CaseStudy[]> {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  try {
    const response = await fetch(`${API_URL}/case-studies`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Error de red: ${response.statusText}`);
    }

    const data = await response.json();
    return data || [];
  } catch (error) {
    console.error("No se pudieron cargar los estudios de caso:", error);
    return [];
  }
}
