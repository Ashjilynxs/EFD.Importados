import { useEffect, useMemo, useState } from "react";
import styles from "./Perfumes.module.css";
import { Link } from "react-router-dom";

const perfumes = [
  {
    id: 1,
    name: "Atheeri",
    brand: "Lattafa",
    family: "Oriental Floral",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 419.99,
    oldPrice: null,
    image: "/atheeri.png",
    badge: "MAIS VENDIDO",
    inStock: true,
    description: `O Atheeri, da Lattafa, é uma fragrância feminina que combina delicadeza, elegância e sofisticação em uma composição envolvente e moderna. Criado para mulheres que apreciam perfumes refinados, oferece uma assinatura olfativa que equilibra notas florais, frutadas e cremosas, proporcionando uma experiência marcante e inesquecível.

Sua abertura luminosa desperta os sentidos e evolui para um coração floral delicado, enquanto a base quente e aveludada garante excelente fixação e uma projeção equilibrada. O resultado é uma fragrância feminina, sofisticada e versátil, perfeita para quem deseja transmitir charme, confiança e personalidade.

Com a qualidade reconhecida da Lattafa, o Atheeri destaca-se pelo excelente desempenho, acabamento refinado e um perfil olfativo que une o luxo da perfumaria árabe à elegância contemporânea.`,

origin: "Emirados Arabes Unidos",
  occasion: "Ideal para o dia a dia, encontros e ocasiões especiais.",
  longevity: "6 a 8 horas",


  notes: {
    top: ["Flor de maracujá" , "Gota de orvalho"],
    heart: ["Orquídea", "Jasmim"],
    base: ["Baunilha", "Madeira de âmbar"],
  },
  },
  {
    id: 2,
    name: "Sabah Al Ward",
    brand: "Al Wataniah",
    family: "Âmbar floral",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 169,
    oldPrice: null,
    image: "/sabah.png",
    inStock: true,
    badge: "DESTAQUE",

    description: `O Sabah Al Ward, da Al Wataniah, é uma fragrância feminina que traduz elegância, delicadeza e sofisticação em uma composição floral envolvente. Inspirado na beleza das flores e na feminilidade contemporânea, oferece uma assinatura olfativa refinada que combina frescor, romantismo e um toque de sensualidade.

Sua abertura luminosa evolui para um coração floral harmonioso, enquanto as notas quentes e envolventes da base proporcionam excelente fixação e uma projeção equilibrada. O resultado é uma fragrância sofisticada, marcante e extremamente versátil, perfeita para mulheres que desejam expressar charme e personalidade.

Com excelente desempenho e qualidade reconhecida, o Sabah Al Ward destaca-se como uma das fragrâncias femininas mais elegantes da Al Wataniah, unindo o luxo da perfumaria árabe a um excelente custo-benefício.`,
  
origin: "Emirados Arabes Unidos",
  occasion: "Ideal para o dia a dia, encontros, jantares e ocasiões especiais.",
  longevity: "8 a 10 horas",


  notes: {
    top: ["Pimenta rosa" , "Mandarina"],
    heart: ["Vagem de cacau", "Flor de Laranjeira", "Jasmim Sambac"],
    base: ["Baunilha", "Fava tonka", "Patchouli"],
  },
},
  {
    id: 4,
    name: "Secret Lovers",
    brand: "Arqus",
    family: "Oriental frutado",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 189,
    oldPrice: null,
    image: "/secret.png",
    badge: "MAIS VENDIDO",
    inStock: true,

    description: `O Secret Lovers, da Arqus, é uma fragrância feminina que combina delicadeza, sensualidade e sofisticação em uma composição moderna e envolvente. Desenvolvido para mulheres que desejam destacar sua personalidade com elegância, oferece uma assinatura olfativa marcante que transmite charme e feminilidade desde as primeiras notas.

Sua abertura delicada evolui para um coração floral sofisticado, enquanto as notas quentes e envolventes da base garantem excelente fixação e uma projeção equilibrada. O resultado é uma fragrância elegante, romântica e memorável, perfeita para quem aprecia perfumes femininos com presença e delicadeza.

Com excelente desempenho e acabamento refinado, o Secret Lovers destaca-se pela qualidade da Arqus e pelo ótimo custo-benefício, sendo uma excelente escolha para mulheres que buscam uma fragrância sofisticada e irresistível.`,

  origin: "Emirados Arabes Unidos",
  occasion: "Ideal para encontros, jantares, festas e ocasiões especiais.",
  longevity: "6 a 10 horas",


  notes: {
    top: ["Framboesa" , "Groselha preta"],
    heart: ["Rosa", "Jasmim", "Orquídea"],
    base: ["Baunilha", "Almíscar", "Patchouli" , "Sândalo", "Cedro"],
  },
  },
  {
    id: 5,
    name: "Invoke",
    brand: "Vûrv",
    family: "Amadeirado floral",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 180,
    oldPrice: null,
    image: "/invoke.png",
    badge: "NOVO",
    inStock: false,

    description: `O Invoke, da Vûrv, é uma fragrância feminina que combina delicadeza, elegância e sofisticação em uma composição moderna e envolvente. Criado para mulheres que desejam transmitir confiança e feminilidade, oferece uma assinatura olfativa refinada que encanta desde as primeiras notas.

Sua abertura leve e luminosa evolui para um coração floral harmonioso, enquanto as notas quentes e envolventes da base proporcionam excelente fixação e uma projeção equilibrada. O resultado é uma fragrância versátil, elegante e marcante, perfeita para quem busca um perfume que une delicadeza e personalidade.

Com excelente desempenho e acabamento sofisticado, o Invoke destaca-se pela qualidade da Vûrv e pelo ótimo custo-benefício, sendo uma excelente escolha para mulheres que apreciam fragrâncias femininas modernas e memoráveis.`,

  origin: "Emirados Arabes Unidos",
  occasion: "Ideal para o dia a dia, trabalho, encontros e ocasiões especiais.",
  longevity: "6 a 10 horas",


  notes: {
    top: ["Bergamota", "Pera", "Frutas cítricas suaves"],
    heart: ["Rosa", "Jasmim", "Flores brancas"],
    base: ["Baunilha", "Almíscar branco", "Cedro" , "Âmbar"],
  },
  },
   {
    id: 6,
    name: "Symphony Notte",
    brand: "L'Affair",
    family: "Oriental baunilha",
    concentration: "Eau de Parfum",
    gender: "Unissex",
    size: "100 ml",
    price: 180,
    oldPrice: null,
    image: "/symphony.png",
    badge: null,
    inStock: true,
    
    description: `O Symphony Notte, da L'Affair, é uma fragrância unissex que combina elegância, intensidade e sofisticação em uma composição envolvente e contemporânea. Desenvolvido para quem aprecia perfumes marcantes, oferece uma assinatura olfativa refinada que equilibra notas frutadas, florais e amadeiradas com perfeição.

Sua abertura vibrante desperta os sentidos e evolui para um coração sofisticado, enquanto as notas quentes e ambaradas da base garantem excelente fixação e uma projeção marcante. O resultado é uma fragrância luxuosa, moderna e memorável, capaz de transmitir personalidade e exclusividade em cada borrifada.

Com excelente desempenho e um perfil olfativo inspirado na alta perfumaria, o Symphony Notte destaca-se pela qualidade da Fragrance World, tornando-se uma excelente escolha para quem busca um perfume elegante, versátil e de presença marcante.`,

  origin: "Emirados Arabes Unidos",
  occasion: "Ideal para jantares, encontros, festas e ocasiões especiais.",
  longevity: "6 a 8 horas",


  notes: {
    top: ["Limão", "Laranja"],
    heart: ["Notas frutadas", "Caramelo"],
    base: ["Madeira seca", "Âmbar"],
  },
  },
  {
    id: 7,
    name: "Sabah al Ward Sugar",
    brand: "Al Wataniah",
    family: "Oriental Floral",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 169,
    oldPrice: null,
    image: "/sugar.png",
    badge: "DESTAQUE",
    inStock: true,

    description: `O Sabah Al Ward Sugar, da Al Wataniah, é uma fragrância feminina que encanta pela combinação irresistível de frutas vermelhas, flores delicadas e um fundo cremoso e adocicado. Sua composição moderna entrega uma experiência olfativa envolvente, unindo feminilidade, elegância e um toque gourmand na medida certa.

A abertura revela uma explosão suculenta de morango, framboesa, mirtilo, groselha preta e cereja, evoluindo para um coração floral de jasmim e violeta. As notas de almíscar, baunilha, pétalas de rosa, âmbar e cashmeran proporcionam um acabamento sofisticado, com excelente fixação e uma projeção marcante.

Com um perfil doce e refinado, o Sabah Al Ward Sugar tornou-se um dos destaques da Al Wataniah para quem procura uma fragrância feminina moderna, envolvente e de excelente desempenho.`,

  origin: "Emirados Arabes Unidos",
  occasion: "Ideal para encontros, jantares, festas e ocasiões especiais.",
  longevity: "6 a 8 horas",


  notes: {
    top: ["Morango", "Framboesa", "Mirtilo", "Groselha Preta", "Cereja"],
    heart: ["Jasmim", "Violeta"],
    base: ["Almíscar", "Pétalas de Rosa", "Baunilha", "Musgo de Carvalho", "Âmbar", "Cashmeran" , "Patchouli"],
  },
  },
  {
    id: 8,
    name: "Cassandra Rose",
    brand: "Jeanne Arthes",
    family: "Floral frutado",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 126.50,
    oldPrice: null,
    image: "/cassandra.png",
    badge: null,
    inStock: true,

     description:`O Cassandra Rose Intense, da Jeanne Arthes, é uma fragrância feminina que combina delicadeza, romantismo e sofisticação em uma composição floral envolvente. Inspirado na elegância das rosas, oferece uma assinatura olfativa refinada que transmite charme, feminilidade e personalidade desde as primeiras notas.

Sua abertura fresca e luminosa evolui para um coração floral rico, onde a rosa se destaca com elegância, enquanto as notas quentes da base proporcionam excelente fixação e uma projeção equilibrada. O resultado é uma fragrância marcante, delicada e sofisticada, ideal para mulheres que apreciam perfumes florais com personalidade.

Com excelente desempenho e um perfil olfativo elegante, o Cassandra Rose Intense destaca-se pela qualidade da Jeanne Arthes, sendo uma excelente escolha para quem busca um perfume feminino refinado e inesquecível.`,

  origin: "França",
  occasion: "Ideal para o dia a dia, encontros e ocasiões especiais.",
  longevity: "5 a 6 horas",


  notes: {
    top: ["Erva doce", "Bergamota"],
    heart: ["Rosa", "Pêonia"],
    base: ["Almíscar"],
  },
  },
  {
    id: 9,
    name: "Yara Collection",
    brand: "Lattafa",
    family: "Floral Frutal Gourmand",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "4x5 ml",
    price: 162.25,
    oldPrice: null,
    image: "/kit yara mini.png",
    badge: "DESTAQUE",
    inStock: true,

    description: `O Yara Collection é um elegante kit com quatro fragrâncias femininas inspiradas na linha Yara, reunindo diferentes estilos olfativos em uma única coleção. Cada perfume oferece uma personalidade única, permitindo explorar desde aromas doces e cremosos até notas florais e frutadas, ideais para diferentes momentos e preferências.

Com excelente fixação e qualidade, o kit é perfeito para quem deseja conhecer a coleção Yara, variar a fragrância conforme o humor ou presentear alguém especial. Uma combinação que une sofisticação, versatilidade e o charme da perfumaria árabe em um único conjunto.`,

  origin: "Emirados Árabes Unidos",
  occasion: "Ideal para quem gosta de variar a fragrância ao longo da semana ou escolher o perfume de acordo com cada momento. O kit oferece opções para o dia a dia, encontros e ocasiões especiais, reunindo diferentes estilos em uma única coleção.",
  longevity: "6 a 8 horas",


  notes: {
    top: ["Yara: Orquídea, Heliotrópio e Tangerina", "Yara Tous(Amarelo): Manga, Coco e Maracujá", "Yara Moi(Branco): Jasmim e Pêssego", "Yara Candy(Rosa escuro): Groselha Preta e Tangerina Verde"],
    heart: ["Yara: Acorde Gourmand e Frutas Tropicais", "Yara Tous(Amarelo): Jasmim, Flor de Laranjeira e Heliotrópio", "Yara Moi(Branco): Caramelo e Âmbar", "Yara Candy(Rosa escuro): Bala de Morango Efervescente e Gardênia"],
    base: ["Yara: Baunilha, Almíscar e Sândalo", "Yara Tous(Amarelo): Baunilha, Almíscar e Cashmeran", "Yara Moi(Branco): Patchouli e Sândalo", "Yara Candy(Rosa escuro): Baunilha, Almíscar, Âmbar e Sândalo."],
  },
  },
   {
    id: 10,
    name: "My Yara Collection",
    brand: "Lattafa",
    family: "Floral Frutal Gourmand",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "4x25 ml",
    price: 275,
    oldPrice: null,
    image: "/kit yara.png",
    badge: "DESTAQUE",
    inStock: true,

    description: `O My Yara Collection é um elegante kit com quatro fragrâncias femininas inspiradas na linha Yara, reunindo diferentes estilos olfativos em uma única coleção. Cada perfume oferece uma personalidade única, permitindo explorar desde aromas doces e cremosos até notas florais e frutadas, ideais para diferentes momentos e preferências.

Com excelente fixação e qualidade, o kit é perfeito para quem deseja conhecer a coleção Yara, variar a fragrância conforme o humor ou presentear alguém especial. Uma combinação que une sofisticação, versatilidade e o charme da perfumaria árabe em um único conjunto.`,

  origin: "Emirados Arabes Unidos",
  occasion: "Ideal para quem gosta de variar a fragrância ao longo da semana ou escolher o perfume de acordo com cada momento. O kit oferece opções para o dia a dia, encontros e ocasiões especiais, reunindo diferentes estilos em uma única coleção.",
  longevity: "6 a 8 horas",


  notes: {
    top: ["Yara: Orquídea, Heliotrópio e Tangerina", "Yara Tous(Amarelo): Manga, Coco e Maracujá", "Yara Moi(Branco): Jasmim e Pêssego", "Yara Candy(Rosa escuro): Groselha Preta e Tangerina Verde"],
    heart: ["Yara: Acorde Gourmand e Frutas Tropicais", "Yara Tous(Amarelo): Jasmim, Flor de Laranjeira e Heliotrópio", "Yara Moi(Branco): Caramelo e Âmbar", "Yara Candy(Rosa escuro): Bala de Morango Efervescente e Gardênia"],
    base: ["Yara: Baunilha, Almíscar e Sândalo", "Yara Tous(Amarelo): Baunilha, Almíscar e Cashmeran", "Yara Moi(Branco): Patchouli e Sândalo", "Yara Candy(Rosa escuro): Baunilha, Almíscar, Âmbar e Sândalo."],
  },
  },
   {
    id: 11,
    name: "24K Nude Rose",
    brand: "Lonkoom",
    family: "Floral",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 139.90,
    oldPrice: null,
    image: "/nudeRose.png",
    badge: null,
    inStock: true,

    description: `O 24K Nude Rose, da Lonkoom, é uma fragrância feminina que combina delicadeza, sofisticação e romantismo em uma composição elegante e envolvente. Inspirado na beleza das rosas e na feminilidade contemporânea, oferece uma assinatura olfativa refinada que destaca charme, leveza e personalidade.

Sua abertura fresca e luminosa evolui para um coração floral rico e delicado, onde a rosa revela toda a sua elegância. As notas quentes e envolventes da base proporcionam excelente fixação e uma projeção equilibrada, resultando em uma fragrância sofisticada, marcante e extremamente agradável.

Com excelente desempenho e um perfil olfativo inspirado na alta perfumaria, o 24K Nude Rose destaca-se pela qualidade, sofisticação e ótimo custo-benefício, sendo uma excelente escolha para mulheres que buscam um perfume delicado, elegante e inesquecível.`,

  origin: "China",
  occasion: "Perfeito para o dia a dia, trabalho, passeios e encontros casuais.",
  longevity: "6 horas",


  notes: {
    top: ["Erva doce", "Bergamota"],
    heart: ["Rosa", "Pêonia"],
    base: ["Almíscar"],
  },
  },
   {
    id: 12,
    name: "24K Pure Gold",
    brand: "Lonkoom",
    family: "Floral Frutal Gourmand",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 139.90,
    oldPrice: null,
    image: "/pureGold.png",
    badge: "NOVO",
    inStock: true,

     description: `O 24K Pure Gold, da Lonkoom, é uma fragrância feminina que traduz elegância, delicadeza e sofisticação em uma composição envolvente e luminosa. Desenvolvido para mulheres que apreciam perfumes marcantes e refinados, oferece uma assinatura olfativa que equilibra frescor, feminilidade e sensualidade.

Sua abertura delicada evolui para um coração floral sofisticado, enquanto as notas quentes e amadeiradas da base proporcionam excelente fixação e uma projeção equilibrada. O resultado é uma fragrância elegante, moderna e envolvente, capaz de destacar a personalidade e o charme de quem a usa.

Com excelente desempenho e um perfil olfativo inspirado na alta perfumaria, o 24K Pure Gold destaca-se pela qualidade, sofisticação e ótimo custo-benefício, sendo uma excelente escolha para mulheres que buscam um perfume inesquecível.`,

  origin: "China",
  occasion: "Ideal para noites, jantares, festas e ocasiões especiais.",
  longevity: "6 a 8 horas",


  notes: {
    top: ["Clementina", "Laranja", "Groselia Preta", "Pera"],
    heart: ["Gengibre", "Tuberosa", "Frésia", "Hibisco"],
    base: ["Baunilha", "Sândalo", "Almíscar", "Âmbar", "Cedro"],
  },
  },
  {
    id: 13,
    name: "Amber Oud Gold Edition",
    brand: "Al Haramain",
    family: "Oriental Baunilha",
    concentration: "Eau de Parfum",
    gender: "Unissex",
    size: "120 ml",
    price: 361.50,
    oldPrice: null,
    image: "/amber oud.png",
    badge: "DESTAQUE",
    inStock: true,
    description: `O Amber Oud Gold Edition, da Al Haramain, é uma fragrância unissex que combina frescor, elegância e sofisticação em uma composição marcante e envolvente. Reconhecido mundialmente pelo seu excelente desempenho, entrega uma assinatura olfativa moderna que equilibra notas frutadas vibrantes com um fundo quente e ambarado.

Sua abertura fresca e luminosa evolui para um coração adocicado e refinado, enquanto as notas amadeiradas, almiscaradas e ambaradas da base proporcionam excelente fixação e uma projeção intensa. O resultado é uma fragrância luxuosa, versátil e inesquecível, ideal para quem busca exclusividade e alto desempenho.

Com qualidade excepcional e inspirado na alta perfumaria, o Amber Oud Gold Edition tornou-se um dos maiores sucessos da Al Haramain, conquistando apreciadores em todo o mundo por sua sofisticação, performance e excelente custo-benefício.`,

  origin: "Emirados Árabes Unidos",
  occasion: "Ideal para encontros, festas, eventos especiais e momentos em que você deseja se destacar.",
  longevity: "10 a 12 horas",


  notes: {
    top: ["Bergamota", "Notas Verdes"],
    heart: ["Melão", "Abacaxi", "Âmbar", "Acorde Gourmand"],   
    base: ["Baunilha", "Almíscar", "Notas Amadeiradas"],
  },
  },
  {
    id: 14,
    name: "ME",
    brand: "L'Affair",
    family: "Floral Frutal Gourmand",
    concentration: "Eau de Parfum",
    gender: "Masculino",
    size: "100 ml",
    price: 180,
    oldPrice: null,
    image: "/me.png",
    badge: "NOVO",
    inStock: true,

    description: `O ME, da L'Affair, é uma fragrância masculina que combina sofisticação, frescor e intensidade em uma composição elegante e contemporânea. Desenvolvido para homens de personalidade marcante, oferece uma assinatura olfativa envolvente que transmite confiança e estilo em qualquer ocasião.

Sua abertura fresca evolui para um coração aromático refinado, enquanto as notas amadeiradas e quentes da base garantem excelente fixação e uma projeção equilibrada.
Com excelente desempenho e um perfil olfativo inspirado na alta perfumaria, o ME, da L'Affair, destaca-se pela qualidade, elegância e ótimo custo-benefício, sendo uma excelente escolha para quem procura uma fragrância sofisticada e memorável.`,

  origin: "Emirados Árabes Unidos",
  occasion: "Perfeito para acompanhar desde a rotina de trabalho até eventos noturnos e ocasiões especiais.",
  longevity: "5 a 8 horas",


  notes: {
    top: ["Bergamota", "Canela"],
    heart: ["Praliné", "Flores brancas", "Nuances orientais"],
    base: ["Baunilha", "Fava tonka", "Madeira", "Âmbar", "Resina."],
  },
  },
  {
    id: 15,
    name: "Fakhar Black",
    brand: "Lattafa",
    family: "Oriental Amadeirado",
    concentration: "Eau de Parfum",
    gender: "Masculino",
    size: "100 ml",
    price: 219,
    oldPrice: null,
    image: "/fakhar.png",
    badge: "MAIS VENDIDO",
    inStock: true,

    
    description:
    `O Fakhar Black, da Lattafa, é uma fragrância masculina que combina notas cítricas vibrantes com especiarias refinadas e um fundo amadeirado envolvente. Inspirado em perfumes de luxo, entrega uma presença marcante, moderna e extremamente versátil.
Sua abertura fresca evolui para um coração aromático e especiado, finalizando com madeiras nobres e acordes quentes que proporcionam excelente fixação e projeção. É um perfume ideal para quem busca transmitir confiança, elegância e personalidade em qualquer ocasião. Fakhar Black é uma das fragrâncias mais populares da perfumaria árabe graças ao seu excelente custo-benefício e desempenho.`,

  origin: "Emirados Árabes Unidos",
  occasion: "Uso diário, encontros ou eventos especiais.",
  longevity: "8 a 10 horas",


  notes: {
    top: ["Bergamota", "Maçã", "Gengibre"],
    heart: ["Lavanda", "Sálvia", "Bagas de Zimbro", "Gerânio"],
    base: ["Fava Tonka", "Cedro", "Vetiver", "Madeira de Âmbar"],
  },
  },
 {
  id: 16,
  name: "Hawas Black",
  brand: "Rasasi",
  family: "Aromático Frutado",
  concentration: "Eau de Parfum",
  gender: "Masculino",
  size: "100 ml",
  price: 229.50,
  oldPrice: null,
  image: "/hawas.png",
  badge: "NOVO",
    inStock: true,


  description:
    `O Hawas Black, da Rasasi, é uma fragrância masculina intensa que combina frescor aromático com um fundo amadeirado sofisticado. Desenvolvido para homens que buscam elegância, presença e personalidade, entrega um equilíbrio perfeito entre modernidade e intensidade.

Sua abertura vibrante evolui para um coração aromático e especiado, enquanto as notas amadeiradas e ambaradas da base proporcionam excelente fixação e projeção marcante ao longo do dia.

Com alto desempenho e assinatura olfativa envolvente, o Hawas Black tornou-se uma das fragrâncias masculinas mais desejadas da Rasasi, conquistando admiradores em todo o mundo por sua qualidade, sofisticação e excelente custo-benefício.`,

  origin: "Emirados Árabes Unidos",
  occasion: "É ideal tanto para ocasiões especiais quanto para quem deseja se destacar no uso diário.",
  longevity: "8 a 12 horas",


  notes: {
    top: ["Bergamota", "Abacaxi", "Toranja"],
    heart: ["Cedro", "Patchouli", "Jasmim"],
    base: ["Âmbar", "Musgo", "Notas amadeiradas"],
  },
},
  {
    id: 17,
    name: "Legacy Intense",
    brand: "Vûrv",
    family: "Aromática Amadeirada Especiada",
    concentration: "Eau de Parfum",
    gender: "Masculino",
    size: "100 ml",
    price: 180,
    oldPrice: null,
    image: "/legacy.png",
    badge: "NOVO",
    inStock: true,


    description:
    `O Legacy Intense, da Vûrv, é uma fragrância masculina sofisticada que combina frescor, elegância e intensidade em uma composição moderna e marcante. Desenvolvido para homens confiantes e de personalidade forte, oferece uma assinatura olfativa refinada que se destaca em qualquer ocasião.

Sua abertura fresca e energizante evolui para um coração aromático envolvente, enquanto as notas amadeiradas e quentes da base proporcionam excelente fixação e uma projeção equilibrada. O resultado é um perfume versátil, capaz de acompanhar tanto a rotina diária quanto eventos e ocasiões especiais.

Com excelente desempenho e um perfil olfativo inspirado na perfumaria de luxo, o Legacy Intense conquista pelo equilíbrio entre qualidade, sofisticação e ótimo custo-benefício, tornando-se uma excelente escolha para quem busca elegância sem abrir mão da performance.`,

  origin: "Emirados Árabes Unidos",
  occasion: "Uso diário, eventos ou ocasiões especiais.",
  longevity: "8 horas",


  notes: {
    top: ["Cítrcos(Bergamota e Limão)", "Notas verdes", "Especiarias frescas"],
    heart: ["Lavanda", "Toques florais", "Gerânio"],
    base: ["Vetiver", "Cedro", "Almíscar", "Âmbar", "Notas ambarinas/oud."],
  },
  },
  {
    id: 18,
    name: "Haramain Freya",
    brand: "Al Haramain",
    family: "Floral Almiscarada",
    concentration: "Eau de Parfum",
    gender: "Feminino",
    size: "100 ml",
    price: 299,
    oldPrice: null,
    image: "/freya.png",
    inStock: true,


    description: `O Freya, da Al Haramain, é uma fragrância feminina que combina elegância, delicadeza e sofisticação em uma composição envolvente e contemporânea. Desenvolvido para mulheres que apreciam perfumes marcantes e refinados, oferece uma assinatura olfativa que equilibra frescor, feminilidade e sensualidade em perfeita harmonia.

Sua abertura luminosa evolui para um coração floral delicado, enquanto as notas quentes e cremosas da base proporcionam excelente fixação e uma projeção equilibrada. O resultado é uma fragrância sofisticada, moderna e memorável, capaz de transmitir charme e personalidade em cada borrifada.

Com a qualidade reconhecida da Al Haramain, o Freya destaca-se pelo excelente desempenho, acabamento luxuoso e um perfil olfativo inspirado na alta perfumaria, sendo uma excelente escolha para mulheres que buscam uma fragrância elegante, envolvente e inesquecível.`,

  origin: "Emirados Árabes Unidos",
  occasion: "Uso diário, eventos ou ocasiões especiais.",
  longevity: "7 a 8 horas",


  notes: {
    top: ["Pêssego branco", "Cítricos"],
    heart: ["Lírio-do-vale", "Flor de laranjeira", "Vetiver"],
    base: ["Baunilha","Almíscar"],
  },
  },
  {
    id: 19,
    name: "Haramain Leif",
    brand: "Al Haramain",
    family: "Oriental amadeirada",
    concentration: "Eau de Parfum",
    gender: "Unissex",
    size: "100 ml",
    price: 299,
    oldPrice: null,
    image: "/leif.png",
    inStock: true,


    description: `O Letif, da Al Haramain, é uma fragrância unissex que combina sofisticação, elegância e modernidade em uma composição envolvente e marcante. Desenvolvido para quem aprecia perfumes refinados e versáteis, oferece uma assinatura olfativa equilibrada que une frescor, intensidade e personalidade.

Sua abertura luminosa evolui para um coração harmonioso e sofisticado, enquanto as notas quentes e envolventes da base proporcionam excelente fixação e uma projeção marcante. O resultado é uma fragrância elegante, contemporânea e memorável, perfeita para quem busca um perfume que se adapta a diferentes estilos e ocasiões.

Com a qualidade reconhecida da Al Haramain, o Letif destaca-se pelo excelente desempenho, acabamento luxuoso e um perfil olfativo inspirado na alta perfumaria, sendo uma excelente escolha para quem procura uma fragrância sofisticada, versátil e inesquecível.`,

  origin: "Emirados Árabes Unidos",
  occasion: "Ideal para encontros, jantares, eventos sociais e ocasiões especiais.",
  longevity: "8 a 10 horas",


  notes: {
    top: ["Pimenta rosa", "Bergamota", "Heliotrópio", "Cardamomo"],
    heart: ["Amêndoa Amarga", "Lavanda", "Gerânio", "Jasmim"],
    base: ["Madeira Guaiac","Sândalo", "Baunilha", "Âmbar", "Agarwood"],
  },
  },
  {
    id: 20,
    name: "Haramain Olaf",
    brand: "Al Haramain",
    family: "Oriental amadeirada fresca",
    concentration: "Eau de Parfum",
    gender: "Unissex",
    size: "100 ml",
    price: 299,
    oldPrice: null,
    image: "/olaf.png",
    inStock: true,


   description: `O Olaf, da Al Haramain, é uma fragrância unissex que combina elegância, sofisticação e modernidade em uma composição envolvente e refinada. Desenvolvido para quem aprecia perfumes marcantes e versáteis, oferece uma assinatura olfativa equilibrada que transmite personalidade e bom gosto desde as primeiras notas.

Sua abertura vibrante evolui para um coração harmonioso e sofisticado, enquanto as notas quentes e envolventes da base proporcionam excelente fixação e uma projeção equilibrada. O resultado é uma fragrância contemporânea, elegante e memorável, perfeita para quem busca um perfume de alto desempenho e presença marcante.

Com a qualidade reconhecida da Al Haramain, o Olaf destaca-se pelo acabamento luxuoso, excelente desempenho e um perfil olfativo inspirado na alta perfumaria, sendo uma excelente escolha para quem procura uma fragrância sofisticada, versátil e inesquecível.`,

  origin: "Emirados Árabes Unidos",
  occasion: "Ideal para o dia a dia, encontros, eventos sociais e ocasiões especiais",
  longevity: "8 a 10 horas",


  notes: {
    top: ["Amêndoa", "Cítricos",],
    heart: ["Rosa", "Gardenêa", "Civeta", "Lirío-d'água"],
    base: ["Café", "Baunilha", "Âmbar", "Agarwood"],
  },
  },
];

