
export interface Testimonial {
  id: number;
  content: string;
  author: string;
  title: string;
  avatar: string;
  rating: number;
  company: string;
  logo: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    content: "A Exertion Solutions implementou um sistema de gestão integral que transformou completamente nossos processos internos. A solução se adaptou perfeitamente às nossas necessidades e conseguimos total visibilidade de nossas operações.",
    author: "Luciana Mendoza",
    title: "CTO, Grupo Industrial Argentino",
    avatar: "https://randomuser.me/api/portraits/women/32.jpg",
    rating: 5,
    company: "Grupo Industrial Argentino",
    logo: "https://placehold.co/200x80/e4e4e7/71717a?text=GIA&font=opensans"
  },
  {
    id: 2,
    content: "A melhoria em nosso sistema de gestão implementada pela Exertion foi fundamental para nosso crescimento. A otimização de processos e a integração de módulos personalizados nos permitiu reduzir custos operacionais em 25%.",
    author: "Martín Rodríguez",
    title: "Diretor de Operações, Finanças do Sul",
    avatar: "https://randomuser.me/api/portraits/men/41.jpg",
    rating: 5,
    company: "Finanças do Sul",
    logo: "https://placehold.co/200x80/e4e4e7/71717a?text=FdS&font=opensans"
  },
  {
    id: 3,
    content: "Graças à Exertion conseguimos obter a certificação ISO 9001 para nosso sistema de gestão. Sua assessoria e as ferramentas implementadas foram fundamentais para cumprir com todos os requisitos normativos em tempo recorde.",
    author: "Gabriela Fernández",
    title: "Gerente de TI, Saúde Integral",
    avatar: "https://randomuser.me/api/portraits/women/63.jpg",
    rating: 4,
    company: "Saúde Integral",
    logo: "https://placehold.co/200x80/e4e4e7/71717a?text=Saude+Integral&font=opensans"
  },
  {
    id: 4,
    content: "A transformação digital que a Exertion Solutions implementou em nossa empresa revolucionou a forma de trabalhar. Passamos de processos manuais para um ecossistema totalmente digital, melhorando a eficiência e a comunicação interna.",
    author: "Diego Bianchi",
    title: "CEO, Logística Pampeana",
    avatar: "https://randomuser.me/api/portraits/men/76.jpg",
    rating: 5,
    company: "Logística Pampeana",
    logo: "https://placehold.co/200x80/e4e4e7/71717a?text=LP&font=opensans"
  },
  {
    id: 5,
    content: "A automação de processos em nosso sistema de gestão desenvolvida pela Exertion nos permitiu reduzir erros humanos e economizar mais de 30 horas semanais em tarefas administrativas. Um investimento que se pagou sozinho em menos de 6 meses.",
    author: "Valentina Gómez",
    title: "Oficial de Segurança, SegurData",
    avatar: "https://randomuser.me/api/portraits/women/41.jpg",
    rating: 5,
    company: "SegurData",
    logo: "https://placehold.co/200x80/e4e4e7/71717a?text=SegurData&font=opensans"
  }
];
