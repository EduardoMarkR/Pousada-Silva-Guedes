# Pousada Silva Guedes

Site institucional da Pousada Silva Guedes, em São Thomé das Letras (MG). A reserva começa no site e é concluída pelo WhatsApp da pousada.

Site estático: HTML, CSS e JavaScript puros, sem etapa de build.

## Estrutura

```
index.html          Página única do site
assets/css/         Estilos
assets/js/main.js   Suítes, galeria, reserva e mensagem do WhatsApp
assets/fotos/       Fotos da pousada
assets/img/         Logo e favicon
vercel.json         Cabeçalhos de cache e segurança na Vercel
```

## Rodar localmente

```
npx http-server . -p 5173
```

Depois abra http://127.0.0.1:5173.

## Deploy na Vercel

1. Em vercel.com, clique em **Add New → Project** e importe este repositório.
2. Em **Framework Preset**, escolha **Other**.
3. Deixe **Build Command** e **Output Directory** em branco.
4. Clique em **Deploy**.

## Ajustes comuns

- **Número do WhatsApp:** constante `WHATSAPP` no início de `assets/js/main.js`.
- **Suítes:** lista `SUITES` em `assets/js/main.js`.
- **Galeria:** lista `FOTOS` em `assets/js/main.js`. Coloque as imagens em `assets/fotos/`.
- **Domínio próprio:** depois de configurar na Vercel, adicione em `index.html` a tag `<link rel="canonical" href="https://seu-dominio/">`.

---

Desenvolvido por Mark Solutions.
