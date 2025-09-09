interface CaseStudyCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function CaseStudyCard({
  title,
  description,
  image,
  link,
}: CaseStudyCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200 flex flex-col md:flex-row">
      <div className="w-full md:w-1/3 flex-shrink-0">
        <img
          src={image}
          alt={`Imagen para el estudio de caso: ${title}`}
          className="w-full h-48 md:h-full object-cover"
        />
      </div>
      <div className="p-6 w-full md:w-2/3 flex flex-col justify-center">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <a
          href={`/case-studies/${link}`}
          className="text-blue-600 font-semibold hover:underline flex items-center"
        >
          Leer más
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 ml-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
