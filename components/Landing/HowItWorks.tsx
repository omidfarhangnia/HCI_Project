import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import { landingData } from "@/data/landing/data";

const { howItWorksSection } = landingData;

const iconMap: Record<string, React.ReactNode> = {
  SearchOutlined: (
    <SearchOutlinedIcon className="text-amber-600" sx={{ fontSize: "45px" }} />
  ),
  ChatBubbleOutlineRounded: (
    <ChatBubbleOutlineRoundedIcon
      className="text-amber-600"
      sx={{ fontSize: "45px" }}
    />
  ),
  HandshakeOutlined: (
    <HandshakeOutlinedIcon
      className="text-amber-600"
      sx={{ fontSize: "45px" }}
    />
  ),
};

export default function HowItWorks() {
  return (
    <section
      className="py-20 bg-slate-50 border-b border-slate-200"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto w-[min(100%-32px,1200px)] sm:w-[min(100%-40px,1200px)]">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2
            id="how-it-works-heading"
            className="text-2xl sm:text-3xl font-extrabold text-slate-900"
          >
            {howItWorksSection.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {howItWorksSection.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {howItWorksSection.steps.map((step) => (
            <div
              key={step.id}
              className="relative bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center transition-all duration-300 hover:shadow-md hover:border-amber-300 group"
            >
              <span className="absolute top-4 left-6 text-4xl font-black text-slate-300 group-hover:text-amber-400 transition-colors select-none">
                {step.number}
              </span>

              <div className="w-20 h-20 rounded-2xl bg-amber-50 flex items-center justify-center mb-6 relative z-10 group-hover:bg-amber-100 transition-colors">
                {iconMap[step.iconName]}
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-3 relative z-10">
                {step.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed relative z-10">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
