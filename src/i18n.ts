export type Lang = "es" | "en";

const M = {
  langAsk: { es: "Idioma / Language:  1) Español   2) English", en: "Idioma / Language:  1) Español   2) English" },
  hello: {
    es: "Hola, soy Lázaro. Te ayudo a revivir un proyecto que dejaste a medias.\nEscribe 'salir' en cualquier momento para irte.",
    en: "Hi, I'm Lázaro. I help you revive a project you left unfinished.\nType 'exit' at any time to leave.",
  },
  askWhere: {
    es: "¿Dónde está el proyecto? Pega la carpeta (por ejemplo H:\\proyectos\\mi-app) o un enlace de GitHub.",
    en: "Where is the project? Paste the folder (for example C:\\projects\\my-app) or a GitHub link.",
  },
  notFound: { es: "No encuentro esto: {p}", en: "I can't find this: {p}" },
  notGit: {
    es: "Esa carpeta no tiene historial de Git, así que no puedo analizarla. Prueba con otra carpeta.",
    en: "That folder has no Git history, so I can't analyze it. Try another folder.",
  },
  noOwnGit: {
    es: "Esa carpeta no tiene su propio historial de Git. Tu carpeta personal sí tiene uno, pero ese no es el proyecto. Por ahora solo leo proyectos que usan Git.",
    en: "That folder has no Git history of its own. Your home folder has one, but that is not the project. For now I only read projects that use Git.",
  },
  isHome: {
    es: "Esa es tu carpeta personal, no un proyecto. Dame la carpeta del proyecto.",
    en: "That's your home folder, not a project. Give me the project folder.",
  },
  useRoot: {
    es: "Esa carpeta está dentro del proyecto {root}. ¿Uso {root}? (s/n)",
    en: "That folder is inside the project {root}. Should I use {root}? (y/n)",
  },
  fileGiven: { es: "Me diste un archivo. Uso su carpeta: {dir}", en: "You gave me a file. I'll use its folder: {dir}" },
  badUrl: {
    es: "Ese enlace no me sirve. Acepto enlaces de github.com, gitlab.com o bitbucket.org con dueño y nombre, por ejemplo https://github.com/dueno/repo",
    en: "I can't use that link. I accept github.com, gitlab.com or bitbucket.org links with owner and name, for example https://github.com/owner/repo",
  },
  cloneAsk: {
    es: "Para mirar ese proyecto debo descargarlo (usa internet) en {dest}. Solo lo leo y no ejecuto nada de él. ¿Lo descargo? (s/n)",
    en: "To look at that project I must download it (uses the internet) to {dest}. I only read it and run nothing from it. Download it? (y/n)",
  },
  cloning: { es: "Descargando, puede tardar un poco...", en: "Downloading, this can take a moment..." },
  cloneFail: { es: "No pude descargarlo: {err}", en: "I couldn't download it: {err}" },
  reuse: { es: "Ya lo había descargado antes. Uso esa copia.", en: "I already downloaded it before. I'll use that copy." },
  destBusy: {
    es: "La carpeta {dest} ya existe y no es este proyecto. Bórrala o dame otro enlace.",
    en: "The folder {dest} already exists and is not this project. Delete it or give me another link.",
  },
  writeAsk: {
    es: "Quiero guardar mis notas en {dir}. Puedes borrar esa carpeta cuando quieras. ¿Lo permites? (s/n)",
    en: "I'd like to save my notes in {dir}. You can delete that folder any time. Is that OK? (y/n)",
  },
  writeAskAgain: { es: "Para esto necesito guardar en {dir}. ¿Lo permites? (s/n)", en: "For this I need to save in {dir}. Is that OK? (y/n)" },
  noWrite: { es: "Está bien, no guardo nada.", en: "OK, I won't save anything." },
  scanning: { es: "Leyendo el historial y los archivos (sin internet)...", en: "Reading the history and files (offline)..." },
  scanFail: { es: "No pude leer el proyecto: {err}", en: "I couldn't read the project: {err}" },
  s_header: { es: "Esto vi:", en: "Here is what I saw:" },
  s_last: { es: "- Último cambio: {date} (hace {days} días).", en: "- Last change: {date} ({days} days ago)." },
  s_nohist: { es: "- Todavía no hay historial de cambios.", en: "- There is no change history yet." },
  s_files: {
    es: "- Leí {n} de {total} archivos y {commits} cambios guardados.",
    en: "- I read {n} of {total} files and {commits} saved changes.",
  },
  s_promises: { es: "- El README promete {n} cosa(s).", en: "- The README makes {n} promise(s)." },
  askRemember: {
    es: "¿Te acuerdas de qué trataba este proyecto?\n  1) Sí, te lo cuento\n  2) No, hazme un análisis más profundo\n  3) Prefiero seguir después",
    en: "Do you remember what this project was about?\n  1) Yes, I'll tell you\n  2) No, give me a deeper analysis\n  3) I'd rather continue later",
  },
  remIntro: {
    es: "Te hago 5 preguntas cortas. Escribe 'saltar' si no sabes una respuesta.",
    en: "I'll ask 5 short questions. Type 'skip' if you don't know an answer.",
  },
  q1: { es: "1/5 ¿Para qué servía el proyecto?", en: "1/5 What was the project for?" },
  q2: { es: "2/5 ¿Qué recuerdas de cómo funcionaba?", en: "2/5 What do you remember about how it worked?" },
  q3: {
    es: "3/5 ¿Por qué lo dejaste? (falta de tiempo, de conocimiento, de herramientas u otra cosa)",
    en: "3/5 Why did you stop? (lack of time, knowledge, tools, or something else)",
  },
  q4: {
    es: "4/5 ¿Qué debería funcionar cuando termines? (algo pequeño o todo el objetivo)",
    en: "4/5 What should work when you are done? (something small or the whole goal)",
  },
  q5: {
    es: "5/5 ¿Cómo quieres seguir?\n  1) Una lista de pasos para hacerlos tú\n  2) Que te guíe paso a paso\n  3) Que haga la primera reparación, con tu permiso",
    en: "5/5 How do you want to continue?\n  1) A checklist you follow yourself\n  2) Guide me step by step\n  3) Make the first repair, with my permission",
  },
  remThanks: {
    es: "Anotado como tu recuerdo (no como un hecho). Modo elegido: {mode}.",
    en: "Noted as your memory (not as a fact). Chosen mode: {mode}.",
  },
  remSkipped: { es: "Sin problema. Seguimos sin tus recuerdos.", en: "No problem. We continue without your memories." },
  mode_seance: { es: "Séance (una lista de pasos para ti)", en: "Séance (a checklist for you)" },
  mode_apprentice: { es: "Apprentice (te guío paso a paso)", en: "Apprentice (I guide you step by step)" },
  mode_resurrection: { es: "Resurrection (yo hago la primera reparación, con tu permiso)", en: "Resurrection (I make the first repair, with your permission)" },
  deepIntro: {
    es: "Busco pistas en el historial y los archivos. Son pistas, no veredictos.",
    en: "I'm looking for clues in the history and files. They are clues, not verdicts.",
  },
  youSaid: {
    es: "Tú me dijiste que el proyecto servía para: \"{purpose}\" (es tu recuerdo, no lo verifiqué).",
    en: "You told me the project was for: \"{purpose}\" (it's your memory, I did not verify it).",
  },
  f_runtime: {
    es: "- El proyecto pide Node {declared} y aquí tienes Node {mine}. Esa diferencia puede ser lo que lo rompió.",
    en: "- The project asks for Node {declared} and you have Node {mine}. That gap may be what broke it.",
  },
  f_inactive: { es: "- Hace {days} días que nadie lo toca.", en: "- Nobody has touched it for {days} days." },
  f_branches: { es: "- Hay trabajo sin terminar en estas ramas: {list}.", en: "- There is unfinished work on these branches: {list}." },
  f_todos: {
    es: "- Hay {n} nota(s) de pendiente (TODO o FIXME). Por ejemplo en: {where}.",
    en: "- There are {n} to-do note(s) (TODO or FIXME). For example in: {where}.",
  },
  f_secret: {
    es: "- Hay {n} línea(s) que parecen claves o contraseñas, en: {where}. Las oculto en mis notas. Revísalas tú.",
    en: "- {n} line(s) look like keys or passwords, in: {where}. I hide them in my notes. Please check them.",
  },
  f_unpinned: { es: "- Estas piezas no tienen versión fija: {list}.", en: "- These dependencies have no fixed version: {list}." },
  f_nolock: {
    es: "- No hay archivo que fije las versiones (lockfile). Instalar hoy puede traer versiones distintas a las de antes.",
    en: "- There is no lockfile. Installing today may bring different versions than before.",
  },
  f_notests: { es: "- No encontré pruebas automáticas.", en: "- I found no automated tests." },
  f_noci: { es: "- No hay revisión automática (CI).", en: "- There is no automatic check (CI)." },
  f_readme: { es: "- El README falta o es muy corto.", en: "- The README is missing or very short." },
  f_license: { es: "- No hay licencia.", en: "- There is no license." },
  f_promises: { es: "- El README promete: {list}.", en: "- The README promises: {list}." },
  nothing: { es: "No encontré pistas claras.", en: "I found no clear clues." },
  health: {
    es: "Salud del proyecto: {base} de 75 puntos (provisional: aún no sé qué promesas están cumplidas).",
    en: "Project health: {base} of 75 points (provisional: I don't yet know which promises are fulfilled).",
  },
  caveat: {
    es: "Esto lo saca mi código con reglas simples. Sirve para saber dónde mirar, no para saber qué pasó.",
    en: "My code finds this with simple rules. It tells you where to look, not what happened.",
  },
  menu: {
    es: "¿Qué hacemos ahora?\n  1) Análisis más profundo (pistas)\n  2) Contarte lo que recuerdo (o cambiarlo)\n  3) Crear el informe (página web)\n  4) Preparar el proyecto para Kiro\n  5) Probar con otro proyecto\n  6) Salir\n  7) Seguir con Lázaro aquí (usa Kiro, gasta créditos)",
    en: "What now?\n  1) Deeper analysis (clues)\n  2) Tell you what I remember (or change it)\n  3) Create the report (web page)\n  4) Prepare the project for Kiro\n  5) Try another project\n  6) Exit\n  7) Continue with Lázaro here (uses Kiro, spends credits)",
  },
  invalid: { es: "No entendí. Escribe uno de los números.", en: "I didn't get that. Type one of the numbers." },
  reportSaved: { es: "Informe listo: {path}\nÁbrelo con doble clic.", en: "Report ready: {path}\nOpen it with a double click." },
  initAsk: {
    es: "Voy a copiar el kit de Kiro (agentes y reglas) en {root}\\.kiro. No pisa nada que ya exista. ¿Sigo? (s/n)",
    en: "I'll copy the Kiro kit (agents and rules) into {root}\\.kiro. It overwrites nothing that exists. Continue? (y/n)",
  },
  initDone: { es: "Listo. Creé {made} archivo(s) y salté {skipped} que ya existían.", en: "Done. I created {made} file(s) and skipped {skipped} that already existed." },
  initNext: {
    es: "Siguiente paso: abre {root} en Kiro y habla con el agente 'lazaro'.",
    en: "Next step: open {root} in Kiro and talk to the 'lazaro' agent.",
  },
  modeAsk: {
    es: "¿Cómo quieres que revise el proyecto?\n  1) Análisis básico, aquí mismo, sin IA y sin costo (Enter)\n  2) Análisis profundo con Kiro y sus agentes (usa internet y créditos)\nPuedes pasar a Kiro más tarde desde el menú.",
    en: "How should I look at the project?\n  1) Basic analysis, right here, no AI and no cost (Enter)\n  2) Deep analysis with Kiro and its agents (uses internet and credits)\nYou can move to Kiro later from the menu.",
  },
  handoffAsk: {
    es: "Voy a abrir al agente 'lazaro' de Kiro en esta ventana, dentro de {root}. Necesita internet y gasta créditos de Kiro. Le paso lo que ya sé para que no repita preguntas. Al salir de Kiro vuelves aquí. ¿Sigo? (s/n)",
    en: "I'll open the Kiro 'lazaro' agent in this window, inside {root}. It needs internet and spends Kiro credits. I pass it what I already know so it does not repeat questions. When you leave Kiro you come back here. Continue? (y/n)",
  },
  handoffNoCli: {
    es: "No encuentro 'kiro-cli'. Instálalo con: irm 'https://cli.kiro.dev/install.ps1' | iex  (en Windows). Luego abre una terminal nueva y corre levantate otra vez.",
    en: "I can't find 'kiro-cli'. Install it from https://kiro.dev/cli, then open a new terminal and run levantate again.",
  },
  handoffFail: { es: "No pude abrir Kiro: {err}", en: "I could not open Kiro: {err}" },
  handoffBack: { es: "Volviste de Kiro (código {code}).", en: "You are back from Kiro (code {code})." },
  bye: { es: "Hasta luego. Cuando quieras, corre levantate otra vez.", en: "See you. Run levantate again whenever you want." },
} satisfies Record<string, Record<Lang, string>>;

export type Key = keyof typeof M;

export function tr(lang: Lang, key: Key, vars: Record<string, string | number> = {}): string {
  return M[key][lang].replace(/\{(\w+)\}/g, (_m, k: string) => String(vars[k] ?? ""));
}
