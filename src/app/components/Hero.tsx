import { Phone, Mail, CheckCircle2, Shield, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function Hero() {
  const handleCallClick = () => {
    window.location.href = "tel:+359895471615";
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const customerBenefits = [
    "Отворете бизнеса си без стрес и забавяния",
    "Получете пълна увереност в съответствието с регулациите",
    "Спестете време и фокусирайте се върху бизнеса си"
  ];

  return (
    <div id="hero" className="relative bg-gradient-to-br from-emerald-50 via-white to-blue-50 overflow-hidden">
      {/* Sophisticated decorative elements */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-emerald-200/20 rounded-full blur-3xl -translate-x-1/4 md:-translate-x-1/3 -translate-y-1/4 md:-translate-y-1/3 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-blue-200/20 rounded-full blur-3xl translate-x-1/4 md:translate-x-1/3 translate-y-1/4 md:translate-y-1/3 animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-purple-200/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left column - Content */}
          <div className="space-y-8 z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100/80 backdrop-blur-sm rounded-full border border-emerald-200/50">
              <Shield className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700">Експерт по хранителна безопасност</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight break-words">
                Отворете хранителния си бизнес с{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
                  пълна увереност
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed font-medium break-words">
                Получете всичко необходимо за съответствие с регулациите, докато вие се фокусирате върху успеха на бизнеса си
              </p>
            </div>

            {/* Customer Benefits */}
            <div className="space-y-4 pt-4">
              {customerBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-emerald-200 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-base sm:text-lg text-gray-700 leading-relaxed">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button 
                onClick={handleCallClick}
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-6 md:px-8 py-6 md:py-7 text-base md:text-lg shadow-xl hover:shadow-2xl transition-all group"
              >
                <Phone className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Безплатна консултация
                <ArrowRight className="w-5 h-5 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </Button>
              <Button 
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 text-gray-700 hover:border-emerald-600 hover:text-emerald-600 hover:bg-emerald-50 px-6 md:px-8 py-6 md:py-7 text-base md:text-lg transition-all"
              >
                <Mail className="w-5 h-5 mr-2" />
                Научете повече
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 pt-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>Бързо обслужване</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>100% съответствие</span>
              </div>
            </div>
          </div>

          {/* Right column - Image */}
          <div className="relative z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/30 via-blue-400/20 to-purple-400/20 rounded-3xl transform rotate-6 blur-xl"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <ImageWithFallback
                src="/2149720720.jpg"
                alt="Таня Арабаджиева - Консултант по хранителна безопасност"
                className="w-full h-auto object-contain"
              />
              {/* Overlay gradient for better text readability if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
