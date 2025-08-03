/* script.js */
const ramos = [
  // 1er Año
  { ciclo: 'Ciclo I', nombre: 'anatomía fisiológica I', requisitos: [] },
  { ciclo: 'Ciclo I', nombre: 'bioecología', requisitos: [] },
  { ciclo: 'Ciclo I', nombre: 'enfermería y sus dimensiones teórico prácticas', requisitos: [] },
  { ciclo: 'Ciclo I', nombre: 'lenguaje y comunicación', requisitos: [] },
  { ciclo: 'Ciclo I', nombre: 'lógica', requisitos: [] },
  { ciclo: 'Ciclo I', nombre: 'metodología del trabajo intelectual', requisitos: [] },

  { ciclo: 'Ciclo II', nombre: 'anatomía fisiológica II', requisitos: ['anatomía fisiológica I'] },
  { ciclo: 'Ciclo II', nombre: 'cuidados fundamentales de enfermería', requisitos: ['enfermería y sus dimensiones teórico prácticas', 'anatomía fisiológica I'] },
  { ciclo: 'Ciclo II', nombre: 'economía aplicada a la salud', requisitos: [] },
  { ciclo: 'Ciclo II', nombre: 'historia de la enfermería del Perú y del mundo', requisitos: [] },
  { ciclo: 'Ciclo II', nombre: 'historia de la iglesia', requisitos: [] },
  { ciclo: 'Ciclo II', nombre: 'metodología de la investigación científica', requisitos: ['metodología del trabajo intelectual'] },
  { ciclo: 'Ciclo II', nombre: 'programa de cómputo I', requisitos: [] },

  // 2do Año
  { ciclo: 'Ciclo III', nombre: 'biofísica', requisitos: ['anatomía fisiológica II'] },
  { ciclo: 'Ciclo III', nombre: 'cuidados en salud materna perinatal', requisitos: ['cuidados fundamentales de enfermería', 'anatomía fisiológica II'] },
  { ciclo: 'Ciclo III', nombre: 'enfoque psicosocial de la salud y la enfermería', requisitos: [] },
  { ciclo: 'Ciclo III', nombre: 'filosofía', requisitos: [] },
  { ciclo: 'Ciclo III', nombre: 'matemática aplicada', requisitos: ['lógica'] },
  { ciclo: 'Ciclo III', nombre: 'microbiología y parasitología', requisitos: ['bioecología'] },
  { ciclo: 'Ciclo III', nombre: 'programa de cómputo II', requisitos: ['programa de cómputo I'] },
  { ciclo: 'Ciclo III', nombre: 'psicología en salud', requisitos: [] },

  { ciclo: 'Ciclo IV', nombre: 'antropología filosófica', requisitos: ['filosofía'] },
  { ciclo: 'Ciclo IV', nombre: 'bioquímica', requisitos: ['biofísica'] },
  { ciclo: 'Ciclo IV', nombre: 'cuidado al niño y adolescente sano', requisitos: ['cuidados en salud materna perinatal', 'microbiología y parasitología'] },
  { ciclo: 'Ciclo IV', nombre: 'farmacología', requisitos: ['anatomía fisiológica II'] },
  { ciclo: 'Ciclo IV', nombre: 'inglés básico I', requisitos: [] },
  { ciclo: 'Ciclo IV', nombre: 'seminario: técnicas e instrumentos para la investigación', requisitos: ['metodología de la investigación científica'] },

  // 3er Año
  { ciclo: 'Ciclo V', nombre: 'cuidado al niño y adolescente con problemas de salud', requisitos: ['cuidado al niño y adolescente sano', 'farmacología'] },
  { ciclo: 'Ciclo V', nombre: 'educación en enfermería', requisitos: ['metodología del trabajo intelectual'] },
  { ciclo: 'Ciclo V', nombre: 'fe y cultura', requisitos: ['antropología filosófica'] },
  { ciclo: 'Ciclo V', nombre: 'inglés especializado', requisitos: ['inglés básico I'] },
  { ciclo: 'Ciclo V', nombre: 'seminario taller de farmacoterapia', requisitos: ['farmacología'] },

  { ciclo: 'Ciclo VI', nombre: 'cristología', requisitos: ['fe y cultura'] },
  { ciclo: 'Ciclo VI', nombre: 'cuidado al adulto con problemas de salud de menor complejidad', requisitos: ['cuidado al niño y adolescente con problemas de salud'] },
  { ciclo: 'Ciclo VI', nombre: 'desarrollo personal y liderazgo', requisitos: [] },
  { ciclo: 'Ciclo VI', nombre: 'dirección de personas', requisitos: [] },
  { ciclo: 'Ciclo VI', nombre: 'enfermería y salud ocupacional', requisitos: [] },

  // 4to Año
  { ciclo: 'Ciclo VII', nombre: 'cuidados al adulto con problemas de salud de mayor complejidad', requisitos: ['cuidado al adulto con problemas de salud de menor complejidad'] },
  { ciclo: 'Ciclo VII', nombre: 'legislación en salud', requisitos: [] },
  { ciclo: 'Ciclo VII', nombre: 'marketing', requisitos: ['dirección de personas'] },
  { ciclo: 'Ciclo VII', nombre: 'moral católica', requisitos: ['cristología'] },
  { ciclo: 'Ciclo VII', nombre: 'seminario: enfoques emergentes de la investigación cualitativa en salud', requisitos: ['seminario: técnicas e instrumentos para la investigación'] },

  { ciclo: 'Ciclo VIII', nombre: 'administración y gerencia en enfermería', requisitos: ['marketing', 'cuidados al adulto con problemas de salud de mayor complejidad'] },
  { ciclo: 'Ciclo VIII', nombre: 'doctrina social de la iglesia', requisitos: ['moral católica'] },
  { ciclo: 'Ciclo VIII', nombre: 'proyectos de desarrollo en salud', requisitos: ['marketing'] },
  { ciclo: 'Ciclo VIII', nombre: 'tesis I', requisitos: ['seminario: enfoques emergentes de la investigación cualitativa en salud'] },

  // 5to Año
  { ciclo: 'Ciclo IX', nombre: 'alta dirección', requisitos: ['dirección de personas'] },
  { ciclo: 'Ciclo IX', nombre: 'cuidados de salud a los grupos humanos', requisitos: ['administración y gerencia en enfermería'] },
  { ciclo: 'Ciclo IX', nombre: 'deontología', requisitos: ['doctrina social de la iglesia'] },
  { ciclo: 'Ciclo IX', nombre: 'enfermería avanzada', requisitos: [] },
  { ciclo: 'Ciclo IX', nombre: 'tesis II', requisitos: ['tesis I'] },

  { ciclo: 'Ciclo X', nombre: 'internado', requisitos: ['cuidados de salud a los grupos humanos', 'alta dirección', 'deontología', 'tesis II', 'programa de cómputo II', 'inglés especializado', 'enfermería avanzada'] },
  { ciclo: 'Ciclo X', nombre: 'tesis III', requisitos: ['tesis II'] },
];

