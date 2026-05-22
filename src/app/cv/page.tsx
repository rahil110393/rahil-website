export const metadata = {
  title: "CV | Rahil Sharma",
  description: "Resume and CV of Rahil Sharma, Senior Software Engineer.",
};

export default function CVPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume / CV</h1>
          <p className="text-gray-500">View or download my resume below.</p>
        </div>
        <a
          href="/Rahil_Sharma_Resume.pdf"
          download
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors w-fit"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download PDF
        </a>
      </div>

      {/* PDF Viewer */}
      <div className="w-full rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-gray-50">
        <iframe
          src="/Rahil_Sharma_Resume.pdf"
          className="w-full"
          style={{ height: "85vh", minHeight: "600px" }}
          title="Rahil Sharma Resume"
        />
      </div>

      <p className="mt-4 text-xs text-gray-400 text-center">
        If the PDF does not load, you can{" "}
        <a href="/Rahil_Sharma_Resume.pdf" download className="text-blue-600 hover:underline">
          download it directly
        </a>
        .
      </p>
    </div>
  );
}
