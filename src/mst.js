// ============================================================
//  MST — Arbre Couvrant Minimal (Kruskal & Prim)
//  Réseau de câblage pour ordinateurs de bureau
// ============================================================

// ─── Union-Find (Ensemble Disjoint) ─────────────────────────
class UnionFind {
  constructor(nodes) {
    this.parent = {};
    this.rank = {};
    nodes.forEach(n => {
      this.parent[n] = n;
      this.rank[n] = 0;
    });
  }

  find(x) {
    // Compression de chemin
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    const px = this.find(x);
    const py = this.find(y);
    if (px === py) return false; // Même composante → cycle

    // Union par rang
    if (this.rank[px] < this.rank[py]) this.parent[px] = py;
    else if (this.rank[px] > this.rank[py]) this.parent[py] = px;
    else {
      this.parent[py] = px;
      this.rank[px]++;
    }
    return true;
  }

  connected(x, y) {
    return this.find(x) === this.find(y);
  }
}

// ─── Graphe ──────────────────────────────────────────────────
class Graph {
  constructor() {
    this.nodes = new Set();
    this.edges = []; // { from, to, weight }
  }

  addNode(name) {
    if (this.nodes.has(name)) {
      console.warn(`  Nœud "${name}" existe déjà.`);
      return false;
    }
    this.nodes.add(name);
    return true;
  }

  addEdge(from, to, weight) {
    if (!this.nodes.has(from) || !this.nodes.has(to)) {
      console.warn(`  Nœud inconnu : ${from} ou ${to}`);
      return false;
    }
    if (weight <= 0) {
      console.warn(`  Le poids doit être positif.`);
      return false;
    }
    this.edges.push({ from, to, weight });
    return true;
  }

  getNodes() {
    return Array.from(this.nodes);
  }

  // ─── Algorithme de Kruskal ──────────────────────────────
  kruskal() {
    console.log('\n' + '═'.repeat(55));
    console.log('  ALGORITHME DE KRUSKAL');
    console.log('═'.repeat(55));

    const nodes = this.getNodes();
    const steps = [];

    // Étape 1 : Trier les arêtes par poids croissant
    const sorted = [...this.edges].sort((a, b) => a.weight - b.weight);

    console.log('\n Étape 1 — Tri des arêtes par poids :');
    sorted.forEach((e, i) => {
      console.log(`   [${i + 1}] ${e.from} ↔ ${e.to}  :  ${e.weight} m`);
    });

    // Étape 2 : Initialiser Union-Find
    const uf = new UnionFind(nodes);
    const mst = [];
    let totalCost = 0;

    console.log('\n Étape 2 — Sélection des arêtes :');

    for (const edge of sorted) {
      const createsCycle = uf.connected(edge.from, edge.to);

      if (!createsCycle) {
        uf.union(edge.from, edge.to);
        mst.push(edge);
        totalCost += edge.weight;
        console.log(`    ACCEPTÉE  ${edge.from} ↔ ${edge.to}  (${edge.weight} m)  — pas de cycle`);
        steps.push({ action: 'accept', edge, totalCost });
      } else {
        console.log(`    REJETÉE   ${edge.from} ↔ ${edge.to}  (${edge.weight} m)  — formerait un cycle`);
        steps.push({ action: 'reject', edge });
      }

      // Arrêt anticipé : MST complet
      if (mst.length === nodes.length - 1) break;
    }

    this._printResult('Kruskal', mst, totalCost);
    return { mst, totalCost, steps };
  }

  // ─── Algorithme de Prim ─────────────────────────────────
  prim(startNode = null) {
    console.log('\n' + '═'.repeat(55));
    console.log('  ALGORITHME DE PRIM');
    console.log('═'.repeat(55));

    const nodes = this.getNodes();
    if (nodes.length === 0) return { mst: [], totalCost: 0, steps: [] };

    const start = startNode || nodes[0];
    const visited = new Set([start]);
    const mst = [];
    let totalCost = 0;
    const steps = [];

    console.log(`\n Nœud de départ : ${start}`);
    console.log('\n Sélection des arêtes :');

    while (visited.size < nodes.length) {
      // Trouver l'arête de moindre coût reliant
      // un nœud visité à un nœud non-visité
      let bestEdge = null;

      for (const edge of this.edges) {
        const fromVisited = visited.has(edge.from);
        const toVisited = visited.has(edge.to);

        // Une extrémité visitée, l'autre non
        if ((fromVisited && !toVisited) || (!fromVisited && toVisited)) {
          if (!bestEdge || edge.weight < bestEdge.weight) {
            bestEdge = edge;
          }
        }
      }

      if (!bestEdge) break; // Graphe non connexe

      const newNode = visited.has(bestEdge.from) ? bestEdge.to : bestEdge.from;
      visited.add(newNode);
      mst.push(bestEdge);
      totalCost += bestEdge.weight;

      console.log(
        `    AJOUTÉE  ${bestEdge.from} ↔ ${bestEdge.to}  (${bestEdge.weight} m)` +
        `  → Connecte "${newNode}"`
      );
      steps.push({ action: 'accept', edge: bestEdge, newNode, totalCost });
    }

    this._printResult('Prim', mst, totalCost);
    return { mst, totalCost, steps };
  }

  // ─── Affichage du résultat ──────────────────────────────
  _printResult(algoName, mst, totalCost) {
    console.log('\n' + '─'.repeat(55));
    console.log(`  RÉSULTAT — ${algoName}`);
    console.log('─'.repeat(55));
    console.log(`  Connexions sélectionnées (${mst.length}) :`);
    mst.forEach((e, i) => {
      console.log(`    ${i + 1}. ${e.from}  ──[${e.weight} m]──  ${e.to}`);
    });
    console.log(`\n  💰 Coût total du réseau : ${totalCost} m`);
    console.log('─'.repeat(55) + '\n');
  }
}

module.exports = { Graph, UnionFind };
