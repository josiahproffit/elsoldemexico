// Shared restaurant data — used by both landing-a.html and landing-b.html

window.SDM_INFO = {
  name: "El Sol de México",
  tagline: "Restaurant",
  city: "Jacksonville, FL",
  address: "5024 Blanding Blvd, Jacksonville, FL 32210",
  phone: "(904) 361-3930",
  phoneHref: "tel:+19043613930",
  orderUrl: "https://www.google.com/searchviewer/42?cvd=CLw_EicKJeICIjIgEhkiF9LX29IPEQoNL2cvMTFuamRrdGR2ORgAOgMI8A0%3D&hl=en-US&gl=us&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=5rwQarLXH-uHwbkP6YW-EQ&ei=5rwQarLXH-uHwbkP6YW-EQ&fo_s=OA&opi=79508299&ebb=1&cs=0&foub=mcpp",
  hours: [
    { day: "Sunday",    hours: "10:30 AM – 10 PM" },
    { day: "Monday",    hours: "11 AM – 9 PM" },
    { day: "Tuesday",   hours: "11 AM – 9 PM" },
    { day: "Wednesday", hours: "11 AM – 9 PM" },
    { day: "Thursday",  hours: "11 AM – 9 PM" },
    { day: "Friday",    hours: "11 AM – 10 PM" },
    { day: "Saturday",  hours: "11 AM – 10 PM" },
  ],
};

// Photo bank — labels help filter for hero / gallery use
window.SDM_PHOTOS = [
  { src: "assets/photos/01.jpeg", alt: "Sizzling mixed fajita on wooden platter",     tags: ["fajita", "main", "hero"] },
  { src: "assets/photos/02.jpeg", alt: "Mixed protein fajita platter",                tags: ["fajita", "main"] },
  { src: "assets/photos/03.jpg",  alt: "Grilled shrimp platter with cucumber",        tags: ["shrimp", "main", "hero"] },
  { src: "assets/photos/04.jpg",  alt: "Guacamole and tortilla chips",                tags: ["appetizer"] },
  { src: "assets/photos/05.jpg",  alt: "Whole fried mojarra with fries and lime",     tags: ["fish", "main"] },
  { src: "assets/photos/06.jpg",  alt: "Half-shell oysters on ice with lime",         tags: ["seafood", "hero"] },
  { src: "assets/photos/07.jpg",  alt: "Street tacos with cilantro and lime",         tags: ["taco", "hero"] },
  { src: "assets/photos/08.jpg",  alt: "Carnitas plate with rice, beans, pico",       tags: ["main"] },
  { src: "assets/photos/10.png",  alt: "Three elotes with cotija and tajín",          tags: ["appetizer", "elote"] },
  { src: "assets/photos/12.jpg",  alt: "Mixed grill on wooden platter",               tags: ["main"] },
  { src: "assets/photos/13.jpg",  alt: "Three soft tacos with cilantro",              tags: ["taco"] },
  { src: "assets/photos/14.jpg",  alt: "Al pastor tacos with lime",                   tags: ["taco", "hero"] },
  { src: "assets/photos/16.jpg",  alt: "Mexican beer lineup — Modelo, Corona, Victoria", tags: ["drink"] },
  { src: "assets/photos/17.jpg",  alt: "Carne asada with rice, beans, chile relleno", tags: ["main", "hero"] },
  { src: "assets/photos/18.jpg",  alt: "Jarritos sodas lined up on the bar",          tags: ["drink", "hero"] },
  { src: "assets/photos/19.jpg",  alt: "Oysters and grilled shrimp service",          tags: ["seafood"] },
  { src: "assets/photos/20.jpg",  alt: "Caldo de mariscos — seafood soup",            tags: ["soup", "hero"] },
  { src: "assets/photos/21.jpg",  alt: "Carne asada with avocado, beans, rice",       tags: ["main"] },
  { src: "assets/photos/22.jpg",  alt: "Botana mixto with chamoy and shrimp",         tags: ["appetizer", "hero"] },
  { src: "assets/photos/23.jpg",  alt: "Tres leches cake slice",                      tags: ["dessert"] },
];

