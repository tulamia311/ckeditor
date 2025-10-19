# CKEditor 5 Integration Example

Ein vollständiges Beispiel für die Integration von CKEditor 5 in eine Webseite über CDN.

## 📋 Übersicht

Dieses Projekt demonstriert die Integration des CKEditor 5 Rich Text Editors mit sauber strukturiertem Code:
- HTML für die Struktur
- CSS für das Styling
- JavaScript für die Funktionalität

## 📁 Projektstruktur

```
ckeditor/
├── index.html      # Haupt-HTML-Datei
├── style.css       # Stylesheet
├── script.js       # JavaScript-Logik
└── README.md       # Diese Datei
```

## 🚀 Features

- ✅ **CKEditor 5 Classic Editor** via CDN
- ✅ **Rich Text Editing**: Fett, Kursiv, Unterstrichen, Listen, Links, Tabellen
- ✅ **Überschriften**: H1, H2, H3 Support
- ✅ **HTML-Export**: Zeigt den generierten HTML-Code an
- ✅ **Beispieltext**: Lädt vorgefertigte Inhalte
- ✅ **Editor leeren**: Setzt den Editor zurück
- ✅ **Responsive Design**: Funktioniert auf allen Bildschirmgrößen

## 🛠️ Installation

### Voraussetzungen
- Ein moderner Webbrowser (Chrome, Firefox, Safari, Edge)
- Keine zusätzlichen Installationen erforderlich (CDN-basiert)

### Verwendung

1. **Dateien öffnen**:
   ```bash
   # Im Browser öffnen
   xdg-open index.html
   
   # Oder mit Firefox
   firefox index.html
   ```

2. **Bearbeiten**: Schreiben Sie im Editor

3. **Funktionen nutzen**:
   - **HTML-Code anzeigen**: Zeigt den generierten HTML-Code
   - **Editor leeren**: Löscht den gesamten Inhalt
   - **Beispieltext laden**: Lädt einen Beispieltext

## 📝 Verwendung im Code

### Editor initialisieren

```javascript
ClassicEditor
    .create(document.querySelector('#editor'), {
        toolbar: ['heading', 'bold', 'italic', 'link', 'bulletedList', 'numberedList']
    })
    .then(editor => {
        console.log('Editor bereit!');
    })
    .catch(error => {
        console.error(error);
    });
```

### Inhalt abrufen

```javascript
const htmlContent = editor.getData();
console.log(htmlContent);
```

### Inhalt setzen

```javascript
editor.setData('<p>Neuer Inhalt</p>');
```

### Editor leeren

```javascript
editor.setData('');
```

## 🎨 Anpassungen

### CSS anpassen

Bearbeiten Sie `style.css` um das Aussehen zu ändern:

```css
/* Beispiel: Editor-Höhe ändern */
#editor {
    min-height: 600px;
}

/* Beispiel: Button-Farbe ändern */
button {
    background-color: #28a745;
}
```

### Toolbar anpassen

Bearbeiten Sie `script.js` um die Toolbar zu ändern:

```javascript
toolbar: [
    'heading', '|',
    'bold', 'italic', 'underline', '|',
    'link', 'imageUpload', '|',
    'bulletedList', 'numberedList', '|',
    'blockQuote', 'insertTable', '|',
    'undo', 'redo'
]
```

### Verfügbare Toolbar-Items

- **Formatierung**: `bold`, `italic`, `underline`, `strikethrough`
- **Überschriften**: `heading`
- **Listen**: `bulletedList`, `numberedList`
- **Links**: `link`
- **Bilder**: `imageUpload`, `imageInsert`
- **Tabellen**: `insertTable`
- **Zitate**: `blockQuote`
- **Einrückung**: `indent`, `outdent`
- **Rückgängig**: `undo`, `redo`

## 🔧 Erweiterte Konfiguration

### Sprache ändern

```javascript
ClassicEditor
    .create(document.querySelector('#editor'), {
        language: 'de'
    });
```

### Platzhalter hinzufügen

