
// ======================================
// KG IA — APP CONTROLLER
// Builder + Projects + ZIP + User Profile
// Manual Save System
// ======================================

const promptInput = document.getElementById("prompt");
const createBtn = document.getElementById("createBtn");
const resultArea = document.getElementById("resultArea");
const resultMessage = document.getElementById("resultMessage");
const websitePreview = document.getElementById("websitePreview");

const codeSection = document.getElementById("codeSection");
const generatedCode = document.getElementById("generatedCode");
const fileName = document.getElementById("fileName");
const copyCodeBtn = document.getElementById("copyCodeBtn");

const projectsBtn = document.getElementById("projectsBtn");
const newProjectBtn = document.getElementById("newProjectBtn");
const homeBtn = document.getElementById("homeBtn");
const websiteMenuBtn = document.getElementById("websiteMenuBtn");
const videoMenuBtn = document.getElementById("videoMenuBtn");
const settingsBtn = document.getElementById("settingsBtn");

const profileBtn = document.querySelector(".profile");

let projectFiles = {
    html: "",
    css: "",
    js: ""
};

let currentCodeType = "html";
let currentProjectId = null;
let currentUser = null;
let pendingProjectDescription = "";
let projectIsSaved = false;

// ======================================
// BOTÃO GUARDAR PROJETO
// ======================================

const saveProjectBtn = document.createElement("button");

saveProjectBtn.id = "saveProjectBtn";
saveProjectBtn.textContent = "💾 Guardar projeto";

saveProjectBtn.style.cssText = `
    display:none;
    padding:13px 22px;
    margin:15px 10px 15px 0;
    background:#8b5cf6;
    color:white;
    border:0;
    border-radius:9px;
    cursor:pointer;
    font-size:14px;
    font-weight:bold;
`;

if (resultMessage) {
    resultMessage.after(saveProjectBtn);
}

// ======================================
// ELEMENTOS DINÂMICOS
// ======================================

function createSection(id) {
    const section = document.createElement("section");

    section.id = id;
    section.style.display = "none";
    section.style.padding = "30px";
    section.style.maxWidth = "1100px";
    section.style.margin = "0 auto";
    section.style.width = "100%";
    section.style.minHeight = "70vh";
    section.style.flex = "1";

    return section;
}

// ======================================
// ÁREA MEUS PROJETOS
// ======================================

const projectsSection = createSection("projectsSection");

projectsSection.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap;margin-bottom:25px;">
        <div>
            <h1 style="font-size:30px;margin-bottom:8px;">Meus projetos</h1>
            <p style="color:#999;">Os teus websites guardados na KG IA.</p>
        </div>

        <button id="refreshProjectsBtn" style="padding:12px 18px;border:0;border-radius:9px;background:#8b5cf6;color:white;cursor:pointer;">
            ↻ Atualizar
        </button>
    </div>

    <div id="projectsMessage" style="color:#aaa;margin-bottom:20px;">
        A carregar projetos...
    </div>

    <div id="projectsList" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;"></div>
