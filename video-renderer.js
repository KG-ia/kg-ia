
/* =========================================
   KG IA — VIDEO RENDERER PRO
   Imagens + Zoom + Movimento + Transições
========================================= */

const KGVideoRenderer = {

    async render() {
        const button = document.getElementById("renderVideoBtn");

        const scenes = Array.from(
            document.querySelectorAll("#videoStoryboard .video-scene")
        );

        if (!scenes.length) {
            alert("Primeiro gera um roteiro de vídeo!");
            return;
        }

        if (!button) {
            alert("Botão de renderização não encontrado.");
            return;
        }

        if (!window.MediaRecorder ||
            !HTMLCanvasElement.prototype.captureStream) {
            alert("O teu navegador não suporta a criação de vídeos.");
            return;
        }

        button.disabled = true;
        button.textContent = "A carregar imagens...";

        let recorder;
        let stream;
        let timeoutId;

        try {
            // Recolher dados das cenas
            const sceneData = scenes.map((scene, index) => {
                const paragraphs = scene.querySelectorAll("p");
                const imageElement = scene.querySelector("img");

                return {
                    title: scene.querySelector("h3")?.textContent ||
                        `Cena ${index + 1}`,

                    visual: paragraphs[0]?.textContent ||
                        "Uma apresentação cinematográfica.",

                    screen: scene.querySelector(".video-screen-text")?.textContent ||
                        "KG IA",

                    imageURL: imageElement?.src || ""
                };
            }).filter(scene => scene.title);

            if (!sceneData.length) {
                throw new Error("Não existem cenas válidas.");
            }

            // Carregar imagens antes de começar a gravação
            async function loadImage(url) {
                if (!url) return null;

                return new Promise(resolve => {
                    const img = new Image();

                    img.crossOrigin = "anonymous";

                    img.onload = () => resolve(img);
                    img.onerror = () => resolve(null);

                    img.src = url;

                    setTimeout(() => resolve(null), 12000);
                });
            }

            button.textContent = "A preparar imagens...";

            for (let i = 0; i < sceneData.length; i++) {
                sceneData[i].image = await loadImage(
                    sceneData[i].imageURL
                );
            }

            const canvas = document.createElement("canvas");
            canvas.width = 720;
            canvas.height = 1280;

            const ctx = canvas.getContext("2d");

            if (!ctx) {
                throw new Error("Não foi possível criar o canvas.");
            }

            const durationPerScene = 4000;
            const totalDuration = sceneData.length * durationPerScene;

            function drawCover(img, zoom, panX, panY) {
                if (!img) return;

                const canvasRatio = canvas.width / canvas.height;
                const imageRatio = img.width / img.height;

                let width;
                let height;

                if (imageRatio > canvasRatio) {
                    height = canvas.height;
                    width = height * imageRatio;
                } else {
                    width = canvas.width;
                    height = width / imageRatio;
                }

                width *= zoom;
                height *= zoom;

                const x = (canvas.width - width) / 2 + panX;
                const y = (canvas.height - height) / 2 + panY;

                ctx.drawImage(img, x, y, width, height);
            }

            function wrapText(text, maxWidth) {
                const words = String(text).split(/\s+/);
                const lines = [];
                let line = "";

                for (const word of words) {
                    const test = line ? line + " " + word : word;

                    if (ctx.measureText(test).width > maxWidth && line) {
                        lines.push(line);
                        line = word;
                    } else {
                        line = test;
                    }
                }

                if (line) lines.push(line);

                return lines;
            }

            function drawText(text, x, y, maxWidth, lineHeight) {
                const lines = wrapText(text, maxWidth);

                lines.forEach((line, index) => {
                    ctx.fillText(line, x, y + index * lineHeight);
                });

                return lines.length * lineHeight;
            }

            function drawFrame(time, startTime) {
                const elapsed = Math.max(0, time - startTime);

                const sceneIndex = Math.min(
                    Math.floor(elapsed / durationPerScene),
                    sceneData.length - 1
                );

                const scene = sceneData[sceneIndex];

                if (!scene) return;

                const sceneTime = elapsed % durationPerScene;
                const progress = sceneTime / durationPerScene;

                // Fundo
                ctx.fillStyle = "#09090d";
                ctx.fillRect(0, 0, 720, 1280);

                // Movimento cinematográfico
                const zoom = 1.05 + progress * 0.12;
                const panX = Math.sin(progress * Math.PI) * -22;
                const panY = progress * -18;

                // Imagem principal
                if (scene.image) {
                    ctx.save();
                    drawCover(scene.image, zoom, panX, panY);
                    ctx.restore();
                } else {
                    const gradient = ctx.createLinearGradient(
                        0, 0, 720, 1280
                    );

                    gradient.addColorStop(0, "#10182c");
                    gradient.addColorStop(1, "#24123d");

                    ctx.fillStyle = gradient;
                    ctx.fillRect(0, 0, 720, 1280);
                }

                // Transição para a próxima cena
                if (
                    progress > 0.82 &&
                    sceneData[sceneIndex + 1]?.image
                ) {
                    const nextScene = sceneData[sceneIndex + 1];
                    const fade = (progress - 0.82) / 0.18;

                    ctx.save();
                    ctx.globalAlpha = fade;

                    drawCover(
                        nextScene.image,
                        1.05,
                        0,
                        0
                    );

                    ctx.restore();
                }

                // Escurecer imagem para melhorar a leitura
                const overlay = ctx.createLinearGradient(
                    0, 0, 0, 1280
                );

                overlay.addColorStop(0, "rgba(0,0,0,0.35)");
                overlay.addColorStop(0.4, "rgba(0,0,0,0.08)");
                overlay.addColorStop(1, "rgba(0,0,0,0.88)");

                ctx.fillStyle = overlay;
                ctx.fillRect(0, 0, 720, 1280);

                // Cabeçalho
                ctx.textAlign = "center";
                ctx.fillStyle = "#c6a8ff";
                ctx.font = "bold 23px Arial";

                ctx.fillText(
                    `KG IA  •  ${String(sceneIndex + 1).padStart(2, "0")}`,
                    360,
                    105
                );

                // Título animado
                const title = scene.title.replace(/^Cena \d+ — /, "");
                const titleY = 790 + (1 - Math.min(progress * 4, 1)) * 35;

                ctx.globalAlpha = Math.min(progress * 4 + 0.2, 1);
                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 43px Arial";

                const titleHeight = drawText(
                    title,
                    360,
                    titleY,
                    620,
                    55
                );

                // Descrição
                ctx.globalAlpha = 1;
                ctx.fillStyle = "#e8e8e8";
                ctx.font = "25px Arial";

                drawText(
                    scene.visual,
                    360,
                    titleY + titleHeight + 35,
                    590,
                    38
                );

                // Texto de destaque
                ctx.font = "bold 31px Arial";

                const screenLines = wrapText(scene.screen, 580);
                const boxHeight = Math.max(
                    105,
                    screenLines.length * 42 + 45
                );

                const boxY = 1060 - boxHeight / 2;

                ctx.fillStyle = "rgba(10,10,20,0.78)";
                ctx.strokeStyle = "#9b72ff";
                ctx.lineWidth = 2;

                ctx.beginPath();

                if (ctx.roundRect) {
                    ctx.roundRect(
                        45,
                        boxY,
                        630,
                        boxHeight,
                        20
                    );
                } else {
                    ctx.rect(45, boxY, 630, boxHeight);
                }

                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = "#ffffff";

                screenLines.forEach((line, index) => {
                    ctx.fillText(
                        line,
                        360,
                        boxY + boxHeight / 2 +
                        (index - (screenLines.length - 1) / 2) * 42 + 10
                    );
                });

                // Barra de progresso
                ctx.fillStyle = "rgba(255,255,255,0.3)";
                ctx.fillRect(45, 1190, 630, 7);

                ctx.fillStyle = "#a77cff";
                ctx.fillRect(
                    45,
                    1190,
                    630 * Math.min(elapsed / totalDuration, 1),
                    7
                );

                ctx.font = "18px Arial";
                ctx.fillStyle = "#ffffff";
                ctx.fillText("CRIADO COM KG IA", 360, 1240);
            }

            // Escolher formato compatível
            let mimeType = "video/webm";

            if (MediaRecorder.isTypeSupported("video/webm;codecs=vp9")) {
                mimeType = "video/webm;codecs=vp9";
            } else if (MediaRecorder.isTypeSupported("video/webm;codecs=vp8")) {
                mimeType = "video/webm;codecs=vp8";
            }

            stream = canvas.captureStream(30);

            recorder = new MediaRecorder(stream, {
                mimeType
            });

            const chunks = [];

            recorder.ondataavailable = event => {
                if (event.data && event.data.size > 0) {
                    chunks.push(event.data);
                }
            };

            const finished = new Promise((resolve, reject) => {
                recorder.onstop = resolve;
                recorder.onerror = () => reject(
                    new Error("Erro durante a gravação.")
                );
            });

            button.textContent = "A renderizar vídeo...";

            const startTime = performance.now();

            recorder.start();

            await new Promise((resolve, reject) => {
                function animate(time) {
                    try {
                        drawFrame(time, startTime);

                        if (time - startTime < totalDuration) {
                            requestAnimationFrame(animate);
                        } else {
                            resolve();
                        }
                    } catch (error) {
                        reject(error);
                    }
                }

                requestAnimationFrame(animate);

                timeoutId = setTimeout(() => {
                    reject(
                        new Error("A renderização demorou demasiado.")
                    );
                }, totalDuration + 20000);
            });

            clearTimeout(timeoutId);

            if (recorder.state === "recording") {
                recorder.stop();
            }

            await finished;

            const blob = new Blob(chunks, {
                type: mimeType
            });

            if (!blob.size) {
                throw new Error("O vídeo ficou vazio.");
            }

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "KG-IA-Video.webm";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 15000);

            button.textContent = "Vídeo criado! ✓";

        } catch (error) {
            console.error("Erro no renderizador:", error);

            if (recorder && recorder.state === "recording") {
                recorder.stop();
            }

            alert("Erro ao criar vídeo: " + error.message);

            button.textContent = "🎬 Tentar novamente";

        } finally {
            clearTimeout(timeoutId);

            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }

            button.disabled = false;
        }
    }
};

// Criar botão
const videoActions = document.querySelector(".video-actions");

if (videoActions && !document.getElementById("renderVideoBtn")) {
    const renderButton = document.createElement("button");

    renderButton.id = "renderVideoBtn";
    renderButton.textContent = "🎬 Renderizar vídeo";

    renderButton.addEventListener("click", () => {
        KGVideoRenderer.render();
    });

    videoActions.appendChild(renderButton);
}

console.log("KG IA: Video Renderer PRO carregado!");
