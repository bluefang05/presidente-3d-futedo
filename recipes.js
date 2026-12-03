const recipes = [
  {
    name: 'Pollo guisado con cerveza', category: 'beer', time: 55, color: '#b16537',
    description: 'Pollo dorado con sofrito criollo, orégano y una salsa para acompañar con arroz blanco.',
    ingredients: [[800, 'g de muslos de pollo'], [180, 'ml de cerveza Presidente Regular'], [1, 'cebolla picada'], [1, 'ají cubanela picado'], [2, 'dientes de ajo'], [2, 'cdas. de aceite'], [2, 'cdas. de pasta de tomate'], [1, 'cdta. de orégano']],
    steps: ['Sazona el pollo con ajo, orégano, sal y pimienta. Dóralo por tandas en aceite.', 'Sofríe la cebolla, el ají y la pasta de tomate. Añade la cerveza y raspa el fondo de la olla.', 'Devuelve el pollo, tapa y deja guisar a fuego suave hasta que esté bien cocido. Destapa y reduce la salsa a tu gusto.'],
    alternative: 'Sustituye la cerveza por el mismo volumen de caldo de pollo sin sal.'
  },
  {
    name: 'Berenjenas crujientes', category: 'beer', time: 35, color: '#6e5b7d',
    description: 'Rodajas finas en un rebozado ligero, con un toque final de limón.',
    ingredients: [[500, 'g de berenjena'], [140, 'g de harina de trigo'], [160, 'ml de cerveza Presidente Regular fría'], [1, 'cdta. de pimentón'], [1, 'limón'], [300, 'ml de aceite para freír']],
    steps: ['Corta la berenjena en rodajas de medio centímetro y sécalas con papel de cocina.', 'Mezcla harina, pimentón, sal y la cerveza fría hasta cubrir una cuchara. Pasa las rodajas por la mezcla.', 'Fríe en tandas hasta que estén doradas. Escurre sobre rejilla y sirve con limón.'],
    alternative: 'Usa agua con gas bien fría en la misma cantidad.'
  },
  {
    name: 'Garbanzos al caldero', category: 'beer', time: 30, color: '#ac7937',
    description: 'Garbanzos con auyama, ají cubanela y un caldo corto con mucho sofrito.',
    ingredients: [[480, 'g de garbanzos cocidos, escurridos'], [230, 'g de auyama en cubos'], [110, 'ml de cerveza Presidente Regular'], [200, 'ml de caldo vegetal'], [1, 'cebolla'], [1, 'ají cubanela'], [2, 'dientes de ajo'], [1, 'cda. de aceite']],
    steps: ['Pica los vegetales del sofrito y cocínalos en aceite con sal hasta que la cebolla se ablande.', 'Añade auyama, caldo y cerveza. Cocina unos 12 minutos a fuego moderado.', 'Agrega los garbanzos, cocina hasta ablandar la auyama y aplasta unos cubos para espesar el caldo.'],
    alternative: 'Sustituye la cerveza por 110 ml adicionales de caldo vegetal por cada cuatro porciones.'
  },
  {
    name: 'Pan de maíz y queso', category: 'beer', time: 50, color: '#b28031',
    description: 'Pan salado de sartén u horno, con borde tostado y queso en la masa.',
    ingredients: [[170, 'g de harina de maíz fina'], [110, 'g de harina de trigo'], [12, 'g de polvo de hornear'], [200, 'ml de cerveza Presidente Regular'], [2, 'huevos batidos'], [100, 'g de queso de freír rallado'], [45, 'ml de aceite']],
    steps: ['Calienta el horno a 190 °C y engrasa un molde pequeño.', 'Mezcla las harinas con el polvo de hornear. Incorpora la cerveza, los huevos, el aceite y el queso hasta integrar.', 'Hornea 25 a 32 minutos, hasta dorar y hasta que un palillo salga limpio. Deja reposar antes de cortar.'],
    alternative: 'Sustituye la cerveza por la misma cantidad de agua con gas.'
  },
  {
    name: 'Cebolla morada a la cerveza', category: 'beer', time: 25, color: '#8f5260',
    description: 'Cebolla de sartén, suave y agridulce, para acompañar yuca, carne o queso.',
    ingredients: [[2, 'cebollas moradas grandes'], [120, 'ml de cerveza Presidente Regular'], [1, 'cda. de mantequilla'], [1, 'cda. de vinagre'], [2, 'cdtas. de azúcar morena']],
    steps: ['Corta las cebollas en plumas y sofríelas en mantequilla con una pizca de sal.', 'Añade la cerveza y el azúcar. Cocina a fuego medio hasta que la cebolla esté tierna y quede poco líquido.', 'Agrega el vinagre al final y cocina un minuto más. Sirve tibia.'],
    alternative: 'Usa la misma cantidad de caldo vegetal suave en lugar de cerveza.'
  },
  {
    name: 'Tostones con mojo de ajo', category: 'table', time: 30, color: '#619151',
    description: 'Plátano verde crujiente con mojo de ajo, limón y cilantro.',
    ingredients: [[3, 'plátanos verdes'], [3, 'dientes de ajo'], [2, 'cdas. de jugo de limón'], [2, 'cdas. de aceite de oliva'], [1, 'cda. de cilantro picado'], [300, 'ml de aceite para freír']],
    steps: ['Pela los plátanos y córtalos en trozos gruesos. Fríelos hasta que se ablanden ligeramente.', 'Escurre, aplasta cada trozo y vuelve a freír hasta dorar por ambos lados.', 'Machaca el ajo con sal, limón, aceite de oliva y cilantro. Sirve el mojo aparte.']
  },
  {
    name: 'Yuca encebollada', category: 'table', time: 35, color: '#798756',
    description: 'Yuca suave con cebolla salteada, naranja agria y perejil.',
    ingredients: [[750, 'g de yuca dulce pelada'], [1, 'cebolla morada'], [3, 'cdas. de jugo de naranja agria'], [2, 'cdas. de aceite'], [2, 'cdas. de perejil picado']],
    steps: ['Hierve la yuca en agua salada hasta que esté tierna. Retira la fibra central y escurre.', 'Saltea la cebolla en plumas y añade el jugo de naranja agria.', 'Baña la yuca caliente con la cebolla y termina con perejil.']
  },
  {
    name: 'Ensalada de aguacate y mango', category: 'table', time: 15, color: '#779343',
    description: 'Una ensalada fresca que equilibra los platos de fritura y guiso.',
    ingredients: [[2, 'aguacates medianos'], [1, 'mango firme'], [.5, 'cebolla morada'], [2, 'cdas. de jugo de limón'], [1, 'cda. de aceite de oliva'], [2, 'cdas. de cilantro']],
    steps: ['Corta aguacate y mango en cubos. Rebana fina la cebolla.', 'Bate limón, aceite y una pizca de sal. Mezcla con suavidad con la fruta y la cebolla.', 'Añade cilantro picado al servir.']
  },
  {
    name: 'Arepitas de yuca y anís', category: 'table', time: 35, color: '#a16c47',
    description: 'Bocaditos dorados con semillas de anís y centro tierno.',
    ingredients: [[500, 'g de yuca dulce pelada'], [1, 'huevo batido'], [1, 'cdta. de semillas de anís'], [1, 'cdta. de azúcar'], [.5, 'cdta. de sal'], [280, 'ml de aceite para freír']],
    steps: ['Ralla la yuca fina y exprime el exceso de líquido con un paño limpio.', 'Mezcla con huevo, anís, azúcar y sal. Forma discos planos con una cuchara.', 'Fríe en tandas hasta dorar ambos lados y que el centro esté bien cocido. Escurre sobre rejilla.']
  },
  {
    name: 'Habichuelas con auyama', category: 'table', time: 45, color: '#907446',
    description: 'Habichuelas rojas cremosas, con auyama, sofrito y cilantro.',
    ingredients: [[500, 'g de habichuelas rojas cocidas'], [280, 'g de auyama en cubos'], [420, 'ml de caldo vegetal'], [1, 'ají cubanela'], [1, 'cebolla pequeña'], [2, 'dientes de ajo'], [2, 'cdas. de aceite'], [2, 'cdas. de cilantro']],
    steps: ['Sofríe ají, cebolla y ajo picados en aceite.', 'Añade habichuelas, caldo y auyama. Cocina a fuego suave hasta que la auyama esté tierna.', 'Aplasta parte de la auyama y las habichuelas para espesar, ajusta de sal y termina con cilantro.']
  }
];

