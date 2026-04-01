// ── Season metadata ─────────────────────────────────────────────────────────
const seasonMeta = {
  kharif:     { label: 'Kharif',     info: 'Jun–Nov · Monsoon', color: '#2d8653', mult: 1.18 },
  rabi:       { label: 'Rabi',       info: 'Oct–Mar · Winter',  color: '#4aad72', mult: 1.12 },
  zaid:       { label: 'Zaid',       info: 'Mar–Jun · Summer',  color: '#c9a84c', mult: 0.95 },
  whole_year: { label: 'Whole Year', info: 'Annual Crop',        color: '#7dd3a8', mult: 1.05 },
  summer:     { label: 'Summer',     info: 'Mar–Jun',            color: '#e07a5f', mult: 0.90 },
  winter:     { label: 'Winter',     info: 'Oct–Feb',            color: '#5b8dd9', mult: 1.08 },
};

// ── Season chip ──────────────────────────────────────────────────────────────
document.getElementById('season').addEventListener('change', function () {
  const chip = document.getElementById('seasonChip');
  const dot  = document.getElementById('seasonChipDot');
  const txt  = document.getElementById('seasonChipText');
  const meta = seasonMeta[this.value];
  if (meta) {
    dot.style.background   = meta.color;
    chip.style.borderColor = meta.color;
    chip.style.color       = meta.color;
    chip.style.background  = meta.color + '18';
    txt.textContent        = meta.info;
    chip.classList.add('visible');
  } else {
    chip.classList.remove('visible');
  }
});

// ── Crop badge ───────────────────────────────────────────────────────────────
const cropEmoji = {
  rice: '🌾', wheat: '🌾', maize: '🌽', bajra: '🌾', jowar: '🌾', barley: '🌾',
  chickpea: '🫘', lentil: '🫘', pigeonpea: '🫘', moong: '🫘', urad: '🫘',
  soybean: '🌱', sunflower: '🌻', groundnut: '🥜', mustard: '🌼', sesame: '🌱',
  cotton: '🌿', sugarcane: '🎋', jute: '🌿', tobacco: '🍃',
  potato: '🥔', tomato: '🍅', onion: '🧅', brinjal: '🍆',
};

document.getElementById('crop').addEventListener('change', function () {
  const badge = document.getElementById('cropBadge');
  const text  = document.getElementById('cropBadgeText');
  if (this.value) {
    text.textContent = (cropEmoji[this.value] || '🌿') + ' ' + this.options[this.selectedIndex].text;
    badge.classList.add('visible');
  } else {
    badge.classList.remove('visible');
  }
});

// ── Progress bars ─────────────────────────────────────────────────────────────
const fieldRanges = {
  nitrogen:         { min: 0,   max: 300, barId: 'bar-nitrogen' },
  phosphorus:       { min: 0,   max: 300, barId: 'bar-phosphorus' },
  potassium:        { min: 0,   max: 300, barId: 'bar-potassium' },
  temperature:      { min: -10, max: 60,  barId: 'bar-temperature' },
  soilPh:           { min: 0,   max: 14,  barId: 'bar-soilPh' },
  soilMoisture:     { min: 0,   max: 100, barId: 'bar-soilMoisture' },
  organicCarbon:    { min: 0,   max: 10,  barId: 'bar-organicCarbon' },
  groundwaterLevel: { min: 0,   max: 200, barId: 'bar-groundwaterLevel' },
};

Object.keys(fieldRanges).forEach(id => {
  const input = document.getElementById(id);
  const bar   = document.getElementById(fieldRanges[id].barId);
  const { min, max } = fieldRanges[id];
  input.addEventListener('input', () => {
    const val = parseFloat(input.value);
    if (!isNaN(val)) {
      bar.style.width = Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100)) + '%';
      input.classList.remove('invalid');
    } else {
      bar.style.width = '0%';
    }
  });
});

