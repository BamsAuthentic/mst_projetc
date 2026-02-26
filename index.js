

const { Graph } = require('./src/mst');
const readline = require('readline');

// ────────────────────────────────────────────────────────────
//  EXEMPLE 1 — Réseau bureau (6 ordinateurs)
// ────────────────────────────────────────────────────────────
function exemple1() {
  console.log('\n' + ''.repeat(55));
  console.log('  EXEMPLE 1 — Bureau (6 ordinateurs)');
  console.log(''.repeat(55));

  const g = new Graph();

  // Ajout des nœuds (ordinateurs)
  ['PC1', 'PC2', 'PC3', 'PC4', 'PC5', 'PC6'].forEach(n => g.addNode(n));

  // Ajout des arêtes (câbles possibles avec coût en mètres)
  g.addEdge('PC1', 'PC2', 4);
  g.addEdge('PC1', 'PC3', 8);
  g.addEdge('PC2', 'PC3', 11);
  g.addEdge('PC2', 'PC4', 8);
  g.addEdge('PC3', 'PC5', 7);
  g.addEdge('PC4', 'PC5', 9);
  g.addEdge('PC4', 'PC6', 10);
  g.addEdge('PC5', 'PC6', 2);
  g.addEdge('PC3', 'PC6', 1);
  g.addEdge('PC1', 'PC6', 14);

  // Exécuter Kruskal
  const k = g.kruskal();

  // Exécuter Prim (même graphe)
  const p = g.prim('PC1');

  return { kruskal: k, prim: p };
}

// ────────────────────────────────────────────────────────────
//  EXEMPLE 2 — Réseau étendu (8 serveurs)
// ────────────────────────────────────────────────────────────
function exemple2() {
  console.log('\n' + '█'.repeat(55));
  console.log('  EXEMPLE 2 — Réseau étendu (8 serveurs)');
  console.log('█'.repeat(55));

  const g = new Graph();

  ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'].forEach(n => g.addNode(n));

  g.addEdge('S1', 'S2', 5);
  g.addEdge('S1', 'S3', 3);
  g.addEdge('S2', 'S4', 6);
  g.addEdge('S2', 'S3', 2);
  g.addEdge('S3', 'S5', 4);
  g.addEdge('S4', 'S5', 7);
  g.addEdge('S4', 'S6', 3);
  g.addEdge('S5', 'S7', 5);
  g.addEdge('S6', 'S7', 2);
  g.addEdge('S6', 'S8', 8);
  g.addEdge('S7', 'S8', 6);
  g.addEdge('S1', 'S4', 9);

  g.kruskal();
  g.prim('S1');
}

// ────────────────────────────────────────────────────────────
//  MODE INTERACTIF — Ajout dynamique de nœuds/arêtes
// ────────────────────────────────────────────────────────────
function modeInteractif() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const g = new Graph();

  console.log('\n' + '█'.repeat(55));
  console.log('  MODE INTERACTIF');
  console.log(''.repeat(55));
  console.log('  Commandes disponibles :');
  console.log('  node <nom>            → Ajouter un nœud');
  console.log('  edge <de> <vers> <w>  → Ajouter une arête');
  console.log('  kruskal               → Lancer Kruskal');
  console.log('  prim [nœud_départ]    → Lancer Prim');
  console.log('  list                  → Afficher le graphe');
  console.log('  quit                  → Quitter');
  console.log('─'.repeat(55));

  const prompt = () => {
    rl.question('\n> ', (input) => {
      const parts = input.trim().split(/\s+/);
      const cmd = parts[0]?.toLowerCase();

      switch (cmd) {
        case 'node':
          if (!parts[1]) { console.log('Usage: node <nom>'); break; }
          g.addNode(parts[1]);
          console.log(` Nœud "${parts[1]}" ajouté.`);
          break;

        case 'edge':
          if (parts.length < 4) { console.log('Usage: edge <de> <vers> <poids>'); break; }
          const w = parseInt(parts[3]);
          if (g.addEdge(parts[1], parts[2], w)) {
            console.log(` Arête ${parts[1]} ↔ ${parts[2]} (${w}m) ajoutée.`);
          }
          break;

        case 'kruskal':
          if (g.getNodes().length < 2) { console.log('  Ajoutez au moins 2 nœuds.'); break; }
          g.kruskal();
          break;

        case 'prim':
          if (g.getNodes().length < 2) { console.log(' Ajoutez au moins 2 nœuds.'); break; }
          g.prim(parts[1] || null);
          break;

        case 'list':
          console.log('\n Nœuds :', g.getNodes().join(', '));
          console.log(' Arêtes :');
          g.edges.forEach(e => console.log(`   ${e.from} ↔ ${e.to}  : ${e.weight}m`));
          break;

        case 'quit':
        case 'exit':
          console.log('\n Au revoir!\n');
          rl.close();
          return;

        default:
          console.log(' Commande inconnue. Tapez une commande valide.');
      }

      prompt();
    });
  };

  prompt();
}

// ────────────────────────────────────────────────────────────
//  POINT D'ENTRÉE
// ────────────────────────────────────────────────────────────
const args = process.argv.slice(2);

if (args[0] === '--interactif' || args[0] === '-i') {
  modeInteractif();
} else if (args[0] === '--exemple2' || args[0] === '-2') {
  exemple2();
} else {
  exemple1();
  console.log('\n Astuce : node index.js -i       → mode interactif');
  console.log('           node index.js -2        → exemple 2 (8 serveurs)\n');
}
