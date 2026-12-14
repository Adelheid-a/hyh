// Comida para dos: metas, porciones, guisados (se cocina una vez y se come dos días) y lista del súper.
// Precios de referencia al 14 dic 2026 (SNIIM vía preciosdemexico.mx y Gastrolab; atún en Walmart/Bodega Aurrera).
// Los de central de abasto salen más baratos que en el súper: el total es aproximado.
// ME: quién usa esta app ('el' en Rutina, 'ella' en HYH); cambia "Tú" y la otra persona.

const ME = 'ella';
const OTHER = ME === 'el' ? 'Ella' : 'Él';

// proteína: unos 1.7–1.9 g por kilo de peso
const FOOD_GOALS = {
  el: { protein: 140, note: 'Come para mantener tu peso: si en 2 semanas bajas más de 1 kg, súmale tortillas o arroz.' },
  ella: { protein: 115, note: 'Come para mantener tu peso: si en 2 semanas bajas más de 1 kg, súmale tortillas o arroz.' },
};

// porciones por persona [él, ella]
const MEALS = [
  { name: 'Desayuno', el: '4 huevos, ½ taza de frijoles y 3 tortillas', ella: '3 huevos, ½ taza de frijoles y 2 tortillas',
    tip: 'Huevos revueltos con nopales o calabacita, en sartén antiadherente con 1 cucharadita de aceite. Tortillas calentadas en el comal, no fritas.' },
  { name: 'Comida', el: '200 g de pollo cocido (palma y media), 1 taza de arroz y verdura', ella: '150 g de pollo cocido (una palma), ¾ taza de arroz y verdura',
    tip: 'Del guisado de esos dos días. La verdura, sin límite.' },
  { name: 'Después del gym', el: ME === 'el' ? 'Licuado: 300 ml de leche, 1 plátano y ⅓ taza de avena' : 'El mismo licuado', ella: ME === 'ella' ? 'Licuado: 300 ml de leche, 1 plátano y ⅓ taza de avena' : 'El mismo licuado',
    tip: 'Si no da tiempo de licuar: el vaso de leche y el plátano.' },
  { name: 'Cena', el: '1 lata de atún, 3 tostadas o tortillas y verdura', ella: '1 lata de atún, 2 tostadas o tortillas y verdura',
    tip: 'Atún a la mexicana: jitomate, cebolla, chile y limón. Otro día, 3 huevos con frijoles.' },
];

const STEWS = [
  { days: 'Lunes y martes', name: 'Pollo en salsa verde con calabacita',
    how: 'Cuece la pierna y el muslo sin piel con cebolla y ajo. Licua tomate verde, chile y un poco del caldo; sofríe la salsa con 1 cucharada de aceite, agrega el pollo y la calabacita en cubos y deja hervir 10 min.' },
  { days: 'Miércoles y jueves', name: 'Tinga de pechuga',
    how: 'Cuece y deshebra la pechuga. Acitrona cebolla en rodajas con 1 cucharada de aceite, agrega jitomate licuado con chipotle y el pollo; deja que se seque un poco. Con arroz o en tostadas, y zanahoria rallada con limón.' },
  { days: 'Viernes y sábado', name: 'Pechuga a la mexicana con chayote y papa',
    how: 'Pechuga en cubos dorada con 1 cucharada de aceite; agrega jitomate, cebolla y chile picados, el chayote y la papa en cubos y un chorrito de agua. Tapa y cocina 15 min.' },
  { days: 'Domingo', name: 'Libre',
    how: 'Una comida libre a la semana, sin culpa. El resto del día, la misma proteína de siempre.' },
];

// semana para dos: [producto, cantidad, precio aproximado en pesos, nota de precio]
const SHOPPING = [
  ['Huevo', '3.5 kg (unos 56)', 140, '≈ $40/kg en mercado'],
  ['Pechuga de pollo', '2 kg', 240, '$110–130/kg'],
  ['Pierna y muslo de pollo', '1.5 kg', 90, '≈ $60/kg'],
  ['Atún en agua', '14 latas de 140 g', 170, '$9–17 la lata'],
  ['Leche', '5 L', 170, '≈ $33/L'],
  ['Tortilla de maíz', '3 kg', 75, '≈ $25/kg'],
  ['Frijol', '1 kg', 30, ''],
  ['Arroz', '1 kg', 25, ''],
  ['Avena', '1 kg', 45, 'estimado'],
  ['Plátano', '2 kg', 50, ''],
  ['Verdura', 'calabacita, chayote, nopales, zanahoria, cebolla, papa y jitomate, 1 kg de cada uno', 190, ''],
  ['Tomate verde, chiles, ajo y limón', 'para salsas', 50, 'estimado'],
  ['Aceite', '1 L (dura un mes)', 15, 'la parte de una semana'],
];

const money = (n) => `$${n.toLocaleString('es-MX')}`;

function renderFood() {
  const goal = FOOD_GOALS[ME];
  const other = FOOD_GOALS[ME === 'el' ? 'ella' : 'el'];
  const total = SHOPPING.reduce((n, r) => n + r[2], 0);
  const perDay = Math.round(total / 14);
  const mine = (m) => (ME === 'el' ? m.el : m.ella);
  const theirs = (m) => (ME === 'el' ? m.ella : m.el);
  const html = `<div class="plan view food">
    <header class="head"><h1>Comida</h1><p class="focus">Para dos · barata · mucha proteína</p></header>

    <dl class="rx food-goal">
      <div><dt>Tu proteína</dt><dd>${goal.protein} g</dd></div>
      <div><dt>${OTHER}</dt><dd>${other.protein} g</dd></div>
      <div><dt>Súper</dt><dd>${money(total)}<small>/sem</small></dd></div>
    </dl>
    <p class="fine">${goal.note} Si sales de este plan, cuida que la proteína del día sí llegue.</p>

    <h2 class="section-h">Cada día</h2>
    <dl class="rules food-meals">${MEALS.map((m) => `<div>
        <dt>${m.name}</dt>
        <dd><b>Tú:</b> ${mine(m)}</dd>
        <dd><b>${OTHER}:</b> ${theirs(m)}</dd>
        <dd class="food-tip">${m.tip}</dd>
      </div>`).join('')}</dl>

    <h2 class="section-h">Guisados</h2>
    <p class="fine">Se cocina una vez para dos días, como ya lo hacen.</p>
    <dl class="rules">${STEWS.map((s) => `<div><dt>${s.name}<small>${s.days}</small></dt><dd>${s.how}</dd></div>`).join('')}</dl>

    <h2 class="section-h">Lista del súper</h2>
    <ul class="shop">${SHOPPING.map(([name, qty, price, note]) => `<li>
        <span class="shop__n">${name}<small>${qty}${note ? ` · ${note}` : ''}</small></span>
        <span class="shop__p">${money(price)}</span></li>`).join('')}
      <li class="shop__total"><span class="shop__n">Total a la semana</span><span class="shop__p">≈ ${money(total)}</span></li>
    </ul>
    <p class="fine">Unos ${money(perDay)} por persona al día. Precios de referencia del 14 de diciembre de 2026 (SNIIM y tiendas en línea); en el súper pueden salir 10–20 % más caros. El huevo y el pollo salen más baratos en mercado y pollería.</p>
  </div>`;
  paint(html, '');
  window.scrollTo(0, 0);
}
