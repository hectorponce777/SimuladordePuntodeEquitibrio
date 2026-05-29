export interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: string;
  demandShift: number; // -25 to 25
  supplyShift: number; // -25 to 25
  category: 'Mercado' | 'Clima' | 'Gubernamental' | 'Tecnología';
  story: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  context: string;
  options: {
    id: string;
    text: string;
    description: string;
    demandShift: number;
    supplyShift: number;
  }[];
  correctOptionId: string;
  explanation: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'base',
    title: 'Equilibrio de Mercado Inicial',
    description: 'Estado neutral con oferta y demanda balanceadas.',
    icon: 'Activity',
    demandShift: 0,
    supplyShift: 0,
    category: 'Mercado',
    story: 'El mercado está en su estado natural. No hay factores externos drásticos que alteren el comportamiento de compradores y vendedores.'
  },
  {
    id: 'viral_campaign',
    title: 'Campaña Viral Excitante',
    description: 'Un video en redes sociales hace que el producto se vuelva sumamente popular.',
    icon: 'Sparkles',
    demandShift: 20,
    supplyShift: 0,
    category: 'Mercado',
    story: '¡Increíble! Un creador de contenido famoso elogió el producto en un video viral. Millones de jóvenes ahora quieren comprarlo, disparando la demanda hacia la derecha.'
  },
  {
    id: 'crop_destroy',
    title: 'Tormenta Climatológica',
    description: 'Mal clima destruye invernaderos y áreas de siembra clave.',
    icon: 'CloudLightning',
    demandShift: 0,
    supplyShift: -20,
    category: 'Clima',
    story: 'Graves tormentas e inundaciones han afectado las principales zonas de abasto. Es mucho más costoso y escaso cosechar/producir el artículo, reduciendo la oferta (desplazamiento a la izquierda).'
  },
  {
    id: 'government_subsidy',
    title: 'Subsidio a Productores',
    description: 'El gobierno otorga un pago de apoyo por cada unidad producida.',
    icon: 'Coins',
    demandShift: 0,
    supplyShift: 18,
    category: 'Gubernamental',
    story: 'El gobierno implementa un programa de apoyo económico. Esto reduce los costos directos de producción, haciendo que los emprendedores estén dispuestos a vender más a menor precio, desplazando la oferta a la derecha.'
  },
  {
    id: 'obsolesence',
    title: 'Estudios de Salud Negativos',
    description: 'Un alarmante estudio científico advierte de efectos secundarios molestos.',
    icon: 'ShieldAlert',
    demandShift: -22,
    supplyShift: 0,
    category: 'Gubernamental',
    story: 'Asociaciones médicas recomiendan reducir el consumo del producto tras detectar compuestos alergénicos. La confianza de los clientes se desploma, contrayendo la demanda enormemente.'
  },
  {
    id: 'super_robots',
    title: 'Robots Ultra-Eficientes',
    description: 'Nuevas máquinas reducen a la mitad el tiempo de armado del producto.',
    icon: 'Cpu',
    demandShift: 0,
    supplyShift: 24,
    category: 'Tecnología',
    story: '¡La era de la automatización! Se introducen brazos robóticos de alta precisión en las líneas de producción. Los costos caen drásticamente y la capacidad de producción masiva se expande, desplazando la oferta a la derecha.'
  },
  {
    id: 'inflation_crisis',
    title: 'Crisis de Alta Inflación',
    description: 'Sube la renta, los servicios públicos y caen los salarios de la gente.',
    icon: 'TrendingUp',
    demandShift: -15,
    supplyShift: -15,
    category: 'Mercado',
    story: 'Una crisis general provoca que los compradores tengan menos dinero disponible (baja demanda) y, a su vez, los fabricantes asumen rentas y electricidad más caras (baja oferta). Ambas curvas se desplazan a la izquierda.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Si se inventa una máquina de coser que fabrica pantalones en una décima parte del tiempo habitual, ¿qué pasará en el mercado de pantalones?',
    context: 'Caso: Innovación en maquinaria textil.',
    options: [
      {
        id: 'a',
        text: 'La oferta aumenta (se desplaza a la derecha)',
        description: 'Mejora la tecnología de producción.',
        demandShift: 0,
        supplyShift: 20
      },
      {
        id: 'b',
        text: 'La demanda disminuye (se desplaza a la izquierda)',
        description: 'Los compradores pierden interés.',
        demandShift: -15,
        supplyShift: 0
      },
      {
        id: 'c',
        text: 'La oferta disminuye (se desplaza a la izquierda)',
        description: 'La producción se vuelve más difícil o cara.',
        demandShift: 0,
        supplyShift: -20
      }
    ],
    correctOptionId: 'a',
    explanation: '¡Excelente! Una mejora tecnológica abarata y acelera el proceso productivo, permitiendo a los vendedores producir mucha más cantidad a un menor costo. Esto es un aumento de la oferta (desplazamiento a la derecha).'
  },
  {
    id: 2,
    question: 'Por el inicio del calor de verano, el helado de chocolate se vuelve increíblemente deseable para todos. ¿Qué ocurre con las curvas de helado?',
    context: 'Caso: Cambio en los gustos y temporada.',
    options: [
      {
        id: 'a',
        text: 'La oferta aumenta (se desplaza a la derecha)',
        description: 'Se fabrican más helados instantáneamente sin costo extra.',
        demandShift: 0,
        supplyShift: 20
      },
      {
        id: 'b',
        text: 'La demanda aumenta (se desplaza a la derecha)',
        description: 'Los deseos y preferencias por comprar crecen sustancialmente.',
        demandShift: 20,
        supplyShift: 0
      },
      {
        id: 'c',
        text: 'La demanda disminuye (se desplaza a la izquierda)',
        description: 'El helado pierde atractivo.',
        demandShift: -15,
        supplyShift: 0
      }
    ],
    correctOptionId: 'b',
    explanation: '¡Correcto! Los factores climáticos y las tendencias estacionales cambian el deseo de los consumidores directos. Al subir su preferencia por helados en verano, la curva de demanda se desplaza significativamente a la derecha (aumenta).'
  },
  {
    id: 3,
    question: 'El gobierno impone un nuevo impuesto directo sobre la venta de refrescos azucarados para combatir la diabetes. ¿Cuál es el impacto inmediato?',
    context: 'Caso: Medida tributaria de salud pública.',
    options: [
      {
        id: 'a',
        text: 'Aumento de la demanda por refrescos.',
        description: 'A la gente le gustan más al pagar impuestos.',
        demandShift: 15,
        supplyShift: 0
      },
      {
        id: 'b',
        text: 'Disminución de la oferta (desplazamiento a la izquierda).',
        description: 'Para las embotelladoras se vuelve más costoso comercializar el producto.',
        demandShift: 0,
        supplyShift: -20
      },
      {
        id: 'c',
        text: 'Aumento de la oferta.',
        description: 'Se produce más cantidad ahora.',
        demandShift: 0,
        supplyShift: 20
      }
    ],
    correctOptionId: 'b',
    explanation: '¡Exacto! Los impuestos se consideran costos de producción adicionales impuestos por ley. Ya que elevan los gastos de comercialización, los productores ofrecerán menos helados/refrescos a cada nivel de precios, desplazando la oferta a la izquierda.'
  },
  {
    id: 4,
    question: 'Si una famosa celebridad de la música aparece en un comercial diciendo que DETESTA usar calzado deportivo de lona. ¿Qué ocurre en ese mercado?',
    context: 'Caso: Mala publicidad de líderes de opinión.',
    options: [
      {
        id: 'a',
        text: 'Desplazamiento de la demanda a la izquierda.',
        description: 'El público imita al artista y pierde interés.',
        demandShift: -20,
        supplyShift: 0
      },
      {
        id: 'b',
        text: 'Pérdida de la capacidad técnica de los zapateros (oferta izquierda).',
        description: 'Los zapateros olvidan cómo construir calzados.',
        demandShift: 0,
        supplyShift: -15
      },
      {
        id: 'c',
        text: 'Aumento de la demanda.',
        description: 'Quieren imitar lo contrario del artista.',
        demandShift: 20,
        supplyShift: 0
      }
    ],
    correctOptionId: 'a',
    explanation: '¡Bien contestado! La desaprobación pública de un influencer de gran alcance actúa devaluando la imagen del bien. La curva de demanda se reduce y contrae hacia la izquierda.'
  }
];
