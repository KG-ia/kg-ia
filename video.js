
// ======================================
// KG IA — VIDEO STUDIO
// MULTICATEGORIA + IMAGENS + ROTEIROS
// ======================================

const videoPrompt = document.getElementById("videoPrompt");
const generateVideoBtn = document.getElementById("generateVideoBtn");
const videoResultArea = document.getElementById("videoResultArea");
const videoResultMessage = document.getElementById("videoResultMessage");
const videoStoryboard = document.getElementById("videoStoryboard");

let currentNarration = "";
let currentVideoScript = "";

// ======================================
// BANCO DE IMAGENS
// ======================================

const KGImages = {

    motorcycle: [
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200",
        "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200",
        "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200",
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200"
    ],

    car: [
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200",
        "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200",
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200"
    ],

    house: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200"
    ],

    shoes: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200",
        "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=1200",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200"
    ],

    watch: [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200",
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1200",
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1200"
    ],

    food: [
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200",
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200",
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200"
    ],

    technology: [
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200"
    ],

    phone: [
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1200",
        "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=1200"
    ],

    fashion: [
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200",
        "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=1200"
    ],

    travel: [
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200"
    ],

    fitness: [
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200",
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200",
        "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200"
    ],

    nature: [
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200"
    ],

    animals: [
        "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1200",
        "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1200",
        "https://images.unsplash.com/photo-1552053831-71594a27632d?w=1200"
    ],

    beauty: [
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200",
        "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1200"
    ],

    sports: [
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200",
        "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200",
        "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=1200"
    ],

    music: [
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200",
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200",
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1200"
    ],

    education: [
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200",
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200",
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200"
    ],

    business: [
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
    ],

    general: [
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
        "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
        "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1200"
    ]
};

// ======================================
// RECONHECIMENTO DE TEMAS
// ======================================