`;

const mainArea = document.querySelector(".main");
const topbar = document.querySelector(".topbar");

if (mainArea && topbar) {
    topbar.after(projectsSection);
}

const projectsMessage = document.getElementById("projectsMessage");
const projectsList = document.getElementById("projectsList");
const refreshProjectsBtn = document.getElementById("refreshProjectsBtn");

// ======================================
// ÁREA DEFINIÇÕES
// ======================================

const settingsSection = createSection("settingsSection");

settingsSection.innerHTML = `
    <div style="margin-bottom:30px;">
        <h1 style="font-size:30px;margin-bottom:8px;">Definições</h1>
        <p style="color:#999;">Gere a tua conta KG IA.</p>
    </div>

    <div style="background:#15151d;border:1px solid #30303d;border-radius:15px;padding:25px;max-width:650px;">

        <div style="display:flex;align-items:center;gap:16px;margin-bottom:25px;">
            <div id="settingsAvatar" style="width:65px;height:65px;border-radius:50%;background:#8b5cf6;display:flex;align-items:center;justify-content:center;color:white;font-size:24px;font-weight:bold;overflow:hidden;">K</div>

            <div>
                <h2 id="settingsEmail" style="font-size:18px;overflow-wrap:anywhere;">A carregar...</h2>
                <p style="color:#999;font-size:13px;margin-top:5px;">Conta KG IA</p>
            </div>
        </div>

        <div style="border-top:1px solid #30303d;padding-top:20px;">
            <h3 style="margin-bottom:8px;">Conta</h3>

            <p style="color:#999;font-size:14px;margin-bottom:20px;">
                A tua conta mantém os teus projetos privados.
            </p>

            <button id="settingsSwitchAccount" style="padding:12px 18px;border:0;border-radius:8px;background:#8b5cf6;color:white;cursor:pointer;margin-right:8px;margin-bottom:10px;">
                Trocar de conta
            </button>

            <button id="settingsLogout" style="padding:12px 18px;border:1px solid #555;border-radius:8px;background:#292933;color:#ff8888;cursor:pointer;margin-bottom:10px;">
                Terminar sessão
            </button>
        </div>
    </div>
`;

projectsSection.after(settingsSection);

const settingsEmail = document.getElementById("settingsEmail");
const settingsAvatar = document.getElementById("settingsAvatar");

// ======================================
// MENU DO PERFIL
// ======================================

const profileMenu = document.createElement("div");

profileMenu.id = "profileMenu";

profileMenu.style.cssText = `
    display:none;
    position:absolute;
    top:65px;
    right:20px;
    width:260px;
    background:#171720;
    border:1px solid #353542;
    border-radius:13px;
    padding:15px;
    z-index:9999;
    box-shadow:0 12px 35px rgba(0,0,0,.35);
`;

profileMenu.innerHTML = `
    <div style="padding:8px 5px 15px;border-bottom:1px solid #333;margin-bottom:10px;">
        <div id="profileMenuEmail" style="font-size:13px;color:#ddd;overflow-wrap:anywhere;">A carregar...</div>
    </div>

    <button id="profileSettingsBtn" style="display:block;width:100%;text-align:left;padding:12px;border:0;border-radius:8px;background:transparent;color:white;cursor:pointer;">
        ⚙ Definições da conta
    </button>

    <button id="profileSwitchBtn" style="display:block;width:100%;text-align:left;padding:12px;border:0;border-radius:8px;background:transparent;color:white;cursor:pointer;">
        ⇄ Trocar de conta
    </button>

    <button id="profileLogoutBtn" style="display:block;width:100%;text-align:left;padding:12px;border:0;border-radius:8px;background:transparent;color:#ff8888;cursor:pointer;">
        ↪ Terminar sessão
    </button>
