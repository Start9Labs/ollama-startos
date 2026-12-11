import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.40.21:1',
  releaseNotes: {
    en_US:
      'Backing up to an existing target now deletes any model files left there by older backups. This does not remove models from Ollama. Use a different target for new backups if you need to keep those copies.',
    es_ES:
      'Al hacer una copia de seguridad en un destino existente, ahora se eliminan los archivos de modelos que queden de copias anteriores. Esto no elimina los modelos de Ollama. Use otro destino para las nuevas copias si necesita conservar esos archivos.',
    de_DE:
      'Beim Sichern auf ein bestehendes Sicherungsziel werden nun Modelldateien aus älteren Sicherungen gelöscht, die dort noch vorhanden sind. Die Modelle in Ollama bleiben erhalten. Verwenden Sie für neue Sicherungen ein anderes Ziel, wenn Sie diese Kopien behalten möchten.',
    pl_PL:
      'Utworzenie kopii zapasowej w istniejącej lokalizacji usuwa teraz pliki modeli pozostałe po wcześniejszych kopiach. Nie usuwa to modeli z usługi Ollama. Jeśli chcesz zachować te pliki, zapisuj nowe kopie zapasowe w innej lokalizacji.',
    fr_FR:
      'Une sauvegarde vers une destination existante supprime désormais les fichiers de modèles restés dans d’anciennes sauvegardes. Les modèles dans Ollama ne sont pas supprimés. Utilisez une autre destination pour les nouvelles sauvegardes si vous devez conserver ces fichiers.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
