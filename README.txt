Finanz Cockpit – GitHub Pages PWA (Kurzanleitung)
==================================================

Diese Dateien enthalten KEINE privaten Finanzdaten, Beträge, Kontodaten oder Token.
Sie können gefahrlos in ein GitHub-Repository hochgeladen werden.

1. GitHub-Repository anlegen
   - Auf github.com ein neues Repository erstellen (z. B. finanz-cockpit).
   - Alle Dateien aus diesem Ordner hochladen:
     index.html, manifest.json, sw.js, icon-192.png, icon-512.png

2. GitHub Pages aktivieren
   - Im Repository: Settings -> Pages -> Source: "Deploy from a branch" -> Branch "main" / "/ (root)" -> Save.
   - Nach ca. 1 Minute ist die App unter https://<user>.github.io/<repo>/ erreichbar.

3. Apps Script API einrichten
   - Aktuelle Code.gs.txt und Index.html in deinem Google Apps Script Projekt übernehmen.
   - Im Editor einmalig die Funktion setupApiTokens() ausführen.
   - Im Ausführungsprotokoll erscheinen zwei getrennte Token:
     * API_TOKEN_GABRIEL
     * API_TOKEN_ANNIKA
   - Auf "Bereitstellen" -> "Neue Bereitstellung" -> Typ "Web-App":
     * Ausführen als: Ich
     * Zugriff: Jeder
   - Die erzeugte .../exec-URL kopieren.

4. Auf dem Handy installieren (Pixel 7a / Android / iOS)
   - Die GitHub-Pages-URL in Chrome öffnen.
   - Einmalig die .../exec-URL und den eigenen persönlichen Token eingeben.
   - Im Browser-Menü "App installieren" / "Zum Startbildschirm hinzufügen" wählen.
   - Die App startet danach im Vollbildmodus ohne Browser-Balken und ohne Google-Banner.

Hinweis zur Sicherheit:
- Token werden nur lokal im Browser (localStorage) gespeichert.
- Die öffentliche API ist strikt lesend (?action=dashboard|portfolioChart|assetChart|refresh).
- Zum Sperren eines Zugangs genügt es, den jeweiligen Token in den Apps-Script-Eigenschaften zu ändern oder zu löschen.
