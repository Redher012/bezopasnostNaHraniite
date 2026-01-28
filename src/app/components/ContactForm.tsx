import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Label } from "@/app/components/ui/label";
import { toast } from "sonner";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Show success message
    toast.success("Съобщението е изпратено успешно!", {
      description: "Ще се свържа с Вас възможно най-скоро."
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
              Безплатна консултация
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Готови сте да започнете?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Нека поговорим за вашия бизнес и да ви покажем точно как можем да ви помогнем да отворите вратите по-бързо и с пълна увереност.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Информация за контакт
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Телефон</div>
                    <a href="tel:+359895471615" className="text-gray-600 hover:text-emerald-600 transition-colors">
                      +359 895 471 615
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Имейл</div>
                    <a href="mailto:arabadzhieva_t@abv.bg" className="text-gray-600 hover:text-emerald-600 transition-colors">
                      arabadzhieva_t@abv.bg
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Обслужваща територия</div>
                    <p className="text-gray-600">
                      Цяла България
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to action */}
            <div className="bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-emerald-200 shadow-lg">
              <h4 className="text-2xl font-bold text-gray-900 mb-3">
                Имате въпроси? Обадете се сега
              </h4>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Получете безплатна 15-минутна консултация и разберете точно как можем да ви помогнем да постигнете целите си.
              </p>
              <Button 
                onClick={() => window.location.href = "tel:+359895471615"}
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white w-full sm:w-auto shadow-lg hover:shadow-xl transition-all"
              >
                <Phone className="w-5 h-5 mr-2" />
                Безплатна консултация
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-xl border-2 border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Или изпратете съобщение
            </h3>
            <p className="text-gray-600 mb-6">
              Ще се свържа с вас в рамките на 24 часа
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Име *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Вашето име"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="email">Имейл *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="phone">Телефон</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+359 ..."
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="message">Съобщение *</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Опишете накратко за какво се нуждаете..."
                  rows={5}
                  className="mt-2"
                />
              </div>

              <Button 
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6"
              >
                <Send className="w-5 h-5 mr-2" />
                Изпрати съобщение
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
