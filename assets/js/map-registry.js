// Registro compartido: cada escenario vive en localmaps/ o maps/.
const scenarios = {};
let valenciaCities;
function geography() {
  return scenarios[activeMap]?.geography || '';
}