```javascript
ClassicEditor
    .create(document.querySelector('#editor'), {
        placeholder: 'Beginnen Sie hier zu schreiben...'
    });
```

### Bild-Upload konfigurieren

```javascript
ClassicEditor
    .create(document.querySelector('#editor'), {
        ckfinder: {
            uploadUrl: '/upload-image.php'
        }
    });
```

## 📚 CKEditor 5 Versionen

Dieses Projekt verwendet CKEditor 5 Classic Editor. Andere verfügbare Builds:

- **Classic Editor**: Standard-Editor mit Toolbar oben
- **Inline Editor**: Editor direkt im Text
- **Balloon Editor**: Floating Toolbar
- **Document Editor**: Google Docs-ähnlicher Editor

### CDN-Links

```html
<!-- Classic Editor (aktuell verwendet) -->
<script src="https://cdn.ckeditor.com/ckeditor5/41.1.0/classic/ckeditor.js"></script>

<!-- Balloon Editor -->
<script src="https://cdn.ckeditor.com/ckeditor5/41.1.0/balloon/ckeditor.js"></script>

<!-- Inline Editor -->
<script src="https://cdn.ckeditor.com/ckeditor5/41.1.0/inline/ckeditor.js"></script>
```

## 🌐 Integration in Formulare

### HTML-Formular

```html
<form action="save.php" method="POST">
    <div id="editor"></div>
    <input type="hidden" name="content" id="content">
    <button type="submit" onclick="submitForm()">Speichern</button>
</form>
```

### JavaScript

```javascript
function submitForm() {
    document.getElementById('content').value = editor.getData();
}
```

### PHP (Backend)

```php
<?php
$content = $_POST['content'];
// Inhalt in Datenbank speichern
$stmt = $pdo->prepare("INSERT INTO articles (content) VALUES (?)");
$stmt->execute([$content]);
?>
```

## 🔒 Sicherheit

⚠️ **Wichtig**: Validieren und bereinigen Sie immer Benutzereingaben auf dem Server!

```php
// Beispiel: HTML bereinigen mit HTMLPurifier
require_once 'htmlpurifier/library/HTMLPurifier.auto.php';

$config = HTMLPurifier_Config::createDefault();
$purifier = new HTMLPurifier($config);
$clean_html = $purifier->purify($_POST['content']);
```

## 📖 Dokumentation

- **Offizielle Dokumentation**: https://ckeditor.com/docs/ckeditor5/latest/
- **API-Referenz**: https://ckeditor.com/docs/ckeditor5/latest/api/
- **Beispiele**: https://ckeditor.com/docs/ckeditor5/latest/examples/

## 🐛 Troubleshooting

### Editor wird nicht angezeigt

1. Überprüfen Sie die Browser-Konsole auf Fehler
2. Stellen Sie sicher, dass das CDN erreichbar ist
3. Prüfen Sie, ob das Element `#editor` existiert

### Toolbar-Items funktionieren nicht

1. Überprüfen Sie die Schreibweise der Toolbar-Items
2. Einige Features benötigen zusätzliche Plugins
3. Konsultieren Sie die CKEditor-Dokumentation

### Inhalt wird nicht gespeichert

1. Stellen Sie sicher, dass `editor.getData()` aufgerufen wird
2. Überprüfen Sie die Formular-Übermittlung
3. Prüfen Sie die Server-Logs

## 📄 Lizenz

Dieses Beispielprojekt ist frei verwendbar. CKEditor 5 ist unter GPL lizenziert.

## 👤 Autor

Erstellt als Lernbeispiel für die CKEditor 5 Integration.

## 🔄 Version

- **Version**: 1.0.0
- **CKEditor Version**: 41.1.0
- **Letztes Update**: Oktober 2025

## 📞 Support

Bei Fragen zur CKEditor-Integration:
- CKEditor Forum: https://github.com/ckeditor/ckeditor5/discussions
- Stack Overflow: Tag `ckeditor5`

---

**Viel Erfolg mit CKEditor! 🚀**
