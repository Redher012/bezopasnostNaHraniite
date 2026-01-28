import { FileCheck, ClipboardList, Users, Building2, FileText, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";

const services = [
  {
    icon: FileCheck,
    title: "Пълно съответствие с регулациите",
    description: "Получете готови НАССР системи и ДПП, които гарантират успешна проверка от ОДБХ. Без стрес, без забавяния.",
    benefit: "Отворете бизнеса си навреме",
    color: "text-emerald-600 bg-emerald-50 border-emerald-200"
  },
  {
    icon: ClipboardList,
    title: "Система, която работи за вас",
    description: "Вместо да се борите с документи, получавате ясна система за самоконтрол, която защитава бизнеса ви и спестява време.",
    benefit: "Фокусирайте се върху клиентите си",
    color: "text-blue-600 bg-blue-50 border-blue-200"
  },
  {
    icon: Building2,
    title: "Обект, проектиран правилно от началото",
    description: "Избягвайте скъпи преустройства. Получете проект, който отговаря на всички изисквания още преди да започнете строителството.",
    benefit: "Спестете хиляди лева",
    color: "text-purple-600 bg-purple-50 border-purple-200"
  },
  {
    icon: Users,
    title: "Персонал, който знае какво прави",
    description: "Вашият екип получава практическо обучение, което ги прави уверени и компетентни. По-малко грешки, по-добро обслужване.",
    benefit: "Намалете рисковете и подобрете качеството",
    color: "text-orange-600 bg-orange-50 border-orange-200"
  },
  {
    icon: FileText,
    title: "Регистрация без главоболие",
    description: "Ние подготвяме всички документи и ги подаваме вместо вас. Вие просто получавате одобрение и започвате работа.",
    benefit: "Спестете седмици от бюрокрация",
    color: "text-teal-600 bg-teal-50 border-teal-200"
  },
  {
    icon: TrendingUp,
    title: "Документация, която винаги е актуална",
    description: "Вместо да се притеснявате за промени в законите, ние поддържаме документацията ви актуална. Вие просто работите спокойно.",
    benefit: "Спокойствие за бъдещето на бизнеса ви",
    color: "text-rose-600 bg-rose-50 border-rose-200"
  }
];

export function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-white via-gray-50/50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
              Какво получавате
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Всичко, от което се нуждаете за{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
              успешен старт
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Вместо да се борите с регулациите сами, получавате готови решения, които ви дават увереност и ви освобождават да се фокусирате върху това, което наистина има значение – вашият бизнес.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group border-2 hover:border-emerald-300 transition-all duration-300 shadow-md hover:shadow-2xl bg-white hover:-translate-y-2"
            >
              <CardHeader className="pb-4 px-4 md:px-6 pt-4 md:pt-6">
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${service.color} flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300 border-2`}>
                  <service.icon className="w-7 h-7 md:w-8 md:h-8" />
                </div>
                <CardTitle className="text-lg md:text-xl mb-2 text-gray-900 group-hover:text-emerald-600 transition-colors leading-tight break-words">
                  {service.title}
                </CardTitle>
                <div className="flex items-center gap-2 text-xs md:text-sm font-semibold text-emerald-600 break-words">
                  <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                  <span className="break-words">{service.benefit}</span>
                </div>
              </CardHeader>
              <CardContent className="px-4 md:px-6 pb-4 md:pb-6">
                <CardDescription className="text-gray-600 text-sm md:text-base leading-relaxed break-words">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional info - Customer focused */}
        <div className="mt-20 bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 rounded-3xl p-6 md:p-10 border-2 border-emerald-100 shadow-xl">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Работим с всички видове хранителни бизнеси
            </h3>
            <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto">
              Независимо дали отваряте ресторант, кафене, пицария или хранително производство, 
              ние знаем точно какво ви трябва за успешен старт.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {["Ресторанти", "Кафета", "Пицарии", "Бистра", "Складове на едро", "Хранителни производства", "Магазини", "Дюнер заведения"].map((type, idx) => (
              <span 
                key={idx}
                className="px-5 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg hover:bg-emerald-50 hover:border-emerald-200 border-2 border-transparent transition-all text-gray-700 font-medium"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
