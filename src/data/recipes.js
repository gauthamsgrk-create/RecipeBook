
const recipes = [
  {
    id: 1,
    name: "Creamy Pasta",
    category: "Italian",
    time: "30 min",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    servings: 2,
    ingredients: [
      "200g Pasta",
      "1 cup Fresh Cream",
      "2 tbsp Butter",
      "3 Garlic Cloves",
      "Salt and Pepper",
      "Cheese"
    ],
    instructions: [
      "Boil pasta in salted water.",
      "Heat butter in a pan and add garlic.",
      "Add fresh cream and mix well.",
      "Add boiled pasta and seasonings.",
      "Add cheese and serve hot."
    ]
  },
  {
    id: 2,
    name: "Chicken Biryani",
    category: "Indian",
    time: "45 min",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    servings: 3,
    ingredients: [
      "500g Chicken",
      "2 cups Basmati Rice",
      "2 Onions",
      "2 Tomatoes",
      "Ginger Garlic Paste",
      "Biryani Masala",
      "Mint and Coriander"
    ],
    instructions: [
      "Wash and soak the basmati rice.",
      "Marinate chicken with spices and curd.",
      "Fry onions and add tomatoes.",
      "Add chicken and cook until tender.",
      "Add rice and required water.",
      "Cook until rice is done and serve hot."
    ]
  },
  {
    id: 3,
    name: "Margherita Pizza",
    category: "Italian",
    time: "35 min",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    servings: 2,
    ingredients: [
      "1 Pizza Base",
      "1/2 cup Pizza Sauce",
      "Mozzarella Cheese",
      "Fresh Basil Leaves",
      "Olive Oil"
    ],
    instructions: [
      "Preheat the oven.",
      "Spread pizza sauce over the base.",
      "Add mozzarella cheese.",
      "Add fresh basil leaves.",
      "Bake until the crust is golden.",
      "Slice and serve."
    ]
  },
  {
    id: 4,
    name: "Fresh Garden Salad",
    category: "Healthy",
    time: "15 min",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    servings: 2,
    ingredients: [
      "1 Cucumber",
      "2 Tomatoes",
      "1 Carrot",
      "Lettuce",
      "1 tbsp Olive Oil",
      "Lemon Juice",
      "Salt and Pepper"
    ],
    instructions: [
      "Wash all vegetables.",
      "Chop vegetables into small pieces.",
      "Add them to a mixing bowl.",
      "Add olive oil and lemon juice.",
      "Season with salt and pepper.",
      "Mix well and serve fresh."
    ]
  },
  {
    id: 5,
    name: "Chocolate Cake",
    category: "Dessert",
    time: "50 min",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    servings: 6,
    ingredients: [
      "1 cup Flour",
      "1/2 cup Cocoa Powder",
      "1 cup Sugar",
      "2 Eggs",
      "1/2 cup Milk",
      "1/2 cup Butter",
      "1 tsp Baking Powder"
    ],
    instructions: [
      "Preheat the oven.",
      "Mix flour, cocoa powder and baking powder.",
      "Add sugar, eggs, milk and butter.",
      "Mix until the batter is smooth.",
      "Pour into a greased cake pan.",
      "Bake until fully cooked and allow to cool."
    ]
  },
  {
    id: 6,
    name: "Pancakes",
    category: "Breakfast",
    time: "20 min",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
    servings: 2,
    ingredients: [
      "1 cup Flour",
      "1 Egg",
      "3/4 cup Milk",
      "2 tbsp Sugar",
      "1 tsp Baking Powder",
      "Butter",
      "Honey"
    ],
    instructions: [
      "Mix flour, sugar and baking powder.",
      "Add egg and milk.",
      "Whisk until smooth.",
      "Heat a pan and add butter.",
      "Pour batter and cook both sides.",
      "Serve with honey."
    ]
  }
  ,
  {
    id: 7,
    name: "Masala Dosa",
    category: "Indian",
    time: "25 min",
    rating: 4.8,
    servings: 2,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "2 cups dosa batter",
      "2 potatoes",
      "1 onion",
      "Mustard seeds",
      "Turmeric powder",
      "Oil and salt"
    ],
    instructions: [
      "Heat oil in a pan and add mustard seeds.",
      "Add onion and cook until soft.",
      "Add mashed potatoes, turmeric and salt.",
      "Spread dosa batter on a hot pan.",
      "Add potato masala and fold the dosa."
    ]
  },
  {
    id: 8,
    name: "Veg Fried Rice",
    category: "Indian",
    time: "20 min",
    rating: 4.7,
    servings: 2,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "2 cups cooked rice",
      "1 carrot",
      "Beans",
      "Capsicum",
      "Soy sauce",
      "Salt and pepper"
    ],
    instructions: [
      "Heat oil in a pan.",
      "Add chopped vegetables and sauté.",
      "Add cooked rice.",
      "Add soy sauce, salt and pepper.",
      "Mix well and serve hot."
    ]
  },
  {
    id: 9,
    name: "Alfredo Pasta",
    category: "Pasta",
    time: "30 min",
    rating: 4.9,
    servings: 2,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "200g pasta",
      "1 cup fresh cream",
      "2 tbsp butter",
      "Garlic",
      "Parmesan cheese",
      "Salt and pepper"
    ],
    instructions: [
      "Boil pasta until cooked.",
      "Melt butter in a pan and add garlic.",
      "Add fresh cream and cheese.",
      "Add cooked pasta.",
      "Mix well and serve."
    ]
  },
  {
    id: 10,
    name: "Paneer Pizza",
    category: "Pizza",
    time: "35 min",
    rating: 4.8,
    servings: 2,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "1 pizza base",
      "Paneer cubes",
      "Pizza sauce",
      "Mozzarella cheese",
      "Onion",
      "Capsicum"
    ],
    instructions: [
      "Spread pizza sauce over the pizza base.",
      "Add mozzarella cheese.",
      "Add paneer, onion and capsicum.",
      "Bake until the cheese melts.",
      "Slice and serve hot."
    ]
  },
  {
    id: 11,
    name: "French Toast",
    category: "Breakfast",
    time: "15 min",
    rating: 4.7,
    servings: 2,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "4 bread slices",
      "2 eggs",
      "1/4 cup milk",
      "1 tbsp sugar",
      "Butter",
      "Cinnamon powder"
    ],
    instructions: [
      "Beat eggs, milk, sugar and cinnamon.",
      "Dip bread slices in the mixture.",
      "Heat butter in a pan.",
      "Cook bread on both sides until golden.",
      "Serve warm."
    ]
  },
  {
    id: 12,
    name: "Fruit Yogurt Bowl",
    category: "Healthy",
    time: "10 min",
    rating: 4.9,
    servings: 1,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      "1 cup Greek yogurt",
      "1 banana",
      "Strawberries",
      "Blueberries",
      "1 tbsp honey",
      "Almonds"
    ],
    instructions: [
      "Add yogurt to a serving bowl.",
      "Slice the banana and strawberries.",
      "Add fruits over the yogurt.",
      "Drizzle honey on top.",
      "Garnish with almonds and serve."
    ]
  }

];

export default recipes;
