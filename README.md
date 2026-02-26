# 🖧 MST — Réseau de Câblage (Kruskal & Prim)

Calcul de l'Arbre Couvrant Minimal pour connecter des ordinateurs en bureau au coût minimal.

---

## 📁 Structure du projet

```
mst-reseau-cablage/
├── index.js          ← Point d'entrée principal
├── src/
│   └── mst.js        ← Classes Graph, UnionFind + algorithmes
├── package.json
└── README.md
```

---

## 🚀 Étapes d'exécution dans VS Code

### 1. Ouvrir le projet
```
Fichier → Ouvrir le dossier → sélectionner "mst-reseau-cablage"
```

### 2. Ouvrir le terminal intégré
```
Terminal → Nouveau terminal   (ou Ctrl + `)
```

### 3. Lancer l'exemple 1 — Bureau (6 PCs)
```bash
node index.js
```

### 4. Lancer l'exemple 2 — Réseau étendu (8 serveurs)
```bash
node index.js -2
```

### 5. Mode interactif — Ajouter vos propres nœuds
```bash
node index.js -i
```

---

## 🕹️ Commandes du mode interactif

| Commande               | Description                        |
|------------------------|------------------------------------|
| `node PC7`             | Ajouter un nœud nommé PC7          |
| `edge PC1 PC7 15`      | Ajouter câble PC1↔PC7 de 15 mètres |
| `kruskal`              | Lancer l'algorithme de Kruskal     |
| `prim PC1`             | Lancer Prim depuis PC1             |
| `list`                 | Afficher tous les nœuds et arêtes  |
| `quit`                 | Quitter                            |

---

## 📊 Exemple de sortie

```
═══════════════════════════════════════════════════════
  ALGORITHME DE KRUSKAL
═══════════════════════════════════════════════════════

📋 Étape 1 — Tri des arêtes par poids :
   [1] PC3 ↔ PC6  :  1 m
   [2] PC5 ↔ PC6  :  2 m
   [3] PC1 ↔ PC2  :  4 m
   ...

📋 Étape 2 — Sélection des arêtes :
   ✅ ACCEPTÉE  PC3 ↔ PC6  (1 m)  — pas de cycle
   ✅ ACCEPTÉE  PC5 ↔ PC6  (2 m)  — pas de cycle
   ✅ ACCEPTÉE  PC1 ↔ PC2  (4 m)  — pas de cycle
   ✅ ACCEPTÉE  PC3 ↔ PC5  (7 m)  — pas de cycle
   ❌ REJETÉE   PC2 ↔ PC4  (8 m)  — formerait un cycle
   ✅ ACCEPTÉE  PC2 ↔ PC4  (8 m)  — pas de cycle

───────────────────────────────────────────────────────
  RÉSULTAT — Kruskal
───────────────────────────────────────────────────────
  Connexions sélectionnées (5) :
    1. PC3  ──[1 m]──  PC6
    2. PC5  ──[2 m]──  PC6
    3. PC1  ──[4 m]──  PC2
    4. PC3  ──[7 m]──  PC5
    5. PC2  ──[8 m]──  PC4

  💰 Coût total du réseau : 22 m
```

---

## 🧠 Explication des algorithmes

### Kruskal
1. Trier toutes les arêtes par poids croissant
2. Pour chaque arête, vérifier via **Union-Find** si elle crée un cycle
3. Si non → l'ajouter au MST

### Prim
1. Partir d'un nœud source
2. À chaque étape, choisir l'arête **la moins chère** qui relie l'arbre à un nouveau nœud
3. Répéter jusqu'à tous les nœuds connectés

---

## ⚙️ Prérequis

- **Node.js** version 14 ou supérieure
- Vérifier : `node --version`
- Télécharger : https://nodejs.org