const recipeImages = ['01-pollo-a-la-cerveza', '02-berenjenas-rebozadas', '03-garbanzos-con-auyama', '04-pastel-de-maiz', '05-cebollas-encurtidas', '06-tostones', '07-yuca-encebollada', '08-ensalada-mango-aguacate', '09-tortitas-doradas', '10-habichuelas-con-auyama'];
recipes.forEach((recipe, index) => { recipe.image = 'imagenes/' + recipeImages[index] + '.webp'; });
const search = document.querySelector('#recipe-search');
const list = document.querySelector('#recipe-list');
const count = document.querySelector('#recipe-count');
const filters = [...document.querySelectorAll('[data-filter]')];
const dialog = document.querySelector('#recipe-detail');
const detail = document.querySelector('#recipe-content');
const formatQuantity = new Intl.NumberFormat('es-DO', { maximumFractionDigits: 2 });
let activeFilter = 'all';
let lastRecipeButton;

const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function renderRecipes() {
  const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  const available = recipes.filter(recipe => {
    const searchable = normalize([recipe.name, recipe.description, ...recipe.ingredients.map(([, item]) => item)].join(' '));
    return (activeFilter === 'all' || recipe.category === activeFilter) && terms.every(term => searchable.includes(term));
  });
  count.textContent = available.length === 1 ? '1 receta' : available.length + ' recetas';
  if (!available.length) count.textContent = 'No encontramos recetas para esa búsqueda.';
  list.replaceChildren(...available.map(recipe => {
    const card = document.createElement('article');
    card.className = 'recipe-card';
    card.style.setProperty('--accent', recipe.color);
    const type = recipe.category === 'beer' ? 'Con cerveza' : 'Para compartir';
    card.innerHTML = '<img class="recipe-photo" src="' + recipe.image + '" alt="' + recipe.name + ', sugerencia de presentación" width="512" height="307" loading="lazy" decoding="async"><h3>' + recipe.name + '</h3><p class="recipe-meta">' + type + ' · ' +
      recipe.time + ' min</p><p>' + recipe.description + '</p><button type="button">Ver receta <span aria-hidden="true">→</span></button>';
    const button = card.querySelector('button');
    button.setAttribute('aria-label', 'Ver receta de ' + recipe.name);
    button.addEventListener('click', () => {
      lastRecipeButton = button;
      openRecipe(recipe);
    });
    return card;
  }));
}

