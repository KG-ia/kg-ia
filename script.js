
// ========================================
// KG IA — AUTENTICAÇÃO E PROTEÇÃO DE CONTAS
// ========================================

const SUPABASE_URL = "https://suvuqzvuecawlomoanzk.supabase.co";
const SUPABASE_KEY = "sb_publishable_YpeRkbRSrXw9gr1Q-H0mIQ_U4Wq-wId";

// ENDEREÇO OFICIAL DA KG IA
const APP_BASE_URL = "https://kg-ia.github.io/kg-ia/";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("KG IA: Supabase inicializado!");

// ========================================
// ELEMENTOS DA AUTENTICAÇÃO
// ========================================

const authForm = document.getElementById("authForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const authBtn = document.getElementById("authBtn");
const googleBtn = document.getElementById("googleBtn");
const toggleAuth = document.getElementById("toggleAuth");
const authMessage = document.getElementById("authMessage");

let modoLogin = false;

// ========================================
// PROTEGER O PAINEL PRINCIPAL
// ========================================

async function protegerPagina() {

    if (authForm) return;

    const app = document.querySelector(".app");

    if (app) {
        app.style.visibility = "hidden";
    }

    try {
        const { data, error } = await supabaseClient.auth.getSession();

        if (error) throw error;

        if (!data.session) {
            window.location.replace(APP_BASE_URL + "auth.html");
            return;
        }

        if (app) {
            app.style.visibility = "visible";
        }

        console.log("KG IA: Sessão autenticada.");

    } catch (error) {
        console.error("Erro ao verificar sessão:", error.message);
        window.location.replace(APP_BASE_URL + "auth.html");
    }
}

protegerPagina();

// ========================================
// ALTERNAR ENTRE LOGIN E REGISTO
// ========================================

if (toggleAuth && authBtn && authMessage) {

    toggleAuth.addEventListener("click", () => {

        modoLogin = !modoLogin;

        authBtn.textContent = modoLogin ? "Entrar" : "Criar conta";
        toggleAuth.textContent = modoLogin ? "Criar conta" : "Entrar";

        authMessage.textContent = "";
    });
}

// ========================================
// REGISTAR OU ENTRAR COM EMAIL
// ========================================

if (authForm) {

    authForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        authBtn.disabled = true;
        authBtn.textContent = "Aguarda...";
        authMessage.textContent = "";

        try {

            let resultado;

            if (modoLogin) {

                resultado = await supabaseClient.auth.signInWithPassword({
                    email,
                    password
                });

            } else {

                resultado = await supabaseClient.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: APP_BASE_URL + "index.html"
                    }
                });
            }

            if (resultado.error) throw resultado.error;

            if (modoLogin) {

                authMessage.textContent = "Login realizado com sucesso!";

                window.location.replace(APP_BASE_URL + "index.html");

            } else if (resultado.data.session) {

                authMessage.textContent = "Conta criada com sucesso!";

                window.location.replace(APP_BASE_URL + "index.html");

            } else {

                authMessage.textContent =
                    "Conta criada! Confirma o teu email para ativá-la.";
            }

        } catch (error) {

            authMessage.textContent = "Erro: " + error.message;

        } finally {

            authBtn.disabled = false;
            authBtn.textContent = modoLogin ? "Entrar" : "Criar conta";
        }
    });
}

// ========================================
// LOGIN COM GOOGLE
// ========================================

if (googleBtn) {

    googleBtn.addEventListener("click", async () => {

        googleBtn.disabled = true;
        googleBtn.textContent = "A ligar ao Google...";

        try {

            const { error } = await supabaseClient.auth.signInWithOAuth({

                provider: "google",

                options: {
                    redirectTo: APP_BASE_URL + "index.html"
                }

            });

            if (error) throw error;

        } catch (error) {

            if (authMessage) {
                authMessage.textContent = "Erro: " + error.message;
            }

            googleBtn.disabled = false;
            googleBtn.textContent = "Continuar com Google";
        }
    });
}

// ========================================
// ESTADO DA SESSÃO
// ========================================

supabaseClient.auth.onAuthStateChange((event, session) => {

    console.log(
        "KG IA: Estado da autenticação:",
        event,
        session ? "Sessão ativa" : "Sem sessão"
    );

});

console.log("KG IA: Sistema de autenticação carregado!");
