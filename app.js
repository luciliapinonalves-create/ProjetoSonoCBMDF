const STORAGE_KEY = "manualSono_CBMDF_final_v3";

const DEFAULT_STATE = {
  ui: { activeView: "home" },
  quick: { hours:"", awakenings:0, demand:"media", stress:"medio", cafLate:false, pain:false },
  checklist: { dark:false, noise:false, phone:false, breath:false, caf:false, temp:false },
  nap: { presetMin: 15, latencyMin: 5, sound: "on" },
  caffeine: {
    dateISO: "",
    mg: 0,
    entries: [],
    quickCalc: { beverage: "coado200", servings: 1, customMg: 0 }
  }
};

const CAFFEINE_ITEMS = {
  coado200: { label: "Café coado", portion: "200 ml", mg: 95 },
  espresso: { label: "Espresso", portion: "1 dose", mg: 70 },
  soluvel200: { label: "Café solúvel", portion: "200 ml", mg: 70 },
  cappuccino200: { label: "Cappuccino", portion: "200 ml", mg: 75 },
  energetico250: { label: "Energético comum", portion: "250 ml", mg: 80 },
  cola350: { label: "Refrigerante tipo cola", portion: "350 ml", mg: 35 },
  chaPreto200: { label: "Chá preto", portion: "200 ml", mg: 45 },
  chaVerde200: { label: "Chá verde", portion: "200 ml", mg: 30 },
  chocolate50: { label: "Chocolate amargo", portion: "50 g", mg: 25 },
  custom: { label: "Fonte personalizada", portion: "mg informado", mg: 0 }
};

const EXERCISES = {
  "Agachamento livre": {
    how: "Pés afastados na largura do quadril ou um pouco mais. Desça como se fosse sentar, mantendo o peito aberto, e suba empurrando o chão.",
    tips: "Se a lombar arredondar ou o joelho incomodar, reduza a amplitude."
  },
  "Agachamento com halteres": {
    how: "Segure um ou dois halteres junto ao corpo, sente o quadril para trás e suba com controle.",
    tips: "Use carga que permita técnica estável e respiração normal."
  },
  "Leg press": {
    how: "Apoie os pés na plataforma, desça controlando e empurre sem travar os joelhos no final.",
    tips: "Abaixe apenas até o ponto em que a lombar continue estável."
  },
  "Passada": {
    how: "Dê um passo à frente ou para trás, desça com controle e retorne. Depois troque a perna.",
    tips: "Se houver dor, reduza a amplitude ou substitua por agachamento."
  },
  "Flexão inclinada": {
    how: "Apoie as mãos em banco, parede ou barra, desça o peito com controle e empurre de volta.",
    tips: "Quanto mais alto o apoio, mais leve o exercício."
  },
  "Flexão de braços": {
    how: "Mãos no chão, corpo firme, desça até o peito se aproximar do solo e suba sem perder alinhamento.",
    tips: "Se ficar pesado demais, eleve as mãos num banco."
  },
  "Supino com halteres": {
    how: "Deite-se em banco, desça os halteres com controle e empurre para cima.",
    tips: "Evite bater os halteres e mantenha os pés firmes no chão."
  },
  "Supino máquina": {
    how: "Ajuste o banco, empurre a carga à frente e retorne controlando.",
    tips: "Não deixe os ombros subirem em direção às orelhas."
  },
  "Remada com halter": {
    how: "Com uma mão apoiada, puxe o halter na direção da costela e desça sem jogar o tronco.",
    tips: "Pense em levar o cotovelo para trás, não o ombro para cima."
  },
  "Remada baixa": {
    how: "Puxe a alça em direção ao tronco, aproximando as escápulas, e devolva devagar.",
    tips: "Evite transformar a remada num balanço de tronco."
  },
  "Puxada frontal": {
    how: "Puxe a barra em direção à parte alta do peito e retorne com controle.",
    tips: "Não jogue o pescoço para frente para encontrar a barra."
  },
  "Desenvolvimento com halteres": {
    how: "Empurre os halteres acima da cabeça e retorne até a altura dos ombros.",
    tips: "Se a lombar arquear demais, reduza a carga."
  },
  "Desenvolvimento máquina": {
    how: "Empurre a alavanca para cima e retorne com controle.",
    tips: "Mantenha costelas baixas e tronco firme."
  },
  "Levantamento terra romeno com halteres": {
    how: "Desça os halteres próximos às pernas levando o quadril para trás, depois suba contraindo glúteos e posteriores.",
    tips: "Costas longas e joelhos apenas levemente flexionados."
  },
  "Mesa flexora": {
    how: "Flexione os joelhos contra a resistência e retorne devagar.",
    tips: "Evite acelerar demais a volta."
  },
  "Prancha": {
    how: "Apoie antebraços ou mãos, deixe o corpo alinhado e respire sem prender o ar.",
    tips: "Se a lombar cair, reduza o tempo e reorganize a postura."
  },
  "Dead bug": {
    how: "Deite de barriga para cima, mova braço e perna opostos devagar mantendo a lombar estável.",
    tips: "Movimento lento vale mais do que amplitude enorme."
  },
  "Bird dog": {
    how: "Em quatro apoios, estenda braço e perna opostos sem girar o tronco.",
    tips: "Menos velocidade, mais controle."
  },
  "Farmer carry": {
    how: "Caminhe segurando halteres ao lado do corpo com postura firme.",
    tips: "Passos curtos e tronco alto, sem pender para um lado."
  },
  "Caminhada rápida": {
    how: "Ande em ritmo acelerado, mantendo passada confortável e respiração controlada.",
    tips: "Serve para aquecer, circular sangue e reduzir rigidez."
  },
  "Bicicleta leve": {
    how: "Pedale em intensidade confortável, como recuperação ativa.",
    tips: "O objetivo é circular, não exaurir."
  },
  "Elíptico leve": {
    how: "Movimento contínuo e suave por alguns minutos.",
    tips: "Use como opção sem impacto quando o corpo está mais cansado."
  },
  "Mobilidade de quadril e coluna": {
    how: "Faça movimentos lentos de quadril, tornozelos e coluna torácica por alguns minutos.",
    tips: "Sem dor. Mobilidade não é batalha medieval contra a articulação."
  },
  "Mobilidade de ombro e escápula": {
    how: "Circule os ombros, faça elevação e retração das escápulas e movimentos amplos sem peso ou com peso muito leve.",
    tips: "Útil quando o objetivo é destravar sem fadigar."
  },
  "Respiração + caminhada": {
    how: "Caminhe leve e combine com expirações longas para reduzir a ativação do corpo.",
    tips: "Boa finalização para dias ruins de sono."
  }
};

