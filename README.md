# Buriti Rodas – Site Institucional

Site estático responsivo (HTML, CSS e JavaScript) para a Buriti Rodas – rodas, pneus e serviços automotivos.

## Publicar no GitHub Pages

1. **Crie um repositório no GitHub** (ex.: `BuritiRodas` ou `buriti-rodas`).

2. **Envie os arquivos** do projeto para o repositório:
   - `index.html`
   - `style.css`
   - `script.js`

3. **Ative o GitHub Pages:**
   - No repositório: **Settings** → **Pages**
   - Em **Source**, escolha **Deploy from a branch**
   - Em **Branch**, selecione `main` (ou `master`) e pasta **/ (root)**
   - Salve (**Save**)

4. O site ficará disponível em:  
   `https://[seu-usuario].github.io/[nome-do-repositorio]/`

**Importante:** Como o site usa apenas a raiz, a URL do GitHub Pages deve apontar para a **branch** e para a pasta **root** (não `docs`). Assim, `index.html` na raiz será servido como página inicial.

## Estrutura do projeto

```
BuritiRodas/
├── index.html   # Página principal
├── style.css    # Estilos (mobile-first, identidade visual)
├── script.js    # Menu mobile e rolagem suave
└── README.md    # Este arquivo
```

## Personalização

- **Telefone/WhatsApp:** edite os links em `index.html` na seção **Contato**.
- **Endereço:** substitua o texto placeholder `[Endereço da loja – atualizar conforme necessário]` pelo endereço real.
