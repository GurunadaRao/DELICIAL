import { useNavigate } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import StorysetIllustration from "../components/StorysetIllustration";
import { storysetIllustrations } from "../data/storysetIllustrations";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-stone-100 grid place-items-center px-4">
      <div className="max-w-xl w-full rounded-3xl border border-black/10 bg-white p-8 sm:p-10 shadow-sm text-center">
        <div className="mx-auto mb-5 max-w-[220px]">
          <StorysetIllustration
            src={storysetIllustrations.error404.src}
            alt="Page not found illustration"
            sourcePage={storysetIllustrations.error404.sourcePage}
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="mx-auto h-14 w-14 rounded-2xl bg-red-50 text-red-600 grid place-items-center">
          <Compass size={28} />
        </div>
        <h1 className="mt-5 text-6xl font-black text-stone-900">404</h1>
        <h2 className="mt-2 text-2xl font-bold text-stone-800">
          Page Not Found
        </h2>
        <p className="mt-3 text-stone-600">
          The page you are looking for might have moved, expired, or never
          existed.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-white font-semibold hover:bg-red-700"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;
