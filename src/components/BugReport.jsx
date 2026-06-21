const bugs = [
  {
    id: 1,
    composant: "Counter",
    type: "État incorrect",
    description: 'useState("0") — état initialisé comme chaîne au lieu de nombre',
    symptôme: 'Incrémenter de 1 donne "01" au lieu de 1 (concaténation de chaîne)',
    solution: "Changer useState(\"0\") en useState(0)",
    sévérité: "haute",
  },
  {
    id: 2,
    composant: "Counter",
    type: "Réinitialisation incorrecte",
    description: 'setCount("0") remet une chaîne au lieu d\'un nombre',
    symptôme: "Après reset, incrémenter donne à nouveau \"01\"",
    solution: 'Changer setCount("0") en setCount(0)',
    sévérité: "haute",
  },
  {
    id: 3,
    composant: "TodoList",
    type: "Mutation d'état directe",
    description: "todos.push() mute le tableau d'état directement",
    symptôme: "Ajouter une tâche ne re-rend pas l'interface (React ne détecte pas le changement)",
    solution: "Utiliser setTodos([...todos, newTodo]) — toujours créer un nouveau tableau",
    sévérité: "critique",
  },
  {
    id: 4,
    composant: "TodoList",
    type: "Logique de filtre inversée",
    description: "Les filtres 'actives' et 'complétées' ont leur logique booléenne inversée",
    symptôme: "Le filtre 'Complétées' montre les tâches actives et vice versa",
    solution: "Inverser les conditions : filter==='completed' → t.completed (sans !)",
    sévérité: "haute",
  },
  {
    id: 5,
    composant: "TodoList",
    type: "Clé de liste incorrecte",
    description: "key={index} utilisé au lieu de key={todo.id}",
    symptôme: "Suppressions et réordonnements causent des bugs d'animation/focus",
    solution: "Utiliser key={todo.id} — les IDs uniques sont stables",
    sévérité: "moyenne",
  },
  {
    id: 6,
    composant: "UserProfile",
    type: "Props mal déstructurées",
    description: "Noms de props français vs noms anglais passés par le parent",
    symptôme: "Prénom et nom affichés comme 'undefined undefined'",
    solution: "Aligner les noms : { name, firstName, age, email, avatar }",
    sévérité: "critique",
  },
  {
    id: 7,
    composant: "UserProfile",
    type: "Fonction non définie",
    description: "openLightbox() appelée dans onClick mais jamais définie",
    symptôme: "ReferenceError: openLightbox is not defined au clic sur l'avatar",
    solution: "Supprimer l'appel ou définir la fonction correctement",
    sévérité: "critique",
  },
  {
    id: 8,
    composant: "ProductCard",
    type: "État total non mis à jour",
    description: "total est un état séparé mais n'est jamais mis à jour avec quantity",
    symptôme: "Le total affiché reste figé au prix unitaire même quand quantité change",
    solution: "Calculer le total directement : const total = price * quantity (pas un useState)",
    sévérité: "haute",
  },
  {
    id: 9,
    composant: "ProductCard",
    type: "Quantité négative",
    description: "Pas de validation min sur le bouton décrémentation",
    symptôme: "La quantité peut descendre en dessous de 0 (−1, −2...)",
    solution: "Ajouter : if (quantity <= 1) return; dans la fonction decrease",
    sévérité: "moyenne",
  },
];

const sévéritéColors = {
  critique: "#dc3545",
  haute: "#fd7e14",
  moyenne: "#ffc107",
};

function BugReport() {
  return (
    <div className="bug-report">
      <h2>Rapport de Débogage — React Developer Tools</h2>
      <p className="report-intro">
        Les bugs suivants ont été identifiés en inspectant l'arbre des composants,
        les valeurs d'état et les props via <strong>React Developer Tools</strong>.
      </p>
      <div className="bug-list">
        {bugs.map((bug) => (
          <div key={bug.id} className="bug-card">
            <div className="bug-header">
              <span
                className="severity-badge"
                style={{ backgroundColor: sévéritéColors[bug.sévérité] }}
              >
                {bug.sévérité.toUpperCase()}
              </span>
              <span className="component-badge">{bug.composant}</span>
              <strong>{bug.type}</strong>
            </div>
            <p><strong>Description :</strong> {bug.description}</p>
            <p><strong>Symptôme :</strong> {bug.symptôme}</p>
            <p className="solution"><strong>Solution :</strong> {bug.solution}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BugReport;
