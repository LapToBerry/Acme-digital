/**
 * testeAutomatizado.js - Testes Selenium para ACME Digital
 * 
 * Para rodar:
 * 1) npm install selenium-webdriver
 * 2) node tests/testeAutomatizado.js
 */

const { Builder, By, until } = require("selenium-webdriver");
const fs = require("fs");
const path = require("path");

const TARGET_URL = "http://localhost/acme-digital/index.php";
const SCREENSHOT_DIR = path.join(__dirname, "..", "screenshots");
const TIMEOUT_MS = 5000;

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

function salvarScreenshot(base64, nomeArquivo) {
    const filePath = path.join(SCREENSHOT_DIR, nomeArquivo);
    fs.writeFileSync(filePath, base64, "base64");
    return filePath;
}

async function testarLogin(email, senha, descricao) {
    let driver = await new Builder().forBrowser("chrome").build();
    let status = "pass";
    let mensagem = "";

    try {
        console.log("\nTestando: " + descricao);
        await driver.get(TARGET_URL);

        await driver.wait(until.elementLocated(By.id("email")), TIMEOUT_MS);
        const emailField = await driver.findElement(By.id("email"));
        await emailField.clear();
        await emailField.sendKeys(email);

        await driver.wait(until.elementLocated(By.id("senha")), TIMEOUT_MS);
        const senhaField = await driver.findElement(By.id("senha"));
        await senhaField.clear();
        await senhaField.sendKeys(senha);

        await driver.wait(until.elementLocated(By.id("btn-login")), TIMEOUT_MS);
        await driver.findElement(By.id("btn-login")).click();

        await driver.sleep(1500);

        try {
            const swalHtml = await driver.findElement(By.css('.swal2-html-container'));
            if (swalHtml) {
                mensagem = await swalHtml.getText();
            }
        } catch {
            const currentUrl = await driver.getCurrentUrl();
            if (currentUrl.includes('dashboard.php')) {
                mensagem = "Login bem sucedido - Redirecionado para dashboard";
            } else {
                mensagem = "Mensagem de erro nao identificada";
            }
        }

        if (descricao.includes("correto") && !mensagem.includes("sucesso") && !mensagem.includes("bem sucedido")) {
            status = "fail";
        }

        console.log("Mensagem:", mensagem);

        const safeName = descricao.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_\-]/g, "");
        const screenshotName = "screenshot_" + safeName + ".png";
        const base64 = await driver.takeScreenshot();
        const savedPath = salvarScreenshot(base64, screenshotName);
        console.log("Screenshot salva: " + savedPath);

        return { descricao: descricao, status: status, mensagem: mensagem, screenshot: savedPath };

    } catch (err) {
        status = "fail";
        console.log("Erro: " + err.message);
        try {
            const safeName = descricao.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_\-]/g, "");
            const screenshotName = "erro_" + safeName + ".png";
            const base64 = await driver.takeScreenshot();
            const savedPath = salvarScreenshot(base64, screenshotName);
            return { descricao: descricao, status: status, mensagem: err.message, screenshot: savedPath };
        } catch {
            return { descricao: descricao, status: status, mensagem: err.message, screenshot: null };
        }
    } finally {
        await driver.quit();
    }
}

var testes = [
    { email: "admin@teste.com", senha: "123456", descricao: "Login correto" },
    { email: "admin@teste.com", senha: "senha_errada", descricao: "Senha incorreta" },
    { email: "", senha: "123456", descricao: "Campo email vazio" },
    { email: "admin@teste.com", senha: "", descricao: "Campo senha vazio" },
    { email: "<script>alert('XSS')</script>", senha: "123456", descricao: "Tentativa de XSS" },
    { email: "admin' OR '1'='1", senha: "qualquer", descricao: "Tentativa SQL Injection" }
];

(async function() {
    console.log("Iniciando testes automatizados...\n");
    var resultados = [];

    for (var i = 0; i < testes.length; i++) {
        var t = testes[i];
        var resultado = await testarLogin(t.email, t.senha, t.descricao);
        resultados.push(resultado);
    }

    console.log("\nRELATORIO FINAL");
    console.log("=".repeat(50));
    for (var j = 0; j < resultados.length; j++) {
        var r = resultados[j];
        var icon = r.status === "pass" ? "[OK]" : "[FALHA]";
        console.log(icon + " " + r.descricao + ": " + r.status.toUpperCase());
    }

    fs.writeFileSync("relatorio.json", JSON.stringify(resultados, null, 2));
    console.log("\nRelatorio salvo em relatorio.json");
})();