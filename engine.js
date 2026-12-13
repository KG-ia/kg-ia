
// ======================================
// KG IA — SMART ANALYZER ENGINE
// Identificação de negócios, estilos e funções
// ======================================

const KGEngine = {

    analyze: function (description) {

        const original = String(description || "").trim();
        const text = original.toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        // ======================================
        // IDENTIFICAR CATEGORIA
        // ======================================

        let type = "business";
        let category = "Empresa";
        let confidence = "normal";

        const matches = (words) =>
            words.some(word => text.includes(word));

        if (matches([
            "restaurante", "comida", "pizzaria", "hamburgueria",
            "cafe", "cafeteria", "bar", "delivery", "pizzas",
            "pastelaria", "confeitaria", "lanchonete"
        ])) {
            type = "restaurant";
            category = "Restaurante";
        }

        else if (matches([
            "portfolio", "portifolio", "meus trabalhos",
            "meu trabalho", "sou designer", "sou fotografo",
            "sou fotografa", "sou programador", "sou artista",
            "meus projetos"
        ])) {
            type = "portfolio";
            category = "Portfólio";
        }

        else if (matches([
            "blog", "artigos", "noticias", "revista",
            "publicacao", "jornal", "portal de noticias"
        ])) {
            type = "blog";
            category = "Blog";
        }

        else if (matches([
            "loja", "vender", "venda online", "comprar",
            "ecommerce", "e-commerce", "produtos", "roupas",
            "sapatos", "tenis", "eletronicos", "acessorios",
            "cosmeticos", "mercearia", "supermercado"
        ])) {
            type = "store";
            category = "Loja online";
        }

        else {
            type = "business";
            category = "Empresa / Serviços";
        }

        // ======================================
        // IDENTIFICAR RAMO DE ATIVIDADE
        // ======================================

        let niche = "negócio";

        const niches = [
            {
                name: "Barbearia",
                words: ["barbearia", "barbeiro", "cortar cabelo", "corte masculino"]
            },
            {
                name: "Salão de beleza",
                words: ["salao de beleza", "cabeleireiro", "cabeleireira", "unhas", "manicure", "pedicure"]
            },
            {
                name: "Clínica",
                words: ["clinica", "consultorio", "dentista", "odontologia"]
            },
            {
                name: "Agência",
                words: ["agencia", "marketing digital", "publicidade"]
            },
            {
                name: "Imobiliária",
                words: ["imobiliaria", "imoveis", "casas para alugar", "apartamentos"]
            },
            {
                name: "Ginásio",
                words: ["academia", "ginasio", "fitness", "personal trainer"]
            },
            {
                name: "Hotel",
                words: ["hotel", "hospedagem", "alojamento", "resort"]
            },
            {
                name: "Oficina automóvel",
                words: ["oficina", "mecanico", "automoveis", "reparacao de carros"]
            },
            {
                name: "Transportes",
                words: ["transporte", "transportadora", "logistica", "entregas"]
            },
            {
                name: "Escola",
                words: ["escola", "colegio", "centro de formacao", "curso"]
            },
            {
                name: "Fotografia",
                words: ["fotografia", "fotografo", "fotografa", "estudio fotografico"]
            },
            {
                name: "Tecnologia",
                words: ["tecnologia", "software", "informatica", "desenvolvimento de sistemas"]
            },
            {
                name: "Moda",
                words: ["moda", "roupas", "vestuario", "streetwear"]
            }
        ];

        for (const item of niches) {
            if (matches(item.words)) {
                niche = item.name;
                confidence = "alta";
                break;
            }
        }

        if (type === "restaurant") niche = "Restaurante";
        if (type === "portfolio") niche = "Portfólio";
        if (type === "blog") niche = "Publicação";
        if (type === "store" && niche === "negócio") niche = "Comércio online";

        // ======================================
        // IDENTIFICAR CORES
        // ======================================

        let colors = {
            background: "#111111",
            primary: "#8b5cf6",
            text: "#ffffff"
        };

        if (matches(["dourado", "ouro", "gold"])) {
            colors.primary = "#d4af37";
        }
        else if (matches(["azul", "blue"])) {
            colors.primary = "#2563eb";
        }
        else if (matches(["vermelho", "red"])) {
            colors.primary = "#dc2626";
        }
        else if (matches(["verde", "green"])) {
            colors.primary = "#16a34a";
        }
        else if (matches(["rosa", "pink"])) {
            colors.primary = "#ec4899";
        }
        else if (matches(["laranja", "orange"])) {
            colors.primary = "#ea580c";
        }
        else if (matches(["preto", "black"])) {
            colors.primary = "#737373";
        }
        else if (matches(["roxo", "purple"])) {
            colors.primary = "#8b5cf6";
        }

        if (matches(["fundo branco", "tema branco", "site branco", "fundo claro", "tema claro"])) {
            colors.background = "#ffffff";
            colors.text = "#111111";
        }

        if (matches(["fundo preto", "tema escuro", "site escuro", "dark mode"])) {
            colors.background = "#111111";
            colors.text = "#ffffff";
        }

        // ======================================
        // IDENTIFICAR ESTILO
        // ======================================

        let style = "modern";

        if (matches(["minimalista", "minimal", "simples"])) {
            style = "minimal";
        }
        else if (matches(["luxo", "luxuoso", "premium", "elegante", "sofisticado"])) {
            style = "luxury";
        }
        else if (matches(["futurista", "futuristico", "tecnologico"])) {
            style = "futuristic";
        }
        else if (matches(["criativo", "colorido", "divertido"])) {
            style = "creative";
        }
        else if (matches(["profissional", "corporativo", "formal"])) {
            style = "corporate";
        }

        // ======================================
        // FUNCIONALIDADES GERAIS
        // ======================================

        const features = [];

        function addFeature(condition, feature) {
            if (condition && !features.includes(feature)) {
                features.push(feature);
            }
        }

        addFeature(matches(["contacto", "contato", "falar connosco"]), "Contacto");
        addFeature(matches(["login", "entrar", "conta de usuario"]), "Sistema de contas");
        addFeature(matches(["pesquisa", "procurar", "buscar"]), "Pesquisa");
        addFeature(matches(["whatsapp", "whats app"]), "WhatsApp");
        addFeature(matches(["mapa", "localizacao", "morada", "endereco"]), "Localização");
        addFeature(matches(["testemunhos", "avaliacoes", "opiniao dos clientes"]), "Testemunhos");
        addFeature(matches(["galeria", "fotografias", "imagens"]), "Galeria");
        addFeature(matches(["precos", "tabela de precos", "planos"]), "Tabela de preços");
        addFeature(matches(["newsletter", "subscricao", "inscrever"]), "Newsletter");

        // ======================================
        // FUNCIONALIDADES POR CATEGORIA
        // ======================================

        const businessFeatures = {
            store: [
                "Catálogo de produtos",
                "Categorias",
                "Carrinho de compras",
                "Pesquisa de produtos",
                "Encomendas"
            ],

            restaurant: [
                "Menu digital",
                "Pratos e preços",
                "Reservas de mesas",
                "Informações do restaurante"
            ],

            portfolio: [
                "Apresentação pessoal",
                "Projetos e trabalhos",
                "Competências",
                "Contactos profissionais"
            ],

            blog: [
                "Lista de artigos",
                "Categorias de conteúdo",
                "Pesquisa de artigos",
                "Artigos em destaque"
            ],

            business: [
                "Apresentação da empresa",
                "Serviços",
                "Informações comerciais",
                "Contacto profissional"
            ]
        };

        businessFeatures[type].forEach(feature => {
            addFeature(true, feature);
        });

        // ======================================
        // FUNCIONALIDADES ESPECÍFICAS DO RAMO
        // ======================================

        const nicheFeatures = {
            "Barbearia": [
                "Lista de barbeiros",
                "Tabela de cortes",
                "Marcações de horários",
                "Galeria de cortes"
            ],

            "Salão de beleza": [
                "Lista de tratamentos",
                "Tabela de preços",
                "Marcações",
                "Galeria de trabalhos"
            ],

            "Clínica": [
                "Especialidades",
                "Equipa médica",
                "Marcação de consultas",
                "Informações de atendimento"
            ],

            "Agência": [
                "Serviços criativos",
                "Portfólio de campanhas",
                "Processo de trabalho",
                "Pedido de orçamento"
            ],

            "Imobiliária": [
                "Lista de imóveis",
                "Detalhes das propriedades",
                "Pesquisa de imóveis",
                "Pedido de visita"
            ],

            "Ginásio": [
                "Modalidades",
                "Planos de inscrição",
                "Treinadores",
                "Horários"
            ],

            "Hotel": [
                "Quartos",
                "Tipos de alojamento",
                "Reservas",
                "Comodidades"
            ],

            "Oficina automóvel": [
                "Serviços de reparação",
                "Especialidades",
                "Pedido de assistência",
                "Marcação de serviços"
            ],

            "Transportes": [
                "Serviços de transporte",
                "Áreas de cobertura",
                "Pedido de cotação",
                "Informações de entrega"
            ],

            "Escola": [
                "Cursos",
                "Disciplinas",
                "Inscrições",
                "Informações académicas"
            ],

            "Fotografia": [
                "Galeria fotográfica",
                "Tipos de sessões",
                "Pacotes de fotografia",
                "Pedido de sessão"
            ],

            "Tecnologia": [
                "Soluções tecnológicas",
                "Serviços técnicos",
                "Projetos",
                "Pedido de demonstração"
            ],

            "Moda": [
                "Coleções",
                "Tendências",
                "Produtos em destaque",
                "Guia de tamanhos"
            ]
        };

        if (nicheFeatures[niche]) {
            nicheFeatures[niche].forEach(feature => {
                addFeature(true, feature);
            });
        }

        // ======================================
        // OBJETIVO DO WEBSITE
        // ======================================

        let objective = "Apresentar o negócio e atrair visitantes";

        if (type === "store") {
            objective = "Apresentar produtos e gerar encomendas";
        }
        else if (type === "restaurant") {
            objective = "Apresentar o menu e receber reservas";
        }
        else if (type === "portfolio") {
            objective = "Apresentar trabalhos e conquistar clientes";
        }
        else if (type === "blog") {
            objective = "Publicar conteúdos e conquistar leitores";
        }

        // ======================================
        // RESULTADO DA ANÁLISE
        // ======================================

        return {
            type: type,
            category: category,
            niche: niche,
            confidence: confidence,
            colors: colors,
            style: style,
            features: features,
            objective: objective,
            description: original
        };
    }

};

console.log("KG ENGINE: Smart Analyzer carregado!");
