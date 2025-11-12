"use client"

import { useState } from "react"
import { ArrowRight, Target, TrendingUp, Zap, Apple, Flame, Droplets, Activity, CheckCircle2, ChevronRight, User, Scale, Ruler, Calendar } from "lucide-react"

type Goal = "emagrecimento" | "ganho_massa" | "definicao" | "manutencao"
type Gender = "masculino" | "feminino"
type ActivityLevel = "sedentario" | "leve" | "moderado" | "intenso" | "muito_intenso"

interface UserData {
  name: string
  age: number
  weight: number
  height: number
  gender: Gender
  activityLevel: ActivityLevel
  goal: Goal
}

interface MealPlan {
  calories: number
  protein: number
  carbs: number
  fats: number
  meals: {
    name: string
    time: string
    foods: string[]
    calories: number
  }[]
}

export default function NutriFitApp() {
  const [step, setStep] = useState<"welcome" | "form" | "result">("welcome")
  const [userData, setUserData] = useState<UserData>({
    name: "",
    age: 0,
    weight: 0,
    height: 0,
    gender: "masculino",
    activityLevel: "moderado",
    goal: "emagrecimento"
  })
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null)

  const calculateTMB = (data: UserData): number => {
    let tmb: number
    if (data.gender === "masculino") {
      tmb = 88.362 + (13.397 * data.weight) + (4.799 * data.height) - (5.677 * data.age)
    } else {
      tmb = 447.593 + (9.247 * data.weight) + (3.098 * data.height) - (4.330 * data.age)
    }

    const activityMultipliers = {
      sedentario: 1.2,
      leve: 1.375,
      moderado: 1.55,
      intenso: 1.725,
      muito_intenso: 1.9
    }

    const tdee = tmb * activityMultipliers[data.activityLevel]

    const goalAdjustments = {
      emagrecimento: -500,
      ganho_massa: 500,
      definicao: -300,
      manutencao: 0
    }

    return Math.round(tdee + goalAdjustments[data.goal])
  }

  const generateMealPlan = (data: UserData): MealPlan => {
    const calories = calculateTMB(data)
    
    let proteinPercent: number, carbsPercent: number, fatsPercent: number
    
    switch (data.goal) {
      case "ganho_massa":
        proteinPercent = 0.30
        carbsPercent = 0.50
        fatsPercent = 0.20
        break
      case "emagrecimento":
        proteinPercent = 0.35
        carbsPercent = 0.35
        fatsPercent = 0.30
        break
      case "definicao":
        proteinPercent = 0.40
        carbsPercent = 0.30
        fatsPercent = 0.30
        break
      default:
        proteinPercent = 0.30
        carbsPercent = 0.40
        fatsPercent = 0.30
    }

    const protein = Math.round((calories * proteinPercent) / 4)
    const carbs = Math.round((calories * carbsPercent) / 4)
    const fats = Math.round((calories * fatsPercent) / 9)

    const mealPlans = {
      emagrecimento: [
        {
          name: "Café da Manhã",
          time: "07:00 - 08:00",
          foods: [
            "2 ovos mexidos com espinafre",
            "1 fatia de pão integral",
            "1 xícara de café com leite desnatado",
            "1 fruta (maçã ou pera)"
          ],
          calories: Math.round(calories * 0.25)
        },
        {
          name: "Lanche da Manhã",
          time: "10:00 - 10:30",
          foods: [
            "1 iogurte grego natural",
            "1 colher de sopa de granola",
            "Castanhas (10 unidades)"
          ],
          calories: Math.round(calories * 0.10)
        },
        {
          name: "Almoço",
          time: "12:00 - 13:00",
          foods: [
            "150g de peito de frango grelhado",
            "3 colheres de arroz integral",
            "Salada verde à vontade",
            "Legumes cozidos no vapor",
            "1 colher de azeite"
          ],
          calories: Math.round(calories * 0.35)
        },
        {
          name: "Lanche da Tarde",
          time: "16:00 - 16:30",
          foods: [
            "1 shake de whey protein",
            "1 banana",
            "1 colher de pasta de amendoim"
          ],
          calories: Math.round(calories * 0.15)
        },
        {
          name: "Jantar",
          time: "19:00 - 20:00",
          foods: [
            "150g de peixe grelhado",
            "Salada verde com tomate",
            "Legumes assados",
            "1 batata doce pequena"
          ],
          calories: Math.round(calories * 0.15)
        }
      ],
      ganho_massa: [
        {
          name: "Café da Manhã",
          time: "07:00 - 08:00",
          foods: [
            "3 ovos mexidos",
            "2 fatias de pão integral",
            "1 copo de leite integral",
            "1 banana com aveia",
            "1 colher de pasta de amendoim"
          ],
          calories: Math.round(calories * 0.25)
        },
        {
          name: "Lanche da Manhã",
          time: "10:00 - 10:30",
          foods: [
            "1 shake de whey protein",
            "1 porção de frutas",
            "2 colheres de aveia",
            "Castanhas (15 unidades)"
          ],
          calories: Math.round(calories * 0.15)
        },
        {
          name: "Almoço",
          time: "12:30 - 13:30",
          foods: [
            "200g de carne vermelha magra",
            "5 colheres de arroz integral",
            "Feijão (1 concha)",
            "Salada variada",
            "Legumes cozidos",
            "1 batata doce média"
          ],
          calories: Math.round(calories * 0.30)
        },
        {
          name: "Lanche Pré-Treino",
          time: "16:00 - 16:30",
          foods: [
            "2 fatias de pão integral",
            "2 fatias de peito de peru",
            "1 banana",
            "1 colher de mel"
          ],
          calories: Math.round(calories * 0.10)
        },
        {
          name: "Jantar",
          time: "19:30 - 20:30",
          foods: [
            "200g de frango grelhado",
            "4 colheres de arroz integral",
            "Salada verde",
            "Legumes variados",
            "1 batata doce grande"
          ],
          calories: Math.round(calories * 0.20)
        }
      ],
      definicao: [
        {
          name: "Café da Manhã",
          time: "07:00 - 08:00",
          foods: [
            "3 claras + 1 ovo inteiro",
            "2 fatias de pão integral",
            "1 xícara de café",
            "1 fruta vermelha (morango/mirtilo)"
          ],
          calories: Math.round(calories * 0.25)
        },
        {
          name: "Lanche da Manhã",
          time: "10:00 - 10:30",
          foods: [
            "1 shake de whey isolado",
            "1 porção de frutas vermelhas",
            "Amêndoas (10 unidades)"
          ],
          calories: Math.round(calories * 0.12)
        },
        {
          name: "Almoço",
          time: "12:00 - 13:00",
          foods: [
            "180g de peito de frango",
            "3 colheres de arroz integral",
            "Salada verde abundante",
            "Brócolis e couve-flor",
            "1 colher de azeite"
          ],
          calories: Math.round(calories * 0.33)
        },
        {
          name: "Lanche Pré-Treino",
          time: "16:00 - 16:30",
          foods: [
            "1 batata doce pequena",
            "1 scoop de whey",
            "Café preto"
          ],
          calories: Math.round(calories * 0.13)
        },
        {
          name: "Jantar",
          time: "19:00 - 20:00",
          foods: [
            "180g de peixe grelhado",
            "Salada verde variada",
            "Aspargos grelhados",
            "2 colheres de quinoa"
          ],
          calories: Math.round(calories * 0.17)
        }
      ],
      manutencao: [
        {
          name: "Café da Manhã",
          time: "07:00 - 08:00",
          foods: [
            "2 ovos mexidos",
            "2 fatias de pão integral",
            "1 copo de leite",
            "1 fruta da estação"
          ],
          calories: Math.round(calories * 0.25)
        },
        {
          name: "Lanche da Manhã",
          time: "10:00 - 10:30",
          foods: [
            "1 iogurte natural",
            "Granola (2 colheres)",
            "Frutas picadas"
          ],
          calories: Math.round(calories * 0.12)
        },
        {
          name: "Almoço",
          time: "12:30 - 13:30",
          foods: [
            "150g de proteína (frango/peixe/carne)",
            "4 colheres de arroz integral",
            "Feijão (1 concha pequena)",
            "Salada variada",
            "Legumes cozidos"
          ],
          calories: Math.round(calories * 0.35)
        },
        {
          name: "Lanche da Tarde",
          time: "16:00 - 16:30",
          foods: [
            "1 shake de proteína",
            "1 fruta",
            "Castanhas (12 unidades)"
          ],
          calories: Math.round(calories * 0.13)
        },
        {
          name: "Jantar",
          time: "19:00 - 20:00",
          foods: [
            "150g de proteína grelhada",
            "Salada verde",
            "Legumes assados",
            "2 colheres de arroz integral"
          ],
          calories: Math.round(calories * 0.15)
        }
      ]
    }

    return {
      calories,
      protein,
      carbs,
      fats,
      meals: mealPlans[data.goal]
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const plan = generateMealPlan(userData)
    setMealPlan(plan)
    setStep("result")
  }

  const goalOptions = [
    { value: "emagrecimento", label: "Emagrecimento", icon: TrendingUp, color: "from-orange-400 to-red-500" },
    { value: "ganho_massa", label: "Ganho de Massa", icon: Zap, color: "from-blue-400 to-cyan-500" },
    { value: "definicao", label: "Definição Muscular", icon: Target, color: "from-purple-400 to-pink-500" },
    { value: "manutencao", label: "Manutenção", icon: Activity, color: "from-emerald-400 to-teal-500" }
  ]

  const activityOptions = [
    { value: "sedentario", label: "Sedentário", desc: "Pouco ou nenhum exercício" },
    { value: "leve", label: "Levemente Ativo", desc: "Exercício leve 1-3x/semana" },
    { value: "moderado", label: "Moderadamente Ativo", desc: "Exercício moderado 3-5x/semana" },
    { value: "intenso", label: "Muito Ativo", desc: "Exercício intenso 6-7x/semana" },
    { value: "muito_intenso", label: "Extremamente Ativo", desc: "Exercício muito intenso diariamente" }
  ]

  if (step === "welcome") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full text-center space-y-12 animate-in fade-in duration-700">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-50 to-cyan-50 border border-emerald-200 rounded-full shadow-sm">
              <Apple className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-emerald-700 font-medium">Nutrição Inteligente</span>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent tracking-tight">
              NutriFit Pro
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Seu corpo ideal começa com o plano certo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-8 space-y-4 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Personalizado</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Plano único baseado nos seus dados e objetivos</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-8 space-y-4 hover:border-cyan-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Flame className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Científico</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Cálculos precisos de TMB e macronutrientes</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-8 space-y-4 hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Instantâneo</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Resultados em segundos, sem complicação</p>
            </div>
          </div>

          <button
            onClick={() => setStep("form")}
            className="group px-10 py-5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 flex items-center gap-3 mx-auto"
          >
            Começar Agora
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    )
  }

  if (step === "form") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
              Conte-nos sobre você
            </h2>
            <p className="text-slate-600 text-lg">Precisamos de algumas informações para criar seu plano perfeito</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-10 space-y-8 shadow-xl">
              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={userData.name}
                  onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                  placeholder="Digite seu nome"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    Idade
                  </label>
                  <input
                    type="number"
                    required
                    min="15"
                    max="100"
                    value={userData.age || ""}
                    onChange={(e) => setUserData({ ...userData, age: parseInt(e.target.value) })}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                    placeholder="Ex: 25"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700">Sexo</label>
                  <select
                    value={userData.gender}
                    onChange={(e) => setUserData({ ...userData, gender: e.target.value as Gender })}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                  >
                    <option value="masculino">Masculino</option>
                    <option value="feminino">Feminino</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-emerald-600" />
                    Peso (kg)
                  </label>
                  <input
                    type="number"
                    required
                    min="30"
                    max="300"
                    step="0.1"
                    value={userData.weight || ""}
                    onChange={(e) => setUserData({ ...userData, weight: parseFloat(e.target.value) })}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                    placeholder="Ex: 70.5"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-emerald-600" />
                    Altura (cm)
                  </label>
                  <input
                    type="number"
                    required
                    min="100"
                    max="250"
                    value={userData.height || ""}
                    onChange={(e) => setUserData({ ...userData, height: parseInt(e.target.value) })}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                    placeholder="Ex: 175"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700">Nível de Atividade Física</label>
                <select
                  value={userData.activityLevel}
                  onChange={(e) => setUserData({ ...userData, activityLevel: e.target.value as ActivityLevel })}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                >
                  {activityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label} - {option.desc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-10 shadow-xl">
              <label className="text-sm font-semibold text-slate-700 mb-6 block">Qual é o seu objetivo?</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {goalOptions.map((option) => {
                  const Icon = option.icon
                  const isSelected = userData.goal === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setUserData({ ...userData, goal: option.value as Goal })}
                      className={`relative p-7 rounded-2xl border-2 transition-all duration-300 text-left group hover:scale-105 ${
                        isSelected
                          ? `border-transparent bg-gradient-to-br ${option.color} shadow-xl`
                          : "border-slate-200 bg-slate-50 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${isSelected ? "bg-white/20" : "bg-white"}`}>
                          <Icon className={`w-6 h-6 ${isSelected ? "text-white" : "text-slate-600"}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className={`font-semibold text-lg ${isSelected ? "text-white" : "text-slate-900"}`}>
                            {option.label}
                          </h3>
                          {isSelected && (
                            <CheckCircle2 className="absolute top-6 right-6 w-6 h-6 text-white" />
                          )}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
            >
              Gerar Meu Plano Personalizado
              <ChevronRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    )
  }

  if (step === "result" && mealPlan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-50 to-cyan-50 border border-emerald-200 rounded-full shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-emerald-700 font-medium">Plano Gerado com Sucesso</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
              Olá, {userData.name}!
            </h2>
            <p className="text-xl text-slate-600">
              Aqui está seu plano alimentar personalizado para{" "}
              <span className="text-emerald-600 font-semibold">
                {goalOptions.find(g => g.value === userData.goal)?.label}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl p-8 text-white shadow-xl">
              <Flame className="w-10 h-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">{mealPlan.calories}</div>
              <div className="text-sm opacity-90 font-medium">Calorias/dia</div>
            </div>

            <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-3xl p-8 text-white shadow-xl">
              <Droplets className="w-10 h-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">{mealPlan.protein}g</div>
              <div className="text-sm opacity-90 font-medium">Proteínas</div>
            </div>

            <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl p-8 text-white shadow-xl">
              <Apple className="w-10 h-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">{mealPlan.carbs}g</div>
              <div className="text-sm opacity-90 font-medium">Carboidratos</div>
            </div>

            <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl p-8 text-white shadow-xl">
              <Zap className="w-10 h-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">{mealPlan.fats}g</div>
              <div className="text-sm opacity-90 font-medium">Gorduras</div>
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <Activity className="w-8 h-8 text-emerald-600" />
              Suas Refeições Diárias
            </h3>

            {mealPlan.meals.map((meal, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-8 hover:border-emerald-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h4 className="text-2xl font-semibold text-slate-900">{meal.name}</h4>
                    <p className="text-sm text-slate-500 mt-1">{meal.time}</p>
                  </div>
                  <div className="mt-3 md:mt-0 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-full">
                    <Flame className="w-4 h-4 text-orange-600" />
                    <span className="text-sm text-orange-700 font-semibold">{meal.calories} kcal</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {meal.foods.map((food, foodIndex) => (
                    <li key={foodIndex} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{food}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-200 rounded-3xl p-10 shadow-xl">
            <h4 className="text-2xl font-semibold text-slate-900 mb-6 flex items-center gap-3">
              <Target className="w-7 h-7 text-emerald-600" />
              Dicas Importantes
            </h4>
            <ul className="space-y-4 text-slate-700">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Beba pelo menos 2-3 litros de água por dia</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Mantenha horários regulares para as refeições</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Ajuste as porções conforme sua fome e saciedade</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Consulte um nutricionista para acompanhamento profissional</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => {
              setStep("welcome")
              setMealPlan(null)
              setUserData({
                name: "",
                age: 0,
                weight: 0,
                height: 0,
                gender: "masculino",
                activityLevel: "moderado",
                goal: "emagrecimento"
              })
            }}
            className="w-full py-5 bg-white hover:bg-slate-50 text-slate-900 rounded-2xl font-semibold transition-all duration-300 border-2 border-slate-200 hover:border-slate-300"
          >
            Criar Novo Plano
          </button>
        </div>
      </div>
    )
  }

  return null
}