// ── Crop recommendations database ────────────────────────────────────────────
const cropRecommendations = {
  rice: {
    fertilizers: [
      { name: 'Urea', dosage: '120-150 kg/ha', purpose: 'Primary nitrogen source for vegetative growth and tillering', timing: 'Split application: 50% at transplanting, 25% at tillering, 25% at panicle initiation' },
      { name: 'DAP (Diammonium Phosphate)', dosage: '60-80 kg/ha', purpose: 'Phosphorus for root development and grain formation', timing: 'Full dose as basal application before transplanting' },
      { name: 'Muriate of Potash (MOP)', dosage: '40-60 kg/ha', purpose: 'Potassium for disease resistance and grain quality', timing: 'Split: 50% basal, 50% at panicle initiation' }
    ],
    pesticides: [
      { name: 'Chlorpyrifos 20% EC', dosage: '2.5 L/ha', purpose: 'Control stem borers and leaf folders', timing: 'Apply at early tillering and heading stage' },
      { name: 'Carbendazim 50% WP', dosage: '1 kg/ha', purpose: 'Fungicide for blast and sheath blight control', timing: 'Spray at disease appearance, repeat after 15 days' },
      { name: 'Tricyclazole 75% WP', dosage: '0.6 kg/ha', purpose: 'Preventive control of rice blast disease', timing: 'Apply at tillering and booting stage' }
    ]
  },
  wheat: {
    fertilizers: [
      { name: 'Urea', dosage: '100-130 kg/ha', purpose: 'Nitrogen for grain protein and biomass', timing: 'Split: 50% at sowing, 25% at CRI, 25% at jointing' },
      { name: 'Single Super Phosphate (SSP)', dosage: '75-100 kg/ha', purpose: 'Phosphorus for root and spike development', timing: 'Full dose at sowing time' },
      { name: 'Potassium Sulfate', dosage: '30-40 kg/ha', purpose: 'Improves grain filling and lodging resistance', timing: 'Apply at crown root initiation stage' }
    ],
    pesticides: [
      { name: 'Mancozeb 75% WP', dosage: '2 kg/ha', purpose: 'Control leaf rust and brown rust', timing: 'Spray at flag leaf emergence' },
      { name: 'Propiconazole 25% EC', dosage: '0.5 L/ha', purpose: 'Systemic fungicide for powdery mildew', timing: 'Apply at first symptom appearance' },
      { name: 'Chlorpyrifos 20% EC', dosage: '2 L/ha', purpose: 'Control aphids and termites', timing: 'Seed treatment and foliar spray if needed' }
    ]
  },
  maize: {
    fertilizers: [
      { name: 'Urea', dosage: '150-200 kg/ha', purpose: 'High nitrogen requirement for rapid vegetative growth', timing: 'Split: 25% at sowing, 50% at knee-high, 25% at tasseling' },
      { name: 'DAP', dosage: '100-125 kg/ha', purpose: 'Phosphorus for early root establishment', timing: 'Full dose as basal at sowing' },
      { name: 'MOP', dosage: '50-75 kg/ha', purpose: 'Potassium for stalk strength and grain filling', timing: 'Split application at sowing and knee-high stage' }
    ],
    pesticides: [
      { name: 'Cypermethrin 10% EC', dosage: '0.5 L/ha', purpose: 'Control fall armyworm and stem borers', timing: 'Apply when larvae are young, repeat every 7-10 days' },
      { name: 'Azoxystrobin 23% SC', dosage: '1 L/ha', purpose: 'Fungicide for turcicum leaf blight', timing: 'Preventive spray at 6-leaf stage' },
      { name: 'Emamectin Benzoate 5% SG', dosage: '0.4 kg/ha', purpose: 'Effective against fall armyworm', timing: 'Early whorl stage application' }
    ]
  },
  cotton: {
    fertilizers: [
      { name: 'Urea', dosage: '120-150 kg/ha', purpose: 'Nitrogen for vegetative and reproductive growth', timing: 'Split: 25% at sowing, 50% at square formation, 25% at flowering' },
      { name: 'DAP', dosage: '80-100 kg/ha', purpose: 'Phosphorus for boll development', timing: 'Full basal dose at sowing' },
      { name: 'MOP', dosage: '60-80 kg/ha', purpose: 'Improves fiber quality and boll retention', timing: 'Split at sowing and square formation' }
    ],
    pesticides: [
      { name: 'Imidacloprid 17.8% SL', dosage: '0.5 L/ha', purpose: 'Control sucking pests like aphids, jassids, whitefly', timing: 'Spray at early pest incidence' },
      { name: 'Profenofos 50% EC', dosage: '2 L/ha', purpose: 'Control bollworms and pink bollworm', timing: 'Apply at flowering and boll formation stage' },
      { name: 'Tebuconazole 25% EC', dosage: '0.5 L/ha', purpose: 'Fungicide for wilt and boll rot', timing: 'Preventive spray at square formation' }
    ]
  },
  sugarcane: {
    fertilizers: [
      { name: 'Urea', dosage: '200-250 kg/ha', purpose: 'High nitrogen for tillering and cane elongation', timing: 'Split: 25% at planting, 50% at 45 DAP, 25% at 90 DAP' },
      { name: 'SSP', dosage: '150-200 kg/ha', purpose: 'Phosphorus for root development', timing: 'Full dose at planting in furrows' },
      { name: 'MOP', dosage: '100-125 kg/ha', purpose: 'Potassium for sugar accumulation', timing: 'Split at planting and 60 DAP' }
    ],
    pesticides: [
      { name: 'Chlorpyrifos 20% EC', dosage: '3 L/ha', purpose: 'Control early shoot borer and root borer', timing: 'Soil application at planting' },
      { name: 'Carbofuran 3% CG', dosage: '33 kg/ha', purpose: 'Systemic control of shoot borer', timing: 'Apply in furrows at planting' },
      { name: 'Propiconazole 25% EC', dosage: '1 L/ha', purpose: 'Control red rot and smut diseases', timing: 'Spray at first symptom appearance' }
    ]
  },
  potato: {
    fertilizers: [
      { name: 'Urea', dosage: '80-100 kg/ha', purpose: 'Nitrogen for foliage development', timing: 'Split: 50% at planting, 25% at 30 DAP, 25% at hilling' },
      { name: 'DAP', dosage: '100-120 kg/ha', purpose: 'Phosphorus crucial for tuber formation', timing: 'Full basal dose at planting' },
      { name: 'MOP', dosage: '80-100 kg/ha', purpose: 'Potassium for tuber size and starch content', timing: 'Split at planting and earthing up' }
    ],
    pesticides: [
      { name: 'Mancozeb 75% WP', dosage: '2.5 kg/ha', purpose: 'Control late blight disease', timing: 'Preventive spray from 45 DAP, repeat every 7-10 days' },
      { name: 'Metalaxyl 8% + Mancozeb 64% WP', dosage: '2.5 kg/ha', purpose: 'Systemic control of late blight', timing: 'Apply at disease onset' },
      { name: 'Imidacloprid 17.8% SL', dosage: '0.3 L/ha', purpose: 'Control aphids (virus vectors)', timing: 'Spray at early crop stage' }
    ]
  },
  tomato: {
    fertilizers: [
      { name: 'Urea', dosage: '100-120 kg/ha', purpose: 'Nitrogen for vegetative growth and fruit set', timing: 'Split weekly doses from 15 DAT' },
      { name: 'DAP', dosage: '120-150 kg/ha', purpose: 'Phosphorus for flowering and fruiting', timing: 'Basal dose before transplanting' },
      { name: 'Potassium Nitrate', dosage: '50-75 kg/ha', purpose: 'Improves fruit quality, color, and shelf life', timing: 'Weekly fertigation during fruiting' }
    ],
    pesticides: [
      { name: 'Chlorothalonil 75% WP', dosage: '2 kg/ha', purpose: 'Control early and late blight', timing: 'Preventive spray from flowering stage' },
      { name: 'Acetamiprid 20% SP', dosage: '0.1 kg/ha', purpose: 'Control whitefly and leaf miners', timing: 'Apply at first pest appearance' },
      { name: 'Carbendazim 50% WP', dosage: '0.5 kg/ha', purpose: 'Fungicide for damping off and wilt', timing: 'Soil drench at transplanting' }
    ]
  },
  soybean: {
    fertilizers: [
      { name: 'DAP', dosage: '100-125 kg/ha', purpose: 'Starter phosphorus for nodulation', timing: 'Full basal dose at sowing' },
      { name: 'MOP', dosage: '40-50 kg/ha', purpose: 'Potassium for pod filling', timing: 'Apply at sowing' },
      { name: 'Rhizobium Culture', dosage: '10 packets/ha', purpose: 'Biological nitrogen fixation', timing: 'Seed treatment before sowing' }
    ],
    pesticides: [
      { name: 'Quinalphos 25% EC', dosage: '2 L/ha', purpose: 'Control girdle beetle and defoliators', timing: 'Spray at pod formation stage' },
      { name: 'Chlorothalonil 75% WP', dosage: '1.5 kg/ha', purpose: 'Control rust and anthracnose', timing: 'Preventive spray at flowering' },
      { name: 'Triazophos 40% EC', dosage: '1.5 L/ha', purpose: 'Control pod borer complex', timing: 'Apply at pod initiation and repeat after 15 days' }
    ]
  }
};

