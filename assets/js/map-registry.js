// Cada archivo registra sus escenarios en este objeto compartido.
const mapKinds = Object.create(null);
const scenarios = new Proxy({}, {
  set(target, id, scenario) {
    const kind = document.currentScript?.dataset.mapKind;
    if (kind === 'local' || kind === 'long') mapKinds[id] = kind;
    target[id] = scenario;
    return true;
  }
});
let valenciaCities;
function geography() {
  return scenarios[activeMap]?.geography || '';
}
