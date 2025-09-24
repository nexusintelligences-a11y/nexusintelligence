# Design System "Luxury Dark Premium" - Documentação Completa

## 📐 Visão Geral do Sistema

**Nome**: Luxury Dark Premium Design System  
**Tema**: Dark mode com acentos dourados e estética empresarial premium  
**Framework**: Tailwind CSS + Componentes customizados  
**Fontes**: Outfit (títulos) + Inter (corpo de texto)

---

## 🎨 Paleta de Cores Completa

### Cores Base (Dark Theme)
```css
:root {
  /* === BACKGROUNDS === */
  --background: hsl(0, 0%, 4%);              /* #0a0a0a - Fundo principal muito escuro */
  --card: hsl(0, 0%, 7%);                    /* #121212 - Cards e containers */
  --popover: hsl(0, 0%, 7%);                 /* #121212 - Popovers e dropdowns */
  --muted: hsl(0, 0%, 10%);                  /* #1a1a1a - Áreas desabilitadas */
  --secondary: hsl(0, 0%, 12%);              /* #1f1f1f - Elementos secundários */
  --input: hsl(0, 0%, 10%);                  /* #1a1a1a - Campos de input */

  /* === TEXTO === */
  --foreground: hsl(0, 0%, 98%);             /* #fafafa - Texto principal branco */
  --card-foreground: hsl(0, 0%, 98%);        /* #fafafa - Texto em cards */
  --popover-foreground: hsl(0, 0%, 98%);     /* #fafafa - Texto em popovers */
  --muted-foreground: hsl(0, 0%, 60%);       /* #999999 - Texto secundário/disabled */
  --secondary-foreground: hsl(0, 0%, 98%);   /* #fafafa - Texto em elementos secundários */

  /* === ACENTOS DOURADOS === */
  --primary: hsl(45, 100%, 85%);             /* #ffdf80 - Dourado principal */
  --primary-foreground: hsl(0, 0%, 4%);      /* #0a0a0a - Texto em botões primários */
  --accent: hsl(45, 100%, 85%);              /* #ffdf80 - Cor de destaque */
  --accent-foreground: hsl(0, 0%, 4%);       /* #0a0a0a - Texto em elementos de destaque */
  
  /* === ELEMENTOS INTERATIVOS === */
  --border: rgba(255, 255, 255, 0.08);       /* Bordas sutis */
  --ring: hsl(45, 100%, 85%);                /* #ffdf80 - Focus outline */
  --destructive: hsl(0, 80%, 65%);           /* #e57373 - Ações destrutivas */
  --destructive-foreground: hsl(0, 0%, 98%); /* #fafafa - Texto destrutivo */

  /* === GRÁFICOS === */
  --chart-1: hsl(45, 100%, 85%);             /* Dourado */
  --chart-2: hsl(0, 0%, 80%);                /* Cinza claro */
  --chart-3: hsl(0, 0%, 65%);                /* Cinza médio */
  --chart-4: hsl(0, 0%, 50%);                /* Cinza escuro */
  --chart-5: hsl(0, 0%, 35%);                /* Cinza muito escuro */

  /* === CONFIGURAÇÕES === */
  --radius: 12px;                            /* Border radius padrão */
  --font-sans: 'Outfit', 'Inter', sans-serif;
}
```

---

## 🔤 Sistema Tipográfico

### Fonts Utilizadas
```css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');
```

### Hierarquia Tipográfica
- **Outfit**: Títulos principais, headings, elementos de destaque
- **Inter**: Corpo de texto, parágrafos, labels, botões

### Classes de Texto Personalizadas

#### 1. Luxury Text (Gradiente Prateado)
```css
.luxury-text {
  background: linear-gradient(135deg, hsl(0, 0%, 98%) 0%, hsl(0, 0%, 80%) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```
**Uso**: Títulos principais, textos de destaque neutros

#### 2. Luxury Accent (Gradiente Dourado)
```css
.luxury-accent {
  background: linear-gradient(135deg, hsl(45, 100%, 85%) 0%, hsl(45, 80%, 75%) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```
**Uso**: Palavras-chave, CTAs em texto, elementos de alta prioridade

---

## 🎛️ Componentes Base Customizados

### 1. Luxury Gradient (Background Principal)
```css
.luxury-gradient {
  background: radial-gradient(ellipse at top, hsl(0, 0%, 6%) 0%, hsl(0, 0%, 4%) 100%);
}
```
**Uso**: Seções hero, backgrounds principais

### 2. Luxury Glass (Efeito Vidro)
```css
.luxury-glass {
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 
    0 0 0 1px rgba(255, 255, 255, 0.02),
    0 8px 32px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
```
**Uso**: Modals, badges especiais, elementos flutuantes

### 3. Luxury Card (Cards Premium)
```css
.luxury-card {
  background: hsl(0, 0%, 7%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 
    0 4px 24px rgba(0, 0, 0, 0.4),
    0 1px 0 rgba(255, 255, 255, 0.04);
  transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);
}

.luxury-card:hover {
  background: hsl(0, 0%, 8%);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 
    0 8px 40px rgba(0, 0, 0, 0.5),
    0 1px 0 rgba(255, 255, 255, 0.06);
  transform: translateY(-2px);
}
```
**Uso**: Cards de conteúdo, pricing plans, feature boxes

