# Nomade — Site Interativo (GitHub Pages + QR Code)

Landing page **mobile-first** em HTML, CSS e JavaScript puros para abertura instantânea via QR Code no 4G, com simulador clicável de WhatsApp ao vivo, toggle *Antes vs. Depois*, calculadora interativa com sliders táteis e direcionamento direto para o WhatsApp comercial da **Nomade**.

- **URL oficial no GitHub Pages:** https://diego10293847.github.io/nomade/
- **WhatsApp comercial:** `(16) 99755-7576` (`https://wa.me/5516997557576`)

---

## Arquivos do Projeto

- `index.html` — estrutura semântica mobile-first dos 7 blocos
- `styles.css` — tema Dark Neon Azul/Ciano (`#07090F`, `#2563EB`, `#38BDF8`), glassmorphism e micro-animações 60fps
- `script.js` — objeto central `CONFIG`, simulador de WhatsApp, toggle Antes/Depois, calculadora e FAQ
- `gerar_qrcode.py` — gera `qrcode_nomade.png` (`1000×1000px`, `ERROR_CORRECT_H`) e `qrcode_nomade.svg` (vetorial para Canva)
- `qrcode_nomade.png` e `qrcode_nomade.svg` — QR Codes prontos apontando para `https://diego10293847.github.io/nomade/`

---

## Como Personalizar Rapidamente

No topo de `script.js`, edite o objeto `CONFIG`:

```js
const CONFIG = {
  BRAND_NAME: "Nomade",
  WHATSAPP_NUMBER: "5516997557576",
  GITHUB_URL: "https://diego10293847.github.io/nomade/",
  DEFAULT_WA_MSG: "Olá, Nomade! Escaneie o QR Code e quero ver uma demonstração do sistema de atendimento automático para minha empresa."
};
```

Para regenerar os QR Codes (caso mude a URL):

```powershell
pip install "qrcode[pil]"
python gerar_qrcode.py
```

---

## Como Publicar Grátis no GitHub Pages

### 1. Crie o repositório no GitHub
Acesse https://github.com/new e crie um repositório público chamado **`nomade`** na conta **`diego10293847`** (sem marcar README nem .gitignore, pois os arquivos já estão prontos aqui).

### 2. Suba os arquivos com Git (no PowerShell dentro de `site-nomad/`)

```powershell
cd C:\Users\diego\.gemini\antigravity\scratch\site-nomad
git init
git add index.html styles.css script.js gerar_qrcode.py qrcode_nomade.png qrcode_nomade.svg README.md
git commit -m "feat: site interativo Nomade + QR Code"
git branch -M main
git remote add origin https://github.com/diego10293847/nomade.git
git push -u origin main
```

### 3. Ative o GitHub Pages (3 cliques)
1. Abra `https://github.com/diego10293847/nomade`
2. Clique em **Settings** → **Pages** (menu lateral esquerdo)
3. Em **Build and deployment / Branch**, selecione **`main`** e a pasta **`/ (root)`**, depois clique em **Save**
4. Aguarde ~1 minuto e acesse: **https://diego10293847.github.io/nomade/**

*(O QR Code em `qrcode_nomade.png` e `qrcode_nomade.svg` já aponta diretamente para esse endereço.)*
