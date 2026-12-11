(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const TAU = Math.PI * 2;
  const clean = value => Math.abs(value) < 1e-10 ? 0 : value;
  const sin = angle => clean(Math.sin(angle));
  const cos = angle => clean(Math.cos(angle));
  const fmt = (value, digits = 3) => {
    const n = Math.abs(value) < Math.pow(10, -digits) / 2 ? 0 : value;
    return n.toLocaleString('it-IT', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  };

  // -----------------------------------------------------------------------
  // ESPLORATORE DEL CERCHIO UNITARIO
  // Le identità disponibili riprendono la dispensa di trigonometria:
  // coordinate, identità fondamentale, periodicità, simmetria,
  // addizione/sottrazione, duplicazione e prostaferesi del seno.
  // -----------------------------------------------------------------------
  const trig = { mode: 'coordinates', unit: 'deg', alpha: Math.PI / 4, beta: Math.PI / 6, k: 1 };
  const trigUI = {
    mode: $('#trig-identity'),
    unit: $('#trig-angle-unit'),
    alpha: $('#trig-angle-a'),
    beta: $('#trig-angle-b'),
    k: $('#trig-k')
  };
  const modesWithBeta = new Set(['addition', 'subtraction', 'prosthaphaeresis', 'sine-difference']);

  function angleText(angle) {
    return `${fmt(angle * 180 / Math.PI, 1)}° (${fmt(angle, 3)} rad)`;
  }
  function valueFromSlider(value, unit) {
    return unit === 'deg' ? Number(value) * Math.PI / 180 : Number(value);
  }
  function sliderFromValue(value, unit) {
    return unit === 'deg' ? value * 180 / Math.PI : value;
  }
  function syncTrigSliders() {
    const min = trig.unit === 'deg' ? -360 : -TAU;
    const max = -min;
    const step = trig.unit === 'deg' ? 1 : 0.01;
    [trigUI.alpha, trigUI.beta].forEach(input => {
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
    });
    trigUI.alpha.value = String(Math.max(min, Math.min(max, sliderFromValue(trig.alpha, trig.unit))));
    trigUI.beta.value = String(Math.max(min, Math.min(max, sliderFromValue(trig.beta, trig.unit))));
    const suffix = trig.unit === 'deg' ? '°' : ' rad';
    $('#trig-angle-a-value').textContent = fmt(Number(trigUI.alpha.value), trig.unit === 'deg' ? 1 : 2) + suffix;
    $('#trig-angle-b-value').textContent = fmt(Number(trigUI.beta.value), trig.unit === 'deg' ? 1 : 2) + suffix;
    $('#trig-unit-value').textContent = trig.unit === 'deg' ? 'gradi' : 'radianti';
    $('#trig-angle-a-min').textContent = trig.unit === 'deg' ? '−360°' : '−2π rad';
    $('#trig-angle-a-max').textContent = trig.unit === 'deg' ? '360°' : '2π rad';
    $('#trig-angle-b-min').textContent = $('#trig-angle-a-min').textContent;
    $('#trig-angle-b-max').textContent = $('#trig-angle-a-max').textContent;
  }
  function readTrigControls() {
    trig.mode = trigUI.mode.value;
    trig.alpha = valueFromSlider(trigUI.alpha.value, trig.unit);
    trig.beta = valueFromSlider(trigUI.beta.value, trig.unit);
    trig.k = Number(trigUI.k.value);
  }
  function updateTrigExplorer() {
    if (!trigUI.mode) return;
    readTrigControls();
    const mode = trig.mode;
    const alpha = trig.alpha;
    const beta = trig.beta;
    const k = trig.k;
    const alphaText = angleText(alpha);
    const betaText = angleText(beta);
    $('#trig-beta-control').hidden = !modesWithBeta.has(mode);
    $('#trig-k-control').hidden = mode !== 'periodicity';
    $('#trig-angle-a-label').textContent = ['prosthaphaeresis', 'sine-difference'].includes(mode) ? 'Angolo x' : modesWithBeta.has(mode) ? 'Angolo α' : 'Angolo θ';
    $('#trig-angle-b-label').textContent = ['prosthaphaeresis', 'sine-difference'].includes(mode) ? 'Angolo y' : 'Angolo β';
    syncTrigSliders();

    let title = '';
    let formula = '';
    let explanation = '';
    let values = '';

    if (mode === 'coordinates') {
      title = 'Seno e coseno sono coordinate';
      formula = 'P = (cos θ, sen θ)';
      explanation = `Il raggio parte dal semiasse positivo delle ascisse e ruota di θ = ${alphaText}. Il punto P resta sulla circonferenza unitaria. La proiezione orizzontale è il coseno; quella verticale è il seno.`;
      values = `<b>Coordinata x</b><span>cos θ = ${fmt(cos(alpha))}</span><b>Coordinata y</b><span>sen θ = ${fmt(sin(alpha))}</span>`;
    } else if (mode === 'fundamental') {
      title = 'Identità fondamentale';
      formula = 'cos² θ + sen² θ = 1';
      explanation = `Il punto P ha coordinate (${fmt(cos(alpha))}, ${fmt(sin(alpha))}) e appartiene a un cerchio di raggio 1. Per il teorema di Pitagora, il quadrato dell’ascissa più il quadrato dell’ordinata è uguale al quadrato del raggio: 1.`;
      values = `<b>cos² θ</b><span>${fmt(cos(alpha) ** 2)}</span><b>sen² θ</b><span>${fmt(sin(alpha) ** 2)}</span><b>Somma</b><span>${fmt(cos(alpha) ** 2 + sin(alpha) ** 2)} = 1</span>`;
    } else if (mode === 'periodicity') {
      const shifted = alpha + k * TAU;
      title = 'Periodicità: un giro completo riporta allo stesso punto';
      formula = 'sen(θ + 2kπ) = sen θ<br>cos(θ + 2kπ) = cos θ';
      explanation = `Hai scelto k = ${k}. Aggiungiamo ${k} giro/i completi all’angolo iniziale. Il raggio compie altre rotazioni, ma la direzione finale coincide con quella iniziale: le coordinate non cambiano.`;
      values = `<b>θ iniziale</b><span>${angleText(alpha)}</span><b>θ + 2kπ</b><span>${angleText(shifted)}</span><b>Coordinate finali</b><span>(${fmt(cos(shifted))}, ${fmt(sin(shifted))}) = (${fmt(cos(alpha))}, ${fmt(sin(alpha))})</span>`;
    } else if (mode === 'symmetry') {
      title = 'Simmetria rispetto all’asse x';
      formula = 'cos(−θ) = cos θ<br>sen(−θ) = −sen θ';
      explanation = 'Il punto associato a −θ è il riflesso di P(θ) rispetto all’asse x. La riflessione conserva l’ascissa e cambia il segno dell’ordinata: il coseno è una funzione pari, il seno è una funzione dispari.';
      values = `<b>P(θ)</b><span>(${fmt(cos(alpha))}, ${fmt(sin(alpha))})</span><b>P(−θ)</b><span>(${fmt(cos(-alpha))}, ${fmt(sin(-alpha))})</span>`;
    } else if (mode === 'symmetry-pi-minus') {
      title = 'Simmetria rispetto all’asse y';
      formula = 'cos(π−θ) = −cos θ<br>sen(π−θ) = sen θ';
      explanation = 'L’angolo π−θ individua il punto speculare rispetto all’asse y. L’ordinata resta uguale, mentre l’ascissa cambia segno: il coseno diventa opposto e il seno resta invariato.';
      values = `<b>P(θ)</b><span>(${fmt(cos(alpha))}, ${fmt(sin(alpha))})</span><b>P(π−θ)</b><span>(${fmt(cos(Math.PI-alpha))}, ${fmt(sin(Math.PI-alpha))})</span>`;
    } else if (mode === 'symmetry-pi-plus') {
      title = 'Simmetria centrale rispetto all’origine';
      formula = 'cos(π+θ) = −cos θ<br>sen(π+θ) = −sen θ';
      explanation = 'Aggiungere π radianti significa ruotare il raggio di mezzo giro. Il punto finale è opposto rispetto all’origine: entrambe le coordinate cambiano segno.';
      values = `<b>P(θ)</b><span>(${fmt(cos(alpha))}, ${fmt(sin(alpha))})</span><b>P(π+θ)</b><span>(${fmt(cos(Math.PI+alpha))}, ${fmt(sin(Math.PI+alpha))})</span>`;
    } else if (mode === 'addition') {
      const result = alpha + beta;
      title = 'Formule di addizione';
      formula = 'sen(α+β)=senα cosβ + cosα senβ<br>cos(α+β)=cosα cosβ − senα senβ';
      explanation = `Parti dalla direzione α = ${alphaText} e ruota ancora di β = ${betaText}: il punto finale ha angolo α + β = ${angleText(result)}. Per ricavarne le coordinate, considera due assi perpendicolari ruotati di α: uα = (cosα, senα) e vα = (−senα, cosα). Il raggio unitario inclinato di β rispetto a uα si scompone in Q = cosβ·uα + senβ·vα. Sostituendo i due versori si ottiene Q = (cosα cosβ − senα senβ, senα cosβ + cosα senβ). Ma Q = (cos(α+β), sen(α+β)): confrontando le coordinate si ricavano le formule di addizione.`;
      values = `<b>α + β</b><span>${angleText(result)}</span><b>sen(α + β)</b><span>${fmt(sin(result))}</span><b>cos(α + β)</b><span>${fmt(cos(result))}</span>`;
    } else if (mode === 'subtraction') {
      const result = alpha - beta;
      title = 'Formule di sottrazione';
      formula = 'sen(α−β)=senα cosβ − cosα senβ<br>cos(α−β)=cosα cosβ + senα senβ';
      explanation = `Parti dalla direzione α = ${alphaText} e sottrai β = ${betaText}: la direzione finale è α − β = ${angleText(result)}. La sottrazione equivale a sommare −β. Dalle simmetrie del cerchio sappiamo che cos(−β) = cosβ e sen(−β) = −senβ. Sostituendo −β nelle formule di addizione: sen(α−β) = senα cosβ − cosα senβ; cos(α−β) = cosα cosβ + senα senβ.`;
      values = `<b>α − β</b><span>${angleText(result)}</span><b>sen(α − β)</b><span>${fmt(sin(result))}</span><b>cos(α − β)</b><span>${fmt(cos(result))}</span>`;
    } else if (mode === 'duplication') {
      const result = 2 * alpha;
      title = 'Formule di duplicazione';
      formula = 'sen(2α) = 2 senα cosα<br>cos(2α) = cos²α − sen²α<br>= 2cos²α − 1 = 1 − 2sen²α';
      explanation = `La duplicazione è un caso particolare dell’addizione: poniamo β = α. Sul cerchio il raggio percorre α e poi un altro α, arrivando a 2α = ${angleText(result)}; la lunghezza del raggio resta 1. Nelle formule di addizione sostituiamo β con α: sen(2α) = senα cosα + cosα senα = 2 senα cosα. Per il coseno: cos(2α) = cos²α − sen²α. Usando cos²α + sen²α = 1 otteniamo anche cos(2α) = 2cos²α − 1 = 1 − 2sen²α.`;
      values = `<b>sen(2α)</b><span>${fmt(sin(result))}</span><b>2 senα cosα</b><span>${fmt(2 * sin(alpha) * cos(alpha))}</span><b>cos(2α)</b><span>${fmt(cos(result))}</span><b>cos²α − sen²α</b><span>${fmt(cos(alpha) ** 2 - sin(alpha) ** 2)}</span>`;
    } else if (mode === 'prosthaphaeresis') {
      const mean = (alpha + beta) / 2;
      const halfDifference = (alpha - beta) / 2;
      title = 'Prostaferesi: somma di due seni';
      formula = 'sen x + sen y = 2 sen((x+y)/2) cos((x−y)/2)';
      const projection = cos(halfDifference);
      const projectionNote = projection < -1e-8
        ? ` In questa configurazione cos b = ${fmt(projection)} è negativo: M si trova sul prolungamento opposto della direzione a. La lunghezza OM è |cos b|, mentre la proiezione orientata è cos b.`
        : ` In questa configurazione cos b = ${fmt(projection)} è non negativo: M si trova sul semiraggio di direzione a.`;
      explanation = `Definiamo il punto medio angolare a = (x+y)/2 = ${angleText(mean)} e lo scostamento b = (x−y)/2 = ${angleText(halfDifference)}. Allora x = a+b e y = a−b. Sul cerchio i punti Px e Py sono simmetrici rispetto alla direzione a; M è il punto medio della corda. La relazione vettoriale è M = cos b · (cos a, sen a), quindi la sua ordinata è sen a cos b. D'altra parte, essendo M il punto medio, la sua ordinata è [sen(x)+sen(y)]/2. Uguagliando le due espressioni e moltiplicando per 2 si ottiene la formula di prostaferesi.${projectionNote}`;
      values = `<b>Semisomma a</b><span>${angleText(mean)}</span><b>Semidifferenza b</b><span>${angleText(halfDifference)}</span><b>sen x + sen y</b><span>${fmt(sin(alpha) + sin(beta))}</span><b>Prodotto equivalente</b><span>${fmt(2 * sin(mean) * cos(halfDifference))}</span>`;
    } else {
      const mean = (alpha + beta) / 2;
      const halfDifference = (alpha - beta) / 2;
      title = 'Prostaferesi: differenza di due seni';
      formula = 'sen x − sen y = 2 cos((x+y)/2) sen((x−y)/2)';
      const verticalDifference = cos(mean) * sin(halfDifference);
      const projectionNote = cos(halfDifference) < -1e-8
        ? ` Il punto medio M è sul prolungamento opposto della direzione a, perché cos b = ${fmt(cos(halfDifference))} è negativo; la proiezione è orientata.`
        : ` Il punto medio M è sul semiraggio di direzione a, perché cos b = ${fmt(cos(halfDifference))} è non negativo.`;
      explanation = `Poniamo a = (x+y)/2 = ${angleText(mean)} e b = (x−y)/2 = ${angleText(halfDifference)}. Allora x = a+b e y = a−b. La differenza sen x − sen y è la differenza orientata delle ordinate dei due punti. Nella costruzione, P₊ = M + sen b · vₐ e P₋ = M − sen b · vₐ, con vₐ = (−sen a, cos a): la differenza delle ordinate è quindi 2 cos a sen b. Lo stesso risultato si ottiene sottraendo le formule sen(a+b) e sen(a−b): i termini sen a cos b si cancellano.${verticalDifference < -1e-8 ? ` Qui cos a · sen b = ${fmt(verticalDifference)} è negativo: l'ordinata di P₊ è minore di quella di P₋, quindi sen x − sen y è negativo.` : verticalDifference > 1e-8 ? ` Qui cos a · sen b = ${fmt(verticalDifference)} è positivo: l'ordinata di P₊ è maggiore di quella di P₋.` : ` Qui cos a · sen b è nullo: i due punti hanno la stessa ordinata.`}${projectionNote}`;
      values = `<b>Semisomma a</b><span>${angleText(mean)}</span><b>Semidifferenza b</b><span>${angleText(halfDifference)}</span><b>sen x − sen y</b><span>${fmt(sin(alpha) - sin(beta))}</span><b>Prodotto equivalente</b><span>${fmt(2 * cos(mean) * sin(halfDifference))}</span>`;
    }

    $('#trig-explanation-title').textContent = title;
    $('#trig-identity-formula').innerHTML = formula;
    $('#trig-explanation-text').textContent = explanation;
    $('#trig-explanation-values').innerHTML = values;
    const proofLink = $('#trig-open-proof');
    if (proofLink) proofLink.hidden = !['prosthaphaeresis', 'sine-difference'].includes(mode);
    if (mode === 'coordinates' || mode === 'fundamental') {
      $('#trig-coordinate-readout').innerHTML = `<span>cos θ <b>${fmt(cos(alpha))}</b></span><span>sen θ <b>${fmt(sin(alpha))}</b></span>`;
    } else if (modesWithBeta.has(mode)) {
      $('#trig-coordinate-readout').innerHTML = `<span>Angolo x / α <b>${fmt(alpha * 180 / Math.PI, 1)}°</b></span><span>Angolo y / β <b>${fmt(beta * 180 / Math.PI, 1)}°</b></span>`;
    } else if (mode === 'periodicity') {
      const shifted = alpha + k * TAU;
      $('#trig-coordinate-readout').innerHTML = `<span>Punto iniziale <b>(${fmt(cos(alpha))}, ${fmt(sin(alpha))})</b></span><span>Dopo i giri <b>(${fmt(cos(shifted))}, ${fmt(sin(shifted))})</b></span>`;
    } else if (mode === 'duplication') {
      $('#trig-coordinate-readout').innerHTML = `<span>P(α) <b>(${fmt(cos(alpha))}, ${fmt(sin(alpha))})</b></span><span>Q(2α) <b>(${fmt(cos(2 * alpha))}, ${fmt(sin(2 * alpha))})</b></span>`;
    } else {
      const resultAngle = mode === 'symmetry' ? -alpha : mode === 'symmetry-pi-minus' ? Math.PI - alpha : Math.PI + alpha;
      $('#trig-coordinate-readout').innerHTML = `<span>Punto iniziale <b>(${fmt(cos(alpha))}, ${fmt(sin(alpha))})</b></span><span>Punto trasformato <b>(${fmt(cos(resultAngle))}, ${fmt(sin(resultAngle))})</b></span>`;
    }
    requestAnimationFrame(drawTrigCircle);
  }

  function drawTrigCircle() {
    const canvas = $('#trig-circle-canvas');
    if (!canvas) return;
    const box = canvas.getBoundingClientRect();
    if (box.width < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = box.width;
    const height = Math.max(280, box.height || 350);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width * 0.36, height * 0.37, 148);
    const pointAt = angle => ({ x: cx + radius * Math.cos(angle), y: cy - radius * Math.sin(angle) });
    const label = (text, x, y, color, align = 'left') => {
      ctx.fillStyle = color;
      ctx.font = '11px Inter, system-ui, sans-serif';
      ctx.textAlign = align;
      ctx.fillText(text, x, y);
    };
    ctx.strokeStyle = '#263750';
    ctx.lineWidth = 1;
    [-0.5, 0.5].forEach(v => {
      ctx.beginPath(); ctx.moveTo(cx - radius, cy - v * radius); ctx.lineTo(cx + radius, cy - v * radius); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + v * radius, cy - radius); ctx.lineTo(cx + v * radius, cy + radius); ctx.stroke();
    });
    ctx.strokeStyle = '#91a2b8';
    ctx.beginPath(); ctx.moveTo(cx - radius - 22, cy); ctx.lineTo(cx + radius + 22, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy + radius + 20); ctx.lineTo(cx, cy - radius - 20); ctx.stroke();
    ctx.strokeStyle = '#79b8ac'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, TAU); ctx.stroke();
    label('x · cos', cx + radius + 5, cy + 14, '#aab7c8');
    label('y · sen', cx + 7, cy - radius - 8, '#aab7c8');
    label('1', cx + radius + 4, cy - 5, '#aab7c8');
    label('−1', cx - radius - 4, cy - 5, '#aab7c8', 'right');
    label('1', cx + 7, cy - radius + 4, '#aab7c8');
    label('−1', cx + 7, cy + radius + 4, '#aab7c8');

    function drawPoint(angle, color, name, projections = false, drawRadius = true) {
      const p = pointAt(angle);
      if (drawRadius) {
        ctx.strokeStyle = color; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      if (projections) {
        ctx.strokeStyle = color; ctx.globalAlpha = 0.7; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x, cy); ctx.lineTo(cx, cy); ctx.moveTo(p.x, p.y); ctx.lineTo(cx, p.y); ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, TAU); ctx.fill();
      label(name, p.x + (p.x < cx ? -8 : 8), p.y + (p.y < cy ? -9 : 16), color, p.x < cx ? 'right' : 'left');
      return p;
    }
    function drawAngleArc(angle, color, radiusFactor = 0.25) {
      const magnitude = Math.min(Math.abs(angle), TAU);
      if (magnitude < 0.025) return;
      const arcRadius = radius * radiusFactor;
      const endAngle = -Math.sign(angle) * magnitude;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      // Canvas has y downward: a positive mathematical angle is drawn anticlockwise.
      ctx.arc(cx, cy, arcRadius, 0, endAngle, angle > 0);
      ctx.stroke();
    }
    function drawRelativeAngleArc(startAngle, deltaAngle, color, radiusFactor = 0.25) {
      const magnitude = Math.min(Math.abs(deltaAngle), TAU);
      if (magnitude < 0.025) return;
      const arcRadius = radius * radiusFactor;
      const signedDelta = Math.sign(deltaAngle) * magnitude;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      // Draw the angle from the mean direction a, not from the x-axis.
      ctx.arc(cx, cy, arcRadius, -startAngle, -(startAngle + signedDelta), deltaAngle > 0);
      ctx.stroke();
    }
    const alpha = trig.alpha;
    const beta = trig.beta;
    const mode = trig.mode;
    if (mode === 'coordinates' || mode === 'fundamental') {
      drawAngleArc(alpha, '#51d7c2');
      drawPoint(alpha, '#51d7c2', 'Pθ', true, true);
    } else if (mode === 'periodicity') {
      drawAngleArc(alpha, '#51d7c2');
      drawPoint(alpha, '#51d7c2', 'Pθ', true, true);
      drawPoint(alpha + trig.k * TAU, '#f2c76d', 'Pθ+2kπ', false, false);
      label('giri completi aggiunti', cx, 20, '#f2c76d', 'center');
    } else if (mode === 'symmetry' || mode === 'symmetry-pi-minus' || mode === 'symmetry-pi-plus') {
      const result = mode === 'symmetry' ? -alpha : mode === 'symmetry-pi-minus' ? Math.PI - alpha : Math.PI + alpha;
      drawAngleArc(alpha, '#51d7c2');
      drawAngleArc(result, '#f2c76d', 0.34);
      const originalPoint = drawPoint(alpha, '#51d7c2', 'Pθ', true, true);
      const reflectedPoint = drawPoint(result, '#f2c76d', mode === 'symmetry' ? 'P−θ' : mode === 'symmetry-pi-minus' ? 'Pπ−θ' : 'Pπ+θ', false, true);
      ctx.strokeStyle = '#f2c76d'; ctx.setLineDash([5, 4]);
      ctx.beginPath();
      if (mode === 'symmetry') { ctx.moveTo(cx - radius, cy); ctx.lineTo(cx + radius, cy); }
      else if (mode === 'symmetry-pi-minus') { ctx.moveTo(cx, cy - radius); ctx.lineTo(cx, cy + radius); }
      else { ctx.moveTo(originalPoint.x, originalPoint.y); ctx.lineTo(reflectedPoint.x, reflectedPoint.y); }
      ctx.stroke(); ctx.setLineDash([]);
    } else if (mode === 'addition' || mode === 'subtraction') {
      const result = mode === 'addition' ? alpha + beta : alpha - beta;
      drawAngleArc(alpha, '#51d7c2');
      drawAngleArc(result, '#7db7f2', 0.34);
      drawPoint(alpha, '#51d7c2', 'Pα', false, true);
      drawPoint(beta, '#f2c76d', 'Pβ', false, true);
      drawPoint(result, '#7db7f2', mode === 'addition' ? 'Pα+β' : 'Pα−β', true, true);
    } else if (mode === 'duplication') {
      drawAngleArc(alpha, '#51d7c2');
      drawAngleArc(2 * alpha, '#f2c76d', 0.34);
      drawPoint(alpha, '#51d7c2', 'Pα', true, true);
      drawPoint(2 * alpha, '#f2c76d', 'Q2α', false, true);
    } else if (mode === 'prosthaphaeresis' || mode === 'sine-difference') {
      const meanAngle = (alpha + beta) / 2;
      const halfDifference = (alpha - beta) / 2;
      const pX = pointAt(alpha);
      const pY = pointAt(beta);
      const midpoint = { x: (pX.x + pY.x) / 2, y: (pX.y + pY.y) / 2 };
      const meanDirection = pointAt(meanAngle);
      const projection = Math.cos(halfDifference);

      // The chord endpoints are the two sine arguments; their midpoint carries the semisum geometry.
      drawAngleArc(meanAngle, '#7db7f2', 0.31);
      drawRelativeAngleArc(meanAngle, halfDifference, '#51d7c2', 0.22);
      drawRelativeAngleArc(meanAngle, -halfDifference, '#f2c76d', 0.27);
      drawPoint(alpha, '#51d7c2', 'Px', false, false);
      drawPoint(beta, '#f2c76d', 'Py', false, false);
      ctx.strokeStyle = '#aab7c8'; ctx.lineWidth = 1.7; ctx.setLineDash([5, 3]);
      ctx.beginPath(); ctx.moveTo(pX.x, pX.y); ctx.lineTo(pY.x, pY.y); ctx.stroke(); ctx.setLineDash([]);

      // Show the oriented mean direction u_a and the actual midpoint M separately.
      ctx.strokeStyle = '#7db7f2'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(meanDirection.x, meanDirection.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = projection < 0 ? '#f2c76d' : '#7db7f2'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(midpoint.x, midpoint.y); ctx.stroke();
      ctx.fillStyle = '#7db7f2'; ctx.beginPath(); ctx.arc(midpoint.x, midpoint.y, 5.2, 0, TAU); ctx.fill();
      label('M · punto medio', midpoint.x + (midpoint.x < cx ? -8 : 8), midpoint.y - 9, '#7db7f2', midpoint.x < cx ? 'right' : 'left');
      label('direzione a', meanDirection.x + (meanDirection.x < cx ? -6 : 6), meanDirection.y + 13, '#7db7f2', meanDirection.x < cx ? 'right' : 'left');

      if (mode === 'prosthaphaeresis') {
        // Sum: the mean ordinate is the average of the two endpoint ordinates.
        ctx.strokeStyle = '#48cdbb'; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(midpoint.x, midpoint.y); ctx.lineTo(cx, midpoint.y); ctx.lineTo(cx, cy); ctx.stroke(); ctx.setLineDash([]);
        label('yM = sen a · cos b', cx + 7, midpoint.y - 8, '#48cdbb');
        label(projection < 0 ? 'cos b < 0 · M sul prolungamento opposto' : 'cos b ≥ 0 · M sulla direzione a', cx, 20, projection < 0 ? '#f2c76d' : '#aab7c8', 'center');
      } else {
        // Difference: compare the signed ordinates of the two endpoints.
        const bracketX = Math.min(width - 22, cx + radius + 16);
        ctx.strokeStyle = '#48cdbb'; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pX.x, pX.y); ctx.lineTo(bracketX, pX.y);
        ctx.moveTo(pY.x, pY.y); ctx.lineTo(bracketX, pY.y);
        ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = '#48cdbb'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(bracketX, pY.y); ctx.lineTo(bracketX, pX.y); ctx.stroke();
        const arrowDirection = Math.sign(pX.y - pY.y) || 1;
        const tipY = pX.y;
        ctx.beginPath(); ctx.moveTo(bracketX, tipY); ctx.lineTo(bracketX - 5, tipY - arrowDirection * 7); ctx.lineTo(bracketX + 5, tipY - arrowDirection * 7); ctx.closePath(); ctx.fillStyle = '#48cdbb'; ctx.fill();
        label('sen x − sen y', bracketX - 5, Math.max(14, (pX.y + pY.y) / 2 - 7), '#48cdbb', 'right');
        label('differenza orientata delle ordinate', cx, 20, '#aab7c8', 'center');
      }
    }
    ctx.fillStyle = '#aab7c8'; ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, TAU); ctx.fill();
    label('O', cx - 10, cy + 14, '#aab7c8');
  }

  if (trigUI.mode) {
    trigUI.mode.addEventListener('change', updateTrigExplorer);
    trigUI.unit.addEventListener('change', () => {
      // Conserva l'angolo geometrico quando si passa da gradi a radianti e viceversa.
      trig.alpha = valueFromSlider(trigUI.alpha.value, trig.unit);
      trig.beta = valueFromSlider(trigUI.beta.value, trig.unit);
      trig.unit = trigUI.unit.value;
      syncTrigSliders();
      updateTrigExplorer();
    });
    trigUI.alpha.addEventListener('input', updateTrigExplorer);
    trigUI.beta.addEventListener('input', updateTrigExplorer);
    trigUI.k.addEventListener('change', updateTrigExplorer);

    // Il punto del cerchio si può anche trascinare, oltre a usare gli slider.
    const circleCanvas = $('#trig-circle-canvas');
    let dragTarget = 'alpha';
    let pointerActive = false;
    circleCanvas.style.touchAction = 'none';
    circleCanvas.addEventListener('pointerdown', event => {
      const box = circleCanvas.getBoundingClientRect();
      const cx = box.width / 2, cy = box.height / 2;
      const radius = Math.min(box.width * 0.36, Math.max(280, box.height || 350) * 0.37, 148);
      const px = event.clientX - box.left, py = event.clientY - box.top;
      const point = angle => ({ x: cx + radius * Math.cos(angle), y: cy - radius * Math.sin(angle) });
      if (modesWithBeta.has(trig.mode)) {
        const a = point(trig.alpha), b = point(trig.beta);
        const da = Math.hypot(px - a.x, py - a.y), db = Math.hypot(px - b.x, py - b.y);
        dragTarget = Math.min(da, db) <= 24 && db < da ? 'beta' : 'alpha';
      } else dragTarget = 'alpha';
      pointerActive = true;
      circleCanvas.setPointerCapture(event.pointerId);
      event.preventDefault();
      moveCirclePoint(event);
    });
    function moveCirclePoint(event) {
      if (!pointerActive) return;
      const box = circleCanvas.getBoundingClientRect();
      const x = event.clientX - box.left - box.width / 2;
      const y = box.height / 2 - (event.clientY - box.top);
      const angle = Math.atan2(y, x);
      const value = trig.unit === 'deg' ? angle * 180 / Math.PI : angle;
      (dragTarget === 'alpha' ? trigUI.alpha : trigUI.beta).value = String(value);
      updateTrigExplorer();
      event.preventDefault();
    }
    circleCanvas.addEventListener('pointermove', moveCirclePoint);
    circleCanvas.addEventListener('pointerup', () => { pointerActive = false; });
    circleCanvas.addEventListener('pointercancel', () => { pointerActive = false; });
    updateTrigExplorer();
  }

  // -----------------------------------------------------------------------
  // LABORATORIO DI SINTESI ADDITIVA
  // Il segnale è x(t) = somma di c_n sin(2π n f_0 t).
  // Il segno di c_n distingue una componente in fase da una invertita di 180°.
  // -----------------------------------------------------------------------
  const MAX_SYNTH_PARTIALS = 24;
  const MAX_SYNTH_FREQUENCY = 18000;
  const DEFAULT_SYNTH_SAMPLE_RATE = 44100;
  const synth = {
    f0: 110,
    sampleRate: DEFAULT_SYNTH_SAMPLE_RATE,
    preset: 'sine',
    view: 'components',
    partials: Array.from({ length: MAX_SYNTH_PARTIALS }, (_, i) => ({ n: i + 1, enabled: i === 0, coefficient: i === 0 ? 1 : 0 }))
  };
  const synthColor = n => `hsl(${(164 + (n - 1) * 47) % 360} 66% 69%)`;
  let synthAudioContext = null;
  let synthAudioSource = null;

  function synthFrequencyLimit(sampleRate = synth.sampleRate) {
    return Math.min(MAX_SYNTH_FREQUENCY, sampleRate * 0.45);
  }
  function maxAllowedSynthHarmonic(sampleRate = synth.sampleRate) {
    return Math.max(0, Math.min(MAX_SYNTH_PARTIALS, Math.floor(synthFrequencyLimit(sampleRate) / synth.f0)));
  }
  function isSynthPartialAllowed(partial, sampleRate = synth.sampleRate) {
    return partial.n * synth.f0 <= synthFrequencyLimit(sampleRate);
  }
  function activeSynthPartials(sampleRate = synth.sampleRate) {
    return synth.partials.filter(p => p.enabled && Math.abs(p.coefficient) > 1e-6 && isSynthPartialAllowed(p, sampleRate));
  }
  function sampleSynth(phaseCycles) {
    return activeSynthPartials().reduce((sum, p) => sum + p.coefficient * Math.sin(TAU * p.n * phaseCycles), 0);
  }
  function markSynthCustom() {
    synth.preset = 'custom';
    $('#synth-preset').value = 'custom';
  }
  function renderSynthPartialControls() {
    const root = $('#synth-partial-controls');
    if (!root) return;
    root.innerHTML = synth.partials.map(p => `
      <div class="synth-partial-row" id="synth-row-${p.n}">
        <label class="synth-partial-enable"><input type="checkbox" id="synth-on-${p.n}" ${p.enabled ? 'checked' : ''}><span><b>${p.n === 1 ? 'Fondamentale' : p.n + 'ª armonica'}</b><small id="synth-frequency-${p.n}">${p.n} · f₀ = ${p.n * synth.f0} Hz</small></span></label>
        <div class="synth-coefficient"><input type="range" id="synth-c-${p.n}" min="-1" max="1" step="0.01" value="${p.coefficient}"><output id="synth-c-out-${p.n}">${fmt(p.coefficient, 2)}</output></div>
      </div>`).join('');
    synth.partials.forEach(p => {
      $('#synth-on-' + p.n).addEventListener('change', event => {
        p.enabled = event.target.checked;
        markSynthCustom();
        updateSynthUI();
      });
      $('#synth-c-' + p.n).addEventListener('input', event => {
        p.coefficient = Number(event.target.value);
        p.enabled = Math.abs(p.coefficient) > 1e-6;
        $('#synth-on-' + p.n).checked = p.enabled;
        $('#synth-c-out-' + p.n).textContent = fmt(p.coefficient, 2);
        markSynthCustom();
        updateSynthUI();
      });
    });
  }
  function applySynthPreset(name) {
    synth.preset = name;
    synth.partials.forEach(p => {
      const n = p.n;
      let coefficient = 0;
      let enabled = false;
      if (name === 'sine') { coefficient = n === 1 ? 1 : 0; enabled = n === 1; }
      if (name === 'saw') { coefficient = (n % 2 ? 1 : -1) / n; enabled = true; }
      if (name === 'square') { coefficient = n % 2 ? 1 / n : 0; enabled = n % 2 === 1; }
      if (name === 'triangle') { coefficient = n % 2 ? ((Math.floor((n - 1) / 2) % 2) ? -1 : 1) / (n * n) : 0; enabled = n % 2 === 1; }
      if (name === 'custom') { coefficient = p.coefficient; enabled = p.enabled; }
      p.coefficient = coefficient;
      p.enabled = enabled;
    });
    $('#synth-preset').value = name;
    renderSynthPartialControls();
    updateSynthUI();
  }
  function estimateSynthPeak() {
    let peak = 0;
    for (let i = 0; i < 2048; i++) peak = Math.max(peak, Math.abs(sampleSynth(2 * i / 2048)));
    return peak || 1;
  }
  function updateSynthUI() {
    synth.f0 = Number($('#synth-fundamental').value);
    $('#synth-fundamental-value').textContent = synth.f0 + ' Hz';
    const active = activeSynthPartials();
    const maxAllowed = maxAllowedSynthHarmonic();
    $('#synth-active-count').textContent = `${active.length} / ${MAX_SYNTH_PARTIALS}`;
    $('#synth-component-legend').innerHTML = active.map(p => `<span><i class="legend-dot" style="background:${synthColor(p.n)}"></i> H${p.n}</span>`).join('') + '<span><i class="legend-dot result"></i> Somma</span>';
    $('#synth-max-frequency').textContent = active.length ? Math.max(...active.map(p => p.n)) * synth.f0 + ' Hz' : '—';
    $('#synth-formula').textContent = active.length ? 'x(t) = Σ cₙ sen(2π n f₀ t)' : 'x(t) = 0';
    $('#synth-coefficient-summary').textContent = active.length
      ? 'Coefficienti attivi: ' + active.map(p => `c${p.n} = ${fmt(p.coefficient, 2)}`).join(' · ')
      : 'Nessuna componente attiva.';
    $('#synth-safety-note').textContent = maxAllowed < MAX_SYNTH_PARTIALS
      ? `Limite attuale: fino alla ${maxAllowed}ª armonica (${Math.round(maxAllowed * synth.f0)} Hz). Le armoniche successive restano visibili ma sono disattivate perché superano 18 kHz o il limite di Nyquist; abbassando f₀ potranno tornare disponibili.`
      : `Limite attuale: tutte le ${MAX_SYNTH_PARTIALS} parziali sono entro la banda sicura. Il limite è 18 kHz e comunque non oltre il 45% della frequenza di campionamento.`;
    synth.partials.forEach(p => {
      const allowed = isSynthPartialAllowed(p);
      const checkbox = $('#synth-on-' + p.n);
      const slider = $('#synth-c-' + p.n);
      const row = $('#synth-row-' + p.n);
      checkbox.disabled = !allowed;
      slider.disabled = !allowed;
      row.classList.toggle('is-out-of-band', !allowed);
      $('#synth-frequency-' + p.n).textContent = `${p.n} · f₀ = ${p.n * synth.f0} Hz${allowed ? '' : ' · oltre limite'}`;
    });
    const descriptions = {
      sine: 'È attiva soltanto la fondamentale: il segnale risultante è una sinusoide e lo spettro presenta una sola riga a f₀.',
      saw: 'Il modello a dente di sega comprende armoniche pari e dispari. I coefficienti alternano segno e diminuiscono in modulo come 1/n.',
      square: 'Il modello quadra comprende soltanto armoniche dispari, con coefficienti che diminuiscono in modulo come 1/n.',
      triangle: 'Il modello triangolare comprende soltanto armoniche dispari. I coefficienti diminuiscono come 1/n² e alternano segno.',
      custom: 'Configurazione personalizzata: ogni cursore modifica il coefficiente di una componente. Un coefficiente negativo inverte il segno della sinusoide, equivalente a uno sfasamento di 180°.'
    };
    const description = descriptions[synth.preset] || descriptions.custom;
    $('#synth-explanation').innerHTML = '<strong>Che cosa stai osservando</strong><p>' + description + ' La fondamentale è ' + synth.f0 + ' Hz; le armoniche attive si trovano a multipli interi di questa frequenza.</p>';
    if ($('#lab-synthesis').classList.contains('active')) requestAnimationFrame(drawSynthLab);
  }
  function synthCanvasSetup(canvas) {
    const box = canvas.getBoundingClientRect();
    if (box.width < 40) return null;
    const width = box.width;
    const height = Math.max(270, box.height || 320);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    return { ctx, width, height };
  }
  function drawSynthAxes(ctx, width, height, max, min) {
    const left = 46, right = width - 18, top = 18, bottom = height - 34;
    ctx.strokeStyle = '#34465d';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left, bottom); ctx.lineTo(right, bottom); ctx.stroke();
    const zeroY = bottom - (0 - min) / (max - min) * (bottom - top);
    ctx.strokeStyle = '#52647a'; ctx.setLineDash([3, 5]);
    ctx.beginPath(); ctx.moveTo(left, zeroY); ctx.lineTo(right, zeroY); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#91a2b8'; ctx.font = '10px Inter, system-ui, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(fmt(max, 1), left - 7, top + 4);
    ctx.fillText('0', left - 7, zeroY + 3);
    ctx.fillText(fmt(min, 1), left - 7, bottom);
    return { left, right, top, bottom };
  }
  function drawSynthComponents() {
    const setup = synthCanvasSetup($('#synth-components-canvas'));
    if (!setup) return;
    const { ctx, width, height } = setup;
    const active = activeSynthPartials();
    const extent = Math.max(2.4, active.reduce((sum, p) => sum + Math.abs(p.coefficient), 0) * 1.08);
    const axes = drawSynthAxes(ctx, width, height, extent, -extent);
    const count = 1500;
    const xAt = i => axes.left + i / (count - 1) * (axes.right - axes.left);
    const yAt = value => axes.bottom - (value + extent) / (2 * extent) * (axes.bottom - axes.top);
    active.forEach(p => {
      ctx.strokeStyle = synthColor(p.n);
      ctx.lineWidth = p.n > 12 ? 0.9 : 1.2;
      ctx.globalAlpha = p.n > 12 ? 0.48 : 0.72;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const phase = 2 * i / (count - 1);
        const x = xAt(i);
        const y = yAt(p.coefficient * Math.sin(TAU * p.n * phase));
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#e9f0f5';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const x = xAt(i), y = yAt(active.reduce((sum, p) => sum + p.coefficient * Math.sin(TAU * p.n * 2 * i / (count - 1)), 0));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#91a2b8'; ctx.font = '10px Inter, system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('0', axes.left, axes.bottom + 17);
    ctx.fillText('T₀', axes.left + (axes.right - axes.left) / 2, axes.bottom + 17);
    ctx.fillText('2T₀', axes.right, axes.bottom + 17);
    if (!active.length) { ctx.fillStyle = '#f2c76d'; ctx.fillText('Nessuna parziale attiva', width / 2, height / 2); }
  }
  function drawSynthWave() {
    const setup = synthCanvasSetup($('#synth-wave-canvas'));
    if (!setup) return;
    const { ctx, width, height } = setup;
    const peak = estimateSynthPeak();
    const axes = drawSynthAxes(ctx, width, height, peak * 1.15, -peak * 1.15);
    const count = 1000;
    ctx.strokeStyle = '#51d7c2'; ctx.lineWidth = 2.2; ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const phase = 2 * i / (count - 1);
      const value = activeSynthPartials().reduce((sum, p) => sum + p.coefficient * Math.sin(TAU * p.n * phase), 0);
      const x = axes.left + i / (count - 1) * (axes.right - axes.left);
      const y = axes.bottom - (value + peak * 1.15) / (peak * 2.3) * (axes.bottom - axes.top);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#91a2b8'; ctx.font = '10px Inter, system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('0', axes.left, axes.bottom + 17);
    ctx.fillText('T₀', axes.left + (axes.right - axes.left) / 2, axes.bottom + 17);
    ctx.fillText('2T₀', axes.right, axes.bottom + 17);
  }
  function drawSynthSpectrum() {
    const setup = synthCanvasSetup($('#synth-spectrum-canvas'));
    if (!setup) return;
    const { ctx, width, height } = setup;
    const left = 46, right = width - 18, top = 18, bottom = height - 46;
    const active = activeSynthPartials();
    const max = Math.max(1, ...active.map(p => Math.abs(p.coefficient))) * 1.12;
    ctx.strokeStyle = '#34465d'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left, bottom); ctx.lineTo(right, bottom); ctx.stroke();
    ctx.fillStyle = '#91a2b8'; ctx.font = '10px Inter, system-ui, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(fmt(max, 2), left - 7, top + 3); ctx.fillText('0', left - 7, bottom + 3);
    const step = (right - left) / MAX_SYNTH_PARTIALS;
    synth.partials.forEach(p => {
      const allowed = isSynthPartialAllowed(p);
      const x = left + (p.n - 0.5) * step;
      const amplitude = p.enabled && allowed ? Math.abs(p.coefficient) : 0;
      const y = bottom - amplitude / max * (bottom - top);
      ctx.strokeStyle = allowed ? synthColor(p.n) : '#425166';
      ctx.lineWidth = Math.max(2.5, Math.min(5, step * 0.24));
      if (!allowed) ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(x, bottom); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = allowed ? '#aab9c9' : '#65758a'; ctx.textAlign = 'center';
      ctx.font = '8px Inter, system-ui, sans-serif';
      ctx.fillText(String(p.n), x, bottom + 13);
      if (p.n === 1 || p.n % 2 === 0) {
        ctx.font = '7px Inter, system-ui, sans-serif';
        ctx.fillText(String(p.n * synth.f0), x, bottom + 27);
      }
    });
    ctx.fillStyle = '#91a2b8'; ctx.font = '9px Inter, system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ordine armonico (Hn) · frequenza selezionata in Hz', (left + right) / 2, height - 3);
    if (!active.length) { ctx.fillStyle = '#f2c76d'; ctx.fillText('Nessuna componente selezionata', width / 2, height / 2); }
  }
  function drawSynthLab() {
    if (synth.view === 'components') drawSynthComponents();
    else if (synth.view === 'wave') drawSynthWave();
    else drawSynthSpectrum();
  }
  function setSynthView(view) {
    synth.view = view;
    $$('.synth-view-tab').forEach(button => {
      const active = button.dataset.synthView === view;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    $$('.synth-plot-view').forEach(panel => {
      const active = panel.id === 'synth-view-' + view;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    requestAnimationFrame(drawSynthLab);
  }
  function stopSynthAudio(button) {
    if (!synthAudioSource) return;
    try { synthAudioSource.stop(); } catch { /* already stopped */ }
    synthAudioSource = null;
    if (button && button.dataset.idleHtml) button.innerHTML = button.dataset.idleHtml;
  }
  function playSynthAudio() {
    const button = $('#play-synth');
    if (synthAudioSource) { stopSynthAudio(button); return; }
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    if (!synthAudioContext) synthAudioContext = new Context();
    synthAudioContext.resume().then(() => {
      const sampleRate = synthAudioContext.sampleRate;
      synth.sampleRate = sampleRate;
      updateSynthUI();
      const duration = 2.2;
      const buffer = synthAudioContext.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
      const data = buffer.getChannelData(0);
      const active = activeSynthPartials(sampleRate);
      let peak = 0;
      for (let i = 0; i < data.length; i++) {
        const phase = synth.f0 * i / sampleRate;
        data[i] = active.reduce((sum, p) => sum + p.coefficient * Math.sin(TAU * p.n * phase), 0);
        peak = Math.max(peak, Math.abs(data[i]));
      }
      if (peak < 1e-8) {
        const toast = $('#toast');
        if (toast) { toast.textContent = 'Attiva almeno una parziale per ascoltare il segnale.'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }
        return;
      }
      for (let i = 0; i < data.length; i++) data[i] *= 0.82 / peak;
      synthAudioSource = synthAudioContext.createBufferSource();
      synthAudioSource.buffer = buffer;
      synthAudioSource.connect(synthAudioContext.destination);
      synthAudioSource.onended = () => { synthAudioSource = null; button.innerHTML = button.dataset.idleHtml; };
      synthAudioSource.start();
      button.textContent = '■ Ferma la riproduzione';
    });
  }

  if ($('#synth-partial-controls')) {
    renderSynthPartialControls();
    updateSynthUI();
    $('#synth-fundamental').addEventListener('input', updateSynthUI);
    $('#synth-preset').addEventListener('change', event => applySynthPreset(event.target.value));
    $$('.synth-view-tab').forEach(button => button.addEventListener('click', () => setSynthView(button.dataset.synthView)));
    const playButton = $('#play-synth');
    playButton.dataset.idleHtml = '<span class="play-icon">▶</span> Ascolta il suono risultante';
    playButton.addEventListener('click', playSynthAudio);
  }

  // L'app esistente gestisce la navigazione e le classi active; questo script
  // ridisegna i canvas dopo il cambio di sezione/laboratorio.
  document.addEventListener('click', event => {
    const proofOpen = event.target.closest('[data-prostaferesis-open]');
    const proofClose = event.target.closest('[data-prostaferesis-close]');
    const proofPanel = $('#prostaferesis-study');
    if (proofOpen && proofPanel) { proofPanel.hidden = false; proofOpen.setAttribute('aria-expanded', 'true'); proofPanel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    if (proofClose && proofPanel) { proofPanel.hidden = true; $$('[data-prostaferesis-open]').forEach(button => button.setAttribute('aria-expanded', 'false')); }
    const lab = event.target.closest('.lab-tab[data-lab="synthesis"], [data-open-lab="synthesis"]');
    if (lab) setTimeout(drawSynthLab, 50);
    const labsView = event.target.closest('[data-view="labs"], [data-view-link="labs"]');
    if (labsView) setTimeout(drawSynthLab, 50);
    const formula = event.target.closest('[data-view="formulas"], [data-view-link="formulas"]');
    if (formula) setTimeout(drawTrigCircle, 50);
  });
  window.addEventListener('resize', () => {
    clearTimeout(window.__sonoraExtraResize);
    window.__sonoraExtraResize = setTimeout(() => { drawTrigCircle(); drawSynthLab(); }, 100);
  });
  setTimeout(() => { drawTrigCircle(); drawSynthLab(); }, 80);
})();
