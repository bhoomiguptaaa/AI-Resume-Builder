import { Zap, Sparkles, ShieldCheck, Download, Upload, Palette } from "lucide-react";
import Title from "./Title";

const features = [
  {
    icon: <Sparkles className="size-6 stroke-violet-600" />,
    bg: "bg-violet-100",
    border: "border-violet-200",
    hover: "hover:border-violet-400",
    iconBg: "bg-violet-50",
    title: "AI Resume Generation",
    description:
      "Describe your experience and let OpenAI write polished, ATS-friendly bullet points for you — in seconds.",
  },
  {
    icon: <Upload className="size-6 stroke-green-600" />,
    bg: "bg-green-100",
    border: "border-green-200",
    hover: "hover:border-green-400",
    iconBg: "bg-green-50",
    title: "Upload Existing Resume",
    description:
      "Upload your current PDF resume and we'll parse it automatically — no retyping needed.",
  },
  {
    icon: <Palette className="size-6 stroke-blue-600" />,
    bg: "bg-blue-100",
    border: "border-blue-200",
    hover: "hover:border-blue-400",
    iconBg: "bg-blue-50",
    title: "Templates & Accent Colors",
    description:
      "Choose from Classic, Modern, Minimal and more. Customize accent colors to match your personal style.",
  },
  {
    icon: <Download className="size-6 stroke-orange-600" />,
    bg: "bg-orange-100",
    border: "border-orange-200",
    hover: "hover:border-orange-400",
    iconBg: "bg-orange-50",
    title: "PDF Export",
    description:
      "Download your finished resume as a clean, ATS-optimized PDF with a single click.",
  },
  {
    icon: <ShieldCheck className="size-6 stroke-rose-600" />,
    bg: "bg-rose-100",
    border: "border-rose-200",
    hover: "hover:border-rose-400",
    iconBg: "bg-rose-50",
    title: "Secure Authentication",
    description:
      "Your data is protected with JWT-based auth and stored securely in MongoDB Atlas.",
  },
  {
    icon: <Zap className="size-6 stroke-yellow-600" />,
    bg: "bg-yellow-100",
    border: "border-yellow-200",
    hover: "hover:border-yellow-400",
    iconBg: "bg-yellow-50",
    title: "Public Resume Sharing",
    description:
      "Generate a shareable public link for your resume and send it directly to recruiters.",
  },
];

const Features = () => {
  return (
    <div
      id="features"
      className="flex flex-col items-center my-16 px-6 md:px-16 lg:px-24 xl:px-40 scroll-mt-12"
    >
      {/* Section Label */}
      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-400/10 rounded-full px-6 py-1.5">
        <Zap width={14} />
        <span>Features</span>
      </div>

      {/* Title */}
      <Title
        title="Everything you need to land the job"
        description="A complete resume toolkit — from AI-powered content generation to PDF export, all in one place."
      />

      {/* 3-column feature grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl mt-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`flex flex-col gap-4 p-6 rounded-2xl border ${feature.border} ${feature.hover} bg-white shadow-sm hover:shadow-md transition-all duration-200 cursor-default`}
          >
            <div className={`size-11 flex items-center justify-center rounded-xl ${feature.bg}`}>
              {feature.icon}
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-800 mb-1">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>
    </div>
  );
};

export default Features;