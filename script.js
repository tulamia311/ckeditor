// CKEditor Example - JavaScript

let editor;

// Initialize CKEditor
ClassicEditor
    .create(document.querySelector('#editor'), {
        toolbar: [
            'heading', '|',
            'bold', 'italic', 'underline', 'strikethrough', '|',
            'link', 'bulletedList', 'numberedList', '|',
            'indent', 'outdent', '|',
            'blockQuote', 'insertTable', '|',
            'undo', 'redo'
        ],
        heading: {
            options: [
                { model: 'paragraph', title: 'Paragraph', class: 'ck-heading_paragraph' },
                { model: 'heading1', view: 'h1', title: 'Heading 1', class: 'ck-heading_heading1' },
                { model: 'heading2', view: 'h2', title: 'Heading 2', class: 'ck-heading_heading2' },
                { model: 'heading3', view: 'h3', title: 'Heading 3', class: 'ck-heading_heading3' }
            ]
        }
    })
    .then(newEditor => {
        editor = newEditor;
        console.log('CKEditor initialized successfully!');
    })
    .catch(error => {
        console.error('Error initializing CKEditor:', error);
    });

/**
 * Get editor content and display HTML code
 */
function getEditorData() {
    const data = editor.getData();
    document.getElementById('htmlOutput').textContent = data;
    document.getElementById('output').style.display = 'block';
    console.log('Editor content:', data);
}

/**
 * Clear editor content
 */
function clearEditor() {
    editor.setData('');
    document.getElementById('output').style.display = 'none';
}

/**
 * Load example content into editor
 */
function setEditorData() {
    const exampleContent = `
        <h2>Beispiel-Dokument</h2>
        <p>Dies ist ein <strong>Beispieltext</strong> mit verschiedenen Formatierungen.</p>
        <h3>Features:</h3>
        <ul>
            <li><strong>Fettgedruckter Text</strong></li>
            <li><em>Kursiver Text</em></li>
            <li><a href="https://ckeditor.com">Links</a></li>
        </ul>
        <blockquote>
            <p>Ein Zitat kann so aussehen.</p>
        </blockquote>
        <p>Viel Spaß beim Bearbeiten! 🎉</p>
    `;
    editor.setData(exampleContent);
    document.getElementById('output').style.display = 'none';
}
