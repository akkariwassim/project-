
export interface Event {
  id: number;
  title: string;
  description: string;
  image: string;
  price: number;
  location: string;
  date: string;
  category: string;
  featured: boolean;
  gallery: string[];
}

const events: Event[] = [
  {
    id: 1,
    title: "Soirée Djerba Paradise",
    description: "Profitez d'une soirée inoubliable au bord de la mer à Djerba avec de la musique électronique, des spectacles de feu et un buffet traditionnel tunisien. Venez avec vos amis pour célébrer l'été dans un cadre exceptionnel avec vue sur la mer Méditerranée.",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=2070",
    price: 120,
    location: "Plage de Sidi Mahres, Djerba",
    date: "2025-07-15",
    category: "Party",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070",
      "https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?q=80&w=2326",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070"
    ]
  },
  {
    id: 2,
    title: "Festival des Couleurs - Hammamet",
    description: "Le festival des couleurs revient à Hammamet pour sa 5ème édition! Venez participer à cette célébration haute en couleur avec de la musique traditionnelle et moderne, des ateliers de peinture et une ambiance festive garantie tout au long de la journée.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070",
    price: 85,
    location: "Medina de Hammamet",
    date: "2025-07-25",
    category: "Festival",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?q=80&w=2326",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070",
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2062"
    ]
  },
  {
    id: 3,
    title: "Soirée Traditionnelle à Sidi Bou Said",
    description: "Découvrez l'authenticité tunisienne lors d'une soirée traditionnelle dans le magnifique village de Sidi Bou Said. Au programme: musique arabo-andalouse, dégustation de thé à la menthe et de pâtisseries tunisiennes, le tout dans un cadre bleu et blanc emblématique.",
    image: "https://images.unsplash.com/photo-1548248823-ce16a73b6d49?q=80&w=2148",
    price: 95,
    location: "Café des Délices, Sidi Bou Said",
    date: "2025-08-05",
    category: "Cultural",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2070",
      "https://images.unsplash.com/photo-1496337589254-7e19d01cec44?q=80&w=2155",
      "https://images.unsplash.com/photo-1549473448-5d7196c91f48?q=80&w=2070"
    ]
  },
  {
    id: 4,
    title: "Beach Party Sousse",
    description: "La plus grande beach party de l'été à Sousse! DJs internationaux, animations, spectacles aquatiques et cocktails exclusifs vous attendent sur la plage privée de l'hôtel Marhaba. Une fête qui se poursuivra jusqu'au lever du soleil!",
    image: "https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?q=80&w=2326",
    price: 150,
    location: "Plage Marhaba, Sousse",
    date: "2025-08-15",
    category: "Party",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=2070",
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2062"
    ]
  },
  {
    id: 5,
    title: "Soirée Jasmin - Tunis",
    description: "Une soirée élégante dans les jardins historiques du Belvédère. Ambiance raffinée, cocktails signature, buffet gastronomique et musique live pour une expérience inoubliable sous les étoiles de la capitale tunisienne.",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2062",
    price: 200,
    location: "Parc du Belvédère, Tunis",
    date: "2025-08-30",
    category: "Gala",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070",
      "https://images.unsplash.com/photo-1496337589254-7e19d01cec44?q=80&w=2155",
      "https://images.unsplash.com/photo-1549473448-5d7196c91f48?q=80&w=2070"
    ]
  },
  {
    id: 6,
    title: "Festival des Arts - Carthage",
    description: "Le prestigieux Festival International de Carthage revient cet été avec une programmation exceptionnelle mêlant musique, danse et théâtre dans le cadre majestueux de l'amphithéâtre romain de Carthage.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2070",
    price: 110,
    location: "Amphithéâtre de Carthage",
    date: "2025-07-20",
    category: "Festival",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1496337589254-7e19d01cec44?q=80&w=2155",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070",
      "https://images.unsplash.com/photo-1549473448-5d7196c91f48?q=80&w=2070"
    ]
  }
];

export default events;