const malla = document.getElementById('malla');
const ciclosUnicos = [...new Set(ramos.map(r => r.ciclo))];

const estadoGuardado = JSON.parse(localStorage.getItem('ramosAprobados')) || [];

ciclosUnicos.forEach(ciclo => {
  const contenedor = document.createElement('div');
  contenedor.className = 'ciclo';
  const titulo = document.createElement('h2');
  titulo.textContent = ciclo;
  contenedor.appendChild(titulo);

  ramos.filter(r => r.ciclo === ciclo).forEach(ramo => {
    const div = document.createElement('div');
    div.classList.add('ramo');
    div.textContent = ramo.nombre;
    div.dataset.nombre = ramo.nombre;
    if (estadoGuardado.includes(ramo.nombre)) div.classList.add('aprobado');
    contenedor.appendChild(div);
  });

  malla.appendChild(contenedor);
});

const actualizarEstado = () => {
  document.querySelectorAll('.ramo').forEach(div => {
    const ramo = ramos.find(r => r.nombre === div.dataset.nombre);
    const aprobados = document.querySelectorAll('.ramo.aprobado');
    const aprobadosNombres = Array.from(aprobados).map(d => d.dataset.nombre);
    const habilitado = ramo.requisitos.every(r => aprobadosNombres.includes(r));
    if (habilitado && !div.classList.contains('aprobado')) {
      div.classList.remove('bloqueado');
    }
    if (!habilitado && !div.classList.contains('aprobado') && ramo.requisitos.length) {
      div.classList.add('bloqueado');
    }
  });
  guardarProgreso();
};

const guardarProgreso = () => {
  const aprobados = Array.from(document.querySelectorAll('.ramo.aprobado'))
    .map(div => div.dataset.nombre);
  localStorage.setItem('ramosAprobados', JSON.stringify(aprobados));
};

malla.addEventListener('click', e => {
  if (e.target.classList.contains('ramo') && !e.target.classList.contains('bloqueado')) {
    e.target.classList.toggle('aprobado');
    actualizarEstado();
  }
});

document.querySelectorAll('.ramo').forEach(div => {
  const nombre = div.dataset.nombre;
  if (estadoGuardado.includes(nombre)) {
    div.classList.add('aprobado');
  }
});

actualizarEstado();