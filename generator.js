
// ======================================
// KG IA — SMART WEBSITE GENERATOR
// 5 estruturas diferentes + funcionalidades
// ======================================

const KGGenerator = {

    generate: function (analysis, design) {

        const colors = analysis.colors || {
            primary: "#8b5cf6",
            background: "#ffffff",
            text: "#222222"
        };

        const description = analysis.description || "Um website moderno e profissional.";

        const type = [
            "store", "business", "portfolio", "restaurant", "blog"
        ].includes(analysis.type) ? analysis.type : "business";

        // ======================================
        // UTILIDADES
        // ======================================

        const safe = (value) => String(value || "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);

        const primary = colors.primary || "#8b5cf6";
        const background = colors.background || "#ffffff";
        const text = colors.text || "#222222";

        const siteName = {
            store: "NOVA STORE",
            business: "NOVA BUSINESS",
            portfolio: "MEU PORTFÓLIO",
            restaurant: "SABOR & ARTE",
            blog: "THE JOURNAL"
        }[type];

        const intro = safe(description);

        // ======================================
        // ESTRUTURAS ESPECÍFICAS
        // ======================================

        let content = "";
        let cssExtra = "";
        let jsExtra = "";

        // ======================================
        // 1. LOJA ONLINE
        // ======================================

        if (type === "store") {

            const products = [
                { id: 1, name: "Essential Collection", price: 1500, category: "Coleção" },
                { id: 2, name: "Premium Edition", price: 2500, category: "Destaques" },
                { id: 3, name: "Urban Style", price: 3500, category: "Coleção" },
                { id: 4, name: "Exclusive Piece", price: 4500, category: "Destaques" },
                { id: 5, name: "Classic Design", price: 2000, category: "Coleção" },
                { id: 6, name: "Modern Choice", price: 3000, category: "Novidades" }
            ];

            content = `
            <section class="store-hero">
                <div class="store-copy">
                    <span class="eyebrow">NOVA COLEÇÃO</span>
                    <h1>Descobre o teu próximo favorito.</h1>
                    <p>${intro}</p>
                    <a href="#products" class="btn">Comprar agora ↗</a>
                </div>
                <div class="store-art">
                    <div class="art-circle">NEW<br>SEASON</div>
                </div>
            </section>

            <section class="section" id="products">
                <div class="section-heading">
                    <div>
                        <span class="eyebrow">A NOSSA SELEÇÃO</span>
                        <h2>Produtos em destaque</h2>
                    </div>
                    <span class="muted">Coleção 2026</span>
                </div>

                <div class="filters">
                    <button class="filter active" data-filter="Todos">Todos</button>
                    <button class="filter" data-filter="Coleção">Coleção</button>
                    <button class="filter" data-filter="Destaques">Destaques</button>
                    <button class="filter" data-filter="Novidades">Novidades</button>
                </div>

                <div class="product-grid">
                    ${products.map(p => `
                    <article class="product-card" data-category="${p.category}">
                        <div class="product-art">
                            <span>KG / ${p.id}</span>
                        </div>
                        <div class="product-info">
                            <small>${p.category}</small>
                            <h3>${p.name}</h3>
                            <strong>${p.price.toLocaleString("pt-MZ")} MT</strong>
                            <button class="add-cart" data-id="${p.id}">Adicionar ao carrinho +</button>
                        </div>
                    </article>`).join("")}
                </div>
            </section>

            <section class="cart-area section" id="cart">
                <span class="eyebrow">A TUA SELEÇÃO</span>
                <h2>O teu carrinho (<span id="cartCount">0</span>)</h2>
                <div id="cartItems">Ainda não adicionaste produtos.</div>
                <h3>Total: <span id="cartTotal">0</span> MT</h3>
                <button id="checkoutButton" class="btn">Finalizar encomenda</button>
            </section>

            <section class="newsletter section">
                <span class="eyebrow">FICA A PAR</span>
                <h2>Novidades primeiro.</h2>
                <p>Recebe informações sobre novas coleções e produtos.</p>
                <form id="newsletterForm" class="inline-form">
                    <input type="email" placeholder="O teu email" required>
                    <button class="btn">Subscrever</button>
                </form>
            </section>
            `;

            cssExtra = `
            .store-hero {
                min-height:520px;display:grid;grid-template-columns:1fr 1fr;
                align-items:center;padding:75px 9%;gap:30px;
                background:linear-gradient(120deg,${primary}18,transparent);
            }
            .store-copy h1 {font-size:clamp(42px,6vw,76px);line-height:1.05;margin:20px 0;}
            .store-copy p {max-width:470px;color:var(--muted);margin-bottom:28px;}
            .store-art {height:350px;border-radius:30px;background:linear-gradient(145deg,${primary},${primary}66);display:grid;place-items:center;}
            .art-circle {width:210px;height:210px;border:1px solid white;border-radius:50%;display:grid;place-items:center;text-align:center;color:white;font-size:30px;font-weight:900;transform:rotate(-12deg);}
            .product-grid {display:grid;grid-template-columns:repeat(3,1fr);gap:22px;}
            .product-card {border:1px solid var(--border);border-radius:15px;overflow:hidden;background:var(--surface);}
            .product-art {height:210px;background:linear-gradient(140deg,${primary}30,${primary}08);display:grid;place-items:center;color:${primary};font-weight:900;font-size:25px;}
            .product-info {padding:20px;display:grid;gap:10px;}
            .product-info small {color:var(--muted);}
            .product-info strong {font-size:19px;}
            .product-info button {width:100%;}
            .filters {display:flex;gap:10px;flex-wrap:wrap;margin:25px 0;}
            .filter {background:var(--surface);color:var(--text);border:1px solid var(--border);}
            .filter.active {background:${primary};color:white;}
            .cart-area {background:${primary}12;border-radius:20px;}
            .cart-line {display:flex;justify-content:space-between;gap:15px;padding:14px;border-bottom:1px solid var(--border);}
            .inline-form {display:flex;gap:10px;max-width:500px;margin:25px auto;}
            `;

            jsExtra = `
            const products = ${JSON.stringify(products)};
            let cart = [];

            const cartItems = document.getElementById("cartItems");

            function renderCart() {
                cartItems.innerHTML = "";
                let total = 0;
                let count = 0;

                if (!cart.length) {
                    cartItems.textContent = "Ainda não adicionaste produtos.";
                }

                cart.forEach(item => {
                    total += item.price * item.quantity;
                    count += item.quantity;

                    const line = document.createElement("div");
                    line.className = "cart-line";

                    const name = document.createElement("span");
                    name.textContent = item.name + " × " + item.quantity;

                    const price = document.createElement("strong");
                    price.textContent = (item.price * item.quantity).toLocaleString("pt-MZ") + " MT";

                    const remove = document.createElement("button");
                    remove.textContent = "Remover";
                    remove.addEventListener("click", () => {
                        cart = cart.filter(p => p.id !== item.id);
                        renderCart();
                    });

                    line.append(name, price, remove);
                    cartItems.appendChild(line);
                });

                document.getElementById("cartCount").textContent = count;
                document.getElementById("cartTotal").textContent = total.toLocaleString("pt-MZ");
            }

            document.querySelectorAll(".add-cart").forEach(button => {
                button.addEventListener("click", () => {
                    const product = products.find(p => p.id === Number(button.dataset.id));
                    const existing = cart.find(p => p.id === product.id);

                    if (existing) existing.quantity++;
                    else cart.push({ ...product, quantity: 1 });

                    renderCart();
                });
            });

            document.querySelectorAll(".filter").forEach(button => {
                button.addEventListener("click", () => {
                    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
                    button.classList.add("active");

                    document.querySelectorAll(".product-card").forEach(card => {
                        card.style.display =
                            button.dataset.filter === "Todos" ||
                            card.dataset.category === button.dataset.filter
                            ? "" : "none";
                    });
                });
            });

            document.getElementById("checkoutButton").addEventListener("click", () => {
                if (!cart.length) {
                    alert("Adiciona produtos ao carrinho primeiro.");
                    return;
                }
                alert("Carrinho preparado! Para receber pagamentos reais, é necessário configurar um sistema de pagamentos.");
            });

            document.getElementById("newsletterForm").addEventListener("submit", event => {
                event.preventDefault();
                alert("Demonstração: a subscrição ainda não está ligada a uma base de dados.");
                event.target.reset();
            });

            renderCart();
            `;
        }

        // ======================================
        // 2. RESTAURANTE
        // ======================================

        if (type === "restaurant") {

            const dishes = [
                { name: "Prato da Casa", category: "Pratos principais", price: 850 },
                { name: "Especial do Chef", category: "Pratos principais", price: 1200 },
                { name: "Entrada Especial", category: "Entradas", price: 450 },
                { name: "Salada Fresca", category: "Entradas", price: 550 },
                { name: "Sobremesa da Casa", category: "Sobremesas", price: 350 },
                { name: "Doce Especial", category: "Sobremesas", price: 400 }
            ];

            content = `
            <section class="restaurant-hero">
                <div>
                    <span class="eyebrow">UMA EXPERIÊNCIA DE SABOR</span>
                    <h1>Mais do que uma refeição. Uma experiência.</h1>
                    <p>${intro}</p>
                    <a href="#menu" class="btn">Ver menu</a>
                    <a href="#reservation" class="btn btn-outline">Reservar mesa</a>
                </div>
                <div class="food-art"><span>GOOD<br>FOOD<br>GOOD MOOD.</span></div>
            </section>

            <section class="section" id="menu">
                <span class="eyebrow">FEITO COM PAIXÃO</span>
                <h2>O nosso menu</h2>
                <div class="dish-grid">
                    ${dishes.map(d => `
                    <article class="dish-card">
                        <div class="dish-image">✦</div>
                        <div>
                            <small>${d.category}</small>
                            <h3>${d.name}</h3>
                            <strong>${d.price.toLocaleString("pt-MZ")} MT</strong>
                        </div>
                    </article>`).join("")}
                </div>
            </section>

            <section class="reservation section" id="reservation">
                <span class="eyebrow">A TUA MESA ESTÁ À ESPERA</span>
                <h2>Faz uma reserva</h2>
                <p>Preenche os dados para solicitar a tua reserva.</p>
                <form id="reservationForm">
                    <input required placeholder="Nome completo">
                    <input required type="tel" placeholder="Telefone">
                    <input required type="date" id="reservationDate">
                    <select required>
                        <option value="">Número de pessoas</option>
                        <option>1 pessoa</option>
                        <option>2 pessoas</option>
                        <option>3 pessoas</option>
                        <option>4 pessoas</option>
                        <option>5 ou mais pessoas</option>
                    </select>
                    <textarea placeholder="Pedido especial (opcional)"></textarea>
                    <button type="submit" class="btn">Solicitar reserva</button>
                </form>
                <p id="reservationMessage" class="form-message"></p>
            </section>

            <section class="section about">
                <span class="eyebrow">A NOSSA HISTÓRIA</span>
                <h2>Onde cada detalhe importa.</h2>
                <p>${intro}</p>
            </section>
            `;

            cssExtra = `
            .restaurant-hero {min-height:540px;padding:80px 9%;display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;background:${primary}12;}
            .restaurant-hero h1 {font-family:Georgia,serif;font-size:clamp(40px,6vw,72px);line-height:1.1;margin:20px 0;}
            .restaurant-hero p {color:var(--muted);margin-bottom:25px;max-width:500px;}
            .food-art {height:370px;border-radius:48% 48% 20px 20px;background:linear-gradient(145deg,${primary},${primary}66);display:grid;place-items:center;color:white;text-align:center;font-size:35px;font-weight:900;letter-spacing:4px;}
            .dish-grid {display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:35px;text-align:left;}
            .dish-card {display:flex;gap:18px;align-items:center;padding:15px;border:1px solid var(--border);border-radius:14px;}
            .dish-image {width:90px;height:90px;flex-shrink:0;border-radius:12px;background:${primary}20;display:grid;place-items:center;color:${primary};font-size:30px;}
            .dish-card small {color:var(--muted);}
            .dish-card h3 {margin:5px 0;}
            .dish-card strong {color:${primary};}
            .reservation {background:${primary}12;border-radius:20px;}
            .reservation form {max-width:500px;margin:25px auto;}
            .form-message {margin-top:15px;color:${primary};}
            `;

            jsExtra = `
            const dateInput = document.getElementById("reservationDate");

            if (dateInput) {
                dateInput.min = new Date().toISOString().split("T")[0];
            }

            document.getElementById("reservationForm").addEventListener("submit", event => {
                event.preventDefault();

                document.getElementById("reservationMessage").textContent =
                    "Pedido de reserva preparado! Esta demonstração ainda não envia a reserva ao restaurante.";

                event.target.reset();
            });
            `;
        }

        // ======================================
        // 3. PORTFÓLIO
        // ======================================

        if (type === "portfolio") {

            content = `
            <section class="portfolio-hero">
                <span class="eyebrow">PORTFÓLIO CRIATIVO</span>
                <h1>Transformo ideias em experiências digitais.</h1>
                <p>${intro}</p>
                <a href="#work" class="btn">Ver os meus trabalhos ↗</a>
            </section>

            <section class="section" id="about">
                <span class="eyebrow">SOBRE MIM</span>
                <h2>Olá, sou um criador apaixonado.</h2>
                <p>${intro}</p>
            </section>

            <section class="section" id="work">
                <span class="eyebrow">TRABALHOS SELECIONADOS</span>
                <h2>Projetos em destaque</h2>
                <div class="portfolio-grid">
                    <article class="work-card"><div class="work-art one">01</div><h3>Projeto Criativo</h3><p>Design & direção criativa</p></article>
                    <article class="work-card"><div class="work-art two">02</div><h3>Experiência Digital</h3><p>Web & desenvolvimento</p></article>
                    <article class="work-card"><div class="work-art three">03</div><h3>Identidade Visual</h3><p>Marca & comunicação</p></article>
                </div>
            </section>

            <section class="section skills">
                <span class="eyebrow">O QUE FAÇO</span>
                <h2>Competências</h2>
                <div class="skill-list">
                    <span>Design</span><span>Criatividade</span><span>Desenvolvimento</span><span>Estratégia</span>
                </div>
            </section>

            <section class="section contact-area" id="contact">
                <span class="eyebrow">VAMOS TRABALHAR JUNTOS?</span>
                <h2>Conta-me a tua ideia.</h2>
                <form id="contactForm">
                    <input required placeholder="O teu nome">
                    <input required type="email" placeholder="O teu email">
                    <textarea required placeholder="Fala-me do teu projeto"></textarea>
                    <button type="submit" class="btn">Enviar mensagem</button>
                </form>
                <p id="contactMessage" class="form-message"></p>
            </section>
            `;

            cssExtra = `
            .portfolio-hero {min-height:570px;padding:110px 10%;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;background:linear-gradient(120deg,${primary}20,transparent);}
            .portfolio-hero h1 {font-size:clamp(45px,8vw,95px);line-height:1.02;max-width:950px;margin:25px 0;}
            .portfolio-hero p {max-width:600px;color:var(--muted);margin-bottom:28px;}
            .portfolio-grid {display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:30px;text-align:left;}
            .work-card {border:1px solid var(--border);border-radius:14px;overflow:hidden;padding-bottom:18px;}
            .work-card h3,.work-card p {margin:12px 16px;}
            .work-card p {color:var(--muted);}
            .work-art {height:220px;display:grid;place-items:center;font-size:60px;font-weight:900;color:${primary};background:${primary}20;}
            .work-art.two {background:${primary}35;}
            .work-art.three {background:${primary}12;}
            .skill-list {display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:25px;}
            .skill-list span {padding:13px 22px;border:1px solid var(--border);border-radius:30px;}
            .contact-area {background:${primary}12;border-radius:20px;}
            .contact-area form {max-width:500px;margin:25px auto;}
            .form-message {margin-top:15px;color:${primary};}
            `;

            jsExtra = `
            document.getElementById("contactForm").addEventListener("submit", event => {
                event.preventDefault();
                document.getElementById("contactMessage").textContent =
                    "Mensagem preparada! Liga este formulário a um serviço de email para receber mensagens reais.";
                event.target.reset();
            });
            `;
        }

        // ======================================
        // 4. EMPRESA / SERVIÇOS
        // ======================================

        if (type === "business") {

            content = `
            <section class="business-hero">
                <span class="eyebrow">SOLUÇÕES PARA O TEU FUTURO</span>
                <h1>Fazemos o teu próximo passo acontecer.</h1>
                <p>${intro}</p>
                <a href="#services" class="btn">Conhecer serviços ↗</a>
                <a href="#contact" class="btn btn-outline">Falar connosco</a>
            </section>

            <section class="section">
                <span class="eyebrow">PORQUÊ ESCOLHER-NOS</span>
                <h2>O nosso compromisso</h2>
                <div class="benefits">
                    <article><b>01</b><h3>Qualidade</h3><p>Trabalhamos para entregar resultados de excelência.</p></article>
                    <article><b>02</b><h3>Confiança</h3><p>Valorizamos relações transparentes com os clientes.</p></article>
                    <article><b>03</b><h3>Inovação</h3><p>Procuramos soluções modernas para cada desafio.</p></article>
                </div>
            </section>

            <section class="section services" id="services">
                <span class="eyebrow">O QUE FAZEMOS</span>
                <h2>Os nossos serviços</h2>
                <div class="service-grid">
                    <article><span>✦</span><h3>Consultoria</h3><p>Orientação e soluções adaptadas às tuas necessidades.</p></article>
                    <article><span>◈</span><h3>Serviços profissionais</h3><p>Trabalho dedicado com foco na qualidade.</p></article>
                    <article><span>↗</span><h3>Acompanhamento</h3><p>Apoio durante cada etapa do processo.</p></article>
                </div>
            </section>

            <section class="section testimonials">
                <span class="eyebrow">A NOSSA FILOSOFIA</span>
                <h2>O cliente está no centro de tudo.</h2>
                <p>${intro}</p>
            </section>

            <section class="section contact-area" id="contact">
                <span class="eyebrow">VAMOS CONVERSAR</span>
                <h2>Solicita informações.</h2>
                <form id="contactForm">
                    <input required placeholder="Nome">
                    <input required type="email" placeholder="Email">
                    <input placeholder="Telefone">
                    <textarea required placeholder="Como podemos ajudar?"></textarea>
                    <button type="submit" class="btn">Enviar pedido</button>
                </form>
                <p id="contactMessage" class="form-message"></p>
            </section>
            `;

            cssExtra = `
            .business-hero {min-height:550px;padding:100px 9%;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;background:linear-gradient(120deg,${primary}22,transparent);}
            .business-hero h1 {font-size:clamp(42px,7vw,78px);line-height:1.05;max-width:850px;margin:22px 0;}
            .business-hero p {max-width:600px;color:var(--muted);margin-bottom:25px;}
            .benefits,.service-grid {display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:30px;}
            .benefits article,.service-grid article {padding:28px;border:1px solid var(--border);border-radius:15px;text-align:left;}
            .benefits b,.service-grid span {font-size:30px;color:${primary};}
            .benefits h3,.service-grid h3 {margin:15px 0 8px;}
            .benefits p,.service-grid p {color:var(--muted);}
            .services {background:${primary}10;border-radius:20px;}
            .testimonials {max-width:850px;margin:auto;}
            .testimonials p {font-size:19px;color:var(--muted);margin-top:20px;}
            .contact-area {background:${primary}12;border-radius:20px;}
            .contact-area form {max-width:500px;margin:25px auto;}
            .form-message {margin-top:15px;color:${primary};}
            `;

            jsExtra = `
            document.getElementById("contactForm").addEventListener("submit", event => {
                event.preventDefault();
                document.getElementById("contactMessage").textContent =
                    "Pedido preparado! Liga o formulário a um serviço de email ou base de dados para receber pedidos reais.";
                event.target.reset();
            });
            `;
        }

        // ======================================
        // 5. BLOG / REVISTA
        // ======================================

        if (type === "blog") {

            const articles = [
                { category: "Tendências", title: "As ideias que estão a transformar o mundo", date: "12 Dezembro 2026" },
                { category: "Inspiração", title: "Como encontrar novas perspetivas", date: "10 Dezembro 2026" },
                { category: "Lifestyle", title: "Pequenas mudanças, grandes resultados", date: "08 Dezembro 2026" },
                { category: "Opinião", title: "O futuro começa com boas ideias", date: "05 Dezembro 2026" }
            ];

            content = `
            <section class="blog-hero">
                <span class="eyebrow">IDEIAS • HISTÓRIAS • INSPIRAÇÃO</span>
                <h1>Um espaço para ideias que merecem ser lidas.</h1>
                <p>${intro}</p>
            </section>

            <section class="section" id="articles">
                <div class="section-heading">
                    <div><span class="eyebrow">LEITURAS RECENTES</span><h2>Últimos artigos</h2></div>
                    <input id="articleSearch" class="article-search" placeholder="Pesquisar artigos...">
                </div>

                <div class="article-grid">
                    ${articles.map((a, i) => `
                    <article class="article-card">
                        <div class="article-art art-${i + 1}">0${i + 1}</div>
                        <div class="article-info">
                            <small>${a.category} · ${a.date}</small>
                            <h3>${a.title}</h3>
                            <p>Descobre novas ideias, pontos de vista e informações neste artigo.</p>
                            <button type="button" class="read-article" data-title="${a.title}">Ler artigo ↗</button>
                        </div>
                    </article>`).join("")}
                </div>
                <p id="noArticles" style="display:none;">Nenhum artigo encontrado.</p>
            </section>

            <section class="section author">
                <span class="eyebrow">SOBRE O BLOG</span>
                <h2>Uma publicação com identidade.</h2>
                <p>${intro}</p>
            </section>

            <section class="section newsletter">
                <span class="eyebrow">JUNTA-TE À COMUNIDADE</span>
                <h2>Recebe novas leituras.</h2>
                <form id="newsletterForm" class="inline-form">
                    <input required type="email" placeholder="O teu email">
                    <button type="submit" class="btn">Subscrever</button>
                </form>
                <p id="newsletterMessage"></p>
            </section>
            `;

            cssExtra = `
            .blog-hero {padding:110px 9%;min-height:480px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;background:${primary}15;}
            .blog-hero h1 {font-family:Georgia,serif;font-size:clamp(42px,7vw,78px);line-height:1.1;max-width:900px;margin:22px 0;}
            .blog-hero p {max-width:600px;color:var(--muted);}
            .article-grid {display:grid;grid-template-columns:repeat(2,1fr);gap:25px;margin-top:30px;text-align:left;}
            .article-card {border:1px solid var(--border);border-radius:15px;overflow:hidden;}
            .article-art {height:180px;background:${primary}20;display:grid;place-items:center;font-size:55px;font-weight:900;color:${primary};}
            .art-2 {background:${primary}35;}
            .art-3 {background:${primary}12;}
            .art-4 {background:${primary}28;}
            .article-info {padding:22px;}
            .article-info small {color:var(--muted);}
            .article-info h3 {font-size:22px;margin:12px 0;}
            .article-info p {color:var(--muted);margin-bottom:15px;}
            .article-search {max-width:250px;}
            .author {background:${primary}10;border-radius:20px;}
            .author p {max-width:650px;margin:20px auto;color:var(--muted);}
            .inline-form {display:flex;gap:10px;max-width:500px;margin:25px auto;}
            `;

            jsExtra = `
            const search = document.getElementById("articleSearch");

            search.addEventListener("input", () => {
                const query = search.value.toLowerCase();
                let visible = 0;

                document.querySelectorAll(".article-card").forEach(card => {
                    const matches = card.textContent.toLowerCase().includes(query);
                    card.style.display = matches ? "" : "none";
                    if (matches) visible++;
                });

                document.getElementById("noArticles").style.display =
                    visible ? "none" : "block";
            });

            document.querySelectorAll(".read-article").forEach(button => {
                button.addEventListener("click", () => {
                    alert("Artigo de demonstração: " + button.dataset.title +
                    ". Adiciona o conteúdo completo para publicar este artigo.");
                });
            });

            document.getElementById("newsletterForm").addEventListener("submit", event => {
                event.preventDefault();
                document.getElementById("newsletterMessage").textContent =
                    "Subscrição de demonstração. Liga o formulário a uma base de dados para guardar emails.";
                event.target.reset();
            });
            `;
        }

        // ======================================
        // HTML PRINCIPAL
        // ======================================

        const html = `
<!DOCTYPE html>
<html lang="pt">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="${intro}">
<title>${safe(siteName)}</title>
</head>
<body>

<header class="header">
    <a href="#inicio" class="logo">${safe(siteName)}</a>

    <button type="button" class="mobile-menu" id="mobileMenu" aria-label="Abrir menu">☰</button>

    <nav id="navigation">
        <a href="#inicio">Início</a>
        ${type === "store" ? '<a href="#products">Produtos</a>' : ""}
        ${type === "restaurant" ? '<a href="#menu">Menu</a><a href="#reservation">Reservas</a>' : ""}
        ${type === "portfolio" ? '<a href="#work">Trabalhos</a><a href="#about">Sobre</a>' : ""}
        ${type === "business" ? '<a href="#services">Serviços</a>' : ""}
        ${type === "blog" ? '<a href="#articles">Artigos</a>' : ""}
        <a href="${type === "portfolio" || type === "business" ? "#contact" : type === "restaurant" ? "#reservation" : type === "blog" ? "#articles" : "#"}">${type === "store" ? "Explorar" : type === "restaurant" ? "Reservar" : type === "blog" ? "Ler" : "Contacto"}</a>
    </nav>
</header>

<main id="inicio">
${content}
</main>

<footer class="footer">
    <div>
        <h3>${safe(siteName)}</h3>
        <p>${intro}</p>
    </div>
    <div class="footer-bottom">
        <span>© 2026 ${safe(siteName)}. Todos os direitos reservados.</span>
        <span>Criado com KG IA</span>
    </div>
</footer>

</body>
</html>
        `;

        // ======================================
        // CSS BASE + CSS POR CATEGORIA
        // ======================================

        const css = `
:root {
    --primary: ${primary};
    --background: ${background};
    --text: ${text};
    --muted: ${text}99;
    --surface: ${background};
    --border: ${text}22;
}

* {box-sizing:border-box;margin:0;padding:0;}

html {scroll-behavior:smooth;}

body {
    font-family:Arial,Helvetica,sans-serif;
    background:var(--background);
    color:var(--text);
    line-height:1.6;
}

a {color:inherit;text-decoration:none;}

button,input,textarea,select {font:inherit;}

button,.btn {
    background:var(--primary);
    color:white;
    border:0;
    border-radius:8px;
    padding:13px 21px;
    cursor:pointer;
    display:inline-block;
    transition:transform .2s,opacity .2s;
}

button:hover,.btn:hover {opacity:.85;transform:translateY(-2px);}

.btn-outline {background:transparent;color:var(--text);border:1px solid var(--primary);margin-left:8px;}

.header {
    min-height:75px;
    padding:18px 7%;
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:20px;
    border-bottom:1px solid var(--border);
    position:relative;
    z-index:10;
    background:var(--background);
}

.logo {font-weight:900;letter-spacing:1.5px;font-size:19px;color:var(--primary);}

.header nav {display:flex;align-items:center;gap:27px;}

.header nav a {font-size:14px;font-weight:600;}

.header nav a:hover {color:var(--primary);}

.mobile-menu {display:none;}

.section {padding:85px 8%;text-align:center;}

.section h2 {font-size:clamp(30px,4vw,44px);margin:12px 0 20px;}

.section p {color:var(--muted);}

.eyebrow {font-size:11px;letter-spacing:3px;font-weight:800;color:var(--primary);}

.muted {color:var(--muted);}

.section-heading {display:flex;align-items:center;justify-content:space-between;gap:15px;text-align:left;flex-wrap:wrap;}

input,textarea,select {
    display:block;
    width:100%;
    padding:14px;
    margin:12px 0;
    border:1px solid var(--border);
    border-radius:8px;
    background:var(--background);
    color:var(--text);
    outline-color:var(--primary);
}

textarea {min-height:120px;resize:vertical;}

form {text-align:left;}

form button {margin-top:8px;}

.footer {padding:45px 8% 20px;background:${text}08;}

.footer h3 {margin-bottom:10px;}

.footer p {color:var(--muted);max-width:500px;}

.footer-bottom {margin-top:35px;padding-top:18px;border-top:1px solid var(--border);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--muted);}

${cssExtra}

/* RESPONSIVIDADE */

@media(max-width:800px) {
    .mobile-menu {display:block;}
    .header nav {
        display:none;
        position:absolute;
        top:75px;
        left:0;
        right:0;
        padding:20px;
        background:var(--background);
        border-bottom:1px solid var(--border);
        flex-direction:column;
        align-items:flex-start;
    }

    .header nav.open {display:flex;}

    .store-hero,.restaurant-hero {grid-template-columns:1fr;padding:60px 7%;}
    .store-art,.food-art {height:260px;}
    .product-grid {grid-template-columns:repeat(2,1fr);}
    .portfolio-grid,.benefits,.service-grid {grid-template-columns:1fr;}
    .dish-grid,.article-grid {grid-template-columns:1fr;}
}

@media(max-width:500px) {
    .product-grid {grid-template-columns:1fr;}
    .inline-form {flex-direction:column;}
    .section {padding:60px 6%;}
    .footer-bottom {flex-direction:column;}
    .btn-outline {margin:10px 0 0;}
}
        `;

        // ======================================
        // JAVASCRIPT BASE + ESPECÍFICO
        // ======================================

        const js = `
const mobileMenu = document.getElementById("mobileMenu");
const navigation = document.getElementById("navigation");

// Menu mobile
mobileMenu?.addEventListener("click", () => {
    navigation?.classList.toggle("open");
});

// Links internos: navegar apenas dentro do website
document.addEventListener("click", event => {

    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    const href = link.getAttribute("href");

    if (!href || href === "#") {
        event.preventDefault();
        return;
    }

    const target = document.querySelector(href);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    navigation?.classList.remove("open");
});

// Funcionalidades específicas de cada website
${jsExtra}
        `;

        return {
            html: html,
            css: css,
            js: js
        };
    }
};

console.log("KG IA: Smart Website Generator carregado!");