// ── Default recommendations for unlisted crops ───────────────────────────────
const defaultRecommendations = {
  fertilizers: [
    { name: 'NPK Complex (20:20:20)', dosage: '100-150 kg/ha', purpose: 'Balanced nutrition for overall growth', timing: 'Split application at vegetative and reproductive stages' },
    { name: 'Organic Compost', dosage: '5-8 tonnes/ha', purpose: 'Improve soil structure and microbial activity', timing: 'Apply before planting as basal' },
    { name: 'Micronutrient Mix', dosage: 'As per soil test', purpose: 'Address specific deficiencies', timing: 'Foliar spray during critical growth stages' }
  ],
  pesticides: [
    { name: 'Neem Oil 1500 ppm', dosage: '2.5 L/ha', purpose: 'Organic pest control for various insects', timing: 'Preventive spray every 15 days' },
    { name: 'Trichoderma viride', dosage: '2.5 kg/ha', purpose: 'Biological control of soil-borne diseases', timing: 'Mix with FYM before application' },
    { name: 'Copper Oxychloride 50% WP', dosage: '2 kg/ha', purpose: 'Broad-spectrum fungicide', timing: 'Preventive spray at disease-prone stages' }
  ]
};

// ── Soil parameter analysis ──────────────────────────────────────────────────
function analyzeSoilParameters(data) {
  const analysis = [];
  if (data.ph < 5.5)       analysis.push({ param: 'pH',        status: 'low',  label: 'Acidic',      action: 'Apply lime @ 2-4 tonnes/ha' });
  else if (data.ph > 7.8)  analysis.push({ param: 'pH',        status: 'high', label: 'Alkaline',    action: 'Apply gypsum @ 3-5 tonnes/ha' });
  else                     analysis.push({ param: 'pH',        status: 'good', label: 'Optimal' });

  if (data.n < 50)         analysis.push({ param: 'N',         status: 'low',  label: 'Deficient',   action: 'Increase urea dose by 25%' });
  else if (data.n > 250)   analysis.push({ param: 'N',         status: 'high', label: 'Excess',      action: 'Reduce nitrogen application' });
  else                     analysis.push({ param: 'N',         status: 'good', label: 'Adequate' });

  if (data.p < 25)         analysis.push({ param: 'P',         status: 'low',  label: 'Low',         action: 'Apply rock phosphate or DAP' });
  else                     analysis.push({ param: 'P',         status: 'good', label: 'Sufficient' });

  if (data.k < 30)         analysis.push({ param: 'K',         status: 'low',  label: 'Deficient',   action: 'Apply MOP @ 50-75 kg/ha' });
  else                     analysis.push({ param: 'K',         status: 'good', label: 'Adequate' });

  if (data.moisture < 25)  analysis.push({ param: 'Moisture',  status: 'low',  label: 'Dry',         action: 'Increase irrigation frequency' });
  else if (data.moisture > 75) analysis.push({ param: 'Moisture', status: 'high', label: 'Waterlogged', action: 'Improve drainage system' });
  else                     analysis.push({ param: 'Moisture',  status: 'good', label: 'Optimal' });

  if (data.organic < 0.3)  analysis.push({ param: 'Organic C', status: 'low',  label: 'Poor',        action: 'Add FYM @ 10-15 tonnes/ha' });
  else                     analysis.push({ param: 'Organic C', status: 'good', label: 'Good' });

  return analysis;
}

