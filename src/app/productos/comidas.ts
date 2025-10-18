export type Categorias = {
  asados: Food[];
  arepas: Food[];
  platanos: Food[];
};

export type Food = {
  name: string;
  description: string[];
  price: number;
  image: string;
};

export const data: Categorias = {
  asados: [
    {
      name: 'Carne Asada',
      description: [
        'Corte jugoso a la parrilla',
        'Marinada con especias caseras',
        'Acompañada con papas criollas y guacamole',
      ],
      price: 18000,
      image: 'carne.jpg',
    },
    {
      name: 'Punta de Anca',
      description: [
        'Corte tierno y sabroso',
        'Sellado al carbón para mantener los jugos',
        'Ideal para compartir en familia',
      ],
      price: 22000,
      image: 'filete.jpg',
    },
    {
      name: 'Churrasco',
      description: [
        'Corte grueso y suave',
        'Adobado con ajo, pimienta y un toque de limón',
        'Servido con ensalada fresca y arepa',
      ],
      price: 25000,
      image: 'chuleta.jpg',
    },
    {
      name: 'Pechuga a la Plancha',
      description: [
        'Pollo fresco y bien sazonado',
        'Cocinado al punto en plancha caliente',
        'Acompañado con arroz y patacones',
      ],
      price: 16000,
      image: 'ensalada.jpg',
    },
  ],
    arepas: [
  {
    name: "Arepa Rellena de Carne Desmechada",
    description: [
      "Arepa doradita al carbón",
      "Rellena con carne desmechada y queso fundido",
      "Toque de guacamole y salsas de la casa"
    ],
    price: 14000,
    image: "arepas1.jpg"
  },
  {
    name: "Arepa Rellena de Pollo",
    description: [
      "Pollo desmenuzado con mayonesa y ajo",
      "Queso doble crema derretido",
      "Servida con papitas trituradas encima"
    ],
    price: 13000,
    image: "arepas2.jpg"
  },
  {
    name: "Arepa Rellena Mixta",
    description: [
      "Combinación de carne y pollo",
      "Queso derretido y salsas al gusto",
      "Perfecta para los que quieren probar de todo"
    ],
    price: 15000,
    image: "arepas3.jpg"
  },
  {
    name: "Arepa Rellena de Chorizo",
    description: [
      "Chorizo artesanal picado finamente",
      "Acompañado con hogao y queso fundido",
      "Arepa tostada al punto ideal"
    ],
    price: 14000,
    image: "arepas4.jpg"
  }
],

  platanos: [
    {
    name: "Plátano Relleno de Carne",
    description: [
      "Plátano maduro horneado al punto perfecto",
      "Relleno con carne desmechada y queso fundido",
      "Cubierto con salsa rosada y trocitos de tocineta"
    ],
    price: 15000,
    image: "platanos1.jpg"
  },
  {
    name: "Plátano Relleno de Pollo",
    description: [
      "Plátano maduro dulce y suave",
      "Relleno con pollo desmenuzado y maíz tierno",
      "Toque de queso doble crema derretido"
    ],
    price: 14000,
    image: "platanos2.jpg"
  },
  {
    name: "Plátano Relleno Mixto",
    description: [
      "Combinación de carne y pollo desmechados",
      "Queso mozzarella derretido al horno",
      "Decorado con papitas trituradas y salsa de la casa"
    ],
    price: 16000,
    image: "platanos3.jpg"
  },
  {
    name: "Plátano Relleno de Chorizo",
    description: [
      "Plátano maduro asado lentamente",
      "Relleno con chorizo artesanal y hogao criollo",
      "Toque final de queso gratinado"
    ],
    price: 15000,
    image: "platanos4.jpg"
  }
  ],
};
