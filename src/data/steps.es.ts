import type { GuideStep } from "@/lib/types";

export const stepsEs: GuideStep[] = [
  {
    id: "what-is-claude-code",
    number: 1,
    title: "El Sistema",
    subtitle: "Entende las herramientas y como se conectan",
    icon: "\u{1F9E0}",
    estimatedMinutes: 5,
    analogy:
      "El equipo completo de construccion. Antes de arrancar a construir, tenes que saber quien hace que. El arquitecto disena, el registro archiva los planos, la cuadrilla hace el laburo pesado y el terreno es donde se para todo. Este paso es para entender al equipo antes de contratarlo.",
    explanation:
      "Este setup esta pensado como una primera experiencia — simple, gratis y listo para usar. Hay otras formas de hacer cada parte, pero esta combinacion funciona muy bien junta y no cuesta nada.\n\nQue hace cada pieza:\n\n• Claude Code — Tu genio. Le decis lo que queres con palabras normales y lo hace realidad. Escribe codigo, edita archivos, ejecuta cosas y maneja tu proyecto. No necesitas saber programar — vos describis tu idea y el la construye.\n\n• VS Code — La app donde ves e interactuas con tu proyecto. Pensalo como un documento de Word pero para codigo. Abris tu proyecto aca, y Claude Code trabaja adentro. Es donde todo pasa en tu pantalla.\n\n• GitHub — Donde tu proyecto queda guardado online. Cada cambio que haces queda registrado, asi siempre podes volver a una version anterior. Como Google Drive pero para codigo, con toda la historia de cada cambio.\n\n• Vercel — El lugar que pone tu app en internet para que cualquiera pueda visitarla. Gratis para proyectos personales. Hay otros (Netlify, AWS, etc.) pero Vercel es el mas simple para arrancar.\n\n• CLAUDE.md — Un archivo simple que vive dentro de tu carpeta del proyecto. Le cuenta a Claude de que se trata tu proyecto: que hace, como esta armado, instrucciones especiales. Cuanto mas le contas, mas inteligente es Claude sobre tu proyecto.\n\n• ShipMe MCP — El pegamento que conecta todo. Es un plugin que arme para que no tengas que aprender deploy, control de versiones ni manejo de servidores. Solo le decis a Claude \"subilo\" y ShipMe crea el repo, sube tu codigo a GitHub, y como Vercel esta conectado a tu GitHub, se deploya automaticamente y te da el link. Un comando y listo.",
    commands: [],
    verification: {
      instruction: "",
    },
    tips: [
      "Este es un setup inicial. A medida que crezcas, podes cambiar cualquier pieza (otro cloud provider, otro editor, etc.).",
      "Claude Code tambien se puede usar directo en tu terminal — VS Code es opcional pero recomendado para principiantes.",
      "ShipMe MCP es lo que elimina el DevOps. Sin el, tendrias que aprender git, workflows de deploy y manejo de servidores a mano.",
      "Todas las herramientas de esta guia son gratis para uso personal.",
    ],
    links: [
      { label: "Documentacion de Claude Code", url: "https://docs.anthropic.com/en/docs/claude-code" },
      { label: "Sitio web de Anthropic", url: "https://www.anthropic.com" },
      { label: "VS Code", url: "https://code.visualstudio.com" },
      { label: "GitHub", url: "https://github.com" },
      { label: "Vercel", url: "https://vercel.com" },
      { label: "Que es MCP?", url: "https://modelcontextprotocol.io" },
    ],
  },
  {
    id: "install-claude-code",
    number: 2,
    title: "Instalar Node.js",
    subtitle: "El motor que hace funcionar Claude Code",
    icon: "\u{1F4E6}",
    estimatedMinutes: 5,
    analogy:
      "La Conexion Electrica. Antes de poder enchufar cualquier herramienta, necesitas electricidad en la obra. Node.js es la conexion electrica — hace que todo lo demas funcione. Sin el, Claude Code no puede arrancar.",
    explanation:
      "Node.js es un programa que permite que Claude Code funcione en tu computadora. Solo tenes que descargarlo de la web y ejecutar el instalador — sin terminal. Eso es todo para este paso!",
    commands: [
      {
        label: "1. Descargar e instalar Node.js",
        type: "instruction",
        command: "",
        bullets: [
          "Anda a [nodejs.org](https://nodejs.org)",
          "Click en el boton verde grande (version LTS)",
          "Ejecuta el instalador descargado — solo dale Siguiente",
        ],
        note: "Sin terminal. Es un instalador normal, como instalar cualquier otro programa.",
      },
    ],
    verification: {
      instruction:
        "Para confirmar que Node.js se instalo bien, abri una terminal (Mac: Cmd+Espacio, escribi 'Terminal'. Windows: busca 'PowerShell') y escribi esto:",
      command: "node --version",
      expectedOutput: "Deberias ver un numero de version tipo v20.x.x o v22.x.x",
    },
    tips: [
      "Siempre elegi la version LTS (Long Term Support) — es la mas estable.",
      "Si nunca abriste una terminal: en Mac, presiona Cmd+Espacio y escribi 'Terminal'. En Windows, busca 'PowerShell'.",
      "Necesitas una cuenta de Anthropic para Claude Code — crea una gratis en [console.anthropic.com](https://console.anthropic.com).",
    ],
    links: [
      { label: "Descargar Node.js", url: "https://nodejs.org" },
      { label: "Crear cuenta de Anthropic", url: "https://console.anthropic.com" },
    ],
  },
  {
    id: "vscode-integration",
    number: 3,
    title: "VS Code + Claude Code",
    subtitle: "Tu editor y asistente de IA en un solo lugar",
    icon: "\u{1F4BB}",
    estimatedMinutes: 5,
    analogy:
      "La Mesa de Trabajo + Arquitecto. Todo arquitecto necesita una mesa de dibujo — un lugar para poner los planos, bocetar y refinar. VS Code es tu mesa de trabajo, y la extension de Claude Code pone al arquitecto justo en tu escritorio, listo para trabajar.",
    explanation:
      "VS Code es la app donde vas a ver tu proyecto y donde Claude Code trabaja. Descargalo de la web, instalalo como cualquier otra app, y despues agrega la extension de Claude Code desde adentro de VS Code. Cuando la abras por primera vez, te va a pedir que te loguees en tu cuenta de Anthropic.",
    commands: [
      {
        label: "1. Descargar e instalar VS Code",
        type: "instruction",
        command: "",
        bullets: [
          "Anda a [code.visualstudio.com](https://code.visualstudio.com/download)",
          "Click en 'Download' para tu sistema operativo",
          "Ejecuta el instalador — como instalar cualquier app",
        ],
      },
      {
        label: "2. Instalar la extension Claude Code",
        type: "instruction",
        command: "",
        bullets: [
          "Abri VS Code",
          "Click en el icono de Extensiones en la barra izquierda (parece 4 cuadraditos)",
          "Busca 'Claude Code'",
          "Click en 'Install'",
        ],
        note: "Sin terminal. Es como instalar una app desde una tienda de apps, pero dentro de VS Code.",
      },
      {
        label: "3. Loguearte en tu cuenta de Anthropic",
        type: "instruction",
        command: "",
        bullets: [
          "Click en el icono de Claude Code en la barra lateral izquierda",
          "Click en 'Sign in' — esto abre tu navegador",
          "Logueate con tu cuenta de Anthropic (o crea una si no tenes)",
          "Autoriza la conexion y volve a VS Code",
        ],
        note: "Si no tenes cuenta de Anthropic, crea una gratis en [console.anthropic.com](https://console.anthropic.com).",
      },
    ],
    verification: {
      instruction:
        "Deberias ver el icono de Claude Code en la barra lateral izquierda de VS Code. Hacele click — deberia abrir un panel de Claude Code donde podes chatear con Claude.",
    },
    tips: [
      "Despues de instalar, puede que necesites reiniciar VS Code para que aparezca la extension.",
      "Tambien podes ver las extensiones en marketplace.visualstudio.com.",
      "Claude Code tambien funciona en la terminal, pero la extension de VS Code es la forma mas facil de arrancar.",
    ],
    links: [
      { label: "Descargar VS Code", url: "https://code.visualstudio.com/download" },
      { label: "Extension Claude Code", url: "https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code" },
      { label: "Crear cuenta de Anthropic", url: "https://console.anthropic.com" },
    ],
  },
  {
    id: "github-setup",
    number: 4,
    title: "Configuracion de GitHub",
    subtitle: "Crea tu cuenta e instala GitHub CLI",
    icon: "\u{1F511}",
    estimatedMinutes: 10,
    analogy:
      "El Registro de Planos. Todo edificio necesita sus planos archivados en algun lado oficial — un lugar donde cada version queda registrada, cada cambio rastreado. GitHub es tu registro de planos. Si algo sale mal, siempre podes volver a una version anterior.",
    explanation:
      "GitHub es donde tu codigo vive online. Primero, crea una cuenta gratis en la web. Despues descarga la herramienta GitHub CLI — ShipMe la usa para crear repositorios y subir codigo por vos. Por ultimo, logueate para que tu computadora este conectada a tu cuenta de GitHub.",
    commands: [
      {
        label: "1. Crear una cuenta de GitHub",
        type: "instruction",
        command: "",
        bullets: [
          "Anda a [github.com/join](https://github.com/join)",
          "Registrate con tu email",
          "Verifica tu email — fijate en tu bandeja de entrada",
        ],
        note: "Un registro normal de web — nombre, email, contraseña. Es gratis.",
      },
      {
        label: "2. Descargar e instalar GitHub CLI",
        type: "instruction",
        command: "",
        bullets: [
          "Anda a [cli.github.com](https://cli.github.com)",
          "Click en 'Download' para tu sistema operativo",
          "Ejecuta el instalador",
        ],
        note: "Es una app chica que permite que Claude Code se comunique con GitHub.",
      },
      {
        label: "3. Loguearte en GitHub desde tu computadora",
        type: "terminal",
        command: "gh auth login",
        note: "Esto abre una ventana del navegador. Elegi 'GitHub.com', despues 'Login with a web browser' y segui los pasos. Dale Enter a todas las preguntas.",
      },
    ],
    verification: {
      instruction: "Verifica que estes conectado a GitHub.",
      command: "gh auth status",
      expectedOutput: "Deberias ver 'Logged in to github.com' con tu nombre de usuario.",
    },
    tips: [
      "Usa el mismo email para GitHub que vas a usar para todo en esta guia.",
      "Git generalmente viene preinstalado en Mac. En Windows, el instalador de GitHub CLI lo incluye.",
    ],
    links: [
      { label: "Crear cuenta de GitHub", url: "https://github.com/join" },
      { label: "Descargar GitHub CLI", url: "https://cli.github.com" },
    ],
  },
  {
    id: "vercel-setup",
    number: 5,
    title: "Configuracion de Vercel",
    subtitle: "Crea tu cuenta y conecta GitHub",
    icon: "\u{25B2}",
    estimatedMinutes: 5,
    analogy:
      "El Terreno y el Barrio. Tu casa necesita un terreno en una calle con agua, luz e internet ya conectados. Vercel es ese terreno — un barrio listo donde tu app sale al mundo, conectada a todo.",
    explanation:
      "Vercel es el servicio que pone tu app en internet. Solo necesitas crear una cuenta gratis usando tu login de GitHub — sin comandos de terminal. Vercel se conecta directamente a tu GitHub, asi que cada vez que subis codigo, se deploya automaticamente. Vas a importar tu proyecto real despues de crearlo en el Paso 6.",
    commands: [
      {
        label: "1. Crear una cuenta de Vercel",
        type: "instruction",
        command: "",
        bullets: [
          "Anda a [vercel.com/signup](https://vercel.com/signup)",
          "Click en 'Continue with GitHub' — es la opcion mas rapida",
          "Autoriza la conexion — esto conecta las dos cuentas automaticamente",
        ],
        note: "Registrarte con GitHub significa una contraseña menos y las cuentas quedan conectadas.",
      },
      {
        label: "2. Explorar el dashboard de Vercel",
        type: "instruction",
        command: "",
        bullets: [
          "Una vez logueado, vas a caer en el dashboard de Vercel",
          "Click en 'Add New Project' para ver la opcion 'Import Git Repository'",
          "Si te pide, conecta tu cuenta de GitHub y autoriza a Vercel a acceder a tus repos",
          "No necesitas importar nada todavia — vas a volver aca despues de crear tu proyecto en el Paso 6",
        ],
        note: "Por ahora, solo asegurate de ver el dashboard y que GitHub este conectado. La importacion real se hace despues del Paso 6.",
      },
    ],
    verification: {
      instruction:
        "Deberias ver el dashboard de Vercel con tu cuenta de GitHub conectada. Si haces click en 'Add New Project', deberias ver la opcion de importar desde tus repositorios de GitHub.",
    },
    tips: [
      "El plan gratis de Vercel es muy generoso. No vas a tener problemas con proyectos personales.",
      "No necesitas comandos de terminal para Vercel — todo se hace desde la web.",
      "Despues de este paso, Vercel va a deployar automaticamente cada vez que se suba codigo a tus repos de GitHub.",
    ],
    links: [
      { label: "Crear cuenta de Vercel", url: "https://vercel.com/signup" },
    ],
  },
  {
    id: "project-init",
    number: 6,
    title: "Crear tu Proyecto",
    subtitle: "Arma tu espacio de trabajo y tu primera app",
    icon: "\u{1F680}",
    estimatedMinutes: 5,
    analogy:
      "Poner los Cimientos. El terreno esta listo, el arquitecto contratado, los planos archivados. Ahora pones los cimientos — la base sobre la que se para toda la casa. Aca es donde tu proyecto empieza a existir.",
    explanation:
      "Es hora de crear tu primer proyecto! Crea una carpeta para tus proyectos, abrila en VS Code y deja que Claude Code haga el trabajo pesado. Le podes pedir a Claude que te cree una app Next.js directo desde el panel de chat.",
    commands: [
      {
        label: "1. Crear una carpeta para tus proyectos",
        type: "instruction",
        command: "",
        bullets: [
          "Abri tu explorador de archivos (Finder en Mac, Explorador de archivos en Windows)",
          "Anda a tu carpeta personal (o donde quieras guardar tus proyectos)",
          "Crea una carpeta nueva llamada 'Projects'",
          "Dentro de 'Projects', crea otra carpeta con el nombre de tu proyecto (ej: 'my-project')",
        ],
        note: "Ponele el nombre que quieras a tu proyecto — 'my-project' es solo una sugerencia.",
      },
      {
        label: "2. Abrir la carpeta en VS Code",
        type: "instruction",
        command: "",
        bullets: [
          "Abri VS Code",
          "Anda a Archivo > Abrir Carpeta",
          "Selecciona la carpeta del proyecto que acabas de crear (ej: 'my-project')",
        ],
      },
      {
        label: "3. Pedile a Claude que cree tu app",
        type: "instruction",
        command: "",
        bullets: [
          "Abri el panel de Claude Code en VS Code (click en el icono de la barra lateral izquierda)",
          "Decile a Claude: \"Crea un proyecto Next.js en esta carpeta\"",
          "Claude va a ejecutar los comandos de setup por vos y configurar todo",
          "Cuando te pida permiso para ejecutar comandos de terminal, dale 'Allow'",
        ],
        note: "Claude maneja los comandos de terminal para que vos no tengas que hacerlo. Solo describile lo que queres y aprobale las acciones.",
      },
      {
        label: "4. Verlo funcionando!",
        type: "instruction",
        command: "",
        bullets: [
          "Decile a Claude: \"Arranca el servidor de desarrollo\"",
          "Claude va a ejecutar el comando para arrancar tu app",
          "Abri [localhost:3000](http://localhost:3000) en tu navegador para ver tu app!",
        ],
        note: "Presiona Ctrl+C en la terminal para frenar la app cuando termines de mirar.",
      },
    ],
    verification: {
      instruction:
        "Abri tu navegador y anda a http://localhost:3000. Deberias ver una pagina de bienvenida — esa es tu app corriendo!",
    },
    tips: [
      "Ponele el nombre que quieras a tu proyecto — 'my-project' es solo una sugerencia.",
      "La pagina que ves corre localmente (solo vos la podes ver). La vamos a poner en internet en el paso 9.",
      "Si Claude te hace preguntas durante el setup, le podes decir 'usa los valores por defecto' o dale Enter.",
    ],
    links: [
      { label: "Documentacion de Next.js", url: "https://nextjs.org/docs" },
    ],
  },
  {
    id: "mcp-configuration",
    number: 7,
    title: "Configuracion MCP",
    subtitle: "Instala ShipMe y conectalo a Claude Code",
    icon: "\u{1F50C}",
    estimatedMinutes: 5,
    analogy:
      "La Cuadrilla de Construccion. El arquitecto disena la casa, pero alguien tiene que hacer la plomeria, el cableado y conectar todo a la red. El MCP es tu cuadrilla — trabajadores especializados que se encargan del laburo pesado para que vos no tengas que hacerlo.",
    explanation:
      "Aca es donde pasa la magia. ShipMe MCP es el plugin que le permite a Claude Code subir tus proyectos y ver el estado — todo sin que vos toques ninguna infraestructura. Solo necesita el GitHub CLI (`gh`) que instalaste en el Paso 4. ShipMe sube tu codigo a GitHub, y como Vercel esta conectado a tu cuenta de GitHub, se deploya automaticamente. Lo instalas una vez y funciona para todos tus proyectos.",
    commands: [
      {
        label: "1. Instalar ShipMe MCP",
        type: "terminal",
        command: "npm install -g github:poro-dev/shipme-mcp",
        note: "Un solo comando. Esto instala ShipMe de forma global en tu computadora.",
      },
      {
        label: "2. Decirle a Claude Code sobre ShipMe",
        type: "terminal",
        command: `cat > ~/.claude/settings.json << 'EOF'\n{\n  "mcpServers": {\n    "shipme": {\n      "command": "shipme-mcp",\n      "args": [],\n      "env": {}\n    }\n  }\n}\nEOF`,
        note: "Esto agrega ShipMe a la configuracion de Claude Code. Si ya tenes configuraciones, pedile a Claude que te ayude a combinarlas.",
      },
    ],
    verification: {
      instruction:
        "Abri Claude Code en tu proyecto y fijate que ShipMe este conectado.",
      command: "claude",
      expectedOutput: "Cuando Claude Code arranque, deberias ver las herramientas de ShipMe MCP disponibles.",
    },
    tips: [
      "Solo necesitas hacer esto una vez — ShipMe va a estar disponible en todos tus proyectos despues de esto.",
      "Si ya tenes configuracion de Claude Code, pedile a Claude que agregue ShipMe a tu configuracion existente.",
      "ShipMe solo necesita el `gh` CLI (GitHub CLI) — no se necesitan otras herramientas.",
      "Despues de este paso, le podes decir a Claude cosas como 'subilo', 'setea una API key' o 'fijate el estado'.",
    ],
    links: [
      { label: "ShipMe MCP en GitHub", url: "https://github.com/poro-dev/shipme-mcp" },
      { label: "Documentacion de MCP", url: "https://modelcontextprotocol.io" },
    ],
  },
  {
    id: "claude-md-setup",
    number: 8,
    title: "Configuracion de CLAUDE.md",
    subtitle: "Dale contexto a Claude sobre tu proyecto",
    icon: "\u{1F4DD}",
    estimatedMinutes: 5,
    analogy:
      "Las Especificaciones. Cuando le pasas los planos a la cuadrilla, incluyen especificaciones — que materiales usar, que estandares seguir, requerimientos especiales. CLAUDE.md es esa hoja de especificaciones. Le dice al arquitecto exactamente que tipo de casa es esta.",
    explanation:
      "CLAUDE.md es simplemente un archivo de texto que va en la carpeta de tu proyecto. Claude lo lee automaticamente cada vez que abris el proyecto. Es como una hoja de referencia que le dice a Claude de que se trata tu proyecto. La forma mas facil de crearlo? Pedile a Claude!",
    commands: [
      {
        label: "1. Abri Claude Code en tu proyecto",
        type: "instruction",
        command: "",
        bullets: [
          "Abri VS Code con la carpeta de tu proyecto",
          "Click en el icono de Claude Code en la barra lateral izquierda para abrir el panel",
        ],
        note: "Asegurate de que la carpeta de tu proyecto este abierta en VS Code.",
      },
      {
        label: "2. Pedile a Claude que lo cree",
        type: "instruction",
        command: "",
        bullets: [
          "Decile a Claude: \"Crea un archivo CLAUDE.md para este proyecto\"",
          "Claude va a mirar tu proyecto, entenderlo y escribir un CLAUDE.md hecho a medida",
          "Sin copiar y pegar nada — Claude hace todo",
        ],
      },
    ],
    verification: {
      instruction:
        "Fijate que CLAUDE.md se haya creado en la carpeta de tu proyecto. Lo podes abrir en VS Code para ver lo que escribio Claude.",
    },
    tips: [
      "Tambien podes crear CLAUDE.md a mano — es solo un archivo de texto. Pero pedirle a Claude es mas facil.",
      "Cuanto mas detalle tiene CLAUDE.md, mejor entiende Claude tu proyecto.",
      "Actualizalo a medida que tu proyecto crece.",
      "Claude lee este archivo automaticamente. No necesitas configurar nada.",
    ],
  },
  {
    id: "first-deploy",
    number: 9,
    title: "Tu Primer Deploy",
    subtitle: "Sacalo al mundo!",
    icon: "\u{1F389}",
    estimatedMinutes: 5,
    analogy:
      "Dia de Mudanza. La casa esta construida, los servicios conectados, la inspeccion paso. Te dan las llaves, prendes las luces y ya estas en casa. Este es tu dia de mudanza — tu app sale en vivo para que todo el mundo la vea.",
    explanation:
      "Este es el momento! Todo esta configurado. Solo abri Claude Code y decile que lo suba. ShipMe va a crear un repositorio en GitHub y subir tu codigo. Como Vercel esta conectado a tu cuenta de GitHub, va a detectar el nuevo repo y deployarlo automaticamente. Si no lo detecta solo, lo podes importar manualmente desde el dashboard de Vercel.",
    commands: [
      {
        label: "1. Abri Claude Code en tu proyecto",
        type: "instruction",
        command: "",
        bullets: [
          "Abri VS Code con la carpeta de tu proyecto",
          "Click en el icono de Claude Code en la barra lateral izquierda",
        ],
        note: "Asegurate de que la carpeta de tu proyecto este abierta en VS Code.",
      },
      {
        label: "2. Decile a Claude que lo suba",
        type: "instruction",
        command: "",
        bullets: [
          "Decile: \"subilo\" o \"deploy this project\"",
          "ShipMe crea un repositorio en GitHub y sube tu codigo",
          "Como Vercel esta conectado a GitHub, deploya tu app automaticamente",
          "Espera la URL — esa es tu app, en vivo en internet!",
        ],
      },
      {
        label: "3. Importar en Vercel (si es necesario)",
        type: "instruction",
        command: "",
        bullets: [
          "Anda a [vercel.com/dashboard](https://vercel.com/dashboard)",
          "Si tu proyecto no se deployo automaticamente, click en 'Add New Project'",
          "Selecciona 'Import Git Repository' y busca el repo que ShipMe acaba de crear",
          "Click en 'Deploy' — Vercel va a compilar y deployar tu app",
        ],
        note: "Si Vercel detecto tu repo automaticamente, podes saltear este paso. Fijate en tu dashboard si el deploy ya arranco.",
      },
    ],
    verification: {
      instruction:
        "Vas a recibir una URL en vivo tipo https://my-project.vercel.app — ya sea de Claude o del dashboard de Vercel. Abrila en tu navegador — esa es tu app, en vivo en internet!",
    },
    tips: [
      "Asegurate de que todos los pasos anteriores esten completos antes de subir.",
      "El primer deploy puede tardar uno o dos minutos.",
      "Despues de hacer cambios, solo decile a Claude 'subilo de nuevo' — ShipMe sube a GitHub y Vercel deploya la actualizacion automaticamente.",
      "Felicidades! Acabas de lanzar un proyecto sin tocar nada de DevOps!",
    ],
  },
];
