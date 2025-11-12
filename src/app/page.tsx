"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, Sparkles, Target, Zap, Apple, TrendingUp, Clock, Shield, Star, Users, Award, ChevronRight } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1600&h=900&fit=crop')] bg-cover bg-center opacity-5" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-40">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-50 to-cyan-50 border border-emerald-200 rounded-full shadow-sm animate-in fade-in duration-700">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-emerald-700 font-medium">Plano criado com tecnologia nutricional de ponta</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000">
              Transforme seu corpo em{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                30 dias
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              Descubra o poder de uma alimentação personalizada feita sob medida para você — sem sofrimento, sem dietas malucas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
              <Link
                href="/app"
                className="group px-10 py-5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 flex items-center gap-3"
              >
                Quero meu plano agora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 border-2 border-white" />
                </div>
                <span className="font-medium">+3.200 pessoas transformadas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Por que o NutriFit Pro é diferente de tudo que você já tentou?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Tecnologia de ponta aliada à ciência da nutrição
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-200 rounded-3xl p-8 space-y-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Apple className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Base Científica</h3>
              <p className="text-slate-600 leading-relaxed">
                Planos criados com base científica e ajustados ao seu corpo, metabolismo e objetivos.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-3xl p-8 space-y-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Resultados Reais</h3>
              <p className="text-slate-600 leading-relaxed">
                Veja mudanças reais em poucas semanas com um plano que realmente funciona.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-3xl p-8 space-y-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Energia e Foco</h3>
              <p className="text-slate-600 leading-relaxed">
                Ganho de energia, foco mental e autoestima com alimentação equilibrada.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-3xl p-8 space-y-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Sem Restrição</h3>
              <p className="text-slate-600 leading-relaxed">
                Nada de restrição extrema — você come bem, saboroso e vê resultado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Histórias reais de transformação
            </h2>
            <p className="text-xl text-slate-600">
              Veja o que nossos usuários estão dizendo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-10 space-y-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-lg text-slate-700 leading-relaxed italic">
                "Em 4 semanas, perdi 6kg comendo bem e sem passar fome. O app é incrível! Finalmente encontrei algo que funciona de verdade."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500" />
                <div>
                  <div className="font-semibold text-slate-900">Ana Luiza</div>
                  <div className="text-sm text-slate-500">29 anos, São Paulo</div>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-10 space-y-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-lg text-slate-700 leading-relaxed italic">
                "O NutriFit me fez entender como comer certo. Meu corpo mudou e minha mente também. Mais energia, foco e disposição!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500" />
                <div>
                  <div className="font-semibold text-slate-900">Lucas Andrade</div>
                  <div className="text-sm text-slate-500">34 anos, Rio de Janeiro</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Seu plano completo em 3 passos simples
            </h2>
            <p className="text-xl text-slate-600">
              Rápido, fácil e personalizado para você
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-200 rounded-3xl p-10 space-y-6 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  1
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">Informe seus dados</h3>
                <p className="text-slate-600 leading-relaxed">
                  Peso, altura, idade e objetivo. Simples assim. Leva menos de 2 minutos.
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-8">
                <ChevronRight className="w-8 h-8 text-emerald-300" />
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-3xl p-10 space-y-6 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  2
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">Gere seu plano</h3>
                <p className="text-slate-600 leading-relaxed">
                  Nossa tecnologia cria um plano personalizado com base científica instantaneamente.
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-8">
                <ChevronRight className="w-8 h-8 text-blue-300" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-3xl p-10 space-y-6 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">Veja a transformação</h3>
              <p className="text-slate-600 leading-relaxed">
                Siga seu plano e acompanhe os resultados. Seu corpo ideal está mais perto do que imagina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Imagine olhar no espelho e finalmente ver o corpo que sempre quis
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Saudável, bonito e confiante. Esse é o poder de um plano alimentar personalizado. É isso que o NutriFit Pro entrega.
          </p>
          <div className="flex flex-wrap justify-center gap-8 pt-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-emerald-400 mb-2">3.200+</div>
              <div className="text-slate-300">Pessoas transformadas</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-cyan-400 mb-2">4.8★</div>
              <div className="text-slate-300">Avaliação média</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-400 mb-2">30 dias</div>
              <div className="text-slate-300">Para ver resultados</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 rounded-3xl p-12 md:p-16 text-white text-center space-y-8 shadow-2xl">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400 font-medium">Oferta por tempo limitado</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                Comece sua transformação hoje
              </h2>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-2xl text-slate-400 line-through">R$ 79,90</span>
                <span className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  R$ 39,90
                </span>
                <span className="text-2xl text-slate-300">/mês</span>
              </div>
            </div>

            <ul className="space-y-4 text-left max-w-md mx-auto">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <span className="text-lg">Plano alimentar 100% personalizado</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <span className="text-lg">Cálculos precisos de macronutrientes</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <span className="text-lg">Atualizações conforme seu progresso</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <span className="text-lg">Suporte especializado</span>
              </li>
            </ul>

            <Link
              href="/app"
              className="inline-flex items-center gap-3 px-12 py-6 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-2xl font-semibold text-xl hover:shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-105"
            >
              Quero meu plano agora
              <ArrowRight className="w-6 h-6" />
            </Link>

            <div className="flex items-center justify-center gap-6 pt-4 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" />
                <span>Pagamento seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-400" />
                <span>Garantia de 7 dias</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                NutriFit Pro
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Transformando vidas através da nutrição inteligente e personalizada.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Produto</h4>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/app" className="hover:text-emerald-400 transition-colors">Gerar Plano</Link></li>
                <li><Link href="#" className="hover:text-emerald-400 transition-colors">Como Funciona</Link></li>
                <li><Link href="#" className="hover:text-emerald-400 transition-colors">Preços</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Empresa</h4>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="#" className="hover:text-emerald-400 transition-colors">Sobre Nós</Link></li>
                <li><Link href="#" className="hover:text-emerald-400 transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-emerald-400 transition-colors">Carreiras</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="#" className="hover:text-emerald-400 transition-colors">Termos de Uso</Link></li>
                <li><Link href="#" className="hover:text-emerald-400 transition-colors">Privacidade</Link></li>
                <li><Link href="#" className="hover:text-emerald-400 transition-colors">Suporte</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
            <p>© 2024 NutriFit Pro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