function openRecipe(recipe) {
  RecipeVoice.stop('');
  const alternative = recipe.alternative
    ? '<section class="alternative"><h3>Variante sin alcohol</h3><p>' + recipe.alternative + '</p><button type="button" data-speak="alternative">Escuchar variante</button></section>' : '';
  detail.innerHTML = '<img class="detail-photo" src="' + recipe.image + '" alt="' + recipe.name + ', sugerencia de presentación" width="512" height="307"><p class="image-caption">Imagen ilustrativa · Sugerencia de presentación</p>' +
    '<h2 id="recipe-title">' + recipe.name + '</h2><p>' + recipe.description + ' · ' + recipe.time + ' min</p>' +
    '<div class="voice-slot"></div><button class="listen-all" type="button" data-speak="all">Escuchar receta completa</button>' +
    '<label class="portions">Porciones <select class="portion-select"><option>2</option><option selected>4</option><option>6</option><option>8</option></select></label>' +
    '<h3>Ingredientes</h3><button type="button" data-speak="ingredients">Escuchar ingredientes</button><ul class="ingredient-list"></ul><h3>Preparación</h3><ol class="recipe-steps">' +
    recipe.steps.map((step, index) => '<li><p>' + step + '</p><button type="button" data-speak="step" data-index="' + index + '" aria-label="Escuchar paso ' + (index + 1) + '">Escuchar paso ' + (index + 1) + '</button></li>').join('') + '</ol>' + alternative;
  const portions = detail.querySelector('.portion-select');
  const ingredients = detail.querySelector('.ingredient-list');
  function updateIngredients() {
    ingredients.innerHTML = recipe.ingredients.map(([amount, name]) =>
      '<li>' + formatQuantity.format(amount * Number(portions.value) / 4) + ' ' + name + '</li>').join('');
  }
  const spoken = text => text.replace(/\bml\b/g, 'mililitros').replace(/\bg de\b/g, 'gramos de').replace(/cdtas?\./g, 'cucharaditas').replace(/cdas?\./g, 'cucharadas').replace(/°C/g, 'grados Celsius');
  const stepParts = () => [...detail.querySelectorAll('.recipe-steps li')].map((element, index) => ({
    text: 'Paso ' + (index + 1) + '. ' + spoken(recipe.steps[index]), label: 'Leyendo paso ' + (index + 1) + ' de ' + recipe.steps.length, element
  }));
  const ingredientParts = () => [{text: 'Ingredientes para ' + portions.value + ' porciones.'}, ...[...ingredients.children].map(element => ({text: spoken(element.textContent), element}))].map(part => ({...part, label: 'Leyendo ingredientes para ' + portions.value + ' porciones.'}));
  const alternativePart = () => ({text: 'Variante sin alcohol. ' + spoken(recipe.alternative || ''), label: 'Leyendo variante sin alcohol.', element: detail.querySelector('.alternative')});
  portions.addEventListener('change', () => { RecipeVoice.stop('Porciones actualizadas. Puedes volver a escuchar los ingredientes.'); updateIngredients(); });
  updateIngredients();
  RecipeVoice.mount(detail);
  detail.querySelectorAll('[data-speak]').forEach(button => button.addEventListener('click', () => {
    let parts;
    switch (button.dataset.speak) {
      case 'step': parts = [stepParts()[Number(button.dataset.index)]]; break;
      case 'ingredients': parts = ingredientParts(); break;
      case 'alternative': parts = [alternativePart()]; break;
      default: parts = [{text: recipe.name + '. ' + recipe.description + '. Tiempo aproximado: ' + recipe.time + ' minutos.', label: 'Leyendo ' + recipe.name}, ...ingredientParts(), ...stepParts(), ...(recipe.alternative ? [alternativePart()] : [])];
    }
    RecipeVoice.play(parts);
  }));
  dialog.showModal();
  dialog.scrollTop = 0;
}

for (const button of filters) button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
  renderRecipes();
});
search.addEventListener('input', renderRecipes);
document.querySelector('#close-recipe').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { RecipeVoice.stop(''); lastRecipeButton?.focus(); });
renderRecipes();
