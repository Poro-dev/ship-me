import type { Locale } from "./types";

const dictionary: Record<string, Record<Locale, string>> = {
  startGuide: {
    en: "Start Now",
    es: "Arrancar Ahora",
  },
  markComplete: {
    en: "Mark as Complete",
    es: "Marcar como Completado",
  },
  nextStep: {
    en: "Next Step",
    es: "Siguiente Paso",
  },
  prevStep: {
    en: "Previous Step",
    es: "Paso Anterior",
  },
  completed: {
    en: "Completed",
    es: "Completado",
  },
  verification: {
    en: "Verification",
    es: "Verificar",
  },
  tips: {
    en: "Tips",
    es: "Consejos",
  },
  copyCommand: {
    en: "Copy command",
    es: "Copiar comando",
  },
  copied: {
    en: "Copied!",
    es: "¡Copiado!",
  },
  allComplete: {
    en: "You're deployed!",
    es: "¡Tamo en vivo!",
  },
  allCompleteSubtitle: {
    en: "Congratulations! You've completed the ShipMe guide.",
    es: "¡Felicidades! Completaste la guía de ShipMe.",
  },
  allCompleteDescription: {
    en: "You now have everything set up to build and deploy projects with Claude Code. Go build something amazing!",
    es: "Ya tenés todo listo para armar y desplegar proyectos con Claude Code. ¡Andá y armá algo increíble!",
  },
  resetProgress: {
    en: "Reset Progress",
    es: "Reiniciar Progreso",
  },
  stepOf: {
    en: "Step {current} of {total}",
    es: "Paso {current} de {total}",
  },
  minutesEstimate: {
    en: "{minutes} min",
    es: "{minutes} min",
  },
  languageToggle: {
    en: "Language",
    es: "Idioma",
  },
  heroTitle: {
    en: "ShipMe",
    es: "ShipMe",
  },
  heroSubtitle: {
    en: "From 0 to Live 🚀 with Poris",
    es: "De 0 a 'tamo en vivo 🤙' con el Poris",
  },
  heroTagline: {
    en: "Step-by-step guide to deploy on Vercel. All tools are free.",
    es: "Guía paso a paso para subir tu proyecto a Vercel. Todas las herramientas son gratis.",
  },
  heroQ1: {
    en: "Everyone is talking about Claude Code and you don't know how to start?",
    es: "Todos hablan de Claude Code y no sabés por dónde arrancar?",
  },
  heroQ2: {
    en: "People say it's easy but you don't believe them?",
    es: "Te dicen que es fácil pero no les creés?",
  },
  heroQ3: {
    en: "Or you don't know where to start?",
    es: "O no sabés ni dónde empezar?",
  },
  heroAnswer: {
    en: "This is a guide on how to start, with a trick. An MCP — a small plugin that I built to make your life easier. Once this is set up it works like magic. You just ask and it provisions the solution, no technicalities at all.",
    es: "Esta es una guía de cómo arrancar, con un truco. Un MCP — un plugin chiquito que armé para hacerte la vida más fácil. Una vez que está configurado funciona como magia. Vos solo pedís y te arma la solución, nada de tecnicismos.",
  },
  heroCloser: {
    en: "You know how the house of your dreams looks like? Well, I have organised the handyman for you.",
    es: "¿Sabés cómo se ve la casa de tus sueños? Bueno, yo te organicé al albañil.",
  },
  stepsPreview: {
    en: "What you'll learn",
    es: "Lo que vas a aprender",
  },
  usefulLinks: {
    en: "Useful Links",
    es: "Enlaces Útiles",
  },
  estimatedTime: {
    en: "Estimated time",
    es: "Tiempo estimado",
  },
  backToHome: {
    en: "Back to Home",
    es: "Volver al Inicio",
  },
  analogyLabel: {
    en: "The Analogy",
    es: "La Analogía",
  },
  theConceptLink: {
    en: "Step 0: The Concept",
    es: "Paso 0: El Concepto",
  },
  whyIBuiltThis: {
    en: "Why I built this",
    es: "Por qué armé esto",
  },
  whyIBuiltThisBody: {
    en: "I'm not a developer and I hate DevOps — anything that is configuring and not creating. I hit against the wall millions of times and I saw my friends hitting this wall when beginning. I wanted to simplify the experience for them and make a 'ready to build setup' for the first experiences.",
    es: "No soy desarrollador y odio el DevOps — todo lo que es configurar y no crear. Me choqué contra la pared millones de veces y vi a mis amigos pegándose contra lo mismo cuando arrancaban. Quise simplificarles la experiencia y armar un 'setup listo para construir' para las primeras experiencias.",
  },
  systemOverviewTitle: {
    en: "Building Software, Explained Simply",
    es: "Construir Software, Explicado Simple",
  },
  systemOverviewSubtitle: {
    en: "We'll use a house-building analogy throughout this guide to explain each tool in plain language.",
    es: "Vamos a usar una analogía de construir una casa a lo largo de la guía para explicar cada herramienta en palabras simples.",
  },
  systemOverviewBody: {
    en: "Building an app is like building a house.|You need an architect (Claude Code) to design it, a land registry (GitHub) to file the plans, a lot in a neighborhood (cloud provider, in this case Vercel) to place it, a construction crew (ShipMe MCP) to do the heavy lifting, and building specs (CLAUDE.md) to keep everyone on the same page.|With this setup, you won't need to be a builder. You describe what you want, the system assembles it and delivers it connected to the grid — ready to live in.",
    es: "Armar una app es como construir una casa.|Necesitás un arquitecto (Claude Code) que la diseñe, un registro de planos (GitHub) para archivar todo, un terreno en un barrio (cloud provider, en este caso Vercel) donde ponerla, una cuadrilla de construcción (ShipMe MCP) que haga el laburo pesado, y las especificaciones (CLAUDE.md) para que todos estén en la misma página.|Con este setup, no vas a necesitar albañiles. Vos describís lo que querés, el sistema lo arma y te lo entrega conectado a la red, listo para vivir.",
  },
  cheatSheetTitle: {
    en: "Daily Cheat Sheet",
    es: "Guía Rápida del Día a Día",
  },
  cheatSheetSubtitle: {
    en: "Your setup is done. Here's what you need from now on.",
    es: "Tu setup está listo. Esto es lo que necesitás de ahora en más.",
  },
  cheatSheetNewProject: {
    en: "Start a new project",
    es: "Arrancar un proyecto nuevo",
  },
  cheatSheetWorkOnProject: {
    en: "Work on an existing project",
    es: "Trabajar en un proyecto existente",
  },
  cheatSheetDeploy: {
    en: "Deploy your changes",
    es: "Subir tus cambios",
  },
  cheatSheetSecrets: {
    en: "Add an API key or secret",
    es: "Agregar una API key o secreto",
  },
  cheatSheetStatus: {
    en: "Check deployment status",
    es: "Ver el estado del deploy",
  },
  heroProblem: {
    en: "Getting started with Claude Code is hard.",
    es: "Arrancar en Claude Code es difícil.",
  },
  heroProblemSub: {
    en: "So I built an easier way to do it.",
    es: "Por eso, armé una manera más fácil de hacerlo.",
  },
  heroWhatsHere: {
    en: "What's here?",
    es: "¿Qué hay acá?",
  },
  heroBox1Title: {
    en: "Step-by-step guide",
    es: "Guía paso a paso",
  },
  heroBox1Desc: {
    en: "To install everything you need, from scratch, with no prior knowledge.",
    es: "Para instalar todo lo necesario, desde cero, sin conocimiento previo.",
  },
  heroBox2Title: {
    en: "Pre-set configuration",
    es: "Configuración predeterminada",
  },
  heroBox2Desc: {
    en: "A simple setup with the tools already assigned: Vercel, GitHub, Claude Code.",
    es: "Un setup simple, con los elementos ya asignados: Vercel, GitHub, Claude Code.",
  },
  heroBox3Title: {
    en: "ShipMe MCP (plugin)",
    es: "ShipMe MCP (plug-in)",
  },
  heroBox3Desc: {
    en: "A plugin that takes the heaviest part of development off your hands.",
    es: "Un plug-in que te va a ayudar a sacarte la parte más pesada de desarrollar.",
  },
};

export function t(key: string, locale: Locale): string {
  return dictionary[key]?.[locale] ?? key;
}

export function tReplace(
  key: string,
  locale: Locale,
  replacements: Record<string, string | number>
): string {
  let result = t(key, locale);
  for (const [k, v] of Object.entries(replacements)) {
    result = result.replace(`{${k}}`, String(v));
  }
  return result;
}
