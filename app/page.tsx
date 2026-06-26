export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 pb-20 sm:p-20">
      <main className="flex flex-col gap-8 items-center sm:items-start max-w-4xl">
        <h1 className="text-4xl font-bold text-center sm:text-left">
          AI Resume Analyzer
        </h1>
        <p className="text-lg text-center sm:text-left">
          Welcome to AI Resume Analyzer. This application helps you analyze resumes with AI-powered insights.
        </p>
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            href="#"
          >
            Get Started
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
            href="#"
          >
            Learn More
          </a>
        </div>
      </main>
    </div>
  );
}