// Menu — categories used by the filter pills
window.SDM_MENU = {
  categories: [
    { id: "favoritos",   label: "Favoritos" },
    { id: "tacos",       label: "Tacos" },
    { id: "platos",      label: "Platos Típicos" },
    { id: "burritos",    label: "Burritos" },
    { id: "tortas",      label: "Tortas" },
    { id: "quesadillas", label: "Quesadillas" },
    { id: "soups",       label: "Caldos" },
    { id: "appetizers",  label: "Aperitivos" },
    { id: "sides",       label: "Sides" },
    { id: "drinks",      label: "Bebidas" },
    { id: "desserts",    label: "Postres" },
  ],

  items: [
    // Favoritos
    { cat: "favoritos", name: "Birria Tacos", price: "15.00", desc: "Crispy corn tortillas filled with slow-cooked seasoned beef, melted cheese, onions, and cilantro. Served with consomé for dipping." },
    { cat: "favoritos", name: "Quesabirria",  price: "14.00", desc: "Tender birria and melted cheese folded into a crispy tortilla. With rich consomé, guacamole, and sour cream." },
    { cat: "favoritos", name: "El Sol Fajita", price: "22.00", desc: "Chicken, steak, shrimp, and chorizo with peppers and onions. Rice, beans, and tortillas." },
    { cat: "favoritos", name: "Carne Asada",  price: "18.99", desc: "Grilled steak with special seasoning, rice, beans, and tortilla." },
    { cat: "favoritos", name: "Mojarra Frita", price: "22.99", desc: "Whole fried tilapia with rice, beans, salad, and tortilla." },
    { cat: "favoritos", name: "Nachos",       price: "12.99", desc: "Beans, onion, jalapeño, cheese, tomato, lettuce, sour cream. Choice of steak, pulled pork, chicken, chorizo, or shrimp." },
    { cat: "favoritos", name: "Camarones a la Diabla", price: "15.99", desc: "Devil shrimp in homemade sauce with rice, beans, and tortillas." },
    { cat: "favoritos", name: "Mexican Burger", price: "10.99", desc: "Onions, avocado, lettuce, tomato, cheese, mayo, jalapeños. With fries." },

    // Tacos
    { cat: "tacos", name: "Asada Taco",    price: "4.00", desc: "Grilled steak with cilantro, onion, and lime." },
    { cat: "tacos", name: "Pastor Taco",   price: "4.50", desc: "Marinated pork with cilantro and diced onions." },
    { cat: "tacos", name: "Carnitas Taco", price: "4.50", desc: "Slow-cooked pulled pork." },
    { cat: "tacos", name: "Chorizo Taco",  price: "4.50", desc: "Mexican sausage with onion and cilantro." },
    { cat: "tacos", name: "Chicken Taco",  price: "4.00", desc: "Tender chicken, cilantro, onion." },
    { cat: "tacos", name: "Molida Taco",   price: "4.00", desc: "Seasoned ground beef." },
    { cat: "tacos", name: "Shrimp Taco",   price: "4.50", desc: "Sautéed shrimp with cilantro and onion." },
    { cat: "tacos", name: "Cabeza Taco",   price: "4.99", desc: "Tender cow head meat." },
    { cat: "tacos", name: "Lengua Taco",   price: "4.99", desc: "Slow-cooked beef tongue." },
    { cat: "tacos", name: "Tripa Taco",    price: "4.99", desc: "Tender cow intestine with cilantro and onion." },

    // Platos Típicos
    { cat: "platos", name: "Pollo Asado",       price: "8.99",  desc: "Grilled chicken with two sides and choice of tortilla." },
    { cat: "platos", name: "Chuletas de Puerco", price: "13.99", desc: "Pork chops with rice, beans, and salad." },
    { cat: "platos", name: "Pechuga de Pollo",  price: "13.99", desc: "Chicken breast with rice, beans, and salad." },
    { cat: "platos", name: "Carnitas Plato",    price: "15.99", desc: "Rice, salad, and pico de gallo." },
    { cat: "platos", name: "Chile Relleno",     price: "12.99", desc: "Cheese-stuffed poblano with rice, beans, and tortilla." },
    { cat: "platos", name: "Chicken Flautas",   price: "14.99", desc: "Four crispy flautas with lettuce, cheese, avocado, rice, beans, and sour cream." },
    { cat: "platos", name: "Mole de Pollo",     price: "14.99", desc: "Chicken in rich mole sauce." },
    { cat: "platos", name: "Enchiladas Verdes", price: "14.99", desc: "Green sauce. Queso, steak, or chicken." },
    { cat: "platos", name: "Enchiladas Rojas",  price: "14.99", desc: "Red sauce. Queso, steak, or chicken." },
    { cat: "platos", name: "Chilaquiles",       price: "15.99", desc: "Red or green, with onion, avocado, cheese, cream, and egg. Add steak or chicken." },
    { cat: "platos", name: "Mojarra a la Diabla", price: "22.99", desc: "Whole tilapia in spicy diabla sauce." },
    { cat: "platos", name: "Chicken Fajita",    price: "14.99", desc: "Peppers and onions over a sizzling skillet." },
    { cat: "platos", name: "Steak Fajita",      price: "15.99", desc: "Peppers and onions over a sizzling skillet." },
    { cat: "platos", name: "Shrimp Fajita",     price: "15.99", desc: "Peppers and onions over a sizzling skillet." },

    // Burritos
    { cat: "burritos", name: "California Burrito", price: "12.99", desc: "Cheese, guac, fries, sour cream, pico, and steak." },
    { cat: "burritos", name: "Steak Burrito",      price: "11.99", desc: "Grilled steak, rice, beans, cheese, lettuce, tomato, sour cream." },
    { cat: "burritos", name: "Chicken Burrito",    price: "11.99", desc: "Savory chicken with classic burrito toppings." },
    { cat: "burritos", name: "Shrimp Burrito",     price: "11.99", desc: "Shrimp with lettuce and diced tomatoes." },
    { cat: "burritos", name: "Pulled Pork Burrito", price: "11.99", desc: "Pulled pork with rice, beans, cheese, and pico." },
    { cat: "burritos", name: "Mexican Sausage Burrito", price: "11.99", desc: "Chorizo with beans, lettuce, cheese, sour cream, tomato." },
    { cat: "burritos", name: "Lengua Burrito",     price: "15.00", desc: "Beef tongue burrito." },
    { cat: "burritos", name: "Vegetable Burrito",  price: "7.99",  desc: "Sautéed vegetables, rice, beans, guac, sour cream, pico." },

    // Tortas
    { cat: "tortas", name: "Torta Cubana",    price: "13.99", desc: "Cheese, beans, lettuce, tomato, onion, avocado, mayo, jalapeños." },
    { cat: "tortas", name: "Steak Torta",     price: "11.00", desc: "Marinated steak with beans, lettuce, tomato, onion, avocado, mayo on telera." },
    { cat: "tortas", name: "Pulled Pork Torta", price: "11.00", desc: "Slow-cooked pork with beans, lettuce, tomato, avocado, creamy sauce." },
    { cat: "tortas", name: "Chicken Torta",   price: "11.00", desc: "Shredded chicken with beans, lettuce, tomato, guacamole, mayo." },
    { cat: "tortas", name: "Chorizo Torta",   price: "11.00", desc: "Chorizo with beans, lettuce, tomato, cheese, avocado, sour cream." },
    { cat: "tortas", name: "Ham & Cheese Torta", price: "11.00", desc: "Beans, lettuce, tomato, cheese, avocado, mayo on toasted bread." },

    // Quesadillas
    { cat: "quesadillas", name: "Quesabirria",        price: "14.00", desc: "Birria, melted cheese, crispy tortilla. Served with consomé, guac, sour cream." },
    { cat: "quesadillas", name: "Quesadilla",         price: "10.99", desc: "Flour tortilla with cheese and choice of meat." },
    { cat: "quesadillas", name: "Cheese Quesadilla",  price: "7.99",  desc: "Melted cheese in a toasted flour tortilla." },

    // Caldos
    { cat: "soups", name: "Caldo de Mariscos",      price: "22.99", desc: "Crab and seafood in rich broth with shrimp, mussels, and clams." },
    { cat: "soups", name: "Caldo de Camarón",       price: "15.99", desc: "Shrimp soup with onion, cilantro, carrots, in spicy red broth." },
    { cat: "soups", name: "Caldo de Res",           price: "16.99", desc: "Beef stew with potatoes, carrots, vegetables." },
    { cat: "soups", name: "Caldo de Pollo",         price: "13.99", desc: "Hearty chicken soup. Pozole white, red, or green." },
    { cat: "soups", name: "Caldo de Camarón y Pescado", price: "17.99", desc: "Shrimp and fish soup with mixed vegetables." },
    { cat: "soups", name: "Caldo de Mojarra y Camarón", price: "28.99", desc: "Whole mojarra and shrimp in rich red broth." },
    { cat: "soups", name: "Caldo de Pescado",       price: "14.99", desc: "Fish soup with carrots, onions, cilantro." },
    { cat: "soups", name: "Pozole",                 price: "16.00", desc: "Hominy and pork in chili broth. With cabbage, radish, onion, lime." },
    { cat: "soups", name: "Menudo",                 price: "16.00", desc: "Rich broth with tender beef tripe, hominy, chili." },

    // Aperitivos
    { cat: "appetizers", name: "Guacamole",        price: "8.25",  desc: "Avocado, tomato, onion, cilantro, tortilla chips." },
    { cat: "appetizers", name: "Elote",            price: "4.99",  desc: "Street corn with mayo, cheese, Valentina, Tajín." },
    { cat: "appetizers", name: "Esquites",         price: "5.99",  desc: "Corn in a cup with mayo, Valentina, cheese, Tajín." },
    { cat: "appetizers", name: "Queso Dip",        price: "6.50",  desc: "Creamy melted cheese." },
    { cat: "appetizers", name: "Choriqueso Dip",   price: "7.99",  desc: "Creamy melted cheese with Mexican sausage." },
    { cat: "appetizers", name: "Chicharrón Preparado", price: "7.99", desc: "Pickled pork rind with mayo, cabbage, tomato, Valentina, cheese, avocado." },
    { cat: "appetizers", name: "Steak Fries",      price: "11.99", desc: "Cheese, sour cream, jalapeños, onions." },
    { cat: "appetizers", name: "Cheese Nachos",    price: "5.99",  desc: "With sour cream and jalapeños." },
    { cat: "appetizers", name: "Jalapeño Poppers", price: "4.99",  desc: "Six pieces with ranch." },
    { cat: "appetizers", name: "Cheese Sticks",    price: "5.99",  desc: "Six pieces with marinara." },

    // Sides
    { cat: "sides", name: "Beans",              price: "3.99", desc: "Refried." },
    { cat: "sides", name: "Rice",               price: "3.99", desc: "Mexican-style." },
    { cat: "sides", name: "Flour Tortillas",    price: "1.99", desc: "Five pieces." },
    { cat: "sides", name: "Corn Tortillas",     price: "1.99", desc: "Five pieces." },
    { cat: "sides", name: "Chips & Salsa",      price: "3.99", desc: "House salsa." },
    { cat: "sides", name: "Large Fries",        price: "4.99", desc: "Crinkle-cut." },
    { cat: "sides", name: "Small Fries",        price: "2.99", desc: "Crinkle-cut." },

    // Drinks
    { cat: "drinks", name: "Agua Fresca (Large)", price: "6.00", desc: "Horchata, Tamarindo, Jamaica, or Piña." },
    { cat: "drinks", name: "Agua Fresca (Small)", price: "3.50", desc: "Horchata, Tamarindo, Jamaica, or Piña." },
    { cat: "drinks", name: "Glass Bottle Soda",   price: "4.00", desc: "Coke or Fanta — large glass bottle." },
    { cat: "drinks", name: "Glass Soda Bottle",   price: "3.50", desc: "Small or large." },
    { cat: "drinks", name: "Sweet Tea",           price: "3.00", desc: "House-brewed." },
    { cat: "drinks", name: "Can Soda",            price: "2.00", desc: "Assorted." },

    // Postres
    { cat: "desserts", name: "Tres Leches",  price: "7.99", desc: "Moist cake soaked in three milks: condensed, evaporated, and whole." },
    { cat: "desserts", name: "Flan",         price: "4.99", desc: "Smooth caramel-topped custard." },
    { cat: "desserts", name: "Churros (3)",  price: "7.99", desc: "Cinnamon-sugar dusted, three pieces." },
    { cat: "desserts", name: "Single Churro", price: "2.50", desc: "Cinnamon-sugar dusted." },
    { cat: "desserts", name: "Gelatina",     price: "4.00", desc: "Classic Jell-O dessert." },
  ],
};
