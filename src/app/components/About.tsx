import { CheckCircle2, Shield, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { Button } from "@/app/components/ui/button";

const customerOutcomes = [
  {
    icon: Shield,
    title: "100% успешни регистрации",
    description: "Всички клиенти получават одобрение от ОДБХ без допълнителни корекции",
    color: "text-emerald-600 bg-emerald-100"
  },
  {
    icon: Clock,
    title: "Спестено време",
    description: "Средно 3-4 седмици по-бързо отколкото ако го правите сами",
    color: "text-blue-600 bg-blue-100"
  },
  {
    icon: TrendingUp,
    title: "Без стрес",
    description: "Вие се фокусирате върху бизнеса, ние се грижим за документацията",
    color: "text-purple-600 bg-purple-100"
  }
];

const guarantees = [
  "Получавате готови документи, които наистина работят",
  "Индивидуален подход – всеки бизнес е различен и ние го третираме така",
  "Бързо обслужване – не чакате седмици за отговор",
  "Дългосрочна поддръжка – не ви оставяме сами след регистрацията",
  "Актуална информация – следваме промените в законите вместо вас",
  "Практически съвети – не само документи, но и как да ги прилагате"
];

export function About() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Image and Content */}
        <div className="mb-16 md:mb-20">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
            
            {/* Image Column */}
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 via-blue-400/15 to-purple-400/20 rounded-3xl transform -rotate-6 blur-2xl -z-10"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src="/2151949248.jpg"
                    alt="Какво получавате, когато работите с нас"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="w-full lg:w-1/2 order-1 lg:order-2">
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  Вашият успех е нашата цел
                </span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Какво получавате, когато работите с нас
              </h2>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
                Не просто документи. Получавате партньор, който разбира вашите предизвикателства и ви дава решения, 
                които наистина работят. Резултатът? Спокойствие, увереност и възможност да се фокусирате върху това, 
                което ви прави успешни.
              </p>

              {/* Outcome Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {customerOutcomes.map((outcome, index) => (
                  <div key={index} className="text-center p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50 border-2 border-gray-100">
                    <div className={`w-12 h-12 mx-auto ${outcome.color} rounded-xl flex items-center justify-center mb-3`}>
                      <outcome.icon className="w-6 h-6" />
                    </div>
                    <div className="text-sm md:text-base font-bold text-gray-900 mb-2 leading-tight">
                      {outcome.title}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600 leading-relaxed">
                      {outcome.description}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button 
                onClick={scrollToContact}
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-6 md:px-8 py-6 text-sm md:text-base shadow-lg hover:shadow-xl transition-all"
              >
                Научете как можем да ви помогнем
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Guarantees Section */}
        <div className="bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 rounded-3xl p-6 md:p-10 lg:p-12 border-2 border-emerald-100">
          <div className="text-center mb-8 md:mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Какво ви гарантираме
            </h3>
            <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto">
              Това не са просто обещания. Това са стандартите, с които работим всеки ден.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-start gap-3 md:gap-4 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-white/80">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                  {guarantee}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