`;

if (topbar) {
    topbar.style.position = "relative";
    topbar.appendChild(profileMenu);
}

const profileMenuEmail = document.getElementById("profileMenuEmail");
const profileSettingsBtn = document.getElementById("profileSettingsBtn");
const profileSwitchBtn = document.getElementById("profileSwitchBtn");
const profileLogoutBtn = document.getElementById("profileLogoutBtn");

if (profileBtn) {
    profileBtn.style.cursor = "pointer";
    profileBtn.title = "Conta";
}

// ======================================
// PERFIL DO UTILIZADOR
// ======================================

function getUserName(user) {
    return (
        user?.user_metadata?.full_name ||
        user?.user_metadata?.name ||
        user?.email ||
        "Utilizador"
    );
}

function getUserAvatar(user) {
    return (
        user?.user_metadata?.avatar_url ||
        user?.user_metadata?.picture ||
        null
    );
}

function getInitials(user) {
    const name = getUserName(user);
    return name.charAt(0).toUpperCase() || "K";
}

function setAvatar(element, user) {
    if (!element) return;

    const avatarUrl = getUserAvatar(user);

    element.innerHTML = "";
    element.textContent = getInitials(user);

    if (avatarUrl) {
        const img = document.createElement("img");

        img.src = avatarUrl;
        img.alt = "Foto de perfil";
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "cover";

        img.onerror = () => {
            element.innerHTML = "";
            element.textContent = getInitials(user);
        };

        element.appendChild(img);
    }
}

async function loadUserProfile() {
    try {
        const { data, error } = await supabaseClient.auth.getUser();

        if (error) throw error;

        currentUser = data.user;

        if (!currentUser) return;

        if (profileBtn) {
            setAvatar(profileBtn, currentUser);
            profileBtn.title = currentUser.email || "Conta";
        }

        if (settingsAvatar) {
            setAvatar(settingsAvatar, currentUser);
        }

        if (settingsEmail) {
            settingsEmail.textContent =
                currentUser.email || "Email não disponível";
        }

        if (profileMenuEmail) {
            profileMenuEmail.textContent =
                currentUser.email || "Conta KG IA";
        }

    } catch (error) {
        console.error("Erro ao carregar perfil:", error);
    }
}

loadUserProfile();

supabaseClient.auth.onAuthStateChange((event, session) => {
    if (session?.user) {
        currentUser = session.user;

        setTimeout(() => {
            loadUserProfile();
        }, 0);
    }
});

// ======================================
// TROCAR DE CONTA / TERMINAR SESSÃO
// ======================================

async function logoutAndSwitch() {
    const confirmed = confirm(
        "Queres terminar a sessão atual e voltar ao login?"
    );

    if (!confirmed) return;

    try {
        const { error } = await supabaseClient.auth.signOut();

        if (error) throw error;

        window.location.replace("auth.html");

    } catch (error) {
        console.error("Erro ao terminar sessão:", error);

        alert(
            "Não foi possível terminar a sessão: " + error.message
        );
    }
}

if (profileSwitchBtn) {
    profileSwitchBtn.addEventListener("click", logoutAndSwitch);
}

if (profileLogoutBtn) {
    profileLogoutBtn.addEventListener("click", logoutAndSwitch);
}

document.getElementById("settingsSwitchAccount")
    ?.addEventListener("click", logoutAndSwitch);

document.getElementById("settingsLogout")
    ?.addEventListener("click", logoutAndSwitch);

// ======================================
// ABRIR E FECHAR MENU DO PERFIL
// ======================================

if (profileBtn) {
    profileBtn.addEventListener("click", (event) => {
        event.stopPropagation();

        profileMenu.style.display =
            profileMenu.style.display === "block"
                ? "none"
                : "block";
    });
}

document.addEventListener("click", (event) => {
    if (
        profileMenu &&
        !profileMenu.contains(event.target) &&
        event.target !== profileBtn
    ) {
        profileMenu.style.display = "none";
    }
});

if (profileSettingsBtn) {
    profileSettingsBtn.addEventListener("click", () => {
        profileMenu.style.display = "none";
        showSettings();
    });
}

// ======================================
// NAVEGAÇÃO
// ======================================

function setActiveMenu(button) {
    document.querySelectorAll(".menu-item").forEach(item => {
        item.classList.remove("active");
    });

    if (button) button.classList.add("active");
}

function hideAllSections() {
    const hero = document.querySelector(".hero");

    if (hero) hero.style.display = "none";

    projectsSection.style.display = "none";
    settingsSection.style.display = "none";
}

function showHome() {
    hideAllSections();

    const hero = document.querySelector(".hero");

    if (hero) hero.style.display = "block";
}

async function showProjects() {
    hideAllSections();

    projectsSection.style.display = "block";

    setActiveMenu(projectsBtn);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    await loadProjects();
}

function showSettings() {
    hideAllSections();

    settingsSection.style.display = "block";

    setActiveMenu(settingsBtn);

    loadUserProfile();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

if (homeBtn) {
    homeBtn.addEventListener("click", () => {
        showHome();
        setActiveMenu(homeBtn);
    });
}

if (websiteMenuBtn) {
    websiteMenuBtn.addEventListener("click", () => {
        showHome();
        setActiveMenu(websiteMenuBtn);

        document.getElementById("websiteTab")?.click();

        promptInput.focus();
    });
}

if (videoMenuBtn) {
    videoMenuBtn.addEventListener("click", () => {
        showHome();
        setActiveMenu(videoMenuBtn);

        document.getElementById("videoTab")?.click();
    });
}

if (settingsBtn) {
    settingsBtn.addEventListener("click", showSettings);
}

if (newProjectBtn) {
    newProjectBtn.addEventListener("click", () => {
        showHome();

        setActiveMenu(homeBtn);

        currentProjectId = null;
        projectIsSaved = false;
        pendingProjectDescription = "";

        projectFiles = {
            html: "",
            css: "",
            js: ""
        };

        promptInput.value = "";

        resultArea.style.display = "none";
        codeSection.style.display = "none";

        saveProjectBtn.style.display = "none";
        saveProjectBtn.textContent = "💾 Guardar projeto";

        document.getElementById("websiteTab")?.click();

        promptInput.focus();
    });
}

if (projectsBtn) {
    projectsBtn.addEventListener("click", showProjects);
}

if (refreshProjectsBtn) {
    refreshProjectsBtn.addEventListener("click", loadProjects);
}

// ======================================
// SUGESTÕES DE PROMPTS
// ======================================

function setPrompt(text) {
    promptInput.value = text;
    promptInput.focus();
}

// ======================================
// MOSTRAR CÓDIGO
// ======================================

function showCode(type) {
    currentCodeType = type;

    const names = {
        html: "index.html",
        css: "style.css",
        js: "script.js"
    };

    fileName.textContent = names[type];

    generatedCode.textContent = projectFiles[type] || "";

    document.querySelectorAll(".code-tab").forEach(tab => {
        tab.classList.toggle(
            "active",
            tab.dataset.code === type
        );
    });

    copyCodeBtn.textContent = "Copiar código";
}

document.querySelectorAll(".code-tab").forEach(tab => {
    tab.addEventListener("click", function () {
        showCode(this.dataset.code);
    });
});

// ======================================
// COPIAR CÓDIGO
// ======================================

copyCodeBtn.addEventListener("click", async function () {
    const code = projectFiles[currentCodeType];

    if (!code) {
        alert("Ainda não existe código para copiar.");
        return;
    }

    try {
        await navigator.clipboard.writeText(code);

        copyCodeBtn.textContent = "Copiado! ✓";

    } catch (error) {
        alert("Não foi possível copiar. Copia manualmente.");
    }
});

// ======================================
// PRÉ-VISUALIZAÇÃO DO WEBSITE
// ======================================

function renderWebsitePreview() {
    websitePreview.innerHTML = "";

    const iframe = document.createElement("iframe");

    iframe.title = "Website gerado pela KG IA";
    iframe.style.width = "100%";
    iframe.style.height = "800px";
    iframe.style.border = "1px solid #8b5cf6";
    iframe.style.borderRadius = "12px";
    iframe.style.marginTop = "20px";

    // Mantém o website isolado da aplicação KG IA.
    iframe.setAttribute("sandbox", "allow-scripts");

    let previewHTML = projectFiles.html;

    // Se o HTML tiver HEAD, adiciona o CSS dentro dele.
    if (/<\/head>/i.test(previewHTML)) {

        previewHTML = previewHTML.replace(
            /<\/head>/i,
            `<style>${projectFiles.css}</style></head>`
        );

    } else {

        // Caso o HTML não tenha uma estrutura completa.
        previewHTML = `
            <!DOCTYPE html>
            <html lang="pt">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <style>${projectFiles.css}</style>
            </head>
            <body>
                ${previewHTML}
            </body>
            </html>
        `;
    }

    // Remove scripts existentes para evitar duplicação.
    previewHTML = previewHTML.replace(
        /<script\b[^>]*>[\s\S]*?<\/script>/gi,
        ""
    );

    // Adiciona o JavaScript gerado.
    const generatedScript = `
        <script>
            ${projectFiles.js.replace(/<\/script/gi, "<\\/script")}
        <\/script>
    `;

    if (/<\/body>/i.test(previewHTML)) {

        previewHTML = previewHTML.replace(
            /<\/body>/i,
            `${generatedScript}</body>`
        );

    } else {

        previewHTML += generatedScript;
    }

    iframe.srcdoc = previewHTML;

    websitePreview.appendChild(iframe);
}

// ======================================
// GUARDAR PROJETO NO SUPABASE
// ======================================

async function saveProject(description) {
    try {
        const { data: userData, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;

        const user = userData.user;

        if (!user) {
            resultMessage.textContent =
                "Inicia sessão para guardar o teu projeto.";

            return false;
        }

        const projectData = {
            user_id: user.id,

            name: description.length > 45
                ? description.substring(0, 45) + "..."
                : description,

            type: "website",
            description,
            html: projectFiles.html,
            css: projectFiles.css,
            js: projectFiles.js,

            updated_at: new Date().toISOString()
        };

        let result;

        if (currentProjectId) {

            result = await supabaseClient
                .from("projects")
                .update(projectData)
                .eq("id", currentProjectId)
                .eq("user_id", user.id)
                .select()
                .single();

        } else {

            result = await supabaseClient
                .from("projects")
                .insert(projectData)
                .select()
                .single();
        }

        if (result.error) throw result.error;

        if (!result.data) {
            throw new Error(
                "O Supabase não confirmou a gravação."
            );
        }

        currentProjectId = result.data.id;
        projectIsSaved = true;

        resultMessage.textContent =
            "Projeto guardado com sucesso! Já podes encontrá-lo em Meus projetos.";

        return true;

    } catch (error) {

        console.error("Erro ao guardar projeto:", error);

        resultMessage.textContent =
            "Não foi possível guardar o projeto: " + error.message;

        return false;
    }
}

// ======================================
// CLIQUE NO BOTÃO GUARDAR
// ======================================

saveProjectBtn.addEventListener("click", async function () {

    if (!pendingProjectDescription || !projectFiles.html) {
        alert("Primeiro cria um website.");
        return;
    }

    if (projectIsSaved) {
        resultMessage.textContent =
            "Este projeto já está guardado.";

        return;
    }

    saveProjectBtn.disabled = true;
    saveProjectBtn.textContent = "A guardar...";

    const success = await saveProject(
        pendingProjectDescription
    );

    if (success) {

        saveProjectBtn.textContent = "Guardado ✓";
        saveProjectBtn.style.background = "#16a34a";

    } else {

        saveProjectBtn.textContent = "💾 Tentar novamente";
        saveProjectBtn.disabled = false;
        saveProjectBtn.style.background = "#8b5cf6";
    }
});

// ======================================
// CARREGAR PROJETOS DO UTILIZADOR
// ======================================

async function loadProjects() {
    projectsMessage.textContent =
        "A carregar os teus projetos...";

    projectsList.innerHTML = "";

    try {
        const { data: userData, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;

        const user = userData.user;

        if (!user) {
            projectsMessage.textContent =
                "Inicia sessão para consultar os teus projetos.";

            return;
        }

        const { data: projects, error } = await supabaseClient
            .from("projects")
            .select("*")
            .eq("user_id", user.id)
            .order("updated_at", { ascending: false });

        if (error) throw error;

        if (!projects || projects.length === 0) {
            projectsMessage.textContent =
                "Ainda não tens projetos guardados. Cria o teu primeiro website!";

            return;
        }

        projectsMessage.textContent =
            projects.length + " projeto(s) encontrado(s).";

        projects.forEach(project => {

            const card = document.createElement("div");

            card.style.cssText =
                "background:#15151d;border:1px solid #30303d;border-radius:14px;padding:20px;";

            const title = document.createElement("h3");

            title.textContent = project.name;

            title.style.cssText =
                "margin-bottom:10px;overflow-wrap:anywhere;";

            const type = document.createElement("p");

            type.textContent = "✦ Website";

            type.style.cssText =
                "color:#a78bfa;font-size:13px;margin-bottom:10px;";

            const date = document.createElement("p");

            date.textContent =
                "Atualizado: " +
                new Date(
                    project.updated_at || project.created_at
                ).toLocaleDateString("pt-MZ");

            date.style.cssText =
                "color:#999;font-size:12px;margin-bottom:18px;";

            const actions = document.createElement("div");

            actions.style.cssText =
                "display:flex;gap:8px;flex-wrap:wrap;";

            const openButton = document.createElement("button");

            openButton.textContent = "Abrir";

            openButton.style.cssText =
                "padding:10px 16px;background:#8b5cf6;color:white;border:0;border-radius:8px;cursor:pointer;";

            openButton.addEventListener("click", () => {
                openProject(project);
            });

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Eliminar";

            deleteButton.style.cssText =
                "padding:10px 16px;background:#292933;color:#ff7777;border:1px solid #444;border-radius:8px;cursor:pointer;";

            deleteButton.addEventListener("click", () => {
                deleteProject(project.id);
            });

            actions.appendChild(openButton);
            actions.appendChild(deleteButton);

            card.appendChild(title);
            card.appendChild(type);
            card.appendChild(date);
            card.appendChild(actions);

            projectsList.appendChild(card);
        });

    } catch (error) {

        console.error("Erro ao carregar projetos:", error);

        projectsMessage.textContent =
            "Erro ao carregar projetos: " + error.message;
    }
}

// ======================================
// ABRIR PROJETO
// ======================================

function openProject(project) {

    if (!project.html || !project.css || !project.js) {
        alert(
            "Este projeto não contém todos os ficheiros necessários."
        );

        return;
    }

    currentProjectId = project.id;
    projectIsSaved = true;

    pendingProjectDescription =
        project.description || project.name;

    projectFiles = {
        html: project.html,
        css: project.css,
        js: project.js
    };

    showHome();

    setActiveMenu(websiteMenuBtn);

    document.getElementById("websiteTab")?.click();

    promptInput.value =
        project.description || project.name;

    resultArea.style.display = "block";
    codeSection.style.display = "block";

    resultMessage.textContent =
        "Projeto aberto com sucesso!";

    saveProjectBtn.style.display = "inline-block";
    saveProjectBtn.textContent = "Guardado ✓";
    saveProjectBtn.disabled = true;
    saveProjectBtn.style.background = "#16a34a";

    renderWebsitePreview();

    showCode("html");

    resultArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ======================================
// ELIMINAR PROJETO
// ======================================

async function deleteProject(projectId) {

    const confirmed = confirm(
        "Tens a certeza de que queres eliminar este projeto?"
    );

    if (!confirmed) return;

    try {
        const { data: userData, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) throw userError;

        if (!userData.user) {
            throw new Error(
                "Não existe uma sessão ativa."
            );
        }

        const { error } = await supabaseClient
            .from("projects")
            .delete()
            .eq("id", projectId)
            .eq("user_id", userData.user.id);

        if (error) throw error;

        if (currentProjectId === projectId) {

            currentProjectId = null;
            projectIsSaved = false;
        }

        alert("Projeto eliminado com sucesso!");

        await loadProjects();

    } catch (error) {

        console.error("Erro ao eliminar projeto:", error);

        alert(
            "Não foi possível eliminar: " + error.message
        );
    }
}

// ======================================
// DESCARREGAR ZIP
// ======================================

const downloadZipBtn = document.createElement("button");

downloadZipBtn.id = "downloadZipBtn";
downloadZipBtn.textContent = "⬇ Descarregar ZIP";

downloadZipBtn.style.cssText =
    "padding:12px 18px;margin-top:15px;background:#8b5cf6;color:white;border:0;border-radius:8px;cursor:pointer;font-weight:bold;font-size:14px;";

codeSection.appendChild(downloadZipBtn);

downloadZipBtn.addEventListener("click", async function () {

    if (
        !projectFiles.html ||
        !projectFiles.css ||
        !projectFiles.js
    ) {
        alert("Primeiro cria um website.");
        return;
    }

    if (typeof JSZip === "undefined") {
        alert(
            "A biblioteca ZIP não foi carregada. Verifica a internet e atualiza."
        );

        return;
    }

    try {
        downloadZipBtn.disabled = true;
        downloadZipBtn.textContent = "A preparar ZIP...";

        const zip = new JSZip();

        let htmlExport = projectFiles.html;

        if (!/href=["']style\.css["']/i.test(htmlExport)) {

            htmlExport = htmlExport.replace(
                /<\/head>/i,
                '    <link rel="stylesheet" href="style.css">\n</head>'
            );
        }

        if (!/src=["']script\.js["']/i.test(htmlExport)) {

            htmlExport = htmlExport.replace(
                /<\/body>/i,
                '    <script src="script.js"><\/script>\n</body>'
            );
        }

        zip.file("index.html", htmlExport);
        zip.file("style.css", projectFiles.css);
        zip.file("script.js", projectFiles.js);

        const content = await zip.generateAsync({
            type: "blob"
        });

        const url = URL.createObjectURL(content);

        const link = document.createElement("a");

        link.href = url;
        link.download = "KG-IA-Website.zip";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);

        downloadZipBtn.textContent =
            "ZIP descarregado! ✓";

    } catch (error) {

        console.error("Erro ao criar ZIP:", error);

        alert(
            "Não foi possível criar o ZIP. Tenta novamente."
        );

        downloadZipBtn.textContent =
            "⬇ Descarregar ZIP";

    } finally {

        downloadZipBtn.disabled = false;

        if (
            downloadZipBtn.textContent === "A preparar ZIP..."
        ) {
            downloadZipBtn.textContent =
                "⬇ Descarregar ZIP";
        }
    }
});

// ======================================
// CRIAR WEBSITE
// ======================================

createBtn.addEventListener("click", async function () {

    const descricao = promptInput.value.trim();

    if (!descricao) {
        alert("Escreve uma descrição primeiro!");
        return;
    }

    try {
        createBtn.disabled = true;
        createBtn.textContent = "A criar website...";

        const analysis = KGEngine.analyze(descricao);

        const design = KGDesign.create(analysis);

        const generated = KGGenerator.generate(
            analysis,
            design
        );

        projectFiles = {
            html: generated.html,
            css: generated.css,
            js: generated.js
        };

        currentProjectId = null;
        projectIsSaved = false;

        pendingProjectDescription = descricao;

        resultArea.style.display = "block";
        codeSection.style.display = "block";

        resultMessage.textContent =
            "Website criado! Analisa o resultado e guarda quando quiseres.";

        saveProjectBtn.style.display = "inline-block";
        saveProjectBtn.disabled = false;
        saveProjectBtn.textContent = "💾 Guardar projeto";
        saveProjectBtn.style.background = "#8b5cf6";

        renderWebsitePreview();

        showCode("html");

        resultArea.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        downloadZipBtn.textContent =
            "⬇ Descarregar ZIP";

    } catch (error) {

        console.error("Erro KG IA:", error);

        alert(
            "Ocorreu um erro ao criar o website: " + error.message
        );

    } finally {

        createBtn.disabled = false;

        createBtn.textContent =
            "Criar com KG IA ↗";
    }
});

console.log(
    "KG IA: Builder, Projetos, Perfil e Guardar Projeto carregados!"
);
