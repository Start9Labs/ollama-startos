import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.40.26:0',
  releaseNotes: {
    en_US:
      'Updated Ollama to 0.40.26. Makes tool calling more reliable with Muse Glimmer 1.0 and 1.5, streams long responses faster through the OpenAI-compatible Responses API, and fixes an error in OpenAI-compatible chats when an earlier tool call had empty arguments. Full notes: https://github.com/ollama/ollama/releases/tag/v0.40.26',
    es_ES:
      'Ollama actualizado a 0.40.26. Hace más fiables las llamadas a herramientas con Muse Glimmer 1.0 y 1.5, transmite más rápido las respuestas largas mediante la API Responses compatible con OpenAI y corrige un error en los chats compatibles con OpenAI cuando una llamada a herramienta anterior tenía argumentos vacíos. Notas completas: https://github.com/ollama/ollama/releases/tag/v0.40.26',
    de_DE:
      'Ollama auf 0.40.26 aktualisiert. Macht Tool-Aufrufe mit Muse Glimmer 1.0 und 1.5 zuverlässiger, streamt lange Antworten über die OpenAI-kompatible Responses-API schneller und behebt einen Fehler in OpenAI-kompatiblen Chats, wenn ein früherer Tool-Aufruf leere Argumente hatte. Vollständige Hinweise: https://github.com/ollama/ollama/releases/tag/v0.40.26',
    pl_PL:
      'Zaktualizowano Ollama do wersji 0.40.26. Zwiększa niezawodność wywołań narzędzi w modelach Muse Glimmer 1.0 i 1.5, przyspiesza strumieniowanie długich odpowiedzi przez API Responses zgodne z OpenAI oraz naprawia błąd w czatach zgodnych z OpenAI, gdy wcześniejsze wywołanie narzędzia miało puste argumenty. Pełne informacje: https://github.com/ollama/ollama/releases/tag/v0.40.26',
    fr_FR:
      'Mise à jour d’Ollama vers 0.40.26. Fiabilise les appels d’outils avec Muse Glimmer 1.0 et 1.5, accélère la diffusion des longues réponses via l’API Responses compatible OpenAI et corrige une erreur dans les conversations compatibles OpenAI lorsqu’un appel d’outil précédent avait des arguments vides. Notes complètes : https://github.com/ollama/ollama/releases/tag/v0.40.26',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
