/* RÉINITIALISATION */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}


/* CORPS DE LA PAGE */

body {
    font-family: Arial, sans-serif;
    background: #f4f6fa;
    color: #222;
}


/* CONTENEUR PRINCIPAL */

.app-container {
    display: flex;
    min-height: 100vh;
}


/* BARRE LATÉRALE */

.sidebar {
    width: 240px;
    background: #172554;
    color: white;
    padding: 30px 20px;
}

.logo {
    font-size: 26px;
    margin-bottom: 40px;
}

.sidebar nav {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.sidebar nav a {
    color: #cbd5e1;
    text-decoration: none;
    padding: 12px;
    border-radius: 8px;
}

.sidebar nav a:hover,
.sidebar nav a.active {
    background: #2563eb;
    color: white;
}


/* CONTENU PRINCIPAL */

.main-content {
    flex: 1;
    padding: 30px;
}


/* EN-TÊTE */

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 35px;
}

.header h1 {
    font-size: 28px;
    margin-bottom: 8px;
}

.header p {
    color: #64748b;
}


/* BOUTON AJOUTER */

.add-task-btn {
    background: #2563eb;
    color: white;
    border: none;
    padding: 13px 20px;
    border-radius: 8px;
    cursor: pointer;
}

.add-task-btn:hover {
    background: #1d4ed8;
}


/* STATISTIQUES */

.stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 35px;
}

.stat-card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.stat-card h3 {
    font-size: 14px;
    color: #64748b;
    margin-bottom: 15px;
}

.stat-card p {
    font-size: 28px;
    font-weight: bold;
    color: #2563eb;
}


/* SECTION DES TÂCHES */

.tasks-section {
    background: white;
    padding: 25px;
    border-radius: 12px;
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.section-header input {
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
}


/* MESSAGE VIDE */

.empty-message {
    color: #94a3b8;
    text-align: center;
    padding: 30px;
}


/* CARTES DES TÂCHES */

.task-card {
    border: 1px solid #e2e8f0;
    padding: 18px;
    border-radius: 10px;
    margin-bottom: 15px;
}

.task-card h3 {
    margin-bottom: 10px;
}

.task-card p {
    margin-bottom: 8px;
    color: #64748b;
}

.task-card button {
    padding: 9px 14px;
    margin-top: 8px;
    border: none;
    border-radius: 6px;
    background: #2563eb;
    color: white;
    cursor: pointer;
}


/* FORMULAIRE */

dialog {
    width: 90%;
    max-width: 450px;
    margin: auto;
    padding: 25px;
    border: none;
    border-radius: 12px;
}

dialog::backdrop {
    background: rgba(0, 0, 0, 0.5);
}

dialog h2 {
    margin-bottom: 20px;
}

form {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

form input,
form textarea,
form select {
    padding: 11px;
    border: 1px solid #ddd;
    border-radius: 7px;
    font: inherit;
}

form textarea {
    min-height: 80px;
    resize: vertical;
}

.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 15px;
}

.form-actions button {
    padding: 11px 15px;
    border: none;
    border-radius: 7px;
    cursor: pointer;
}

.form-actions button[type="submit"] {
    background: #2563eb;
    color: white;
}

.form-actions button[type="button"] {
    background: #e2e8f0;
}
