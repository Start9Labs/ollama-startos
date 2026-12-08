import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.40.21:0',
  releaseNotes: {
    en_US: `Updated Ollama to 0.40.21.

- New models: MedGemma 2, Google's open model for health and clinical workflows, and Qwen4-35B-A3B from Alibaba.
- Gemma 4 handles larger images and makes tool calls more reliably.
- Fixes to the OpenAI-compatible completion endpoints.
- Model information now lists every license a model ships with.

Full upstream changes: https://github.com/ollama/ollama/compare/v0.40.18...v0.40.21`,
    es_ES: `Ollama se actualizó a la versión 0.40.21.

- Nuevos modelos: MedGemma 2, el modelo abierto de Google para salud y flujos de trabajo clínicos, y Qwen4-35B-A3B de Alibaba.
- Gemma 4 admite imágenes más grandes y realiza llamadas a herramientas de forma más fiable.
- Correcciones en los endpoints de completado compatibles con OpenAI.
- La información del modelo ahora muestra todas las licencias con las que se distribuye.

Todos los cambios del proyecto original: https://github.com/ollama/ollama/compare/v0.40.18...v0.40.21`,
    de_DE: `Ollama wurde auf Version 0.40.21 aktualisiert.

- Neue Modelle: MedGemma 2, Googles offenes Modell für Gesundheit und klinische Arbeitsabläufe, und Qwen4-35B-A3B von Alibaba.
- Gemma 4 verarbeitet größere Bilder und führt Tool-Aufrufe zuverlässiger aus.
- Korrekturen an den OpenAI-kompatiblen Completion-Endpunkten.
- Die Modellinformationen listen jetzt alle Lizenzen auf, unter denen ein Modell ausgeliefert wird.

Alle Upstream-Änderungen: https://github.com/ollama/ollama/compare/v0.40.18...v0.40.21`,
    pl_PL: `Ollama została zaktualizowana do wersji 0.40.21.

- Nowe modele: MedGemma 2, otwarty model Google do zastosowań medycznych i klinicznych, oraz Qwen4-35B-A3B od Alibaby.
- Gemma 4 obsługuje większe obrazy i niezawodniej wywołuje narzędzia.
- Poprawki w punktach końcowych uzupełniania zgodnych z OpenAI.
- Informacje o modelu wyświetlają teraz wszystkie licencje, z którymi model jest dystrybuowany.

Wszystkie zmiany projektu źródłowego: https://github.com/ollama/ollama/compare/v0.40.18...v0.40.21`,
    fr_FR: `Ollama a été mis à jour vers la version 0.40.21.

- Nouveaux modèles : MedGemma 2, le modèle ouvert de Google pour la santé et les flux de travail cliniques, et Qwen4-35B-A3B d'Alibaba.
- Gemma 4 prend en charge des images plus grandes et effectue les appels d'outils de manière plus fiable.
- Corrections des points de terminaison de complétion compatibles OpenAI.
- Les informations du modèle listent désormais toutes les licences sous lesquelles il est distribué.

Tous les changements en amont : https://github.com/ollama/ollama/compare/v0.40.18...v0.40.21`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
