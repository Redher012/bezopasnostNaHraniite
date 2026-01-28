import { Phone, Mail, Shield } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Таня Арабаджиева</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Вашият партньор за успешен старт в хранителния бизнес. Професионални решения за пълно съответствие с регулациите.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Какво получавате</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-emerald-400 transition-colors cursor-default">Пълно съответствие с регулациите</li>
              <li className="hover:text-emerald-400 transition-colors cursor-default">Готови НАССР системи</li>
              <li className="hover:text-emerald-400 transition-colors cursor-default">Проектиране на обекти</li>
              <li className="hover:text-emerald-400 transition-colors cursor-default">Обучение на персонал</li>
              <li className="hover:text-emerald-400 transition-colors cursor-default">Регистрация в ОДБХ</li>
              <li className="hover:text-emerald-400 transition-colors cursor-default">Дългосрочна поддръжка</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Свържете се</h4>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-emerald-600/20 rounded-lg flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                  <Phone className="w-5 h-5 text-emerald-400 group-hover:text-white transition-colors" />
                </div>
                <a href="tel:+359895471615" className="hover:text-emerald-400 transition-colors text-lg">
                  +359 895 471 615
                </a>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-emerald-600/20 rounded-lg flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                  <Mail className="w-5 h-5 text-emerald-400 group-hover:text-white transition-colors" />
                </div>
                <a href="mailto:arabadzhieva_t@abv.bg" className="hover:text-emerald-400 transition-colors break-all">
                  arabadzhieva_t@abv.bg
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} Таня Арабаджиева. Всички права запазени.
            </p>
            <p className="text-gray-500 text-sm">
              Професионални консултации по хранителна безопасност
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