### 4. Luxury Input (Campos de Entrada)
```css
.luxury-input {
  background: hsl(0, 0%, 8%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: hsl(0, 0%, 98%);
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.luxury-input:focus {
  border-color: hsl(45, 100%, 85%);
  box-shadow: 0 0 0 3px rgba(255, 223, 128, 0.1);
  background: hsl(0, 0%, 9%);
}

.luxury-input::placeholder {
  color: hsl(0, 0%, 60%);
}
```
**Uso**: Formulários, search boxes, qualquer input

---

## ✨ Animações e Transições

### 1. Breathe Animation
```css
.animate-breathe {
  animation: breathe 4s ease-in-out infinite;
}

@keyframes breathe {
  0%, 100% { transform: scale(1) translateY(0px); opacity: 1; }
  50% { transform: scale(1.02) translateY(-5px); opacity: 0.95; }
}
```
**Uso**: Elementos especiais, badges, CTAs

### 2. Fade In Animation
```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```
**Uso**: Carregamento de conteúdo, aparição de modals

### 3. Minimal Shadow
```css
.minimal-shadow {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}
```
**Uso**: Botões, elementos interativos sutis

---

## 🏗️ Padrões de Layout

### Container Padrão
```jsx
<div className="max-w-6xl mx-auto px-8 relative">
  {/* Conteúdo */}
</div>
```

### Seção com Background Gradient
```jsx
<section className="luxury-gradient min-h-screen flex items-center justify-center relative">
  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/20"></div>
  <div className="max-w-6xl mx-auto px-8 relative z-10 text-center">
    {/* Conteúdo */}
  </div>
</section>
```

### Card Padrão
```jsx
<div className="luxury-card p-6 rounded-xl">
  {/* Conteúdo do card */}
</div>
```

---

## 🎯 Componentes UI Específicos

### Botão Primário (CTA)
```jsx
<Button 
  className="bg-accent text-accent-foreground hover:bg-accent/90 px-12 py-4 text-lg font-medium rounded-full minimal-shadow transition-all duration-500 hover:scale-105"
>
  Texto do Botão
</Button>
```

### Texto Hero
```jsx
<h1 className="text-5xl lg:text-7xl font-light tracking-tight mb-8">
  <span className="luxury-text">Palavra</span><br/>
  <span className="luxury-accent font-medium">Destaque</span><br/>
  <span className="luxury-text">Final</span>
</h1>
```

### Divisor Decorativo
```jsx
<div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-8"></div>
```

### Badge Glass
```jsx
<div className="luxury-glass inline-flex items-center px-6 py-3 rounded-full animate-breathe">
  <span className="text-sm font-light text-muted-foreground tracking-wide">
    Texto do Badge
  </span>
</div>
```

---

## 📏 Sistema de Espaçamento

### Espaçamentos Consistentes
- **Pequeno**: `p-4` (16px)
- **Médio**: `p-6` (24px) 
- **Grande**: `p-8` (32px)
- **Seções**: `py-16` ou `py-20` (64px-80px)

### Margens Verticais
- **Entre elementos**: `mb-6` ou `mb-8`
- **Entre seções**: `mb-16` ou `mb-20`
- **Hero spacing**: `mt-32` para afastar do header

---

## 🎨 Configuração Tailwind Completa

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)", 
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

---

## 🚀 Implementação Rápida

### 1. Instalar dependências
```bash
npm install tailwindcss tailwindcss-animate
```

### 2. Adicionar as fontes no HTML
```html
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### 3. Copiar todas as CSS custom classes no seu arquivo principal
```css
/* Copiar todo o conteúdo de :root, .dark e @layer components */
```

### 4. Usar os padrões de componentes nas suas páginas

---

## 💡 Princípios do Design

1. **Minimalismo Premium**: Menos é mais, mas com alta qualidade visual
2. **Contraste Alto**: Textos sempre legíveis no fundo escuro
3. **Acentos Dourados**: Usar com parcimônia para destacar o mais importante
4. **Transições Suaves**: Todas as interações são fluidas (300-500ms)
5. **Hierarquia Clara**: Títulos, subtítulos e texto de apoio bem definidos
6. **Espaçamento Generoso**: Respira bem, não fica apertado
7. **Consistência**: Mesmos padrões em todos os componentes

---

## ✅ Checklist de Implementação

- [ ] Instalar Tailwind CSS + plugins
- [ ] Adicionar Google Fonts (Outfit + Inter)
- [ ] Copiar todas as variáveis CSS (:root)
- [ ] Copiar todas as classes customizadas (@layer components)  
- [ ] Configurar tailwind.config.ts
- [ ] Testar componentes básicos (botão, card, input)
- [ ] Implementar animações (breathe, fadeIn)
- [ ] Verificar responsividade
- [ ] Aplicar em todos os componentes do dashboard

Este documento contém 100% do design system utilizado. Use como referência para manter a consistência visual em todo seu dashboard!