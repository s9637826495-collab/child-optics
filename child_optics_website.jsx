import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MotionConfig, motion } from "framer-motion";

export default function Site() {
  return (
    <MotionConfig>
      <div className="min-h-screen bg-white text-gray-800 p-6 space-y-10">
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Детская Оптика «Зоркий Глаз»</h1>
          <p className="text-lg">Кабинет контроля миопии • Аппаратное лечение • Детский офтальмолог</p>
        </header>

        <section className="grid md:grid-cols-3 gap-6">
          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="rounded-2xl shadow p-4 h-full">
              <CardContent>
                <div className="relative w-full h-32 mb-3">
                  <img src="/images/lenses.jpg" alt="" className="w-full h-full object-cover rounded-xl" />
                  <span className="absolute bottom-1 right-2 text-xs bg-white/60 px-1 rounded">Кабинет Зрения СвЕтла</span>
                </div>
                <h2 className="text-xl font-semibold mb-2">Контроль миопии</h2>
                <p className="mb-4">Индивидуальные программы замедления прогрессирования близорукости у детей.</p>
                <Button className="w-full">Подробнее</Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="rounded-2xl shadow p-4 h-full">
              <CardContent>
                <div className="relative w-full h-32 mb-3">
                  <img src="/images/myopia.jpg" alt="" className="w-full h-full object-cover rounded-xl" />
                  <span className="absolute bottom-1 right-2 text-xs bg-white/60 px-1 rounded">Кабинет Зрения СвЕтла</span>
                </div>
                <h2 className="text-xl font-semibold mb-2">Аппаратное лечение</h2>
                <p className="mb-4">Современные методики: амблиотренажёр, лазерная стимуляция, светотерапия.</p>
                <Button className="w-full">Узнать больше</Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="rounded-2xl shadow p-4 h-full">
              <CardContent>
                <div className="relative w-full h-32 mb-3">
                  <img src="/images/myopia.jpg" alt="" className="w-full h-full object-cover rounded-xl" />
                  <span className="absolute bottom-1 right-2 text-xs bg-white/60 px-1 rounded">Кабинет Зрения СвЕтла</span>
                </div>
                <h2 className="text-xl font-semibold mb-2">Детский офтальмолог</h2>
                <p className="mb-4">Приём опытного врача, диагностика зрения с комфортом для ребёнка.</p>
                <Button className="w-full">Записаться</Button>
              </CardContent>
            </Card>
          </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="rounded-2xl shadow p-4 h-full">
              <CardContent>
                <div className="relative w-full h-32 mb-3">
                  <img src="/images/myopia.jpg" alt="" className="w-full h-full object-cover rounded-xl" />
                  <span className="absolute bottom-1 right-2 text-xs bg-white/60 px-1 rounded">Кабинет Зрения СвЕтла</span>
                </div>
                <h2 className="text-xl font-semibold mb-2">Изготовление детских очков</h2>
                <p className="mb-4">Подбор безопасных детских оправ, изготовление очков с учётом возраста и особенностей зрения.</p>
                <Button className="w-full">Выбрать очки</Button>
              </CardContent>
            </Card>
          </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="rounded-2xl shadow p-4 h-full">
              <CardContent>
                <div className="relative w-full h-32 mb-3">
                  <img src="/images/myopia.jpg" alt="" className="w-full h-full object-cover rounded-xl" />
                  <span className="absolute bottom-1 right-2 text-xs bg-white/60 px-1 rounded">Кабинет Зрения СвЕтла</span>
                </div>
                <h2 className="text-xl font-semibold mb-2">Ремонт очков</h2>
                <p className="mb-4">Аккуратный ремонт детских очков: замена винтов, выправление оправы, восстановление носоупоров.</p>
                <Button className="w-full">Оставить заявку</Button>
              </CardContent>
            </Card>
          </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="rounded-2xl shadow p-4 h-full">
              <CardContent>
                <div className="relative w-full h-32 mb-3">
                  <img src="/images/myopia.jpg" alt="" className="w-full h-full object-cover rounded-xl" />
                  <span className="absolute bottom-1 right-2 text-xs bg-white/60 px-1 rounded">Кабинет Зрения СвЕтла</span>
                </div>
                <h2 className="text-xl font-semibold mb-2">Частые вопросы детей и родителей</h2>
                <p className="mb-4">Ответы на популярные вопросы про зрение, очки и обследования у детского офтальмолога.</p>
                <Button className="w-full">Открыть FAQ</Button>
              </CardContent>
            </Card>
          </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="rounded-2xl shadow p-4 h-full">
              <CardContent>
                <div className="relative w-full h-32 mb-3">
                  <img src="/images/myopia.jpg" alt="" className="w-full h-full object-cover rounded-xl" />
                  <span className="absolute bottom-1 right-2 text-xs bg-white/60 px-1 rounded">Кабинет Зрения СвЕтла</span>
                </div>
                <h2 className="text-xl font-semibold mb-2">Контактные линзы для детей</h2>
                <p className="mb-4">Подбор безопасных линз для подростков, обучение правильному использованию и уходу.</p>
                <Button className="w-full">Подробнее о линзах</Button>
              </CardContent>
            </Card>
          </motion.div>

        </section>

        <footer className="text-center text-sm text-gray-500 mt-10">
          © 2025 Детская Оптика «Зоркий Глаз». Все права защищены.
        </footer>
      </div>
    </MotionConfig>
  );
}
