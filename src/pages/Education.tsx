import { GraduationCap, Calendar } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  gpa?: string;
  description: string;
}

const Education = () => {
  const educationData: EducationItem[] = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Rajshahi University of Engineering & Technology",
      period: "2023 - Present",
      gpa: "3.77/4.0",
      description:
        "Focused on software engineering, algorithms, and data structures. Worked on several web and software projects.",
    },
    {
      degree: "HSC in Science",
      institution: "Shaheed Bir Uttam Lt. Anwar Girls' College",
      period: "2019 - 2021",
      gpa: "5.00/5.00",
      description:
        "Graduated with honors. Active member of astronomy club and mathematics club",
    },
    {
      degree: "SSC in Science",
      institution: "Banani Bidyaniketan School & College",
      period: "2008 - 2019",
      gpa: "5.00/5.00",
      description:
        "Completed secondary education with top grades. Participated in various science fairs and competitions.",
    },
  ];

  return (
    <div className="min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Education
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            My academic journey and continuous learning experiences
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-neutral-200 -ml-px"></div>

          <div className="space-y-12">
            {educationData.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-6 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`md:w-1/2 ${
                    index % 2 === 0 ? "md:pl-12" : "md:pr-12"
                  }`}
                >
                  <div className="bg-white p-6 rounded-lg border border-neutral-200 hover:border-neutral-300 transition-colors shadow-sm">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 bg-neutral-100 rounded-lg">
                        <GraduationCap size={20} className="text-neutral-700" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                          {item.degree}
                        </h3>
                        <p className="text-neutral-700 font-medium">
                          {item.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-neutral-600 mb-3">
                      <Calendar size={16} />
                      <span>{item.period}</span>
                      {item.gpa && (
                        <>
                          <span className="text-neutral-400">•</span>
                          <span>GPA: {item.gpa}</span>
                        </>
                      )}
                    </div>

                    <p className="text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-neutral-900 rounded-full -ml-2 mt-8 border-4 border-neutral-50"></div>

                <div className="hidden md:block md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