function calculateImprovement(analysis) {
  let improvement = 0;
  analysis.forEach(item => {
    if (item.status === 'low')  improvement += 8;
    if (item.status === 'high') improvement += 5;
  });
  return Math.min(improvement + Math.floor(Math.random() * 8) + 5, 35);
}

// ── Form submit ──────────────────────────────────────────────────────────────
document.getElementById('predictForm').addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  ['nitrogen', 'phosphorus', 'potassium', 'temperature', 'soilPh', 'soilMoisture', 'organicCarbon', 'groundwaterLevel'].forEach(id => {
    const el = document.getElementById(id);
    if (el.value === '' || isNaN(parseFloat(el.value))) {
      el.classList.add('invalid'); valid = false;
      setTimeout(() => el.classList.remove('invalid'), 800);
    }
  });

  ['district', 'season', 'crop', 'soilType'].forEach(id => {
    const el = document.getElementById(id);
    if (!el.value) {
      el.classList.add('invalid'); valid = false;
      setTimeout(() => el.classList.remove('invalid'), 800);
    }
  });

  if (!valid) return;

  const btn     = document.getElementById('predictBtn');
  const spinner = document.getElementById('spinner');
  btn.classList.add('loading');
  spinner.style.display = 'block';
  document.getElementById('resultArea').classList.remove('visible');
  document.getElementById('recommendationsArea').classList.remove('visible');

  setTimeout(() => {
    const n           = parseFloat(document.getElementById('nitrogen').value);
    const p           = parseFloat(document.getElementById('phosphorus').value);
    const k           = parseFloat(document.getElementById('potassium').value);
    const t           = parseFloat(document.getElementById('temperature').value);
    const ph          = parseFloat(document.getElementById('soilPh').value);
    const moisture    = parseFloat(document.getElementById('soilMoisture').value);
    const organic     = parseFloat(document.getElementById('organicCarbon').value);
    const groundwater = parseFloat(document.getElementById('groundwaterLevel').value);
    const season      = document.getElementById('season').value;
    const soilType    = document.getElementById('soilType').value;
    const cropEl      = document.getElementById('crop');
    const distEl      = document.getElementById('district');
    const cropValue   = cropEl.value;

    // ── Prediction formula ─────────────────────────────────────────────────
    const tBonus        = t > 15 && t < 35 ? 1.15 : 0.85;
    const sMult         = seasonMeta[season]?.mult || 1;
    const phBonus       = ph >= 6.0 && ph <= 7.5 ? 1.10 : 0.92;
    const moistureBonus = moisture >= 30 && moisture <= 70 ? 1.12 : 0.88;
    const organicBonus  = organic >= 0.5 && organic <= 2.0 ? 1.08 : 0.95;
    const gwBonus       = groundwater >= 5 && groundwater <= 50 ? 1.05 : 0.92;
    const soilMult      = { clay: 0.95, loam: 1.15, sandy: 0.88, silty: 1.05, peaty: 1.10, chalky: 0.90 };

    const base   = (n * 0.8) + (p * 1.2) + (k * 0.9);
    const yield_ = Math.round(base * tBonus * sMult * phBonus * moistureBonus *
                               organicBonus * gwBonus * (soilMult[soilType] || 1) * 2.8);

    // ── Accuracy calculation ───────────────────────────────────────────────
    const cropOptimalRanges = {
      rice:      { n:{min:80,max:150,weight:0.15},  p:{min:30,max:60,weight:0.12},  k:{min:30,max:60,weight:0.12},  temp:{min:20,max:35,weight:0.15}, ph:{min:5.5,max:7.0,weight:0.12}, moisture:{min:50,max:80,weight:0.15}, organic:{min:0.8,max:2.0,weight:0.10}, groundwater:{min:10,max:100,weight:0.09} },
      wheat:     { n:{min:100,max:150,weight:0.15}, p:{min:40,max:80,weight:0.13},  k:{min:20,max:50,weight:0.11},  temp:{min:12,max:25,weight:0.16}, ph:{min:6.0,max:7.5,weight:0.13}, moisture:{min:25,max:50,weight:0.14}, organic:{min:0.5,max:1.5,weight:0.10}, groundwater:{min:15,max:50,weight:0.08} },
      maize:     { n:{min:120,max:180,weight:0.16}, p:{min:50,max:90,weight:0.13},  k:{min:40,max:80,weight:0.12},  temp:{min:18,max:32,weight:0.15}, ph:{min:5.8,max:7.0,weight:0.12}, moisture:{min:35,max:65,weight:0.14}, organic:{min:0.7,max:2.0,weight:0.10}, groundwater:{min:20,max:60,weight:0.08} },
      cotton:    { n:{min:100,max:140,weight:0.14}, p:{min:40,max:70,weight:0.12},  k:{min:50,max:90,weight:0.14},  temp:{min:21,max:35,weight:0.16}, ph:{min:6.0,max:7.5,weight:0.12}, moisture:{min:30,max:60,weight:0.14}, organic:{min:0.6,max:1.8,weight:0.10}, groundwater:{min:15,max:70,weight:0.08} },
      sugarcane: { n:{min:150,max:220,weight:0.16}, p:{min:60,max:100,weight:0.12}, k:{min:80,max:120,weight:0.13}, temp:{min:20,max:35,weight:0.15}, ph:{min:6.0,max:7.5,weight:0.11}, moisture:{min:60,max:85,weight:0.15}, organic:{min:1.0,max:2.5,weight:0.10}, groundwater:{min:20,max:80,weight:0.08} },
      potato:    { n:{min:60,max:100,weight:0.14},  p:{min:50,max:90,weight:0.14},  k:{min:70,max:110,weight:0.15}, temp:{min:15,max:25,weight:0.16}, ph:{min:5.2,max:6.5,weight:0.13}, moisture:{min:40,max:70,weight:0.13}, organic:{min:1.0,max:2.5,weight:0.09}, groundwater:{min:25,max:100,weight:0.06} },
      tomato:    { n:{min:80,max:120,weight:0.15},  p:{min:60,max:100,weight:0.14}, k:{min:50,max:90,weight:0.14},  temp:{min:18,max:30,weight:0.16}, ph:{min:6.0,max:7.0,weight:0.13}, moisture:{min:50,max:75,weight:0.13}, organic:{min:1.2,max:3.0,weight:0.09}, groundwater:{min:15,max:50,weight:0.06} },
      soybean:   { n:{min:20,max:40,weight:0.10},   p:{min:50,max:90,weight:0.16},  k:{min:30,max:60,weight:0.14},  temp:{min:20,max:32,weight:0.16}, ph:{min:6.0,max:7.0,weight:0.14}, moisture:{min:35,max:65,weight:0.14}, organic:{min:0.8,max:2.2,weight:0.10}, groundwater:{min:20,max:80,weight:0.06} },
    };

    const defaultRanges = {
      n:{min:60,max:140,weight:0.14}, p:{min:30,max:80,weight:0.14}, k:{min:30,max:70,weight:0.14},
      temp:{min:15,max:32,weight:0.15}, ph:{min:6.0,max:7.5,weight:0.13},
      moisture:{min:30,max:70,weight:0.14}, organic:{min:0.5,max:2.0,weight:0.10},
      groundwater:{min:10,max:80,weight:0.06}
    };

    const ranges = cropOptimalRanges[cropValue] || defaultRanges;

    function calcParamScore(value, min, max) {
      if (value >= min && value <= max) {
        const mid = (min + max) / 2;
        const range = (max - min) / 2;
        const deviation = Math.abs(value - mid) / range;
        return 100 - (deviation * 15);
      } else if (value < min) {
        return Math.max(50, 85 - ((min - value) / min * 100));
      } else {
        return Math.max(50, 85 - ((value - max) / max * 80));
      }
    }

    const soilTypeAccuracy = { clay: 0.92, loam: 1.0, sandy: 0.88, silty: 0.95, peaty: 0.93, chalky: 0.90 };
    const seasonAccuracy   = { kharif: 1.0, rabi: 1.0, zaid: 0.95, whole_year: 0.92, summer: 0.93, winter: 0.96 };

    let totalAccuracy = 0;
    totalAccuracy += calcParamScore(n,           ranges.n.min,           ranges.n.max)           * ranges.n.weight;
    totalAccuracy += calcParamScore(p,           ranges.p.min,           ranges.p.max)           * ranges.p.weight;
    totalAccuracy += calcParamScore(k,           ranges.k.min,           ranges.k.max)           * ranges.k.weight;
    totalAccuracy += calcParamScore(t,           ranges.temp.min,        ranges.temp.max)        * ranges.temp.weight;
    totalAccuracy += calcParamScore(ph,          ranges.ph.min,          ranges.ph.max)          * ranges.ph.weight;
    totalAccuracy += calcParamScore(moisture,    ranges.moisture.min,    ranges.moisture.max)    * ranges.moisture.weight;
    totalAccuracy += calcParamScore(organic,     ranges.organic.min,     ranges.organic.max)     * ranges.organic.weight;
    totalAccuracy += calcParamScore(groundwater, ranges.groundwater.min, ranges.groundwater.max) * ranges.groundwater.weight;
    totalAccuracy *= (soilTypeAccuracy[soilType] || 0.90);
    totalAccuracy *= (seasonAccuracy[season]     || 0.92);

    const conf = Math.round(Math.min(98, Math.max(65, totalAccuracy)));

    // ── Update result UI ───────────────────────────────────────────────────
    document.getElementById('resultValue').textContent     = yield_.toLocaleString();
    document.getElementById('metaCrop').textContent        = cropEl.options[cropEl.selectedIndex].text;
    document.getElementById('metaSeason').textContent      = seasonMeta[season]?.label || season;
    document.getElementById('metaDistrict').textContent    = distEl.value;
    document.getElementById('confidenceLabel').textContent = conf + '% confidence';

    document.getElementById('resultArea').classList.add('visible');
    setTimeout(() => { document.getElementById('confidenceFill').style.width = conf + '%'; }, 250);

    // ── Recommendations ────────────────────────────────────────────────────
    const recs         = cropRecommendations[cropValue] || defaultRecommendations;
    const soilAnalysis = analyzeSoilParameters({ ph, n, p, k, moisture, organic });

    document.getElementById('healthGrid').innerHTML = soilAnalysis.map(item => {
      const cls = item.status === 'good' ? 'health-good' : item.status === 'low' ? 'health-low' : 'health-high';
      return `<div class="health-badge ${cls}" title="${item.action || 'Optimal level'}">
        <span class="health-badge-label">${item.param}</span>
        <span class="health-badge-status">${item.label}</span>
      </div>`;
    }).join('');

    document.getElementById('fertilizerRecs').innerHTML = recs.fertilizers.map(f => `
      <div class="rec-card">
        <div class="rec-card-header">
          <div class="rec-card-name">${f.name}</div>
          <div class="rec-card-dosage">${f.dosage}</div>
        </div>
        <div class="rec-card-purpose">${f.purpose}</div>
        <div class="rec-card-timing">${f.timing}</div>
      </div>`).join('');

    document.getElementById('pesticideRecs').innerHTML = recs.pesticides.map(p => `
      <div class="rec-card">
        <div class="rec-card-header">
          <div class="rec-card-name">${p.name}</div>
          <div class="rec-card-dosage">${p.dosage}</div>
        </div>
        <div class="rec-card-purpose">${p.purpose}</div>
        <div class="rec-card-timing">${p.timing}</div>
      </div>`).join('');

    const improvement = calculateImprovement(soilAnalysis);
    document.getElementById('improvementValue').textContent = '+' + improvement + '%';

    document.getElementById('recommendationsArea').classList.add('visible');
    btn.classList.remove('loading');
    spinner.style.display = 'none';
  }, 1600);
});