const KGVideoKeywords = {

    motorcycle: [
        "mota", "motas", "moto", "motos", "motociclo",
        "motocicleta", "motorizada", "motorizadas",
        "yamaha", "honda cbr", "honda", "ducati",
        "kawasaki", "suzuki", "bmw gs", "harley",
        "ktm", "scooter", "capacete", "motocross",
        "moto desportiva", "moto de corrida",
        "moto eletrica", "moto elétrica", "biker"
    ],

    car: [
        "carro", "carros", "automovel", "automóvel",
        "veiculo", "veículo", "supercarro", "supercarros",
        "ferrari", "lamborghini", "porsche", "mercedes",
        "bmw", "audi", "toyota", "nissan", "tesla",
        "ford", "bugatti", "range rover", "suv",
        "pickup", "picape", "camiao", "camião",
        "volante", "concessionaria", "concessionária"
    ],

    house: [
        "casa", "casas", "moradia", "moradias",
        "mansao", "mansão", "apartamento", "apartamentos",
        "sala", "quarto", "cozinha", "banheiro",
        "casa moderna", "casa de luxo", "interior",
        "decoracao", "decoração", "imovel", "imóvel",
        "imobiliaria", "imobiliária", "arquitetura",
        "construcao", "construção"
    ],

    shoes: [
        "tenis", "ténis", "sapatilha", "sapatilhas",
        "sapato", "sapatos", "calcado", "calçado",
        "nike", "adidas", "air jordan", "sneaker",
        "sneakers", "new balance", "converse"
    ],

    watch: [
        "relogio", "relógio", "relogios", "relógios",
        "rolex", "casio", "omega", "patek philippe",
        "smartwatch"
    ],

    food: [
        "comida", "restaurante", "pizza", "hamburguer",
        "hambúrguer", "bolo", "chocolate", "receita",
        "cozinha", "alimento", "alimentos", "chef",
        "sushi", "frango", "carne", "bebida"
    ],

    technology: [
        "tecnologia", "computador", "computadores",
        "software", "programacao", "programação",
        "inteligencia artificial", "inteligência artificial",
        "robot", "robô", "robots", "robôs",
        "inovacao", "inovação", "internet", "codigo", "código"
    ],

    phone: [
        "telefone", "telemovel", "telemóvel",
        "celular", "iphone", "samsung", "smartphone",
        "ipad", "tablet", "android", "xiaomi"
    ],

    fashion: [
        "roupa", "roupas", "moda", "fashion",
        "vestido", "vestidos", "camisa", "camisola",
        "estilo", "modelo", "modelos", "look",
        "streetwear", "luxo", "acessorios", "acessórios"
    ],

    travel: [
        "viagem", "viagens", "praia", "turismo",
        "paisagem", "hotel", "ferias", "férias",
        "aviao", "avião", "passaporte", "destino",
        "ilhas", "resort", "africa", "áfrica"
    ],

    fitness: [
        "fitness", "ginásio", "ginasio", "academia",
        "musculacao", "musculação", "treino", "treinos",
        "exercicio", "exercício", "halteres", "bodybuilding",
        "suplemento", "corrida fitness"
    ],

    nature: [
        "natureza", "floresta", "montanha", "montanhas",
        "rio", "rios", "cachoeira", "cascata",
        "paisagem natural", "ambiente", "planeta",
        "arvores", "árvores", "por do sol", "pôr do sol"
    ],

    animals: [
        "animal", "animais", "cao", "cão", "cachorro",
        "gato", "gatos", "leao", "leão", "elefante",
        "passaro", "pássaro", "cavalo", "cavalos",
        "vida selvagem", "wildlife"
    ],

    beauty: [
        "beleza", "maquilhagem", "maquiagem",
        "cosmeticos", "cosméticos", "perfume",
        "perfumes", "cabelo", "cabelos", "barbearia",
        "salao", "salão", "skincare", "pele",
        "unhas", "estetica", "estética"
    ],

    sports: [
        "futebol", "football", "soccer", "basquetebol",
        "basquete", "nba", "tenis", "ténis de mesa",
        "desporto", "esporte", "atleta", "atletas",
        "campeonato", "corrida", "maratona", "golfe"
    ],

    music: [
        "musica", "música", "cantor", "cantora",
        "concerto", "show", "dj", "instrumento",
        "guitarra", "piano", "bateria", "festival",
        "rapper", "rap", "hip hop", "afrobeat"
    ],

    education: [
        "escola", "escolas", "educacao", "educação",
        "estudo", "estudar", "universidade", "aluno",
        "professor", "livro", "livros", "aprendizagem",
        "curso", "cursos", "aula", "aulas"
    ],

    business: [
        "empresa", "empresas", "negocio", "negócio",
        "negocios", "negócios", "empreendedorismo",
        "marketing", "escritorio", "escritório",
        "vendas", "dinheiro", "investimento",
        "marca", "publicidade", "loja"
    ]
};