const TRAINING_LIBRARY = {
  corpo: {
    green: {
      forca: {
        profile: "força controlada com peso do corpo",
        intensity: "Moderado a moderadamente alto (RPE 6–7)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 2 min"],
        main: [
          "Agachamento livre — 3 a 4 séries de 10 a 15 repetições",
          "Flexão de braços — 3 a 4 séries de 6 a 12 repetições",
          "Passada — 3 séries de 8 a 10 repetições por perna",
          "Prancha — 3 séries de 25 a 40 segundos"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento livre", "Flexão de braços", "Passada", "Prancha", "Respiração + caminhada"]
      },
      cond: {
        profile: "condicionamento com peso do corpo",
        intensity: "Moderado (RPE 6–7)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 2 min"],
        main: [
          "Circuito por 3 a 5 voltas: Agachamento livre 30 s + Flexão inclinada 30 s + Passada 30 s + Prancha 20 s + Caminhada rápida 60 s",
          "Descanso entre voltas: 45 a 75 s"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento livre", "Flexão inclinada", "Passada", "Prancha", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "técnica e controle com peso do corpo",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Agachamento livre com pausa no fundo — 3 séries de 8 a 10 repetições",
          "Flexão inclinada — 3 séries de 8 a 12 repetições",
          "Bird dog — 2 a 3 séries de 6 a 8 repetições por lado",
          "Prancha — 2 a 3 séries de 20 a 30 segundos"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento livre", "Flexão inclinada", "Bird dog", "Prancha", "Respiração + caminhada"]
      }
    },
    yellow: {
      forca: {
        profile: "força reduzida com peso do corpo",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Caminhada rápida — 4 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Agachamento livre — 2 a 3 séries de 8 a 12 repetições",
          "Flexão inclinada — 2 a 3 séries de 8 a 10 repetições",
          "Bird dog — 2 séries de 6 a 8 repetições por lado",
          "Prancha — 2 séries de 20 a 30 segundos"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento livre", "Flexão inclinada", "Bird dog", "Prancha", "Respiração + caminhada"]
      },
      cond: {
        profile: "condicionamento leve com peso do corpo",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Caminhada rápida — 4 min", "Mobilidade de quadril e coluna — 2 min"],
        main: [
          "Circuito por 2 a 4 voltas: Agachamento livre 30 s + Passada 20 s por perna + Flexão inclinada 20 s + Caminhada rápida 60 s",
          "Descanso entre voltas: 60 a 90 s"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento livre", "Passada", "Flexão inclinada", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "técnica e mobilidade com peso do corpo",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 4 min"],
        main: [
          "Agachamento livre controlado — 2 a 3 séries de 8 repetições",
          "Bird dog — 2 séries de 6 repetições por lado",
          "Prancha — 2 séries de 20 segundos",
          "Mobilidade de ombro e escápula — 2 a 3 min"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento livre", "Bird dog", "Prancha", "Mobilidade de ombro e escápula", "Respiração + caminhada"]
      }
    },
    red: {
      forca: {
        profile: "recuperação ativa com peso do corpo",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 4 min"],
        main: [
          "Agachamento livre confortável — 2 séries de 8 repetições",
          "Bird dog — 2 séries de 5 a 6 repetições por lado",
          "Prancha curta — 2 séries de 15 a 20 segundos"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento livre", "Bird dog", "Prancha", "Respiração + caminhada"]
      },
      cond: {
        profile: "recuperação cardiorrespiratória leve com peso do corpo",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Caminhada rápida — 4 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Caminhada rápida em blocos leves — 8 a 15 min",
          "Mobilidade de ombro e escápula — 2 a 3 min",
          "Prancha curta — 2 séries de 15 a 20 segundos"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Mobilidade de ombro e escápula", "Prancha", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "recuperação técnica mínima com peso do corpo",
        intensity: "Leve (RPE 4)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 4 min"],
        main: [
          "Bird dog — 2 séries de 5 repetições por lado",
          "Dead bug — 2 séries de 5 repetições por lado",
          "Mobilidade de ombro e escápula — 3 min"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Bird dog", "Dead bug", "Mobilidade de ombro e escápula", "Respiração + caminhada"]
      }
    }
  },
  livre: {
    green: {
      forca: {
        profile: "força com peso livre",
        intensity: "Moderado a moderadamente alto (RPE 6–7)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Agachamento com halteres — 3 a 4 séries de 8 a 12 repetições",
          "Supino com halteres — 3 a 4 séries de 8 a 12 repetições",
          "Remada com halter — 3 a 4 séries de 8 a 12 repetições por lado",
          "Levantamento terra romeno com halteres — 3 séries de 8 a 10 repetições",
          "Prancha — 2 a 3 séries de 25 a 40 segundos"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento com halteres", "Supino com halteres", "Remada com halter", "Levantamento terra romeno com halteres", "Prancha", "Respiração + caminhada"]
      },
      cond: {
        profile: "condicionamento com peso livre",
        intensity: "Moderado (RPE 6–7)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Circuito por 3 a 5 voltas: Agachamento com halteres 10 repetições + Remada com halter 10 por lado + Farmer carry 30 a 40 m + Passada 8 por perna",
          "Descanso entre voltas: 60 a 90 s"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento com halteres", "Remada com halter", "Farmer carry", "Passada", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "técnica com peso livre",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Agachamento com halteres leve — 3 séries de 8 repetições",
          "Remada com halter leve — 3 séries de 8 repetições por lado",
          "Desenvolvimento com halteres leve — 2 séries de 8 repetições",
          "Dead bug — 2 séries de 6 por lado"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento com halteres", "Remada com halter", "Desenvolvimento com halteres", "Dead bug", "Respiração + caminhada"]
      }
    },
    yellow: {
      forca: {
        profile: "força reduzida com peso livre",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Caminhada rápida — 4 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Agachamento com halteres leve — 2 a 3 séries de 8 a 10 repetições",
          "Supino com halteres leve — 2 a 3 séries de 8 a 10 repetições",
          "Remada com halter leve — 2 a 3 séries de 8 a 10 repetições por lado",
          "Prancha — 2 séries de 20 a 30 segundos"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento com halteres", "Supino com halteres", "Remada com halter", "Prancha", "Respiração + caminhada"]
      },
      cond: {
        profile: "condicionamento leve com peso livre",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Caminhada rápida — 4 min", "Mobilidade de quadril e coluna — 2 min"],
        main: [
          "Circuito por 2 a 4 voltas: Farmer carry 20 a 30 m + Agachamento com halteres 8 a 10 repetições + Remada com halter 8 por lado",
          "Descanso entre voltas: 75 a 90 s"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Farmer carry", "Agachamento com halteres", "Remada com halter", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "técnica e controle com peso livre",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 4 min"],
        main: [
          "Agachamento com halteres leve — 2 séries de 8 repetições",
          "Remada com halter leve — 2 séries de 8 por lado",
          "Dead bug — 2 séries de 5 a 6 por lado",
          "Mobilidade de ombro e escápula — 2 a 3 min"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Agachamento com halteres", "Remada com halter", "Dead bug", "Mobilidade de ombro e escápula", "Respiração + caminhada"]
      }
    },
    red: {
      forca: {
        profile: "recuperação ativa com peso livre",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Caminhada rápida — 4 min", "Mobilidade de quadril e coluna — 4 min"],
        main: [
          "Farmer carry leve — 2 a 3 passadas curtas",
          "Agachamento com halteres muito leve — 2 séries de 8 repetições",
          "Dead bug — 2 séries de 5 repetições por lado"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Farmer carry", "Agachamento com halteres", "Dead bug", "Respiração + caminhada"]
      },
      cond: {
        profile: "recuperação cardiorrespiratória com peso livre",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Caminhada rápida — 4 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Farmer carry leve — 2 passadas curtas",
          "Mobilidade de ombro e escápula — 3 min",
          "Caminhada rápida — 8 a 12 min"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Farmer carry", "Mobilidade de ombro e escápula", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "técnica mínima com peso livre",
        intensity: "Leve (RPE 4)",
        warmup: ["Caminhada rápida — 3 min", "Mobilidade de quadril e coluna — 4 min"],
        main: [
          "Remada com halter muito leve — 2 séries de 8 por lado",
          "Dead bug — 2 séries de 5 por lado",
          "Mobilidade de ombro e escápula — 3 min"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Caminhada rápida", "Mobilidade de quadril e coluna", "Remada com halter", "Dead bug", "Mobilidade de ombro e escápula", "Respiração + caminhada"]
      }
    }
  },
  academia: {
    green: {
      forca: {
        profile: "força em academia",
        intensity: "Moderado a moderadamente alto (RPE 6–7)",
        warmup: ["Bicicleta leve — 4 min", "Mobilidade de quadril e coluna — 2 min"],
        main: [
          "Leg press — 3 a 4 séries de 8 a 12 repetições",
          "Supino máquina — 3 a 4 séries de 8 a 12 repetições",
          "Puxada frontal — 3 a 4 séries de 8 a 12 repetições",
          "Mesa flexora — 2 a 3 séries de 10 a 12 repetições",
          "Prancha — 2 a 3 séries de 25 a 40 segundos"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Bicicleta leve", "Mobilidade de quadril e coluna", "Leg press", "Supino máquina", "Puxada frontal", "Mesa flexora", "Prancha", "Respiração + caminhada"]
      },
      cond: {
        profile: "condicionamento em academia",
        intensity: "Moderado (RPE 6–7)",
        warmup: ["Elíptico leve — 4 min", "Mobilidade de quadril e coluna — 2 min"],
        main: [
          "Circuito por 3 a 5 voltas: Leg press 10 repetições + Remada baixa 10 repetições + Desenvolvimento máquina 10 repetições + Bicicleta leve 60 a 90 s",
          "Descanso entre voltas: 60 a 90 s"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Elíptico leve", "Mobilidade de quadril e coluna", "Leg press", "Remada baixa", "Desenvolvimento máquina", "Bicicleta leve", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "técnica em academia",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Bicicleta leve — 4 min", "Mobilidade de quadril e coluna — 2 min"],
        main: [
          "Leg press leve — 3 séries de 8 a 10 repetições",
          "Remada baixa leve — 3 séries de 8 a 10 repetições",
          "Desenvolvimento máquina leve — 2 séries de 8 repetições",
          "Dead bug — 2 séries de 6 por lado"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Bicicleta leve", "Mobilidade de quadril e coluna", "Leg press", "Remada baixa", "Desenvolvimento máquina", "Dead bug", "Respiração + caminhada"]
      }
    },
    yellow: {
      forca: {
        profile: "força reduzida em academia",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Bicicleta leve — 4 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Leg press leve — 2 a 3 séries de 8 a 10 repetições",
          "Supino máquina leve — 2 a 3 séries de 8 a 10 repetições",
          "Puxada frontal leve — 2 a 3 séries de 8 a 10 repetições",
          "Prancha — 2 séries de 20 a 30 segundos"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Bicicleta leve", "Mobilidade de quadril e coluna", "Leg press", "Supino máquina", "Puxada frontal", "Prancha", "Respiração + caminhada"]
      },
      cond: {
        profile: "condicionamento leve em academia",
        intensity: "Leve a moderado (RPE 5–6)",
        warmup: ["Elíptico leve — 4 min", "Mobilidade de quadril e coluna — 2 min"],
        main: [
          "Circuito por 2 a 4 voltas: Leg press leve 10 repetições + Remada baixa leve 10 repetições + Bicicleta leve 60 s",
          "Descanso entre voltas: 75 a 90 s"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Elíptico leve", "Mobilidade de quadril e coluna", "Leg press", "Remada baixa", "Bicicleta leve", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "técnica e mobilidade em academia",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Bicicleta leve — 4 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Leg press leve — 2 séries de 8 repetições",
          "Remada baixa leve — 2 séries de 8 repetições",
          "Dead bug — 2 séries de 5 a 6 por lado",
          "Mobilidade de ombro e escápula — 2 a 3 min"
        ],
        finish: ["Respiração + caminhada — 3 min"],
        exercises: ["Bicicleta leve", "Mobilidade de quadril e coluna", "Leg press", "Remada baixa", "Dead bug", "Mobilidade de ombro e escápula", "Respiração + caminhada"]
      }
    },
    red: {
      forca: {
        profile: "recuperação ativa em academia",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Bicicleta leve — 5 min", "Mobilidade de quadril e coluna — 4 min"],
        main: [
          "Leg press muito leve — 2 séries de 8 repetições",
          "Puxada frontal muito leve — 2 séries de 8 repetições",
          "Dead bug — 2 séries de 5 repetições por lado"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Bicicleta leve", "Mobilidade de quadril e coluna", "Leg press", "Puxada frontal", "Dead bug", "Respiração + caminhada"]
      },
      cond: {
        profile: "recuperação cardiorrespiratória em academia",
        intensity: "Leve (RPE 4–5)",
        warmup: ["Elíptico leve — 4 min", "Mobilidade de quadril e coluna — 3 min"],
        main: [
          "Bicicleta leve — 10 a 15 min",
          "Mobilidade de ombro e escápula — 3 min",
          "Prancha curta — 2 séries de 15 a 20 segundos"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Elíptico leve", "Mobilidade de quadril e coluna", "Bicicleta leve", "Mobilidade de ombro e escápula", "Prancha", "Respiração + caminhada"]
      },
      tecnica: {
        profile: "técnica mínima em academia",
        intensity: "Leve (RPE 4)",
        warmup: ["Bicicleta leve — 4 min", "Mobilidade de quadril e coluna — 4 min"],
        main: [
          "Remada baixa muito leve — 2 séries de 8 repetições",
          "Dead bug — 2 séries de 5 por lado",
          "Mobilidade de ombro e escápula — 3 min"
        ],
        finish: ["Respiração + caminhada — 4 min"],
        exercises: ["Bicicleta leve", "Mobilidade de quadril e coluna", "Remada baixa", "Dead bug", "Mobilidade de ombro e escápula", "Respiração + caminhada"]
      }
    }
  }
};

let state = loadState();
let napTimer;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

function todayISO(){
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,"0");
  const da = String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${da}`;
}
function fmtMMSS(seconds){
  const s = Math.max(0, Math.floor(seconds));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2,"0")}:${String(ss).padStart(2,"0")}`;
}
function mergeDefaults(obj, defaults){
  if(typeof defaults !== "object" || defaults === null) return obj ?? defaults;
  const out = Array.isArray(defaults) ? [] : {};
  const keys = new Set([...Object.keys(defaults), ...(obj ? Object.keys(obj) : [])]);
  for(const k of keys){
    const dv = defaults[k];
    const ov = obj ? obj[k] : undefined;
    if(Array.isArray(dv)) out[k] = Array.isArray(ov) ? ov : structuredClone(dv);
    else if(typeof dv === "object" && dv !== null) out[k] = mergeDefaults(ov ?? {}, dv);
    else out[k] = (ov === undefined ? dv : ov);
  }
  return out;
}
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return structuredClone(DEFAULT_STATE);
    return mergeDefaults(JSON.parse(raw), DEFAULT_STATE);
  }catch{
    return structuredClone(DEFAULT_STATE);
  }
}
function saveState(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function scrollTopSmooth(){
  window.scrollTo({ top:0, behavior:"smooth" });
}
function openDrawer(){
  $("#drawer").classList.add("open");
  $("#overlay").hidden = false;
  $("#btnMenu").setAttribute("aria-expanded", "true");
}
function closeDrawer(){
  $("#drawer").classList.remove("open");
  $("#overlay").hidden = true;
  $("#btnMenu").setAttribute("aria-expanded", "false");
}
function setActiveView(view){
  state.ui.activeView = view;
  saveState();
  $$(".navItem").forEach(btn => btn.classList.toggle("active", btn.dataset.view === view));
  $$(".view").forEach(section => section.classList.toggle("active", section.dataset.view === view));
  $("#main")?.focus();
  scrollTopSmooth();
  if(window.matchMedia("(max-width: 980px)").matches) closeDrawer();
}

function computeRisk(q){
  const hours = Number(q.hours);
  const awakenings = Number(q.awakenings || 0);
  let score = 0;

  if(!Number.isFinite(hours)) score += 28;
  else if(hours < 5) score += 55;
  else if(hours < 6) score += 40;
  else if(hours < 7) score += 24;
  else if(hours < 8) score += 10;
  else score += 4;

  if(awakenings >= 5) score += 16;
  else if(awakenings >= 3) score += 10;
  else if(awakenings >= 1) score += 5;

  if(q.demand === "alta") score += 14;
  else if(q.demand === "media") score += 8;
  else score += 2;

  if(q.stress === "alto") score += 10;
  else if(q.stress === "medio") score += 6;
  else score += 2;

  if(q.pain) score += 8;
  if(q.cafLate) score += 8;

  score = Math.round(clamp(score, 0, 100));

  let band = "low";
  if(score >= 70) band = "high";
  else if(score >= 45) band = "moderate";

  return { score, band };
}
function riskLabel(band){
  if(band === "low") return { txt:"Baixo", border:"rgba(34,197,94,0.60)", bg:"rgba(34,197,94,0.14)" };
  if(band === "moderate") return { txt:"Moderado", border:"rgba(245,158,11,0.65)", bg:"rgba(245,158,11,0.14)" };
  return { txt:"Alto", border:"rgba(239,68,68,0.65)", bg:"rgba(239,68,68,0.14)" };
}
function paintBadge(el, band){
  const r = riskLabel(band);
  el.textContent = r.txt;
  el.style.borderColor = r.border;
  el.style.background = r.bg;
}
function nextStepFromBand(band){
  if(band === "low") return "Rotina habitual com bom senso";
  if(band === "moderate") return "Reduzir carga e considerar cochilo breve";
  return "Recuperação, prudência e atenção extra";
}
function buildPlan(risk, q){
  const steps = [];

  if(risk.band === "low"){
    steps.push("Mantenha rotina de recuperação, sem forçar treino até o limite.");
    steps.push("Preserve um corte de cafeína e reduza telas perto do horário de dormir.");
    steps.push("Aproveite o dia para reforçar hábitos que facilitem a próxima noite.");
  }else if(risk.band === "moderate"){
    steps.push("Priorize treino leve a moderado, com foco em técnica e execução estável.");
    steps.push("Se houver janela segura, um Power Nap curto pode ser útil.");
    steps.push("Reduza exposição a cafeína perto do fim do dia e tente proteger a próxima oportunidade de sono.");
  }else{
    steps.push("Hoje a prioridade é recuperação: treino leve, mobilidade ou sessão técnica simples.");
    steps.push("Se possível, faça cochilo breve de 15 a 20 minutos e dê alguns minutos para retomar atenção após acordar.");
    steps.push("Tenha mais cautela em direção, tarefas críticas e decisões que exigem precisão.");
  }

  if(q.pain) steps.push("Dor relevante hoje: evite impacto, carga alta e movimentos que pioram o desconforto.");
  if(q.demand === "alta") steps.push("Demanda alta no serviço: aumente a margem de prudência e simplifique o que puder.");
  if(q.cafLate) steps.push("Houve cafeína perto do sono: vale caprichar no ambiente e evitar repetir esse padrão à noite.");
  return steps;
}
function getRiskExplanation(q){
  const explainParts = [];
  const hours = Number(q.hours);
  if(Number.isFinite(hours)){
    if(hours < 5) explainParts.push("Poucas horas de sono.");
    else if(hours < 7) explainParts.push("Sono abaixo do ideal.");
    else explainParts.push("Sono em faixa mais favorável.");
  }else explainParts.push("Horas de sono não informadas.");

  if(q.awakenings >= 3) explainParts.push("Sono mais fragmentado.");
  if(q.demand === "alta") explainParts.push("Demanda operacional alta.");
  if(q.stress === "alto") explainParts.push("Estresse elevado.");
  if(q.cafLate) explainParts.push("Cafeína perto do horário de dormir.");
  if(q.pain) explainParts.push("Dor relevante hoje.");
  return explainParts.join(" ");
}
function getRiskBandFromTrain(value){
  if(value === "green") return "low";
  if(value === "yellow") return "moderate";
  return "high";
}

function updateDashboard(){
  state.quick.hours = $("#qHours").value;
  state.quick.awakenings = Number($("#qAwakenings").value || 0);
  state.quick.demand = $("#qDemand").value;
  state.quick.stress = $("#qStress").value;
  state.quick.cafLate = $("#qCafLate").checked;
  state.quick.pain = $("#qPain").checked;

  const risk = computeRisk(state.quick);

  paintBadge($("#riskBadge"), risk.band);
  $("#riskTitle").textContent = `Risco ${riskLabel(risk.band).txt} • ${risk.score}/100`;
  $("#riskExplain").textContent = `${getRiskExplanation(state.quick)} Faixas usadas: 0–44 baixo, 45–69 moderado, 70 ou mais alto.`;

  const plan = buildPlan(risk, state.quick);
  const planList = $("#planList");
  planList.innerHTML = "";
  plan.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    planList.appendChild(li);
  });

  $("#miniNap").textContent = risk.band === "high"
    ? "Preferir 15–20 min, com retorno gradual."
    : risk.band === "moderate"
    ? "Pode ser útil se houver oportunidade segura."
    : "Só se necessário, sem substituir sono regular.";

  $("#miniTrain").textContent = state.quick.pain
    ? "Treino conservador por causa da dor."
    : risk.band === "high"
    ? "Recuperação ou técnica leve."
    : risk.band === "moderate"
    ? "Reduzido e controlado."
    : "Normal, sem exagero.";

  $("#miniCaf").textContent = state.quick.cafLate
    ? "Corte mais cedo e mais disciplina hoje."
    : "Usar cedo, com propósito.";

  renderSummary(risk);
  syncTrainInputsFromQuick();
  saveState();
  refreshSidebar();
}

function renderSummary(risk){
  const items = [
    ["Risco", `${riskLabel(risk.band).txt} (${risk.score}/100)`],
    ["Sono", getSleepSummary()],
    ["Treino", getTrainSummary(risk)],
    ["Power Nap", getNapSummary(risk)],
    ["Cafeína", getCaffeineSummary()],
    ["Alerta", getAlertSummary(risk)]
  ];

  const root = $("#summaryList");
  root.innerHTML = "";
  items.forEach(([key, value]) => {
    const item = document.createElement("div");
    item.className = "summaryItem";
    item.innerHTML = `<div class="summaryKey">${key}</div><div class="summaryValue">${value}</div>`;
    root.appendChild(item);
  });
}
function getSleepSummary(){
  const h = Number(state.quick.hours);
  if(!Number.isFinite(h)) return "Horas de sono não informadas.";
  if(h < 5) return "Sono muito curto nas últimas 24 horas.";
  if(h < 7) return "Sono abaixo do ideal para boa recuperação.";
  return "Sono em faixa mais favorável.";
}
function getTrainSummary(risk){
  if(state.quick.pain) return "Treino conservador, priorizando técnica, mobilidade e ausência de piora da dor.";
  if(risk.band === "high") return "Treino leve ou recuperação.";
  if(risk.band === "moderate") return "Treino reduzido, com controle de intensidade.";
  return "Treino habitual, evitando excesso.";
}
function getNapSummary(risk){
  if(risk.band === "high") return "Cochilo breve de 15 a 20 min pode ajudar.";
  if(risk.band === "moderate") return "Considerar cochilo curto se houver oportunidade segura.";
  return "Não é obrigatório; usar apenas se necessário.";
}
function getCaffeineSummary(){
  if(state.quick.cafLate) return "Houve cafeína perto do sono. Vale antecipar o corte hoje.";
  return "Use cedo e evite aproximar do horário de dormir.";
}
function getAlertSummary(risk){
  if(risk.band === "high") return "Mais prudência em direção, tarefas críticas e tomada de decisão cansada.";
  return "Se houver ronco alto, pausas respiratórias, sonolência perigosa ou insônia persistente, procure avaliação.";
}
function refreshSidebar(){
  const risk = computeRisk(state.quick);
  $("#sideRisk").textContent = riskLabel(risk.band).txt;
  $("#sideNext").textContent = nextStepFromBand(risk.band);
  $("#sideSummary").textContent = getTrainSummary(risk);
  refreshCaffeineDayUI();
}

function renderChecklist(){
  const root = $("#sleepChecklist");
  if(!root) return;
  const items = [
    ["dark", "Ambiente mais escuro"],
    ["noise", "Menos ruído ou menos estímulo no quarto"],
    ["phone", "Menos tela perto do sono"],
    ["breath", "Respiração ou desaceleração por alguns minutos"],
    ["caf", "Sem cafeína perto do sono"],
    ["temp", "Ambiente mais fresco e confortável"]
  ];
  root.innerHTML = "";
  for(const [key, label] of items){
    const wrapper = document.createElement("label");
    wrapper.className = "checkItem";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !!state.checklist[key];
    cb.setAttribute("aria-label", label);
    cb.addEventListener("change", () => {
      state.checklist[key] = cb.checked;
      saveState();
    });
    const span = document.createElement("span");
    span.textContent = label;
    wrapper.appendChild(cb);
    wrapper.appendChild(span);
    root.appendChild(wrapper);
  }
}

function beep(freq=880, ms=90, vol=0.04){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.value = vol;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    setTimeout(() => { o.stop(); ctx.close(); }, ms);
  }catch{}
}
function createTimer(displayEl, phaseEl, ringEl, onDone){
  let remaining = 0;
  let total = 0;
  let interval = null;
  let running = false;
  function setProgress(){
    if(!ringEl || total <= 0) return;
    const p = ((total - remaining) / total) * 100;
    ringEl.style.setProperty("--p", `${clamp(p,0,100)}%`);
  }
  function tick(){
    if(!running) return;
    remaining--;
    displayEl.textContent = fmtMMSS(remaining);
    setProgress();
    if(remaining <= 0){ stop(false); onDone?.(); }
  }
  function start(seconds, phaseText){
    total = seconds;
    remaining = seconds;
    running = true;
    if(phaseEl) phaseEl.textContent = phaseText || "Rodando";
    displayEl.textContent = fmtMMSS(remaining);
    setProgress();
    if(interval) clearInterval(interval);
    interval = setInterval(tick, 1000);
  }
  function pause(){ running = false; if(phaseEl) phaseEl.textContent = "Pausado"; }
  function stop(resetText=true){
    running = false;
    if(interval) clearInterval(interval);
    interval = null;
    total = 0;
    remaining = 0;
    if(resetText){
      displayEl.textContent = "00:00";
      if(phaseEl) phaseEl.textContent = "Pronto";
      if(ringEl) ringEl.style.setProperty("--p", "0%");
    }
  }
  return { start, pause, stop };
}
function initNap(){
  const ring = $(".ring");
  const timeEl = $("#napTime");
  const phaseEl = $("#napPhase");

  napTimer = createTimer(timeEl, phaseEl, ring, () => {
    if($("#napSound").value === "on"){
      beep(740, 140);
      setTimeout(() => beep(740, 140), 180);
    }
    $("#napTip").textContent = "Fim. Beba água, caminhe por 1 a 2 minutos e volte às tarefas críticas com retorno gradual.";
    phaseEl.textContent = "Concluído";
  });

  $$(".presetBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".presetBtn").forEach(b => b.classList.toggle("active", b === btn));
      state.nap.presetMin = Number(btn.dataset.min);
      saveState();
      $("#napTip").textContent = "Ao terminar: água, 1 a 2 min de caminhada e luz mais forte se possível.";
    });
  });

  const active = $(`.presetBtn[data-min="${state.nap.presetMin}"]`);
  if(active) $$(".presetBtn").forEach(b => b.classList.toggle("active", b === active));

  $("#napLatency").value = String(state.nap.latencyMin);
  $("#napSound").value = state.nap.sound;

  $("#napLatency").addEventListener("change", () => {
    state.nap.latencyMin = Number($("#napLatency").value);
    saveState();
  });
  $("#napSound").addEventListener("change", () => {
    state.nap.sound = $("#napSound").value;
    saveState();
  });
  $("#napStart").addEventListener("click", () => {
    const totalSeconds = (state.nap.presetMin + state.nap.latencyMin) * 60;
    $("#napTip").textContent = `Inclui ${state.nap.latencyMin} min para adormecer. Ao acordar, não volte correndo para tarefa crítica sem alguns minutos de reorganização.`;
    napTimer.start(totalSeconds, "Power Nap");
  });
  $("#napPause").addEventListener("click", () => napTimer.pause());
  $("#napStop").addEventListener("click", () => {
    napTimer.stop();
    $("#napTip").textContent = "Ao terminar: água, 1 a 2 min de caminhada e luz mais forte se possível.";
  });
}

function unique(list){ return [...new Set(list)]; }
function renderExerciseHelp(names){
  const root = $("#exerciseHelpList");
  root.innerHTML = "";
  names.forEach(name => {
    const data = EXERCISES[name];
    if(!data) return;
    const div = document.createElement("div");
    div.className = "helpItem";
    div.innerHTML = `
      <div class="helpItemTitle">${name}</div>
      <div class="helpItemBody"><strong>Como fazer:</strong> ${data.how}</div>
      <div class="helpItemBody"><strong>Dica:</strong> ${data.tips}</div>
    `;
    root.appendChild(div);
  });
}
function syncTrainInputsFromQuick(){
  const h = Number(state.quick.hours);
  let band = $("#trainBand").value;
  if(Number.isFinite(h)) band = h < 5 ? "red" : h < 7 ? "yellow" : "green";
  $("#trainBand").value = band;
  $("#trainPain").value = state.quick.pain ? "sim" : "nao";
  $("#trainDemand").value = state.quick.demand || "media";
}
function scaleSessionByTime(blocks, time){
  if(time <= 20) return blocks.map((line, index) => index === 0 ? line.replace(/3 a 5/g, "2 a 3").replace(/3 a 4/g, "2 a 3") : line);
  if(time >= 60) return blocks.map(line => line.replace(/2 a 3/g, "3 a 4").replace(/3 a 4/g, "4 a 5"));
  return blocks;
}
function applyProtectionAdjustments(session, pain, demand){
  const notes = [];
  let intensity = session.intensity;
  const main = [...session.main];
  const warmup = [...session.warmup];
  const finish = [...session.finish];
  let profile = session.profile;

  if(demand === "alta"){
    notes.push("Demanda operacional alta: reduzir uma série ou uma volta do bloco principal e deixar 60 a 90 s extras de recuperação.");
    intensity = intensity.replace("Moderado a moderadamente alto", "Moderado").replace("Moderado", "Leve a moderado").replace("Leve a moderado", "Leve");
  }
  if(pain){
    profile = `sessão conservadora por dor sobre base de ${profile}`;
    notes.push("Dor relevante hoje: priorize amplitude confortável, retire impacto e pare se houver piora clara do sintoma.");
    intensity = "Leve a moderado no máximo (RPE 4–5)";
    for(let i = 0; i < main.length; i++){
      main[i] = main[i]
        .replace(/Passada/g, "Agachamento livre controlado")
        .replace(/Levantamento terra romeno com halteres/g, "Mobilidade de quadril e coluna")
        .replace(/Farmer carry/g, "Caminhada rápida")
        .replace(/Bicicleta leve — 10 a 15 min/g, "Bicicleta leve — 8 a 12 min");
    }
  }
  return { warmup, main, finish, intensity, profile, notes, exercises: session.exercises };
}
function genTraining(){
  const band = $("#trainBand").value;
  const goal = $("#trainGoal").value;
  const time = Number($("#trainTime").value);
  const equip = $("#trainEquip").value;
  const pain = $("#trainPain").value === "sim";
  const demand = $("#trainDemand").value;
  const riskBand = getRiskBandFromTrain(band);

  const baseSession = TRAINING_LIBRARY[equip][band][goal];
  const adjusted = applyProtectionAdjustments(baseSession, pain, demand);
  adjusted.main = scaleSessionByTime(adjusted.main, time);

  const lines = [];
  lines.push(`Perfil do dia: ${adjusted.profile}`);
  lines.push(`Tempo estimado: ${time} min`);
  lines.push(`Intensidade-alvo: ${adjusted.intensity}`);
  lines.push(`Equipamento: ${equip === "corpo" ? "peso do corpo" : equip === "livre" ? "peso livre" : "academia"}`);
  lines.push(`Regra central: técnica primeiro, ego depois. Hoje não é dia para negociar com a fisiologia como se ela fosse um estagiário.`);
  lines.push("");
  lines.push("1) Aquecimento");
  adjusted.warmup.forEach(item => lines.push(`- ${item}`));
  lines.push("");
  lines.push("2) Parte principal");
  adjusted.main.forEach(item => lines.push(`- ${item}`));
  lines.push("");
  lines.push("3) Finalização");
  adjusted.finish.forEach(item => lines.push(`- ${item}`));
  if(adjusted.notes.length){
    lines.push("");
    lines.push("Ajustes de segurança");
    adjusted.notes.forEach(item => lines.push(`- ${item}`));
  }
  lines.push("");
  lines.push(`Resumo do dia: ${getTrainSummary({ band: riskBand })}`);

  $("#trainingOut").textContent = lines.join("\n");
  renderExerciseHelp(unique(adjusted.exercises));
}

function getBreathConfig(mode){
  if(mode === "box") return { name:"Respiração quadrada", total:180, guide:["Inspire por 4 s.","Segure por 4 s.","Expire por 4 s.","Segure por 4 s.","Repita até o fim do timer."] };
  if(mode === "478") return { name:"4-7-8", total:240, guide:["Inspire por 4 s.","Segure por 7 s.","Expire por 8 s.","Repita até o fim do timer."] };
  if(mode === "pmr") return { name:"Relaxamento progressivo", total:360, guide:["Contraia e solte grupos musculares em sequência: pés, pernas, quadril, abdômen, ombros e rosto.","Use força leve e sem dor.","Finalize com respiração lenta e natural."] };
  return { name:"Suspiro fisiológico", total:120, guide:["Faça uma inspiração nasal.","Complete com uma segunda inspiração curta.","Expire de forma longa e sem pressa.","Repita até o fim do timer."] };
}
function initBreath(){
  const guideEl = $("#breathGuide");
  const cueEl = $("#breathCue");
  const modeSel = $("#breathMode");
  const display = $("#breathTime");

  function renderGuide(){
    const cfg = getBreathConfig(modeSel.value);
    guideEl.innerHTML = "";
    cfg.guide.forEach(text => {
      const li = document.createElement("li");
      li.textContent = text;
      guideEl.appendChild(li);
    });
    cueEl.textContent = `Selecionado: ${cfg.name}`;
  }
  renderGuide();
  modeSel.addEventListener("change", renderGuide);

  let remaining = 0;
  let interval = null;
  let running = false;
  function stop(){ running = false; if(interval) clearInterval(interval); interval = null; display.textContent = "00:00"; cueEl.textContent = "Pronto"; }
  function pause(){ running = false; cueEl.textContent = "Pausado"; }
  function start(seconds){
    stop();
    remaining = seconds;
    running = true;
    display.textContent = fmtMMSS(remaining);
    cueEl.textContent = `Executando: ${getBreathConfig(modeSel.value).name}`;
    interval = setInterval(() => {
      if(!running) return;
      remaining--;
      display.textContent = fmtMMSS(remaining);
      if(remaining <= 0){
        stop();
        if($("#soundOn").value === "on"){
          beep(660, 120, 0.04);
          setTimeout(() => beep(660, 120, 0.04), 160);
        }
        cueEl.textContent = "Concluído";
      }
    }, 1000);
  }
  $("#breathStart").addEventListener("click", () => start(getBreathConfig($("#breathMode").value).total));
  $("#breathPause").addEventListener("click", pause);
  $("#breathStop").addEventListener("click", stop);
}

function refreshCaffeineDayUI(){
  const iso = todayISO();
  if(state.caffeine.dateISO !== iso){
    state.caffeine.dateISO = iso;
    state.caffeine.mg = 0;
    state.caffeine.entries = [];
    saveState();
  }
  const mg = Number(state.caffeine.mg || 0);
  $("#cafDayOut").textContent = `Consumo do dia: ${mg} mg`;
  renderCaffeineProgress(mg);
  renderCaffeineEntries();
}
function renderCaffeineProgress(mg){
  const fill = $("#cafMeterFill");
  const status = $("#cafMeterStatus");
  const pct = clamp((mg / 400) * 100, 0, 100);
  fill.style.width = `${pct}%`;
  let msg = "Faixa geralmente usada como referência: até 400 mg/dia para adultos saudáveis. Sensibilidade individual varia.";
  fill.classList.remove("warn", "danger");
  if(mg >= 400){
    fill.classList.add("danger");
    msg = "Você atingiu ou ultrapassou 400 mg no dia. Maior chance de palpitação, ansiedade, tremor e piora do sono.";
  }else if(mg >= 300){
    fill.classList.add("warn");
    msg = "Acima de 300 mg já vale redobrar atenção, porque o sono pode começar a pagar a conta mais tarde.";
  }
  status.textContent = msg;
}
function renderCaffeineEntries(){
  const root = $("#cafEntryList");
  if(!root) return;
  root.innerHTML = "";
  if(!state.caffeine.entries.length){
    root.innerHTML = '<div class="muted small">Nenhuma bebida registrada hoje.</div>';
    return;
  }
  state.caffeine.entries.forEach(entry => {
    const div = document.createElement("div");
    div.className = "entryItem";
    div.innerHTML = `<span>${entry.label} • ${entry.servingsText}</span><strong>${entry.mg} mg</strong>`;
    root.appendChild(div);
  });
}
function calcCut(){
  const bt = $("#bedTime").value;
  const cut = Number($("#cutHours").value || 8);
  const out = $("#cutOut");
  if(!bt){
    out.textContent = "Informe o horário em que pretende dormir para estimar o último horário mais prudente para cafeína.";
    return;
  }
  const [hh, mm] = bt.split(":").map(Number);
  const bed = new Date();
  bed.setHours(hh, mm, 0, 0);
  const limit = new Date(bed.getTime() - cut * 60 * 60 * 1000);
  const lh = String(limit.getHours()).padStart(2, "0");
  const lm = String(limit.getMinutes()).padStart(2, "0");
  out.textContent = `Se pretende dormir às ${bt}, tente encerrar a cafeína por volta de ${lh}:${lm} (janela de ${cut} h). O “corte fixo” pode existir como hábito, mas o cálculo útil mesmo vem do horário de dormir.`;
}
function getSelectedCaffeineDose(){
  const key = $("#cafDrinkSelect").value;
  const servings = Math.max(0, Number($("#cafDrinkQty").value || 0));
  const item = CAFFEINE_ITEMS[key];
  const customMg = Math.max(0, Number($("#cafCustomMg").value || 0));
  const dosePerServing = key === "custom" ? customMg : item.mg;
  return {
    key,
    label: item.label,
    portion: item.portion,
    servings,
    mg: Math.round(servings * dosePerServing),
    servingsText: key === "custom" ? `${servings} fonte(s) de ${dosePerServing} mg` : `${servings} x ${item.portion}`
  };
}
function updateCaffeineEstimator(){
  const dose = getSelectedCaffeineDose();
  const root = $("#cafCalcOut");
  const perServing = dose.servings > 0 ? Math.round(dose.mg / dose.servings) : (dose.key === "custom" ? Number($("#cafCustomMg").value || 0) : CAFFEINE_ITEMS[dose.key].mg);
  root.textContent = `Estimativa atual: ${dose.servings} porção(ões) de ${dose.label} ≈ ${dose.mg} mg de cafeína. Referência por porção: ${perServing} mg.`;
  $("#cafCustomWrap").classList.toggle("hidden", dose.key !== "custom");
}
function addCaffeineEntry(){
  refreshCaffeineDayUI();
  const dose = getSelectedCaffeineDose();
  if(!dose.servings || dose.mg <= 0){
    $("#cafCalcOut").textContent = "Informe a quantidade e, se for fonte personalizada, o valor em mg.";
    return;
  }
  state.caffeine.entries.push({
    label: dose.label,
    servingsText: dose.servingsText,
    mg: dose.mg
  });
  state.caffeine.mg += dose.mg;
  saveState();
  refreshCaffeineDayUI();
  updateCaffeineEstimator();
}
function clearCaffeineDay(){
  state.caffeine.dateISO = todayISO();
  state.caffeine.mg = 0;
  state.caffeine.entries = [];
  saveState();
  refreshCaffeineDayUI();
  $("#cafCalcOut").textContent = "Consumo do dia zerado.";
}
function clearCaffeineEstimator(){
  $("#cafDrinkSelect").value = state.caffeine.quickCalc.beverage || "coado200";
  $("#cafDrinkQty").value = state.caffeine.quickCalc.servings || 1;
  $("#cafCustomMg").value = state.caffeine.quickCalc.customMg || 0;
  updateCaffeineEstimator();
}
function cacheCaffeineEstimator(){
  state.caffeine.quickCalc = {
    beverage: $("#cafDrinkSelect").value,
    servings: Number($("#cafDrinkQty").value || 0),
    customMg: Number($("#cafCustomMg").value || 0)
  };
  saveState();
}

function initTopActions(){
  $("#btnReset").addEventListener("click", () => {
    const ok = confirm("Isso apaga as marcações salvas neste dispositivo. Continuar?");
    if(!ok) return;
    state = structuredClone(DEFAULT_STATE);
    saveState();
    location.reload();
  });
  $("#btnTop").addEventListener("click", scrollTopSmooth);
  $("#scrollTop").addEventListener("click", scrollTopSmooth);
}

function hydrateUI(){
  $$(".navItem").forEach(btn => btn.addEventListener("click", () => setActiveView(btn.dataset.view)));
  $("#btnMenu").addEventListener("click", openDrawer);
  $("#btnClose").addEventListener("click", closeDrawer);
  $("#overlay").addEventListener("click", closeDrawer);

  $("#qHours").value = state.quick.hours ?? "";
  $("#qAwakenings").value = state.quick.awakenings ?? 0;
  $("#qDemand").value = state.quick.demand ?? "media";
  $("#qStress").value = state.quick.stress ?? "medio";
  $("#qCafLate").checked = !!state.quick.cafLate;
  $("#qPain").checked = !!state.quick.pain;
  $("#btnCalcNow").addEventListener("click", updateDashboard);
  $("#btnGoSleep").addEventListener("click", () => setActiveView("sleep"));
  $("#btnGoNap").addEventListener("click", () => setActiveView("nap"));

  renderChecklist();
  initNap();

  $("#btnGenTraining").addEventListener("click", genTraining);
  $("#btnToggleExplain").addEventListener("click", () => {
    const box = $("#exerciseHelp");
    box.classList.toggle("hidden");
    $("#btnToggleExplain").textContent = box.classList.contains("hidden") ? "Ver explicação dos exercícios" : "Ocultar explicação dos exercícios";
  });

  initBreath();

  $("#btnCalcCut").addEventListener("click", calcCut);
  $("#btnAddDrink").addEventListener("click", addCaffeineEntry);
  $("#btnClearCafLog").addEventListener("click", clearCaffeineDay);
  $("#btnClearCaffeineQuick").addEventListener("click", clearCaffeineEstimator);
  ["#cafDrinkSelect", "#cafDrinkQty", "#cafCustomMg"].forEach(sel => {
    $(sel).addEventListener("input", () => { cacheCaffeineEstimator(); updateCaffeineEstimator(); });
    $(sel).addEventListener("change", () => { cacheCaffeineEstimator(); updateCaffeineEstimator(); });
  });

  $("#cafDrinkSelect").value = state.caffeine.quickCalc.beverage || "coado200";
  $("#cafDrinkQty").value = state.caffeine.quickCalc.servings || 1;
  $("#cafCustomMg").value = state.caffeine.quickCalc.customMg || 0;

  setActiveView(state.ui.activeView || "home");
  refreshSidebar();
  updateDashboard();
  syncTrainInputsFromQuick();
  updateCaffeineEstimator();
  refreshCaffeineDayUI();
  calcCut();
}

document.addEventListener("DOMContentLoaded", () => {
  initTopActions();
  hydrateUI();
});