const familyOptions = [
  "Oriental Floral",
  "Oriental baunilha",
  "Oriental frutado",
  "Âmbar",
  "Amadeirado",
  "Floral",
];

const brandOptions = [
  "Lattafa",
  "Al Wataniah",
  "Rasasi",
  "L'Affair",
  "Arqus",
  "Vûrv",
  "Jeanne Arthes",
  "Lonkoom",
  "Al Haramain",
];
const concentrationOptions = [
  "Eau de Parfum",
  "Eau de Toilette",
];
const genderOptions = [
  "Masculino",
  "Feminino",
  "Unissex",
];

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);

function FilterGroup({ title, options, selected, onToggle }) {
  return (
    <div className={styles.filterGroup}>
      <div className={styles.filterTitle}>
        <span>{title}</span>
        <span>⌄</span>
      </div>

      <div className={styles.filterOptions}>
        {options.map((option) => (
          <label key={option} className={styles.checkLine}>
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
            />

            <span className={styles.customCheck} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ perfume }) {
  const saveSelectedPerfume = () => {
    sessionStorage.setItem(
      "selectedPerfume",
      JSON.stringify(perfume)
    );
  };

  return (
    <Link
      to={`/perfume/${perfume.id}`}
      state={{ perfume }}
      onClick={saveSelectedPerfume}
      className={styles.cardLink}
    >
      <article className={styles.card}>
        <div className={styles.cardImageArea}>
          {perfume.badge && (
            <span className={styles.badge}>
              {perfume.badge}
            </span>
          )}

          <img
            src={perfume.image}
            alt={perfume.name}
            className={styles.productImage}
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/300x400/111/d7ad3d?text=Perfume";
            }}
          />
        </div>

        <div className={styles.cardBody}>
          <div className={styles.cardMeta}>
            <span>{perfume.brand}</span>
          </div>

          <h3>{perfume.name}</h3>

          <p>{perfume.family}</p>

          <small>
            {perfume.concentration} · {perfume.gender} ·{" "}
            {perfume.size}
          </small>

          <div className={styles.priceRow}>
            <strong>
              {perfume.price !== null
                ? formatPrice(perfume.price)
                : "Consulte"}
            </strong>

            {perfume.oldPrice && (
              <del>
                {formatPrice(perfume.oldPrice)}
              </del>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function Perfumes() {
  const [families, setFamilies] = useState([]);
  const [brands, setBrands] = useState([]);
  const [concentrations, setConcentrations] = useState([]);
  const [gender, setgender] = useState([]);
  const [priceRange, setPriceRange] = useState("all");
  const [sort, setSort] = useState("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);


  useEffect(() => {
    document.body.style.overflow = filtersOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const toggleValue = (setter, value) => {
    setter((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  const filteredPerfumes = useMemo(() => {
    let result = [...perfumes];

    if (families.length > 0) {
      result = result.filter((item) =>
        families.some((family) =>
          item.family
            .toLowerCase()
            .includes(family.toLowerCase())
        )
      );
    }

    if (brands.length > 0) {
      result = result.filter((item) =>
        brands.includes(item.brand)
      );
    }

    if (priceRange === "under-300") {
      result = result.filter((item) => item.price < 300);
    }

    if (priceRange === "300-499") {
      result = result.filter(
        (item) => item.price >= 300 && item.price <= 499
      );
    }

    if (priceRange === "500-plus") {
      result = result.filter((item) => item.price >= 500);
    }

    if (sort === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    if (concentrations.length > 0) {
  result = result.filter((item) =>
    concentrations.includes(item.concentration)
  );
}
if (gender.length > 0) {
  result = result.filter((item) =>
    gender.includes(item.gender)
  );
}
if (sort === "name-asc") {
  result.sort((a, b) =>
    a.name.localeCompare(b.name, "pt-BR")
  );
}

if (sort === "name-desc") {
  result.sort((a, b) =>
    b.name.localeCompare(a.name, "pt-BR")
  );
}
    return result;
  }, [families, brands,gender, concentrations, priceRange, sort]);
  

  const clearFilters = () => {
    setFamilies([]);
    setBrands([]);
    setConcentrations([]);
    setgender([]);
    setPriceRange("all");
    setSort("relevance");
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
            
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
                
              AS FRANGRANCIAS ORIENTAIS
            </span>

            <h1>
              Perfumes <em>Árabes</em>
            </h1>

            <p>
              Fragrâncias raras e exóticas do coração do Oriente
            </p>
          </div>
        </div>
      </section>

      <section className={styles.catalog}>
        <div className="container">
          <div className={styles.mobileToolbar}>
            <button
              type="button"
              className={styles.filterButton}
              onClick={() => setFiltersOpen(true)}
              aria-label="Abrir filtros"
              aria-expanded={filtersOpen}
            >
              <i className="bi bi-sliders" aria-hidden="true"></i>
              <span>Filtrar</span>
            </button>

            <span className={styles.mobileResultCount}>
              {filteredPerfumes.length} produto
              {filteredPerfumes.length !== 1 ? "s" : ""}
            </span>
          </div>

          {filtersOpen && (
            <button
              type="button"
              className={styles.filterOverlay}
              onClick={() => setFiltersOpen(false)}
              aria-label="Fechar filtros"
            />
          )}

          <div className={styles.catalogLayout}>
            <aside
              className={`${styles.sidebar} ${
                filtersOpen ? styles.sidebarOpen : ""
              }`}
            >
              <div className={styles.mobileFilterHeader}>
                <h2>Filtros</h2>

                <button
                  type="button"
                  className={styles.closeFilterButton}
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Fechar filtros"
                >
                  ×
                </button>
              </div>
              <div className={styles.sidebarHeading}>
                <h2>Filtros</h2>

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  LIMPAR
                </button>
              </div>

              <FilterGroup
                title="FAMÍLIA OLFATIVA"
                options={familyOptions}
                selected={families}
                onToggle={(value) =>
                  toggleValue(setFamilies, value)
                }
              />

              <div className={styles.filterGroup}>
                <div className={styles.filterTitle}>
                  <span>FAIXA DE PREÇO</span>
                  <span>⌄</span>
                </div>

                <div className={styles.filterOptions}>
                  <label className={styles.checkLine}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === "all"}
                      onChange={() => setPriceRange("all")}
                    />
                    <span className={styles.customCheck} />
                    <span>Todos</span>
                  </label>

                  <label className={styles.checkLine}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === "under-300"}
                      onChange={() =>
                        setPriceRange("under-300")
                      }
                    />
                    <span className={styles.customCheck} />
                    <span>Até R$ 299</span>
                  </label>

                  <label className={styles.checkLine}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === "300-499"}
                      onChange={() =>
                        setPriceRange("300-499")
                      }
                    />
                    <span className={styles.customCheck} />
                    <span>R$ 300 a R$ 499</span>
                  </label>

                  <label className={styles.checkLine}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === "500-plus"}
                      onChange={() =>
                        setPriceRange("500-plus")
                      }
                    />
                    <span className={styles.customCheck} />
                    <span>Acima de R$ 500</span>
                  </label>
                </div>
              </div>

              <FilterGroup
                title="MARCA"
                options={brandOptions}
                selected={brands}
                onToggle={(value) =>
                  toggleValue(setBrands, value)
                }
              />
              <FilterGroup
                title="CONCENTRAÇÃO"
                options={concentrationOptions}
                selected={concentrations}
                onToggle={(value) =>
                toggleValue(setConcentrations, value)
                }
              />
              <FilterGroup
                title="GÊNERO"
                options={genderOptions}
                selected={gender}
                onToggle={(value) =>
                  toggleValue(setgender, value)
                }
              />

              <button
                type="button"
                className={styles.applyFiltersButton}
                onClick={() => setFiltersOpen(false)}
              >
                APLICAR FILTROS
              </button>
            </aside>

            <section className={styles.results}>
              <div className={styles.resultsTop}>
                <h2>Seleção de perfumes</h2>

                <select
                  className={styles.sortSelect}
                  value={sort}
                  onChange={(event) =>
                  setSort(event.target.value)
                 }

                >
                  <option value="relevance">
                    RELEVÂNCIA
                  </option>

                  <option value="price-asc">
                    MENOR PREÇO
                  </option>

                  <option value="price-desc">
                    MAIOR PREÇO
                  </option>
                  
                  <option value="name-asc">
                    A → Z
                  </option>

                  <option value="name-desc">
                  Z → A
                  </option>
                </select>
              </div>

              <div className={styles.grid}>
                {filteredPerfumes.map((perfume) => (
                  <ProductCard
                    key={perfume.id}
                    perfume={perfume}
                  />
                ))}
              </div>

              {filteredPerfumes.length === 0 && (
                <div className={styles.empty}>
                  Nenhum perfume encontrado.
                </div>
              )}
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}