// Normalizar texto para reconhecer acentos e palavras
function normalizeVideoText(text) {
    return String(text)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// Identificar categoria com pontuação
function detectVideoCategory(description) {

    const text = normalizeVideoText(description);

    let bestCategory = "general";
    let bestScore = 0;

    for (const [category, keywords] of Object.entries(KGVideoKeywords)) {

        let score = 0;

        for (const keyword of keywords) {

            const normalizedKeyword = normalizeVideoText(keyword);

            if (text.includes(normalizedKeyword)) {
                // Frases específicas têm mais peso
                score += normalizedKeyword.includes(" ") ? 3 : 1;
            }
        }

        if (score > bestScore) {
            bestScore = score;
            bestCategory = category;
        }
    }

    return bestCategory;
}

// ======================================
// DETALHES ESPECÍFICOS DOS VÍDEOS
// ======================================

const KGVideoThemes = {

    motorcycle: {
        subject: "a motocicleta",
        details: "o motor, o design, as rodas e os acabamentos",
        action: "a motocicleta em movimento numa estrada",
        experience: "a potência, a velocidade e a liberdade de conduzir",
        ending: "uma imagem cinematográfica da motocicleta em destaque",
        scenes: [
            "A motocicleta aparece em destaque numa apresentação cinematográfica.",
            "A câmara aproxima-se do motor e revela os detalhes da máquina.",
            "Os acabamentos, as rodas e o design são apresentados em grande plano.",
            "A motocicleta ganha movimento numa estrada com uma cena dinâmica.",
            "Uma sequência destaca a personalidade e a potência da motocicleta.",
            "A apresentação termina com a motocicleta em destaque."
        ]
    },

    car: {
        subject: "o automóvel",
        details: "a carroçaria, os faróis, as jantes e o interior",
        action: "o automóvel em movimento numa estrada",
        experience: "o conforto, a potência e o desempenho",
        ending: "uma apresentação cinematográfica do automóvel",
        scenes: [
            "O automóvel aparece numa apresentação visual impactante.",
            "A câmara aproxima-se da carroçaria e dos faróis.",
            "O interior e os acabamentos são mostrados em detalhe.",
            "O automóvel percorre uma estrada numa sequência dinâmica.",
            "Os detalhes de desempenho e design ganham destaque.",
            "O automóvel termina em destaque numa cena cinematográfica."
        ]
    },

    house: {
        subject: "a casa",
        details: "a arquitetura, os quartos, a cozinha e a decoração",
        action: "um passeio visual pelos diferentes espaços da casa",
        experience: "o conforto, a elegância e a funcionalidade",
        ending: "uma vista impressionante da casa",
        scenes: [
            "A casa surge numa apresentação arquitetónica impressionante.",
            "A fachada e os detalhes exteriores são revelados.",
            "A câmara percorre a sala e os espaços interiores.",
            "A cozinha e os quartos mostram conforto e funcionalidade.",
            "A decoração e os acabamentos recebem destaque.",
            "A casa termina com uma vista geral cinematográfica."
        ]
    },

    shoes: {
        subject: "os ténis",
        details: "o material, as solas, as cores e os acabamentos",
        action: "os ténis apresentados em diferentes ângulos",
        experience: "o estilo, o conforto e a personalidade",
        ending: "os ténis em destaque numa apresentação premium",
        scenes: [
            "Os ténis aparecem numa apresentação visual moderna.",
            "A câmara mostra a forma e o design do calçado.",
            "Os materiais e as costuras são apresentados em detalhe.",
            "As solas e os acabamentos recebem destaque.",
            "O estilo dos ténis é apresentado numa composição elegante.",
            "Os ténis terminam em destaque."
        ]
    },

    watch: {
        subject: "o relógio",
        details: "o mostrador, a pulseira e os acabamentos",
        action: "o relógio apresentado em vários ângulos",
        experience: "a precisão, a elegância e o estilo",
        ending: "uma imagem premium do relógio",
        scenes: [
            "O relógio surge numa apresentação elegante.",
            "O mostrador é mostrado em grande plano.",
            "A pulseira e os acabamentos são revelados.",
            "A câmara destaca os detalhes do relógio.",
            "O relógio aparece numa composição sofisticada.",
            "A apresentação termina com o relógio em destaque."
        ]
    },

    food: {
        subject: "o prato",
        details: "os ingredientes, as cores, a textura e a preparação",
        action: "a preparação e apresentação do prato",
        experience: "o sabor, a qualidade e a experiência gastronómica",
        ending: "o prato pronto numa apresentação apetecível",
        scenes: [
            "O prato aparece numa apresentação visual irresistível.",
            "Os ingredientes frescos são mostrados em detalhe.",
            "A preparação revela as diferentes etapas da receita.",
            "A textura e as cores do prato ganham destaque.",
            "O prato é apresentado numa composição apetecível.",
            "A apresentação termina com o prato pronto a servir."
        ]
    },

    technology: {
        subject: "a tecnologia",
        details: "os componentes, as funcionalidades e a inovação",
        action: "uma demonstração visual da tecnologia",
        experience: "a inovação, a eficiência e as novas possibilidades",
        ending: "uma apresentação futurista da tecnologia",
        scenes: [
            "Uma apresentação futurista introduz a tecnologia.",
            "Os componentes e os detalhes são revelados.",
            "As funcionalidades principais são demonstradas.",
            "Uma sequência mostra a tecnologia em utilização.",
            "A inovação e as possibilidades ganham destaque.",
            "A apresentação termina com uma imagem tecnológica."
        ]
    },

    phone: {
        subject: "o telemóvel",
        details: "o ecrã, as câmaras, o design e as funcionalidades",
        action: "o telemóvel apresentado em diferentes ângulos",
        experience: "a conectividade, a qualidade e a tecnologia",
        ending: "o telemóvel em destaque",
        scenes: [
            "O telemóvel surge numa apresentação moderna.",
            "O design e o ecrã são mostrados em grande plano.",
            "As câmaras e os acabamentos recebem destaque.",
            "As funcionalidades são apresentadas visualmente.",
            "O equipamento aparece numa composição tecnológica.",
            "A apresentação termina com o telemóvel em destaque."
        ]
    },

    fashion: {
        subject: "a coleção de moda",
        details: "as peças, os tecidos, as cores e os acessórios",
        action: "os looks apresentados numa sequência de moda",
        experience: "a elegância, a identidade e o estilo",
        ending: "uma apresentação visual da coleção",
        scenes: [
            "A coleção aparece numa apresentação de moda moderna.",
            "As peças principais são reveladas.",
            "Os tecidos, as cores e os acessórios ganham destaque.",
            "Os looks são apresentados numa sequência visual.",
            "O estilo da coleção é reforçado por imagens marcantes.",
            "A coleção termina numa apresentação elegante."
        ]
    },

    travel: {
        subject: "o destino",
        details: "as paisagens, os hotéis, as praias e os lugares",
        action: "uma viagem visual pelas paisagens",
        experience: "a descoberta, a aventura e o descanso",
        ending: "uma vista inesquecível do destino",
        scenes: [
            "O destino surge numa paisagem impressionante.",
            "A câmara revela os principais cenários naturais.",
            "Os lugares e as experiências são apresentados.",
            "Uma sequência mostra a beleza do destino.",
            "A aventura e a descoberta ganham destaque.",
            "O vídeo termina com uma paisagem memorável."
        ]
    },

    fitness: {
        subject: "o treino",
        details: "os exercícios, os equipamentos e os movimentos",
        action: "uma sequência de treino e atividade física",
        experience: "a disciplina, a força e a evolução",
        ending: "uma imagem motivadora de treino",
        scenes: [
            "Uma apresentação energética introduz o treino.",
            "Os equipamentos e o espaço são apresentados.",
            "Os exercícios são mostrados em diferentes ângulos.",
            "Uma sequência destaca o esforço e a disciplina.",
            "A evolução e a motivação ganham destaque.",
            "O vídeo termina com uma mensagem de superação."
        ]
    },

    nature: {
        subject: "a natureza",
        details: "as árvores, as montanhas, os rios e as paisagens",
        action: "uma viagem visual por cenários naturais",
        experience: "a tranquilidade, a beleza e a liberdade",
        ending: "uma paisagem natural impressionante",
        scenes: [
            "Uma paisagem natural abre a apresentação.",
            "A câmara revela a vegetação e os cenários.",
            "As montanhas e os rios recebem destaque.",
            "Uma sequência mostra a beleza do ambiente.",
            "A luz e as cores da natureza criam uma cena marcante.",
            "O vídeo termina com uma paisagem memorável."
        ]
    },

    animals: {
        subject: "os animais",
        details: "a aparência, os movimentos e o comportamento",
        action: "os animais no seu ambiente natural",
        experience: "a diversidade e a beleza da vida animal",
        ending: "uma imagem marcante da vida selvagem",
        scenes: [
            "Os animais aparecem numa apresentação natural.",
            "A câmara aproxima-se para mostrar os detalhes.",
            "Os movimentos e o comportamento são destacados.",
            "Uma sequência revela os animais no seu ambiente.",
            "A diversidade da vida animal ganha destaque.",
            "O vídeo termina com uma imagem memorável."
        ]
    },

    beauty: {
        subject: "o produto de beleza",
        details: "a embalagem, a textura, as cores e os detalhes",
        action: "uma demonstração visual do produto",
        experience: "o cuidado, a elegância e a beleza",
        ending: "o produto em destaque numa apresentação premium",
        scenes: [
            "O produto surge numa apresentação elegante.",
            "A embalagem e o design são revelados.",
            "A textura e os detalhes recebem destaque.",
            "Uma demonstração mostra o produto em utilização.",
            "A apresentação reforça a identidade visual.",
            "O produto termina em destaque."
        ]
    },

    sports: {
        subject: "o desporto",
        details: "os atletas, os movimentos e os equipamentos",
        action: "uma sequência de ação desportiva",
        experience: "a competição, a energia e a superação",
        ending: "um momento desportivo marcante",
        scenes: [
            "Uma cena energética introduz o desporto.",
            "Os atletas e os equipamentos são apresentados.",
            "Os movimentos e as habilidades ganham destaque.",
            "Uma sequência mostra a ação em movimento.",
            "A competição e a emoção são realçadas.",
            "O vídeo termina com um momento desportivo marcante."
        ]
    },

    music: {
        subject: "a música",
        details: "os instrumentos, os artistas e o ambiente",
        action: "uma apresentação musical dinâmica",
        experience: "a criatividade, a emoção e a energia",
        ending: "uma cena musical memorável",
        scenes: [
            "Uma cena visual introduz o universo musical.",
            "Os instrumentos e os equipamentos são apresentados.",
            "O artista e os detalhes da apresentação ganham destaque.",
            "Uma sequência transmite a energia da música.",
            "O ambiente musical é apresentado visualmente.",
            "O vídeo termina com uma cena marcante."
        ]
    },

    education: {
        subject: "a aprendizagem",
        details: "os livros, as aulas, os materiais e os estudantes",
        action: "uma sequência de estudo e aprendizagem",
        experience: "o conhecimento, a descoberta e a evolução",
        ending: "uma imagem inspiradora de aprendizagem",
        scenes: [
            "Uma apresentação introduz o tema da aprendizagem.",
            "Os materiais e os livros são apresentados.",
            "Uma sequência mostra o ambiente de estudo.",
            "A aprendizagem e a descoberta ganham destaque.",
            "O conhecimento é apresentado como uma oportunidade.",
            "O vídeo termina com uma mensagem inspiradora."
        ]
    },

    business: {
        subject: "o negócio",
        details: "os serviços, os produtos e a identidade da empresa",
        action: "uma apresentação dos serviços e soluções",
        experience: "a confiança, a qualidade e o profissionalismo",
        ending: "uma apresentação profissional da marca",
        scenes: [
            "A marca aparece numa apresentação profissional.",
            "A identidade e os valores são apresentados.",
            "Os produtos e serviços recebem destaque.",
            "Uma sequência mostra a experiência do negócio.",
            "A qualidade e a confiança são reforçadas.",
            "O vídeo termina com uma chamada à ação."
        ]
    },

    general: {
        subject: "o tema apresentado",
        details: "os principais detalhes e características",
        action: "uma apresentação visual do tema",
        experience: "a qualidade e os pontos mais importantes",
        ending: "uma imagem final marcante",
        scenes: [
            "Uma abertura visual introduz o tema.",
            "Os principais detalhes são apresentados.",
            "Uma aproximação revela características importantes.",
            "Uma sequência mostra o tema em destaque.",
            "Os pontos principais são reforçados.",
            "O vídeo termina com uma imagem memorável."
        ]
    }
};

// ======================================
// ESCOLHER IMAGEM
// ======================================

function getSceneImage(category, index) {

    const images = KGImages[category] || KGImages.general;

    return images[index % images.length];
}

// ======================================
// TROCAR ENTRE WEBSITE E VÍDEO
// ======================================

const websiteTab = document.getElementById("websiteTab");
const videoTab = document.getElementById("videoTab");
const websitePanel = document.getElementById("websitePanel");
const videoPanel = document.getElementById("videoPanel");

function openVideoStudio() {

    websitePanel.style.display = "none";
    videoPanel.style.display = "block";

    websiteTab.classList.remove("active");
    videoTab.classList.add("active");

    document.getElementById("websiteSuggestions").style.display = "none";
    document.getElementById("videoSuggestions").style.display = "block";

    document.getElementById("resultArea").style.display = "none";
    videoResultArea.style.display = "none";
}

function openWebsiteStudio() {

    videoPanel.style.display = "none";
    websitePanel.style.display = "block";

    videoTab.classList.remove("active");
    websiteTab.classList.add("active");

    document.getElementById("websiteSuggestions").style.display = "block";
    document.getElementById("videoSuggestions").style.display = "none";

    videoResultArea.style.display = "none";
}

videoTab.addEventListener("click", openVideoStudio);
websiteTab.addEventListener("click", openWebsiteStudio);

function setVideoPrompt(text) {
    videoPrompt.value = text;
    videoPrompt.focus();
    openVideoStudio();
}

// ======================================
// CRIAR ROTEIRO PERSONALIZADO
// ======================================

function createVideoScript(description, duration, style) {

    const category = detectVideoCategory(description);
    const theme = KGVideoThemes[category] || KGVideoThemes.general;

    const scenesCount = Math.max(3, Math.ceil(duration / 10));
    const scenes = [];

    const sceneTitles = [
        "Abertura impactante",
        "Apresentação",
        "Detalhes principais",
        "Demonstração",
        "Experiência",
        "Encerramento"
    ];

    const screenTexts = [
        "DESCOBRE AGORA",
        "CONHECE OS DETALHES",
        "QUALIDADE EM DESTAQUE",
        "UMA EXPERIÊNCIA ÚNICA",
        "FEITO PARA IMPRESSIONAR",
        "NÃO PERCAS ESTA OPORTUNIDADE"
    ];

    for (let i = 0; i < scenesCount; i++) {

        const sceneIndex = i % theme.scenes.length;

        const visual = theme.scenes[sceneIndex];

        let narration;

        switch (sceneIndex) {

            case 0:
                narration = `Prepara-te para conhecer ${theme.subject}.`;
                break;

            case 1:
                narration = `Descobre ${theme.details}.`;
                break;

            case 2:
                narration = `Cada detalhe ajuda a destacar ${theme.subject}.`;
                break;

            case 3:
                narration = `Vê ${theme.action}.`;
                break;

            case 4:
                narration = `Uma experiência que destaca ${theme.experience}.`;
                break;

            default:
                narration = `Conhece melhor ${theme.subject} e descobre tudo o que tem para oferecer.`;
        }

        scenes.push({

            number: i + 1,

            title: sceneTitles[sceneIndex],

            visual: visual,

            narration: narration,

            screen: screenTexts[sceneIndex],

            image: getSceneImage(category, i),

            time: Math.round(duration / scenesCount)

        });
    }

    return {
        description,
        duration,
        style,
        category,
        scenes
    };
}

// ======================================
// GERAR ROTEIRO E STORYBOARD
// ======================================

generateVideoBtn.addEventListener("click", function () {

    const description = videoPrompt.value.trim();

    if (!description) {
        alert("Descreve primeiro o vídeo que queres criar.");
        return;
    }

    const duration = Number(document.getElementById("videoDuration").value);
    const format = document.getElementById("videoFormat").value;
    const style = document.getElementById("videoStyle").value;

    try {

        generateVideoBtn.disabled = true;
        generateVideoBtn.textContent = "A criar roteiro...";

        const script = createVideoScript(description, duration, style);

        const theme = KGVideoThemes[script.category] || KGVideoThemes.general;

        currentNarration = script.scenes
            .map(scene => scene.narration)
            .join(" ");

        currentVideoScript = `
KG IA — ROTEIRO DE VÍDEO

IDEIA:
${description}

CATEGORIA:
${script.category}

DURAÇÃO: ${duration} segundos
FORMATO: ${format}
ESTILO: ${style}

${script.scenes.map(scene => `
CENA ${scene.number}: ${scene.title}
VISUAL: ${scene.visual}
NARRAÇÃO: ${scene.narration}
TEXTO: ${scene.screen}
IMAGEM: ${scene.image}
DURAÇÃO: ${scene.time} segundos
`).join("\n")}
`;

        videoStoryboard.innerHTML = "";

        const header = document.createElement("div");
        header.className = "video-summary";

        const heading = document.createElement("h3");
        heading.textContent = description;

        const details = document.createElement("p");

        details.textContent =
            `${duration} segundos · ${format.toUpperCase()} · ${style.toUpperCase()} · Categoria: ${script.category}`;

        header.append(heading, details);
        videoStoryboard.appendChild(header);

        script.scenes.forEach(scene => {

            const card = document.createElement("div");
            card.className = "video-scene";

            const title = document.createElement("h3");
            title.textContent = `Cena ${scene.number} — ${scene.title}`;

            const image = document.createElement("img");

            image.src = scene.image;
            image.alt = `${scene.title} - ${description}`;
            image.loading = "lazy";
            image.style.width = "100%";
            image.style.height = "260px";
            image.style.objectFit = "cover";
            image.style.borderRadius = "12px";
            image.style.marginBottom = "15px";

            image.onerror = function () {
                image.alt = "Imagem indisponível";
                image.style.display = "none";
            };

            const visual = document.createElement("p");
            visual.textContent = "🎥 Visual: " + scene.visual;

            const narration = document.createElement("p");
            narration.textContent = "🎙 Narração: " + scene.narration;

            const screen = document.createElement("div");
            screen.className = "video-screen-text";
            screen.textContent = scene.screen;

            const time = document.createElement("span");
            time.textContent = scene.time + " segundos";

            card.append(title, image, visual, narration, screen, time);

            videoStoryboard.appendChild(card);

        });

        videoResultMessage.textContent =
            `Storyboard criado! Tema reconhecido: ${script.category}.`;

        videoResultArea.style.display = "block";

        videoResultArea.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {

        console.error("Erro ao criar roteiro:", error);
        alert("Não foi possível criar o roteiro.");

    } finally {

        generateVideoBtn.disabled = false;
        generateVideoBtn.textContent = "Gerar vídeo ↗";

    }

});

// ======================================
// PROTEGER TEXTO
// ======================================

function escapeVideoText(text) {

    return String(text).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}

// ======================================
// OUVIR NARRAÇÃO
// ======================================

document.getElementById("playNarrationBtn").addEventListener("click", function () {

    if (!currentNarration) {
        alert("Cria primeiro um roteiro.");
        return;
    }

    if (!("speechSynthesis" in window)) {
        alert("O teu navegador não suporta narração automática.");
        return;
    }

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(currentNarration);

    utterance.lang = "pt-PT";
    utterance.rate = 0.95;
    utterance.pitch = 1;

    speechSynthesis.speak(utterance);

});

document.getElementById("stopNarrationBtn").addEventListener("click", function () {

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }

});

// ======================================
// DESCARREGAR ROTEIRO
// ======================================

document.getElementById("downloadScriptBtn").addEventListener("click", function () {

    if (!currentVideoScript) {
        alert("Cria primeiro um roteiro.");
        return;
    }

    const blob = new Blob([currentVideoScript], {
        type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "KG-IA-Roteiro.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

});

console.log("KG IA: Video Studio Multicategoria carregado!");
