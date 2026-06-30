const BITE_FATE_DATA = {
  ingredientCatalog: {
    Vegetables: [
      "onion",
      "tomato",
      "potatoes",
      "sweet potato",
      "spinach",
      "carrot",
      "bell pepper",
      "cucumber",
      "cabbage",
      "lettuce",
      "peas",
      "corn",
      "mushrooms",
      "broccoli",
      "cauliflower",
      "zucchini",
      "pumpkin",
      "squash",
      "eggplant",
      "okra",
      "green beans",
      "asparagus",
      "beetroot",
      "radish",
      "celery",
      "kale",
      "turnip",
      "bottle gourd",
      "bitter gourd",
      "coriander",
      "mint",
      "parsley",
      "basil",
      "spring onion",
      "leek",
      "curry leaves",
      "fenugreek leaves",
      "kimchi",
      "bean sprouts",
      "bok choy",
      "nori",
      "garlic",
      "ginger",
      "green chili",
      "lemon"
    ],
    Fruits: [
      "banana",
      "apple",
      "mango",
      "orange",
      "strawberry",
      "grapes",
      "avocado",
      "pineapple",
      "watermelon",
      "pear",
      "peach",
      "blueberries",
      "kiwi",
      "papaya",
      "pomegranate",
      "plum",
      "cherry",
      "melon",
      "guava",
      "lychee",
      "figs",
      "apricot",
      "raspberries",
      "blackberries",
      "grapefruit",
      "tamarind",
      "raw mango"
    ],
    Dairy: [
      "cheese",
      "milk",
      "yogurt",
      "cream",
      "butter",
      "paneer",
      "mozzarella",
      "cheddar",
      "feta",
      "parmesan",
      "cottage cheese",
      "sour cream",
      "buttermilk",
      "ghee",
      "khoya",
      "condensed milk",
      "milk powder"
    ],
    Spices: [
      "oil",
      "salt",
      "pepper",
      "cumin",
      "turmeric",
      "garam masala",
      "coriander powder",
      "red chili powder",
      "paprika",
      "chili flakes",
      "cinnamon",
      "cardamom",
      "cloves",
      "bay leaf",
      "mustard seeds",
      "fennel seeds",
      "fenugreek",
      "black cumin",
      "star anise",
      "nutmeg",
      "mace",
      "saffron",
      "curry powder",
      "chaat masala",
      "tandoori masala",
      "biryani masala",
      "oregano",
      "thyme",
      "rosemary",
      "sesame seeds",
      "ajwain",
      "asafoetida",
      "amchur",
      "black salt",
      "kashmiri chili",
      "kasuri methi",
      "mustard oil",
      "sesame oil",
      "soy sauce",
      "vinegar",
      "rice vinegar",
      "gochujang",
      "miso",
      "oyster sauce",
      "hoisin sauce"
    ],
    Sweet: [
      "honey",
      "peanut butter",
      "sugar",
      "brown sugar",
      "jaggery",
      "dates",
      "raisins",
      "chocolate",
      "cocoa powder",
      "vanilla",
      "jam",
      "maple syrup",
      "caramel",
      "molasses",
      "custard powder",
      "coconut",
      "almonds",
      "walnuts",
      "pistachios",
      "cashews",
      "chia seeds",
      "semolina",
      "vermicelli",
      "rose water",
      "kewra water",
      "gram flour",
      "wheat flour",
      "rice flakes",
      "peanuts"
    ]
  },

  starterKits: {
    basics: ["oil", "salt", "pepper", "garlic", "onion"],
    student: ["egg", "bread", "rice", "pasta", "cheese", "oil", "salt", "pepper"]
  },

  countries: [
    { value: "all", label: "All countries" },
    { value: "Pakistan", label: "Pakistan" },
    { value: "United States", label: "United States" },
    { value: "India", label: "India" },
    { value: "Middle East", label: "Middle East" },
    { value: "Dubai", label: "Dubai" },
    { value: "Saudi Arabia", label: "Saudi Arabia" },
    { value: "Mexico", label: "Mexico" },
    { value: "Italy", label: "Italy" },
    { value: "Japan", label: "Japan" },
    { value: "Korea", label: "Korea" },
    { value: "Thailand", label: "Thailand" },
    { value: "China", label: "China" },
    { value: "Greece", label: "Greece" },
    { value: "Spain", label: "Spain" },
    { value: "France", label: "France" },
    { value: "Turkey", label: "Turkey" },
    { value: "Morocco", label: "Morocco" },
    { value: "Brazil", label: "Brazil" },
    { value: "Indonesia", label: "Indonesia" },
    { value: "Vietnam", label: "Vietnam" },
    { value: "Global", label: "Global" }
  ],

  produceGallery: [
    { name: "tomato", type: "Vegetable", emoji: "🍅" },
    { name: "onion", type: "Vegetable", emoji: "🧅" },
    { name: "potatoes", type: "Vegetable", emoji: "🥔" },
    { name: "carrot", type: "Vegetable", emoji: "🥕" },
    { name: "spinach", type: "Vegetable", emoji: "🥬" },
    { name: "lettuce", type: "Vegetable", emoji: "🥬" },
    { name: "cucumber", type: "Vegetable", emoji: "🥒" },
    { name: "bell pepper", type: "Vegetable", emoji: "🫑" },
    { name: "broccoli", type: "Vegetable", emoji: "🥦" },
    { name: "mushrooms", type: "Vegetable", emoji: "🍄" },
    { name: "corn", type: "Vegetable", emoji: "🌽" },
    { name: "peas", type: "Vegetable", emoji: "🟢" },
    { name: "cabbage", type: "Vegetable", emoji: "🥬" },
    { name: "cauliflower", type: "Vegetable", emoji: "🥦" },
    { name: "zucchini", type: "Vegetable", emoji: "🥒" },
    { name: "pumpkin", type: "Vegetable", emoji: "🎃" },
    { name: "sweet potato", type: "Vegetable", emoji: "🍠" },
    { name: "beetroot", type: "Vegetable", emoji: "🟣" },
    { name: "radish", type: "Vegetable", emoji: "🔴" },
    { name: "celery", type: "Vegetable", emoji: "🥬" },
    { name: "kale", type: "Vegetable", emoji: "🥬" },
    { name: "okra", type: "Vegetable", emoji: "🟢" },
    { name: "green beans", type: "Vegetable", emoji: "🫛" },
    { name: "asparagus", type: "Vegetable", emoji: "🥬" },
    { name: "squash", type: "Vegetable", emoji: "🟡" },
    { name: "eggplant", type: "Vegetable", emoji: "🍆" },
    { name: "garlic", type: "Vegetable", emoji: "🧄" },
    { name: "ginger", type: "Vegetable", emoji: "🫚" },
    { name: "green chili", type: "Vegetable", emoji: "🌶️" },
    { name: "lemon", type: "Fruit", emoji: "🍋" },
    { name: "banana", type: "Fruit", emoji: "🍌" },
    { name: "apple", type: "Fruit", emoji: "🍎" },
    { name: "mango", type: "Fruit", emoji: "🥭" },
    { name: "orange", type: "Fruit", emoji: "🍊" },
    { name: "strawberry", type: "Fruit", emoji: "🍓" },
    { name: "grapes", type: "Fruit", emoji: "🍇" },
    { name: "avocado", type: "Fruit", emoji: "🥑" },
    { name: "pineapple", type: "Fruit", emoji: "🍍" },
    { name: "watermelon", type: "Fruit", emoji: "🍉" },
    { name: "pear", type: "Fruit", emoji: "🍐" },
    { name: "peach", type: "Fruit", emoji: "🍑" },
    { name: "blueberries", type: "Fruit", emoji: "🫐" },
    { name: "kiwi", type: "Fruit", emoji: "🥝" },
    { name: "papaya", type: "Fruit", emoji: "🟠" },
    { name: "pomegranate", type: "Fruit", emoji: "🔴" },
    { name: "dates", type: "Fruit", emoji: "🟤" },
    { name: "coconut", type: "Fruit", emoji: "🥥" }
  ],

  cookingModes: [
    {
      id: "lazy",
      label: "Lazy",
      description: "15 min or less",
      test(recipe) {
        return recipe.time <= 15 || recipe.tags.includes("lazy");
      }
    },
    {
      id: "quick",
      label: "Quick",
      description: "Fast cooking",
      test(recipe) {
        return recipe.time <= 20 || recipe.tags.includes("quick") || recipe.tags.includes("lazy");
      }
    },
    {
      id: "basic",
      label: "Basic",
      description: "Everyday items",
      test(recipe) {
        return recipe.ingredients.length <= 8 || recipe.tags.includes("basic") || recipe.tags.includes("cheap");
      }
    },
    {
      id: "cheap",
      label: "Cheap",
      description: "Simple staples",
      test(recipe) {
        return recipe.tags.includes("cheap");
      }
    },
    {
      id: "premium",
      label: "Premium",
      description: "Richer meals",
      test(recipe) {
        const premiumIngredients = ["salmon", "shrimp", "beef", "ground beef", "mutton", "cream", "paneer", "cheese"];
        return recipe.tags.includes("premium") || recipe.ingredients.some((ingredient) => premiumIngredients.includes(ingredient));
      }
    },
    {
      id: "professional",
      label: "Professional",
      description: "Chef-style",
      test(recipe) {
        return recipe.difficulty === "Medium" || recipe.tags.includes("professional") || recipe.tags.includes("dinner");
      }
    },
    {
      id: "healthy",
      label: "Healthy",
      description: "More vegetables",
      test(recipe) {
        return recipe.tags.includes("healthy");
      }
    },
    {
      id: "student",
      label: "Student",
      description: "Few steps",
      test(recipe) {
        return recipe.tags.includes("student");
      }
    },
    {
      id: "leftover",
      label: "Leftover",
      description: "Uses cooked staples",
      test(recipe) {
        return recipe.tags.includes("leftover");
      }
    }
  ],

  tastePreferences: [
    {
      id: "all",
      label: "All",
      description: "All tastes",
      test() {
        return true;
      }
    },
    {
      id: "spicy",
      label: "Spicy",
      description: "Chili heat",
      test(recipe) {
        const name = recipe.name.toLowerCase();
        const ingredients = recipe.ingredients || [];
        return (
          ingredients.some((ingredient) => ["green chili", "chili flakes", "paprika", "ginger"].includes(ingredient)) ||
          /spicy|masala|karahi|curry|shakshuka|tacos|korean|thai|moroccan/.test(name)
        );
      }
    },
    {
      id: "creamy",
      label: "Creamy",
      description: "Saucy meals",
      test(recipe) {
        const name = recipe.name.toLowerCase();
        const ingredients = recipe.ingredients || [];
        return (
          ingredients.some((ingredient) => ["yogurt", "cream", "milk", "cheese", "butter", "peanut butter", "coconut"].includes(ingredient)) ||
          /creamy|melt|quesadilla|omelette|soup|oats|sauce/.test(name)
        );
      }
    },
    {
      id: "sweet",
      label: "Sweet",
      description: "Fruity notes",
      test(recipe) {
        const name = recipe.name.toLowerCase();
        const ingredients = recipe.ingredients || [];
        const sweetItems = [
          "banana",
          "apple",
          "mango",
          "orange",
          "strawberry",
          "grapes",
          "pineapple",
          "watermelon",
          "pear",
          "peach",
          "blueberries",
          "kiwi",
          "papaya",
          "pomegranate",
          "dates",
          "coconut",
          "corn",
          "carrot",
          "sweet potato",
          "pumpkin",
          "peas",
          "honey",
          "peanut butter"
        ];
        return ingredients.some((ingredient) => sweetItems.includes(ingredient)) || /sweet|banana|oats|fruit/.test(name);
      }
    },
    {
      id: "crispy",
      label: "Crispy",
      description: "Toasty bite",
      test(recipe) {
        const name = recipe.name.toLowerCase();
        const ingredients = recipe.ingredients || [];
        return (
          ingredients.some((ingredient) => ["bread", "tortilla", "potatoes", "tofu"].includes(ingredient)) ||
          /toast|melt|hash|quesadilla|fried|tacos|skillet|omelette/.test(name)
        );
      }
    },
    {
      id: "fresh",
      label: "Fresh",
      description: "Bright greens",
      test(recipe) {
        const name = recipe.name.toLowerCase();
        const ingredients = recipe.ingredients || [];
        return (
          ingredients.some((ingredient) => ["cucumber", "lettuce", "lemon", "mint", "coriander", "spinach", "avocado"].includes(ingredient)) ||
          /salad|chaat|wrap|bowl/.test(name)
        );
      }
    },
    {
      id: "tangy",
      label: "Tangy",
      description: "Lemon pop",
      test(recipe) {
        const name = recipe.name.toLowerCase();
        const ingredients = recipe.ingredients || [];
        return ingredients.some((ingredient) => ["lemon", "yogurt", "vinegar", "tomato"].includes(ingredient)) || /chaat|salad|yogurt/.test(name);
      }
    },
    {
      id: "savory",
      label: "Savory",
      description: "Deep flavor",
      test(recipe) {
        const ingredients = recipe.ingredients || [];
        const savoryItems = ["garlic", "onion", "soy sauce", "cumin", "broth", "beans", "lentils", "chicken", "beef", "mutton", "tuna", "egg"];
        return ingredients.some((ingredient) => savoryItems.includes(ingredient));
      }
    },
    {
      id: "comfort",
      label: "Cozy",
      description: "Cozy food",
      test(recipe) {
        const tags = recipe.tags || [];
        const ingredients = recipe.ingredients || [];
        return tags.includes("comfort") || ingredients.some((ingredient) => ["potatoes", "rice", "pasta", "noodles", "cheese", "butter", "cream", "broth"].includes(ingredient));
      }
    }
  ],

  aliases: {
    eggs: "egg",
    egg: "egg",
    bananas: "banana",
    banana: "banana",
    tomatoes: "tomato",
    tomato: "tomato",
    apples: "apple",
    apple: "apple",
    mangoes: "mango",
    mango: "mango",
    oranges: "orange",
    orange: "orange",
    strawberries: "strawberry",
    strawberry: "strawberry",
    grape: "grapes",
    grapes: "grapes",
    avocados: "avocado",
    avocado: "avocado",
    pineapples: "pineapple",
    pineapple: "pineapple",
    watermelons: "watermelon",
    watermelon: "watermelon",
    pears: "pear",
    pear: "pear",
    peaches: "peach",
    peach: "peach",
    blueberry: "blueberries",
    blueberries: "blueberries",
    kiwis: "kiwi",
    kiwi: "kiwi",
    papayas: "papaya",
    papaya: "papaya",
    pomegranates: "pomegranate",
    pomegranate: "pomegranate",
    plums: "plum",
    plum: "plum",
    cherries: "cherry",
    cherry: "cherry",
    melons: "melon",
    melon: "melon",
    guavas: "guava",
    guava: "guava",
    litchi: "lychee",
    litchis: "lychee",
    lychees: "lychee",
    lychee: "lychee",
    fig: "figs",
    figs: "figs",
    apricots: "apricot",
    apricot: "apricot",
    raspberry: "raspberries",
    raspberries: "raspberries",
    blackberry: "blackberries",
    blackberries: "blackberries",
    grapefruits: "grapefruit",
    grapefruit: "grapefruit",
    tamarind: "tamarind",
    imli: "tamarind",
    "raw mango": "raw mango",
    "raw mangoes": "raw mango",
    kairi: "raw mango",
    date: "dates",
    dates: "dates",
    coconuts: "coconut",
    coconut: "coconut",
    onions: "onion",
    onion: "onion",
    potato: "potatoes",
    potatoes: "potatoes",
    noodle: "noodles",
    noodles: "noodles",
    chickpea: "chickpeas",
    chickpeas: "chickpeas",
    bean: "beans",
    beans: "beans",
    mushroom: "mushrooms",
    mushrooms: "mushrooms",
    goat: "mutton",
    "goat meat": "mutton",
    lamb: "mutton",
    mutton: "mutton",
    muttons: "mutton",
    cauliflowers: "cauliflower",
    cauliflower: "cauliflower",
    courgette: "zucchini",
    courgettes: "zucchini",
    zucchinis: "zucchini",
    zucchini: "zucchini",
    pumpkins: "pumpkin",
    pumpkin: "pumpkin",
    "sweet potatoes": "sweet potato",
    "sweet potato": "sweet potato",
    beets: "beetroot",
    beet: "beetroot",
    beetroots: "beetroot",
    beetroot: "beetroot",
    radishes: "radish",
    radish: "radish",
    celery: "celery",
    kale: "kale",
    okra: "okra",
    turnips: "turnip",
    turnip: "turnip",
    "bottle gourds": "bottle gourd",
    "bottle gourd": "bottle gourd",
    lauki: "bottle gourd",
    "bitter gourds": "bitter gourd",
    "bitter gourd": "bitter gourd",
    karela: "bitter gourd",
    "green bean": "green beans",
    "green beans": "green beans",
    asparagus: "asparagus",
    squashes: "squash",
    squash: "squash",
    parsley: "parsley",
    basil: "basil",
    "spring onions": "spring onion",
    "spring onion": "spring onion",
    scallions: "spring onion",
    scallion: "spring onion",
    leeks: "leek",
    leek: "leek",
    "curry leaf": "curry leaves",
    "curry leaves": "curry leaves",
    "fenugreek leaves": "fenugreek leaves",
    "methi leaves": "fenugreek leaves",
    "methi leaf": "fenugreek leaves",
    capsicum: "bell pepper",
    "bell peppers": "bell pepper",
    chilli: "green chili",
    chili: "green chili",
    chilies: "green chili",
    "green chillies": "green chili",
    haldi: "turmeric",
    turmeric: "turmeric",
    "garam masala": "garam masala",
    "coriander powder": "coriander powder",
    dhania: "coriander powder",
    "red chilli powder": "red chili powder",
    "red chili powder": "red chili powder",
    "chilli powder": "red chili powder",
    "chili powder": "red chili powder",
    "black pepper": "pepper",
    cinnamon: "cinnamon",
    cardamom: "cardamom",
    cloves: "cloves",
    "bay leaves": "bay leaf",
    "bay leaf": "bay leaf",
    "mustard seed": "mustard seeds",
    "mustard seeds": "mustard seeds",
    "fennel seed": "fennel seeds",
    "fennel seeds": "fennel seeds",
    methi: "fenugreek",
    fenugreek: "fenugreek",
    kalonji: "black cumin",
    "black cumin": "black cumin",
    "star anise": "star anise",
    nutmeg: "nutmeg",
    mace: "mace",
    saffron: "saffron",
    "curry powder": "curry powder",
    "chat masala": "chaat masala",
    "chaat masala": "chaat masala",
    "tandoori masala": "tandoori masala",
    "biryani masala": "biryani masala",
    oregano: "oregano",
    thyme: "thyme",
    rosemary: "rosemary",
    "sesame seed": "sesame seeds",
    "sesame seeds": "sesame seeds",
    til: "sesame seeds",
    ajwain: "ajwain",
    carom: "ajwain",
    "carom seeds": "ajwain",
    hing: "asafoetida",
    asafoetida: "asafoetida",
    amchur: "amchur",
    "dry mango powder": "amchur",
    "black salt": "black salt",
    "kala namak": "black salt",
    "kashmiri chili": "kashmiri chili",
    "kashmiri chilli": "kashmiri chili",
    "kasuri methi": "kasuri methi",
    "dried fenugreek": "kasuri methi",
    "mustard oil": "mustard oil",
    ghee: "ghee",
    coriander: "coriander",
    cilantro: "coriander",
    yoghurt: "yogurt",
    yogurt: "yogurt",
    mozzarella: "mozzarella",
    cheddar: "cheddar",
    feta: "feta",
    parmesan: "parmesan",
    "cottage cheese": "cottage cheese",
    "sour cream": "sour cream",
    buttermilk: "buttermilk",
    khoya: "khoya",
    mawa: "khoya",
    "condensed milk": "condensed milk",
    "milk powder": "milk powder",
    "brown sugar": "brown sugar",
    jaggery: "jaggery",
    gur: "jaggery",
    raisin: "raisins",
    raisins: "raisins",
    chocolate: "chocolate",
    cocoa: "cocoa powder",
    "cocoa powder": "cocoa powder",
    vanilla: "vanilla",
    jam: "jam",
    "maple syrup": "maple syrup",
    caramel: "caramel",
    molasses: "molasses",
    "custard powder": "custard powder",
    almond: "almonds",
    almonds: "almonds",
    walnut: "walnuts",
    walnuts: "walnuts",
    pistachio: "pistachios",
    pistachios: "pistachios",
    cashew: "cashews",
    cashews: "cashews",
    "chia seed": "chia seeds",
    "chia seeds": "chia seeds",
    suji: "semolina",
    sooji: "semolina",
    semolina: "semolina",
    vermicelli: "vermicelli",
    seviyan: "vermicelli",
    seviyaan: "vermicelli",
    "rose water": "rose water",
    "kewra water": "kewra water",
    besan: "gram flour",
    "gram flour": "gram flour",
    atta: "wheat flour",
    "wheat flour": "wheat flour",
    poha: "rice flakes",
    "rice flakes": "rice flakes",
    peanut: "peanuts",
    peanuts: "peanuts"
  },

  recipes: [
    {
      id: "pak-chicken-karahi",
      name: "Chicken Karahi",
      country: "Pakistan",
      ingredients: ["chicken", "tomato", "garlic", "ginger", "green chili", "oil", "salt", "pepper", "coriander"],
      time: 35,
      difficulty: "Medium",
      tags: ["healthy", "dinner"],
      steps: [
        "Heat oil in a deep pan.",
        "Brown chicken for 5 minutes.",
        "Add garlic, ginger, tomato, salt, and pepper.",
        "Cook until the tomato breaks down and the chicken is tender.",
        "Finish with green chili and coriander."
      ]
    },
    {
      id: "pak-aloo-anda",
      name: "Aloo Anda Skillet",
      country: "Pakistan",
      ingredients: ["egg", "potatoes", "onion", "tomato", "oil", "salt", "pepper", "cumin"],
      time: 25,
      difficulty: "Easy",
      tags: ["cheap", "student", "breakfast"],
      steps: [
        "Dice potatoes and cook them in oil until golden.",
        "Add onion, tomato, salt, pepper, and cumin.",
        "Crack in eggs and cover the pan.",
        "Cook until the eggs are set."
      ]
    },
    {
      id: "pak-chana-chaat",
      name: "Chana Chaat Bowl",
      country: "Pakistan",
      ingredients: ["chickpeas", "onion", "tomato", "cucumber", "lemon", "salt", "cumin", "green chili", "coriander"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "healthy", "student"],
      steps: [
        "Rinse chickpeas and place them in a bowl.",
        "Add chopped onion, tomato, cucumber, green chili, and coriander.",
        "Season with lemon, salt, and cumin.",
        "Toss well and serve."
      ]
    },
    {
      id: "pak-daal-chawal",
      name: "Simple Daal Chawal",
      country: "Pakistan",
      ingredients: ["lentils", "rice", "onion", "garlic", "cumin", "oil", "salt", "pepper"],
      time: 40,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "leftover", "dinner"],
      steps: [
        "Simmer lentils with salt until soft.",
        "Cook rice separately.",
        "Fry onion, garlic, and cumin in oil.",
        "Stir the fried mixture into the lentils.",
        "Serve the daal over rice."
      ]
    },
    {
      id: "pak-keema-potatoes",
      name: "Keema Potatoes",
      country: "Pakistan",
      ingredients: ["ground beef", "potatoes", "onion", "tomato", "garlic", "ginger", "oil", "salt", "cumin"],
      time: 35,
      difficulty: "Medium",
      tags: ["dinner"],
      steps: [
        "Cook onion in oil until soft.",
        "Add garlic, ginger, tomato, salt, and cumin.",
        "Add ground beef and brown it well.",
        "Stir in diced potatoes and a splash of water.",
        "Cover and cook until potatoes are tender."
      ]
    },
    {
      id: "pak-vegetable-pulao",
      name: "Vegetable Pulao",
      country: "Pakistan",
      ingredients: ["rice", "carrot", "peas", "potatoes", "onion", "garlic", "oil", "salt", "cumin"],
      time: 35,
      difficulty: "Medium",
      tags: ["cheap", "healthy", "leftover"],
      steps: [
        "Cook onion and garlic in oil.",
        "Add carrot, peas, potatoes, salt, and cumin.",
        "Stir in rice and water.",
        "Cover and cook until the rice is fluffy."
      ]
    },
    {
      id: "pak-yogurt-chicken-wrap",
      name: "Yogurt Chicken Wrap",
      country: "Pakistan",
      ingredients: ["chicken", "yogurt", "tortilla", "cucumber", "mint", "garlic", "lemon", "salt", "pepper"],
      time: 22,
      difficulty: "Easy",
      tags: ["healthy", "student"],
      steps: [
        "Season chicken with yogurt, garlic, lemon, salt, and pepper.",
        "Cook chicken until done.",
        "Mix cucumber and mint into extra yogurt.",
        "Fill tortilla with chicken and yogurt sauce."
      ]
    },
    {
      id: "pak-spicy-tuna-toast",
      name: "Spicy Tuna Toast",
      country: "Pakistan",
      ingredients: ["tuna", "bread", "onion", "green chili", "lemon", "salt", "pepper"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "student"],
      steps: [
        "Toast the bread.",
        "Mix tuna with onion, green chili, lemon, salt, and pepper.",
        "Spoon the tuna mixture over toast.",
        "Serve warm or cold."
      ]
    },
    {
      id: "pak-chicken-biryani",
      name: "Chicken Biryani",
      country: "Pakistan",
      ingredients: ["chicken", "rice", "yogurt", "onion", "tomato", "garlic", "ginger", "green chili", "mint", "coriander", "oil", "salt"],
      time: 50,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "comfort"],
      steps: [
        "Cook onion in oil until golden.",
        "Add chicken, garlic, ginger, tomato, green chili, and salt.",
        "Stir in yogurt and cook until the chicken is tender.",
        "Layer with cooked rice, mint, and coriander.",
        "Cover on low heat until fragrant."
      ]
    },
    {
      id: "pak-beef-pulao",
      name: "Beef Pulao",
      country: "Pakistan",
      ingredients: ["beef", "rice", "onion", "garlic", "ginger", "broth", "cumin", "oil", "salt", "pepper"],
      time: 45,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "comfort"],
      steps: [
        "Brown beef with onion, garlic, and ginger.",
        "Add broth, cumin, salt, and pepper.",
        "Simmer until the beef is tender.",
        "Add rice and cook covered until fluffy."
      ]
    },
    {
      id: "pak-mutton-karahi",
      name: "Mutton Karahi",
      country: "Pakistan",
      ingredients: ["mutton", "tomato", "garlic", "ginger", "green chili", "oil", "salt", "pepper", "coriander"],
      time: 50,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner"],
      steps: [
        "Brown mutton in oil.",
        "Add garlic, ginger, tomato, salt, and pepper.",
        "Cover and cook until the mutton is tender.",
        "Finish with green chili and coriander."
      ]
    },
    {
      id: "pak-chapli-kebab-plate",
      name: "Chapli Kebab Plate",
      country: "Pakistan",
      ingredients: ["ground beef", "egg", "onion", "tomato", "green chili", "coriander", "cumin", "oil", "salt", "pepper", "bread"],
      time: 30,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner"],
      steps: [
        "Mix ground beef with egg, onion, tomato, green chili, coriander, cumin, salt, and pepper.",
        "Shape into flat patties.",
        "Pan-fry in oil until browned on both sides.",
        "Serve with bread and extra tomato."
      ]
    },
    {
      id: "pak-seekh-kebab-wrap",
      name: "Seekh Kebab Wrap",
      country: "Pakistan",
      ingredients: ["ground beef", "tortilla", "onion", "yogurt", "mint", "garlic", "cumin", "pepper", "salt", "oil"],
      time: 28,
      difficulty: "Medium",
      tags: ["premium", "student", "dinner"],
      steps: [
        "Mix ground beef with garlic, cumin, salt, and pepper.",
        "Shape into small kebab logs.",
        "Cook in oil until browned and cooked through.",
        "Fill tortilla with kebabs, onion, yogurt, and mint."
      ]
    },
    {
      id: "pak-chicken-tikka-rice",
      name: "Chicken Tikka Rice Bowl",
      country: "Pakistan",
      ingredients: ["chicken", "rice", "yogurt", "garlic", "ginger", "lemon", "paprika", "salt", "oil", "cucumber"],
      time: 32,
      difficulty: "Easy",
      tags: ["healthy", "premium", "dinner", "leftover"],
      steps: [
        "Marinate chicken with yogurt, garlic, ginger, lemon, paprika, and salt.",
        "Cook chicken in oil until charred at the edges.",
        "Slice cucumber.",
        "Serve chicken over rice with cucumber."
      ]
    },
    {
      id: "pak-beef-nihari-bowl",
      name: "Beef Nihari Bowl",
      country: "Pakistan",
      ingredients: ["beef", "broth", "onion", "garlic", "ginger", "cumin", "paprika", "oil", "salt", "green chili", "lemon"],
      time: 55,
      difficulty: "Medium",
      tags: ["premium", "professional", "comfort", "dinner"],
      steps: [
        "Brown beef with onion in oil.",
        "Add garlic, ginger, cumin, paprika, salt, and broth.",
        "Simmer until the beef is very tender.",
        "Serve with green chili and lemon."
      ]
    },
    {
      id: "pak-chicken-haleem-bowl",
      name: "Chicken Haleem Bowl",
      country: "Pakistan",
      ingredients: ["chicken", "lentils", "oats", "onion", "garlic", "ginger", "cumin", "oil", "salt", "lemon", "coriander"],
      time: 45,
      difficulty: "Medium",
      tags: ["premium", "healthy", "comfort", "dinner"],
      steps: [
        "Simmer lentils and oats with salt until soft.",
        "Cook chicken with onion, garlic, ginger, and cumin.",
        "Shred chicken and mix into the lentil base.",
        "Finish with lemon and coriander."
      ]
    },
    {
      id: "pak-kofta-curry",
      name: "Beef Kofta Curry",
      country: "Pakistan",
      ingredients: ["ground beef", "onion", "tomato", "yogurt", "garlic", "ginger", "cumin", "oil", "salt", "pepper", "rice"],
      time: 38,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "comfort"],
      steps: [
        "Mix ground beef with salt, pepper, and a little cumin.",
        "Shape into small meatballs.",
        "Cook onion, garlic, ginger, tomato, and yogurt into a sauce.",
        "Simmer koftas in the sauce and serve with rice."
      ]
    },
    {
      id: "pak-mutton-pulao",
      name: "Mutton Pulao",
      country: "Pakistan",
      ingredients: ["mutton", "rice", "onion", "garlic", "ginger", "broth", "cumin", "oil", "salt", "pepper"],
      time: 55,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "comfort"],
      steps: [
        "Cook onion, garlic, and ginger in oil.",
        "Add mutton, cumin, salt, pepper, and broth.",
        "Simmer until the mutton is tender.",
        "Add rice and cook covered until fluffy."
      ]
    },
    {
      id: "pak-beef-boti-potatoes",
      name: "Beef Boti Potatoes",
      country: "Pakistan",
      ingredients: ["beef", "potatoes", "yogurt", "garlic", "ginger", "green chili", "oil", "salt", "pepper", "coriander"],
      time: 40,
      difficulty: "Medium",
      tags: ["premium", "dinner"],
      steps: [
        "Marinate beef with yogurt, garlic, ginger, salt, and pepper.",
        "Cook beef in oil until browned.",
        "Add potatoes and a splash of water.",
        "Cover until potatoes and beef are tender, then finish with green chili and coriander."
      ]
    },
    {
      id: "pak-chicken-jalfrezi-rice",
      name: "Chicken Jalfrezi Rice",
      country: "Pakistan",
      ingredients: ["chicken", "rice", "bell pepper", "onion", "tomato", "garlic", "ginger", "green chili", "oil", "salt", "pepper"],
      time: 30,
      difficulty: "Easy",
      tags: ["quick", "healthy", "premium", "dinner"],
      steps: [
        "Cook chicken with garlic, ginger, salt, and pepper.",
        "Add onion, bell pepper, tomato, and green chili.",
        "Stir-fry until the vegetables stay slightly crisp.",
        "Serve over rice."
      ]
    },

    {
      id: "us-grilled-cheese-soup",
      name: "Grilled Cheese with Tomato Soup",
      country: "United States",
      ingredients: ["bread", "cheese", "butter", "tomato", "garlic", "milk", "salt", "pepper"],
      time: 25,
      difficulty: "Easy",
      tags: ["cheap", "student", "comfort"],
      steps: [
        "Blend or mash tomato with garlic, milk, salt, and pepper.",
        "Simmer the soup until warm.",
        "Butter bread and fill with cheese.",
        "Toast the sandwich until golden and melted."
      ]
    },
    {
      id: "us-tuna-melt",
      name: "Tuna Melt",
      country: "United States",
      ingredients: ["tuna", "bread", "cheese", "onion", "lemon", "pepper", "butter"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "student"],
      steps: [
        "Mix tuna with onion, lemon, and pepper.",
        "Place tuna and cheese between bread slices.",
        "Toast in butter until crisp and melted."
      ]
    },
    {
      id: "us-breakfast-egg-toast",
      name: "Breakfast Egg Toast",
      country: "United States",
      ingredients: ["egg", "bread", "cheese", "spinach", "butter", "salt", "pepper"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "student", "healthy", "breakfast"],
      steps: [
        "Toast bread with butter.",
        "Cook egg in a pan.",
        "Add spinach and cheese.",
        "Place the egg mixture on toast."
      ]
    },
    {
      id: "us-turkey-rice-bowl",
      name: "Turkey Rice Bowl",
      country: "United States",
      ingredients: ["turkey", "rice", "broccoli", "carrot", "soy sauce", "garlic", "oil", "pepper"],
      time: 25,
      difficulty: "Easy",
      tags: ["healthy", "leftover"],
      steps: [
        "Cook turkey in oil with garlic.",
        "Add broccoli and carrot.",
        "Season with soy sauce and pepper.",
        "Serve over warm rice."
      ]
    },
    {
      id: "us-potato-hash",
      name: "Potato Egg Hash",
      country: "United States",
      ingredients: ["potatoes", "egg", "onion", "bell pepper", "oil", "salt", "pepper"],
      time: 20,
      difficulty: "Easy",
      tags: ["cheap", "student", "breakfast"],
      steps: [
        "Dice potatoes and cook them in oil.",
        "Add onion and bell pepper.",
        "Crack eggs into the pan.",
        "Cook until eggs are set."
      ]
    },
    {
      id: "us-peanut-butter-oats",
      name: "Peanut Butter Banana Oats",
      country: "United States",
      ingredients: ["oats", "milk", "peanut butter", "banana", "honey", "salt"],
      time: 8,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "student", "breakfast"],
      steps: [
        "Cook oats with milk and a pinch of salt.",
        "Stir in peanut butter.",
        "Top with banana and honey."
      ]
    },
    {
      id: "us-chicken-salad-wrap",
      name: "Chicken Salad Wrap",
      country: "United States",
      ingredients: ["chicken", "tortilla", "lettuce", "cucumber", "yogurt", "lemon", "salt", "pepper"],
      time: 15,
      difficulty: "Easy",
      tags: ["lazy", "healthy", "leftover"],
      steps: [
        "Shred cooked chicken.",
        "Mix yogurt, lemon, salt, and pepper.",
        "Fill tortilla with lettuce, cucumber, chicken, and sauce.",
        "Roll tightly and slice."
      ]
    },

    {
      id: "india-masala-omelette",
      name: "Masala Omelette Toast",
      country: "India",
      ingredients: ["egg", "bread", "onion", "tomato", "green chili", "coriander", "oil", "salt"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "student", "breakfast"],
      steps: [
        "Beat eggs with onion, tomato, green chili, coriander, and salt.",
        "Cook the omelette in oil.",
        "Toast bread and place the omelette on top."
      ]
    },
    {
      id: "india-chickpea-curry",
      name: "Chickpea Curry",
      country: "India",
      ingredients: ["chickpeas", "onion", "tomato", "garlic", "ginger", "cumin", "oil", "salt"],
      time: 25,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "student"],
      steps: [
        "Cook onion in oil until soft.",
        "Add garlic, ginger, tomato, cumin, and salt.",
        "Add chickpeas and simmer until thick.",
        "Serve with rice or bread."
      ]
    },
    {
      id: "india-paneer-tomato",
      name: "Paneer Tomato Skillet",
      country: "India",
      ingredients: ["paneer", "tomato", "onion", "garlic", "ginger", "cream", "oil", "salt", "cumin"],
      time: 25,
      difficulty: "Medium",
      tags: ["dinner"],
      steps: [
        "Cook onion, garlic, and ginger in oil.",
        "Add tomato, salt, and cumin.",
        "Stir in paneer and cream.",
        "Simmer until the sauce coats the paneer."
      ]
    },
    {
      id: "india-spinach-dal",
      name: "Spinach Dal",
      country: "India",
      ingredients: ["lentils", "spinach", "garlic", "onion", "tomato", "cumin", "oil", "salt"],
      time: 35,
      difficulty: "Easy",
      tags: ["cheap", "healthy"],
      steps: [
        "Simmer lentils until soft.",
        "Cook garlic, onion, tomato, and cumin in oil.",
        "Add spinach and wilt it.",
        "Combine with lentils and season with salt."
      ]
    },
    {
      id: "india-potato-pea-curry",
      name: "Potato Pea Curry",
      country: "India",
      ingredients: ["potatoes", "peas", "onion", "tomato", "garlic", "cumin", "oil", "salt"],
      time: 30,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "student"],
      steps: [
        "Cook onion and garlic in oil.",
        "Add tomato, cumin, and salt.",
        "Add potatoes, peas, and water.",
        "Simmer until potatoes are tender."
      ]
    },
    {
      id: "india-vegetable-poha-style-rice",
      name: "Quick Vegetable Rice",
      country: "India",
      ingredients: ["rice", "peas", "carrot", "onion", "green chili", "lemon", "oil", "salt"],
      time: 15,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "healthy", "leftover", "student"],
      steps: [
        "Cook onion, peas, and carrot in oil.",
        "Add leftover rice and salt.",
        "Finish with green chili and lemon."
      ]
    },
    {
      id: "pak-chicken-korma",
      name: "Chicken Korma",
      country: "Pakistan",
      ingredients: ["chicken", "yogurt", "onion", "garlic", "ginger", "garam masala", "coriander powder", "oil", "salt", "pepper", "rice"],
      time: 45,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "comfort"],
      steps: [
        "Slice onion thinly and fry in oil until golden brown.",
        "Add chicken, garlic, ginger, salt, and pepper, then brown the chicken well.",
        "Stir yogurt with garam masala and coriander powder until smooth.",
        "Add the yogurt mixture to the pan and cook on medium heat until the oil separates.",
        "Add a small splash of water, cover, and simmer until the chicken is tender.",
        "Serve the korma hot with rice."
      ]
    },
    {
      id: "pak-aloo-gosht",
      name: "Aloo Gosht",
      country: "Pakistan",
      ingredients: ["mutton", "potatoes", "onion", "tomato", "garlic", "ginger", "turmeric", "red chili powder", "cumin", "oil", "salt", "coriander"],
      time: 55,
      difficulty: "Medium",
      tags: ["premium", "dinner", "comfort"],
      steps: [
        "Cook onion in oil until soft and lightly golden.",
        "Add mutton, garlic, ginger, salt, turmeric, red chili powder, and cumin.",
        "Brown the meat for several minutes so the spices coat it well.",
        "Add tomato and enough water to cover the meat halfway.",
        "Cover and simmer until the mutton is almost tender.",
        "Add potatoes and cook until both meat and potatoes are soft, then finish with coriander."
      ]
    },
    {
      id: "pak-daal-gosht",
      name: "Daal Gosht",
      country: "Pakistan",
      ingredients: ["beef", "lentils", "onion", "tomato", "garlic", "ginger", "turmeric", "cumin", "garam masala", "oil", "salt", "coriander"],
      time: 50,
      difficulty: "Medium",
      tags: ["premium", "comfort", "dinner"],
      steps: [
        "Rinse lentils and simmer them with salt until soft.",
        "Brown beef with onion in oil.",
        "Add garlic, ginger, tomato, turmeric, cumin, and garam masala.",
        "Cook until the tomato breaks down and the beef is coated in masala.",
        "Add cooked lentils and simmer until beef is tender and the daal thickens.",
        "Finish with coriander before serving."
      ]
    },
    {
      id: "pak-bhindi-masala",
      name: "Bhindi Masala",
      country: "Pakistan",
      ingredients: ["okra", "onion", "tomato", "garlic", "green chili", "cumin", "turmeric", "red chili powder", "oil", "salt", "coriander"],
      time: 28,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "basic"],
      steps: [
        "Dry okra well and slice it into bite-size pieces.",
        "Fry okra in oil until the edges look slightly crisp, then remove it.",
        "Cook onion, garlic, tomato, green chili, cumin, turmeric, red chili powder, and salt.",
        "Return okra to the pan and stir gently.",
        "Cook uncovered until the masala clings to the okra.",
        "Finish with coriander."
      ]
    },
    {
      id: "pak-anda-curry",
      name: "Anda Curry",
      country: "Pakistan",
      ingredients: ["egg", "onion", "tomato", "garlic", "ginger", "turmeric", "cumin", "garam masala", "oil", "salt", "rice"],
      time: 30,
      difficulty: "Easy",
      tags: ["cheap", "student", "comfort"],
      steps: [
        "Boil eggs, peel them, and lightly score the surface.",
        "Cook onion in oil until golden.",
        "Add garlic, ginger, tomato, turmeric, cumin, garam masala, and salt.",
        "Cook the masala until thick and glossy.",
        "Add eggs with a splash of water and simmer so they absorb the sauce.",
        "Serve with rice."
      ]
    },
    {
      id: "pak-chicken-pulao",
      name: "Chicken Pulao",
      country: "Pakistan",
      ingredients: ["chicken", "rice", "onion", "garlic", "ginger", "broth", "cumin", "bay leaf", "cardamom", "oil", "salt", "pepper"],
      time: 45,
      difficulty: "Medium",
      tags: ["premium", "dinner", "comfort"],
      steps: [
        "Wash rice and soak it while you cook the chicken.",
        "Fry onion in oil until golden.",
        "Add chicken, garlic, ginger, cumin, bay leaf, cardamom, salt, and pepper.",
        "Pour in broth and simmer until chicken is almost cooked.",
        "Add drained rice, cover tightly, and cook on low heat until fluffy.",
        "Rest for 5 minutes before serving."
      ]
    },
    {
      id: "pak-beef-qeema-rice",
      name: "Beef Qeema Rice",
      country: "Pakistan",
      ingredients: ["ground beef", "rice", "onion", "tomato", "garlic", "ginger", "peas", "cumin", "garam masala", "oil", "salt", "green chili"],
      time: 35,
      difficulty: "Easy",
      tags: ["dinner", "comfort", "student"],
      steps: [
        "Cook onion in oil until soft.",
        "Add ground beef, garlic, ginger, cumin, salt, and garam masala.",
        "Brown the beef until no pink remains.",
        "Add tomato, peas, and green chili, then cook until saucy.",
        "Fold in cooked rice and cover for a few minutes.",
        "Serve hot as a one-pan meal."
      ]
    },
    {
      id: "pak-saag-chicken",
      name: "Saag Chicken",
      country: "Pakistan",
      ingredients: ["chicken", "spinach", "onion", "garlic", "ginger", "green chili", "cumin", "garam masala", "oil", "salt", "butter"],
      time: 40,
      difficulty: "Medium",
      tags: ["healthy", "premium", "dinner"],
      steps: [
        "Cook spinach until wilted, then chop it finely.",
        "Brown chicken with onion in oil.",
        "Add garlic, ginger, green chili, cumin, garam masala, and salt.",
        "Stir in chopped spinach and a splash of water.",
        "Cover and simmer until the chicken is cooked through.",
        "Finish with butter for a richer saag."
      ]
    },
    {
      id: "pak-kabuli-pulao-style",
      name: "Kabuli Pulao Style Rice",
      country: "Pakistan",
      ingredients: ["mutton", "rice", "carrot", "onion", "garlic", "ginger", "cumin", "cardamom", "cinnamon", "oil", "salt", "broth"],
      time: 60,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner"],
      steps: [
        "Brown mutton with onion in oil.",
        "Add garlic, ginger, cumin, cardamom, cinnamon, salt, and broth.",
        "Simmer until the mutton is tender.",
        "Add soaked rice and cook covered until fluffy.",
        "Pan-cook carrot in a little oil until soft.",
        "Top the rice with carrot before serving."
      ]
    },
    {
      id: "pak-rajma-chawal",
      name: "Pakistani Rajma Chawal",
      country: "Pakistan",
      ingredients: ["beans", "rice", "onion", "tomato", "garlic", "ginger", "cumin", "turmeric", "red chili powder", "oil", "salt", "coriander"],
      time: 35,
      difficulty: "Easy",
      tags: ["cheap", "comfort", "student"],
      steps: [
        "Cook onion in oil until soft.",
        "Add garlic, ginger, tomato, cumin, turmeric, red chili powder, and salt.",
        "Cook until the tomato becomes a thick masala.",
        "Add beans and a splash of water.",
        "Simmer until creamy and well seasoned.",
        "Serve over rice with coriander."
      ]
    },
    {
      id: "india-butter-chicken",
      name: "Butter Chicken",
      country: "India",
      ingredients: ["chicken", "yogurt", "tomato", "cream", "butter", "garlic", "ginger", "garam masala", "red chili powder", "salt", "rice"],
      time: 45,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "comfort"],
      steps: [
        "Marinate chicken with yogurt, garlic, ginger, red chili powder, garam masala, and salt.",
        "Cook chicken in butter until browned and nearly cooked.",
        "Add tomato and simmer until it becomes a smooth sauce.",
        "Stir in cream and cook gently so the sauce thickens.",
        "Return chicken to the sauce and simmer until tender.",
        "Serve with rice."
      ]
    },
    {
      id: "india-palak-paneer",
      name: "Palak Paneer",
      country: "India",
      ingredients: ["paneer", "spinach", "onion", "tomato", "garlic", "ginger", "cumin", "garam masala", "cream", "oil", "salt"],
      time: 32,
      difficulty: "Medium",
      tags: ["healthy", "premium", "comfort"],
      steps: [
        "Wilt spinach and chop or mash it until almost smooth.",
        "Cook onion in oil until soft.",
        "Add garlic, ginger, tomato, cumin, garam masala, and salt.",
        "Cook until the tomato masala thickens.",
        "Stir in spinach, paneer, and cream.",
        "Simmer gently until paneer is warm."
      ]
    },
    {
      id: "india-chole-masala",
      name: "Chole Masala",
      country: "India",
      ingredients: ["chickpeas", "onion", "tomato", "garlic", "ginger", "cumin", "garam masala", "turmeric", "red chili powder", "oil", "salt", "lemon"],
      time: 35,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "comfort"],
      steps: [
        "Cook onion in oil until golden.",
        "Add garlic, ginger, cumin, turmeric, red chili powder, garam masala, and salt.",
        "Add tomato and cook until the masala is thick.",
        "Stir in chickpeas with a splash of water.",
        "Simmer until the chole is creamy.",
        "Finish with lemon."
      ]
    },
    {
      id: "india-rajma-chawal",
      name: "Rajma Chawal",
      country: "India",
      ingredients: ["beans", "rice", "onion", "tomato", "garlic", "ginger", "cumin", "garam masala", "turmeric", "oil", "salt", "coriander"],
      time: 38,
      difficulty: "Easy",
      tags: ["cheap", "comfort", "student"],
      steps: [
        "Cook rice separately until fluffy.",
        "Cook onion in oil until soft.",
        "Add garlic, ginger, tomato, cumin, turmeric, garam masala, and salt.",
        "Add beans and simmer until the gravy thickens.",
        "Mash a few beans to make the curry creamy.",
        "Serve rajma over rice with coriander."
      ]
    },
    {
      id: "india-aloo-gobi",
      name: "Aloo Gobi",
      country: "India",
      ingredients: ["potatoes", "cauliflower", "onion", "tomato", "garlic", "ginger", "cumin", "turmeric", "red chili powder", "oil", "salt", "coriander"],
      time: 30,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "basic"],
      steps: [
        "Cut potatoes and cauliflower into even pieces.",
        "Cook onion in oil until soft.",
        "Add garlic, ginger, tomato, cumin, turmeric, red chili powder, and salt.",
        "Add potatoes and cauliflower and coat them in the masala.",
        "Cover and cook until tender, stirring gently.",
        "Finish with coriander."
      ]
    },
    {
      id: "india-dal-tadka",
      name: "Dal Tadka",
      country: "India",
      ingredients: ["lentils", "onion", "tomato", "garlic", "cumin", "turmeric", "red chili powder", "oil", "butter", "salt", "coriander", "rice"],
      time: 35,
      difficulty: "Easy",
      tags: ["cheap", "comfort", "student"],
      steps: [
        "Simmer lentils with turmeric and salt until soft.",
        "Mash the lentils slightly to make them creamy.",
        "Cook onion, garlic, tomato, cumin, and red chili powder in oil.",
        "Pour the hot tadka over the lentils.",
        "Stir in butter and simmer for a few minutes.",
        "Serve with rice and coriander."
      ]
    },
    {
      id: "india-egg-curry",
      name: "Egg Curry",
      country: "India",
      ingredients: ["egg", "onion", "tomato", "garlic", "ginger", "cumin", "turmeric", "garam masala", "oil", "salt", "rice"],
      time: 30,
      difficulty: "Easy",
      tags: ["cheap", "student", "comfort"],
      steps: [
        "Boil eggs, peel them, and set them aside.",
        "Cook onion in oil until golden.",
        "Add garlic, ginger, tomato, cumin, turmeric, garam masala, and salt.",
        "Cook until the masala is thick.",
        "Add eggs and simmer with a little water.",
        "Serve with rice."
      ]
    },
    {
      id: "india-paneer-butter-masala",
      name: "Paneer Butter Masala",
      country: "India",
      ingredients: ["paneer", "tomato", "cream", "butter", "onion", "garlic", "ginger", "garam masala", "red chili powder", "salt", "rice"],
      time: 35,
      difficulty: "Medium",
      tags: ["premium", "comfort", "professional"],
      steps: [
        "Cook onion, garlic, and ginger in butter.",
        "Add tomato, red chili powder, garam masala, and salt.",
        "Simmer until the sauce thickens.",
        "Stir in cream to make the sauce smooth.",
        "Add paneer and cook gently until warm.",
        "Serve with rice."
      ]
    },
    {
      id: "india-vegetable-biryani",
      name: "Vegetable Biryani",
      country: "India",
      ingredients: ["rice", "potatoes", "carrot", "peas", "onion", "yogurt", "garam masala", "turmeric", "mint", "coriander", "oil", "salt"],
      time: 45,
      difficulty: "Medium",
      tags: ["healthy", "premium", "comfort"],
      steps: [
        "Soak rice while you prepare the vegetables.",
        "Fry onion in oil until golden.",
        "Add potatoes, carrot, peas, yogurt, turmeric, garam masala, and salt.",
        "Cook until the vegetables are partly tender.",
        "Layer with rice, mint, and coriander.",
        "Cover and steam on low heat until the rice is fluffy."
      ]
    },
    {
      id: "india-jeera-rice",
      name: "Jeera Rice",
      country: "India",
      ingredients: ["rice", "cumin", "bay leaf", "butter", "salt", "coriander"],
      time: 20,
      difficulty: "Easy",
      tags: ["cheap", "basic", "student"],
      steps: [
        "Wash rice until the water runs mostly clear.",
        "Melt butter and toast cumin with bay leaf.",
        "Add rice and stir gently so it is coated.",
        "Add water and salt.",
        "Cover and cook until the rice is fluffy.",
        "Finish with coriander."
      ]
    },
    {
      id: "india-homestyle-chicken-curry",
      name: "Homestyle Chicken Curry",
      country: "India",
      ingredients: ["chicken", "onion", "tomato", "garlic", "ginger", "turmeric", "cumin", "coriander powder", "garam masala", "oil", "salt", "rice"],
      time: 40,
      difficulty: "Medium",
      tags: ["premium", "dinner", "comfort"],
      steps: [
        "Cook onion in oil until golden.",
        "Add garlic, ginger, tomato, turmeric, cumin, coriander powder, garam masala, and salt.",
        "Cook the masala until it becomes thick and glossy.",
        "Add chicken and brown it in the masala.",
        "Add a little water, cover, and simmer until chicken is tender.",
        "Serve with rice."
      ]
    },
    {
      id: "pak-chicken-handi",
      name: "Chicken Handi",
      country: "Pakistan",
      ingredients: ["chicken", "yogurt", "cream", "tomato", "onion", "garlic", "ginger", "green chili", "garam masala", "kasuri methi", "oil", "salt"],
      time: 40,
      difficulty: "Medium",
      tags: ["premium", "dinner", "comfort"],
      steps: [
        "Cook onion in oil until soft and lightly golden.",
        "Add garlic, ginger, chicken, and salt, then cook until the chicken changes color.",
        "Add tomato, green chili, garam masala, and yogurt.",
        "Simmer until the tomato breaks down and the chicken is tender.",
        "Stir in cream and crushed kasuri methi.",
        "Cook gently for 3 minutes until the handi is rich and glossy."
      ]
    },
    {
      id: "pak-aloo-paratha",
      name: "Aloo Paratha",
      country: "Pakistan",
      ingredients: ["wheat flour", "potatoes", "onion", "green chili", "coriander", "cumin", "red chili powder", "ghee", "salt", "yogurt"],
      time: 35,
      difficulty: "Medium",
      tags: ["cheap", "breakfast", "comfort"],
      steps: [
        "Knead wheat flour with water and a pinch of salt until soft.",
        "Mash boiled potatoes with onion, green chili, coriander, cumin, red chili powder, and salt.",
        "Roll one dough ball, place potato filling in the center, and seal it.",
        "Roll gently into a flat paratha.",
        "Cook on a hot pan with ghee until both sides are golden.",
        "Serve with yogurt."
      ]
    },
    {
      id: "pak-lahori-chana",
      name: "Lahori Chana",
      country: "Pakistan",
      ingredients: ["chickpeas", "onion", "tomato", "ginger", "garlic", "cumin", "coriander powder", "red chili powder", "garam masala", "black salt", "oil", "lemon"],
      time: 35,
      difficulty: "Easy",
      tags: ["cheap", "comfort", "breakfast"],
      steps: [
        "Cook onion in oil until soft.",
        "Add garlic, ginger, tomato, cumin, coriander powder, red chili powder, garam masala, and black salt.",
        "Cook until the masala becomes thick.",
        "Add chickpeas with a splash of water.",
        "Simmer until the gravy is creamy and clings to the chickpeas.",
        "Finish with lemon before serving."
      ]
    },
    {
      id: "pak-kadhi-pakora",
      name: "Kadhi Pakora",
      country: "Pakistan",
      ingredients: ["yogurt", "gram flour", "onion", "turmeric", "red chili powder", "cumin", "mustard seeds", "curry leaves", "oil", "salt", "rice"],
      time: 55,
      difficulty: "Medium",
      tags: ["cheap", "traditional", "comfort"],
      steps: [
        "Whisk yogurt, gram flour, turmeric, red chili powder, salt, and water until smooth.",
        "Simmer the mixture slowly, stirring often, until it thickens.",
        "Make a thick gram flour batter with onion, salt, and a little red chili powder.",
        "Fry small pakoras in oil until golden.",
        "Add pakoras to the kadhi and simmer for 8 minutes.",
        "Temper mustard seeds, cumin, and curry leaves in oil, then pour over the kadhi."
      ]
    },
    {
      id: "pak-yakhni-chicken-pulao",
      name: "Chicken Yakhni Pulao",
      country: "Pakistan",
      ingredients: ["chicken", "rice", "onion", "garlic", "ginger", "yogurt", "bay leaf", "black cumin", "cardamom", "cloves", "oil", "salt"],
      time: 50,
      difficulty: "Medium",
      tags: ["premium", "traditional", "comfort"],
      steps: [
        "Cook chicken with garlic, ginger, bay leaf, black cumin, cardamom, cloves, salt, and water to make yakhni.",
        "Strain and reserve the broth, keeping the chicken pieces aside.",
        "Fry onion in oil until golden.",
        "Add chicken and yogurt, then cook for a few minutes.",
        "Add soaked rice and measured yakhni.",
        "Cover and steam on low heat until the rice is fluffy."
      ]
    },
    {
      id: "pak-karela-gosht",
      name: "Karela Gosht",
      country: "Pakistan",
      ingredients: ["mutton", "bitter gourd", "onion", "tomato", "garlic", "ginger", "turmeric", "red chili powder", "cumin", "oil", "salt", "coriander"],
      time: 60,
      difficulty: "Medium",
      tags: ["traditional", "premium", "dinner"],
      steps: [
        "Slice bitter gourd, salt it lightly, rest for 10 minutes, then rinse and squeeze dry.",
        "Fry bitter gourd until lightly browned and set aside.",
        "Cook onion, garlic, ginger, tomato, turmeric, red chili powder, cumin, and salt in oil.",
        "Add mutton and brown it in the masala.",
        "Add water, cover, and simmer until the meat is tender.",
        "Stir in fried bitter gourd and finish with coriander."
      ]
    },
    {
      id: "pak-lauki-chana-dal",
      name: "Lauki Chana Dal",
      country: "Pakistan",
      ingredients: ["bottle gourd", "lentils", "onion", "tomato", "garlic", "ginger", "turmeric", "cumin", "red chili powder", "oil", "salt", "coriander"],
      time: 38,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "traditional"],
      steps: [
        "Cook lentils with turmeric and salt until partly soft.",
        "Cook onion, garlic, ginger, tomato, cumin, and red chili powder in oil.",
        "Add bottle gourd and stir until coated in masala.",
        "Add the partly cooked lentils with a little water.",
        "Simmer until both dal and bottle gourd are tender.",
        "Finish with coriander."
      ]
    },
    {
      id: "pak-chicken-pakora",
      name: "Chicken Pakora",
      country: "Pakistan",
      ingredients: ["chicken", "gram flour", "yogurt", "garlic", "ginger", "green chili", "red chili powder", "cumin", "coriander", "oil", "salt"],
      time: 30,
      difficulty: "Easy",
      tags: ["snack", "crispy", "spicy"],
      steps: [
        "Cut chicken into small strips.",
        "Mix yogurt, garlic, ginger, green chili, red chili powder, cumin, coriander, and salt.",
        "Coat chicken in the marinade.",
        "Add gram flour and a splash of water to make a thick coating.",
        "Fry in hot oil until crisp and cooked through.",
        "Drain and serve hot."
      ]
    },
    {
      id: "pak-aloo-samosa-filling",
      name: "Aloo Samosa Filling",
      country: "Pakistan",
      ingredients: ["potatoes", "peas", "onion", "green chili", "coriander", "cumin", "amchur", "garam masala", "oil", "salt"],
      time: 25,
      difficulty: "Easy",
      tags: ["cheap", "snack", "basic"],
      steps: [
        "Boil potatoes until tender, then mash them roughly.",
        "Cook onion and green chili in oil until soft.",
        "Add peas, cumin, amchur, garam masala, and salt.",
        "Stir in mashed potatoes.",
        "Cook until the filling is dry and fragrant.",
        "Finish with coriander."
      ]
    },
    {
      id: "pak-zarda-rice",
      name: "Zarda Rice",
      country: "Pakistan",
      ingredients: ["rice", "sugar", "ghee", "cardamom", "saffron", "raisins", "almonds", "pistachios", "coconut"],
      time: 35,
      difficulty: "Medium",
      tags: ["sweet", "traditional", "premium"],
      steps: [
        "Boil rice until just tender, then drain it.",
        "Warm ghee with cardamom.",
        "Add sugar with a splash of water and cook until syrupy.",
        "Add rice, saffron, raisins, almonds, pistachios, and coconut.",
        "Cover and steam on low heat until the rice absorbs the syrup.",
        "Fluff gently before serving."
      ]
    },
    {
      id: "pak-seviyan-kheer",
      name: "Seviyan Kheer",
      country: "Pakistan",
      ingredients: ["vermicelli", "milk", "sugar", "cardamom", "ghee", "almonds", "pistachios", "rose water"],
      time: 28,
      difficulty: "Easy",
      tags: ["sweet", "traditional", "comfort"],
      steps: [
        "Toast vermicelli in ghee until lightly golden.",
        "Add milk and simmer until the vermicelli softens.",
        "Stir in sugar and cardamom.",
        "Cook until the kheer becomes slightly thick.",
        "Add rose water.",
        "Top with almonds and pistachios."
      ]
    },
    {
      id: "pak-anda-paratha-roll",
      name: "Anda Paratha Roll",
      country: "Pakistan",
      ingredients: ["egg", "wheat flour", "onion", "green chili", "coriander", "yogurt", "mint", "oil", "salt", "pepper"],
      time: 25,
      difficulty: "Easy",
      tags: ["student", "breakfast", "quick"],
      steps: [
        "Cook a simple paratha with wheat flour dough and oil.",
        "Whisk egg with onion, green chili, coriander, salt, and pepper.",
        "Pour egg onto the pan and place the paratha over it.",
        "Cook until the egg sticks to the paratha.",
        "Mix yogurt with mint for a quick sauce.",
        "Roll the paratha with sauce and serve."
      ]
    },
    {
      id: "india-poha",
      name: "Poha",
      country: "India",
      ingredients: ["rice flakes", "onion", "potatoes", "peas", "peanuts", "mustard seeds", "curry leaves", "turmeric", "green chili", "lemon", "oil", "salt"],
      time: 20,
      difficulty: "Easy",
      tags: ["cheap", "breakfast", "quick"],
      steps: [
        "Rinse rice flakes briefly and let them soften.",
        "Cook mustard seeds and curry leaves in oil.",
        "Add onion, potatoes, peas, green chili, turmeric, and salt.",
        "Cook until potatoes are tender.",
        "Fold in softened rice flakes and peanuts.",
        "Finish with lemon."
      ]
    },
    {
      id: "india-upma",
      name: "Vegetable Upma",
      country: "India",
      ingredients: ["semolina", "onion", "carrot", "peas", "mustard seeds", "curry leaves", "green chili", "ginger", "oil", "salt", "lemon"],
      time: 22,
      difficulty: "Easy",
      tags: ["cheap", "breakfast", "basic"],
      steps: [
        "Toast semolina in a dry pan until fragrant, then set it aside.",
        "Cook mustard seeds and curry leaves in oil.",
        "Add onion, carrot, peas, green chili, ginger, and salt.",
        "Add water and bring it to a simmer.",
        "Slowly stir in toasted semolina so it does not clump.",
        "Finish with lemon."
      ]
    },
    {
      id: "india-masala-dosa-potato",
      name: "Masala Dosa Potato Filling",
      country: "India",
      ingredients: ["potatoes", "onion", "mustard seeds", "curry leaves", "turmeric", "green chili", "ginger", "oil", "salt", "coriander"],
      time: 25,
      difficulty: "Easy",
      tags: ["cheap", "traditional", "breakfast"],
      steps: [
        "Boil potatoes and mash them lightly.",
        "Cook mustard seeds and curry leaves in oil.",
        "Add onion, green chili, ginger, turmeric, and salt.",
        "Stir in mashed potatoes.",
        "Cook until the filling is soft and fragrant.",
        "Finish with coriander and use inside dosa or with bread."
      ]
    },
    {
      id: "india-pav-bhaji",
      name: "Pav Bhaji",
      country: "India",
      ingredients: ["potatoes", "cauliflower", "peas", "bell pepper", "tomato", "onion", "butter", "red chili powder", "garam masala", "lemon", "bread", "coriander"],
      time: 40,
      difficulty: "Medium",
      tags: ["street food", "comfort", "vegetarian"],
      steps: [
        "Boil potatoes, cauliflower, and peas until soft.",
        "Cook onion, bell pepper, tomato, red chili powder, garam masala, and salt in butter.",
        "Add boiled vegetables and mash everything together.",
        "Simmer until thick and glossy.",
        "Toast bread with butter.",
        "Serve bhaji with lemon and coriander."
      ]
    },
    {
      id: "india-kadai-paneer",
      name: "Kadai Paneer",
      country: "India",
      ingredients: ["paneer", "bell pepper", "onion", "tomato", "garlic", "ginger", "coriander powder", "garam masala", "red chili powder", "kasuri methi", "oil", "salt"],
      time: 32,
      difficulty: "Medium",
      tags: ["premium", "vegetarian", "comfort"],
      steps: [
        "Cook onion in oil until soft.",
        "Add garlic, ginger, tomato, coriander powder, red chili powder, garam masala, and salt.",
        "Cook until the masala is thick.",
        "Add bell pepper and cook until slightly tender.",
        "Add paneer and toss gently.",
        "Finish with crushed kasuri methi."
      ]
    },
    {
      id: "india-tandoori-chicken",
      name: "Tandoori Chicken",
      country: "India",
      ingredients: ["chicken", "yogurt", "lemon", "garlic", "ginger", "tandoori masala", "kashmiri chili", "oil", "salt"],
      time: 45,
      difficulty: "Medium",
      tags: ["premium", "spicy", "professional", "oven"],
      steps: [
        "Cut shallow slits into the chicken.",
        "Mix yogurt, lemon, garlic, ginger, tandoori masala, kashmiri chili, oil, and salt.",
        "Coat chicken well and rest it for at least 15 minutes.",
        "Place chicken on a tray and bake in a hot oven at 220 C until browned.",
        "Turn once and bake until the chicken is fully cooked.",
        "Serve with lemon and yogurt."
      ]
    },
    {
      id: "india-rogan-josh",
      name: "Rogan Josh",
      country: "India",
      ingredients: ["mutton", "yogurt", "onion", "garlic", "ginger", "kashmiri chili", "fennel seeds", "cardamom", "cloves", "ghee", "salt"],
      time: 65,
      difficulty: "Hard",
      tags: ["premium", "traditional", "dinner"],
      steps: [
        "Brown mutton in ghee.",
        "Add onion, garlic, ginger, kashmiri chili, fennel seeds, cardamom, cloves, and salt.",
        "Cook until the spices smell deep and rich.",
        "Whisk yogurt until smooth and add it slowly.",
        "Add water, cover, and simmer until the mutton is tender.",
        "Reduce until the curry is glossy."
      ]
    },
    {
      id: "india-methi-malai-chicken",
      name: "Methi Malai Chicken",
      country: "India",
      ingredients: ["chicken", "cream", "yogurt", "onion", "garlic", "ginger", "fenugreek leaves", "kasuri methi", "garam masala", "butter", "salt"],
      time: 42,
      difficulty: "Medium",
      tags: ["premium", "creamy", "comfort"],
      steps: [
        "Cook onion in butter until soft.",
        "Add garlic, ginger, chicken, and salt.",
        "Brown the chicken lightly.",
        "Stir in yogurt, fenugreek leaves, kasuri methi, and garam masala.",
        "Simmer until the chicken is cooked.",
        "Finish with cream."
      ]
    },
    {
      id: "india-dhokla",
      name: "Dhokla",
      country: "India",
      ingredients: ["gram flour", "yogurt", "turmeric", "green chili", "ginger", "mustard seeds", "curry leaves", "sugar", "lemon", "oil", "salt"],
      time: 35,
      difficulty: "Medium",
      tags: ["snack", "traditional", "vegetarian"],
      steps: [
        "Mix gram flour, yogurt, turmeric, ginger, green chili, salt, and water into a smooth batter.",
        "Steam the batter until set and fluffy.",
        "Cut the dhokla into squares.",
        "Heat oil with mustard seeds and curry leaves.",
        "Add a little water, sugar, and lemon to the tempering.",
        "Pour over the dhokla before serving."
      ]
    },
    {
      id: "india-samosa-chaat",
      name: "Samosa Chaat Bowl",
      country: "India",
      ingredients: ["potatoes", "chickpeas", "yogurt", "tamarind", "onion", "tomato", "coriander", "chaat masala", "black salt", "green chili"],
      time: 25,
      difficulty: "Easy",
      tags: ["street food", "spicy", "tangy"],
      steps: [
        "Mash warm potatoes roughly in a bowl.",
        "Add chickpeas, onion, tomato, green chili, coriander, chaat masala, and black salt.",
        "Spoon yogurt over the mixture.",
        "Drizzle tamarind on top.",
        "Mix lightly so some texture remains.",
        "Serve immediately."
      ]
    },
    {
      id: "india-gajar-halwa",
      name: "Gajar Halwa",
      country: "India",
      ingredients: ["carrot", "milk", "sugar", "ghee", "cardamom", "almonds", "pistachios", "khoya"],
      time: 50,
      difficulty: "Medium",
      tags: ["sweet", "traditional", "comfort"],
      steps: [
        "Grate carrots finely.",
        "Cook carrots in ghee for a few minutes.",
        "Add milk and simmer until the carrots soften.",
        "Stir in sugar and cardamom.",
        "Cook until thick and glossy.",
        "Finish with khoya, almonds, and pistachios."
      ]
    },
    {
      id: "india-kheer",
      name: "Rice Kheer",
      country: "India",
      ingredients: ["rice", "milk", "sugar", "cardamom", "raisins", "almonds", "pistachios", "rose water"],
      time: 45,
      difficulty: "Easy",
      tags: ["sweet", "traditional", "comfort"],
      steps: [
        "Rinse rice and simmer it in milk.",
        "Stir often so the milk does not burn.",
        "Cook until the rice is soft and the milk thickens.",
        "Add sugar, cardamom, and raisins.",
        "Finish with rose water.",
        "Top with almonds and pistachios."
      ]
    },
    {
      id: "india-gulab-jamun-bites",
      name: "Gulab Jamun Bites",
      country: "India",
      ingredients: ["milk powder", "wheat flour", "yogurt", "ghee", "sugar", "cardamom", "rose water", "oil"],
      time: 45,
      difficulty: "Hard",
      tags: ["sweet", "traditional", "premium"],
      steps: [
        "Mix milk powder, wheat flour, a little ghee, and yogurt into a soft dough.",
        "Rest the dough briefly, then shape small smooth balls.",
        "Make syrup with sugar, water, cardamom, and rose water.",
        "Fry the balls on low heat until evenly golden.",
        "Soak them in warm syrup.",
        "Rest before serving so the syrup absorbs."
      ]
    },

    {
      id: "me-shakshuka",
      name: "Shakshuka",
      country: "Middle East",
      ingredients: ["egg", "tomato", "onion", "bell pepper", "garlic", "oil", "salt", "cumin", "paprika"],
      time: 25,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "breakfast"],
      steps: [
        "Cook onion, bell pepper, and garlic in oil.",
        "Add tomato, salt, cumin, and paprika.",
        "Make small wells and crack in eggs.",
        "Cover and cook until eggs are set."
      ]
    },
    {
      id: "me-hummus-bowl",
      name: "Hummus Chickpea Bowl",
      country: "Middle East",
      ingredients: ["chickpeas", "cucumber", "tomato", "lettuce", "lemon", "garlic", "oil", "salt", "bread"],
      time: 15,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "healthy", "student"],
      steps: [
        "Mash chickpeas with lemon, garlic, oil, and salt.",
        "Chop cucumber, tomato, and lettuce.",
        "Serve the mash with vegetables and bread."
      ]
    },
    {
      id: "me-lentil-soup",
      name: "Lentil Soup",
      country: "Middle East",
      ingredients: ["lentils", "carrot", "onion", "garlic", "broth", "cumin", "oil", "salt", "lemon"],
      time: 35,
      difficulty: "Easy",
      tags: ["cheap", "healthy"],
      steps: [
        "Cook onion, garlic, and carrot in oil.",
        "Add lentils, broth, cumin, and salt.",
        "Simmer until lentils are soft.",
        "Finish with lemon."
      ]
    },
    {
      id: "me-chicken-rice-bowl",
      name: "Garlic Chicken Rice Bowl",
      country: "Middle East",
      ingredients: ["chicken", "rice", "yogurt", "garlic", "cucumber", "lemon", "oil", "salt", "pepper"],
      time: 30,
      difficulty: "Easy",
      tags: ["healthy", "leftover"],
      steps: [
        "Cook chicken with garlic, oil, salt, and pepper.",
        "Mix yogurt with cucumber and lemon.",
        "Serve chicken over rice with the yogurt sauce."
      ]
    },
    {
      id: "me-cucumber-yogurt-salad",
      name: "Cucumber Yogurt Salad Plate",
      country: "Middle East",
      ingredients: ["yogurt", "cucumber", "mint", "lemon", "salt", "pepper", "bread"],
      time: 8,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "healthy", "student"],
      steps: [
        "Dice cucumber.",
        "Mix yogurt with cucumber, mint, lemon, salt, and pepper.",
        "Serve with bread."
      ]
    },
    {
      id: "me-eggplant-tomato-pan",
      name: "Eggplant Tomato Pan",
      country: "Middle East",
      ingredients: ["eggplant", "tomato", "onion", "garlic", "oil", "salt", "pepper", "cumin"],
      time: 28,
      difficulty: "Easy",
      tags: ["cheap", "healthy"],
      steps: [
        "Dice eggplant and cook in oil until browned.",
        "Add onion and garlic.",
        "Add tomato, salt, pepper, and cumin.",
        "Cook until saucy and soft."
      ]
    },

    {
      id: "mex-bean-tacos",
      name: "Bean Tacos",
      country: "Mexico",
      ingredients: ["beans", "tortilla", "tomato", "lettuce", "cheese", "onion", "salt", "cumin"],
      time: 15,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "student"],
      steps: [
        "Warm beans with salt and cumin.",
        "Warm tortillas.",
        "Fill tortillas with beans, tomato, lettuce, onion, and cheese."
      ]
    },
    {
      id: "mex-chicken-quesadilla",
      name: "Chicken Quesadilla",
      country: "Mexico",
      ingredients: ["chicken", "tortilla", "cheese", "bell pepper", "onion", "oil", "salt", "pepper"],
      time: 18,
      difficulty: "Easy",
      tags: ["student", "leftover"],
      steps: [
        "Cook onion and bell pepper in oil.",
        "Add chicken, salt, and pepper.",
        "Fill tortilla with chicken mixture and cheese.",
        "Toast until cheese melts."
      ]
    },
    {
      id: "mex-corn-rice-bowl",
      name: "Corn Salsa Rice Bowl",
      country: "Mexico",
      ingredients: ["rice", "corn", "beans", "tomato", "onion", "lemon", "salt", "cumin"],
      time: 15,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "healthy", "leftover", "student"],
      steps: [
        "Warm rice and beans.",
        "Mix corn, tomato, onion, lemon, salt, and cumin.",
        "Spoon salsa over the rice bowl."
      ]
    },
    {
      id: "mex-breakfast-burrito",
      name: "Breakfast Burrito",
      country: "Mexico",
      ingredients: ["egg", "tortilla", "beans", "cheese", "onion", "bell pepper", "salt", "pepper"],
      time: 14,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "student", "breakfast"],
      steps: [
        "Cook onion and bell pepper.",
        "Scramble eggs with salt and pepper.",
        "Fill tortilla with eggs, beans, and cheese.",
        "Roll and toast the burrito."
      ]
    },
    {
      id: "mex-potato-tacos",
      name: "Potato Tacos",
      country: "Mexico",
      ingredients: ["potatoes", "tortilla", "lettuce", "tomato", "cheese", "oil", "salt", "paprika"],
      time: 22,
      difficulty: "Easy",
      tags: ["cheap", "student"],
      steps: [
        "Cook diced potatoes in oil with salt and paprika.",
        "Warm tortillas.",
        "Fill with potatoes, lettuce, tomato, and cheese."
      ]
    },
    {
      id: "mex-tuna-tostada",
      name: "Tuna Tostada",
      country: "Mexico",
      ingredients: ["tuna", "tortilla", "cucumber", "tomato", "onion", "lemon", "salt", "pepper"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "healthy", "student"],
      steps: [
        "Toast tortilla until crisp.",
        "Mix tuna with cucumber, tomato, onion, lemon, salt, and pepper.",
        "Spoon tuna mixture on the tortilla."
      ]
    },

    {
      id: "italy-garlic-tomato-pasta",
      name: "Garlic Tomato Pasta",
      country: "Italy",
      ingredients: ["pasta", "tomato", "garlic", "oil", "salt", "pepper", "cheese"],
      time: 20,
      difficulty: "Easy",
      tags: ["cheap", "student"],
      steps: [
        "Boil pasta in salted water.",
        "Cook garlic and tomato in oil.",
        "Toss pasta with the sauce.",
        "Finish with pepper and cheese."
      ]
    },
    {
      id: "italy-tuna-pasta",
      name: "Tuna Pasta",
      country: "Italy",
      ingredients: ["pasta", "tuna", "tomato", "garlic", "oil", "salt", "pepper"],
      time: 18,
      difficulty: "Easy",
      tags: ["cheap", "student"],
      steps: [
        "Boil pasta.",
        "Cook garlic and tomato in oil.",
        "Add tuna and pepper.",
        "Toss with pasta."
      ]
    },
    {
      id: "italy-mushroom-spinach-pasta",
      name: "Mushroom Spinach Pasta",
      country: "Italy",
      ingredients: ["pasta", "mushrooms", "spinach", "garlic", "cream", "butter", "salt", "pepper"],
      time: 22,
      difficulty: "Easy",
      tags: ["healthy", "student"],
      steps: [
        "Boil pasta.",
        "Cook mushrooms and garlic in butter.",
        "Add spinach and cream.",
        "Toss with pasta and season."
      ]
    },
    {
      id: "italy-tomato-cheese-toast",
      name: "Tomato Cheese Toast",
      country: "Italy",
      ingredients: ["bread", "tomato", "cheese", "garlic", "oil", "salt", "pepper"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "student"],
      steps: [
        "Rub bread with garlic and oil.",
        "Top with tomato and cheese.",
        "Toast until cheese melts.",
        "Season with salt and pepper."
      ]
    },
    {
      id: "italy-creamy-chicken-pasta",
      name: "Creamy Chicken Pasta",
      country: "Italy",
      ingredients: ["chicken", "pasta", "cream", "garlic", "spinach", "cheese", "salt", "pepper"],
      time: 30,
      difficulty: "Medium",
      tags: ["dinner"],
      steps: [
        "Boil pasta.",
        "Cook chicken with garlic, salt, and pepper.",
        "Add cream, spinach, and cheese.",
        "Toss with pasta."
      ]
    },
    {
      id: "italy-rice-tomato-soup",
      name: "Tomato Rice Soup",
      country: "Italy",
      ingredients: ["rice", "tomato", "broth", "garlic", "onion", "oil", "salt", "pepper"],
      time: 25,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "leftover"],
      steps: [
        "Cook onion and garlic in oil.",
        "Add tomato, broth, salt, and pepper.",
        "Stir in rice.",
        "Simmer until the rice is tender."
      ]
    },

    {
      id: "global-fried-rice",
      name: "Everyday Fried Rice",
      country: "Global",
      ingredients: ["rice", "egg", "carrot", "peas", "onion", "soy sauce", "oil", "salt", "pepper"],
      time: 18,
      difficulty: "Easy",
      tags: ["cheap", "leftover", "student"],
      steps: [
        "Cook onion and carrot in oil.",
        "Add egg and scramble.",
        "Stir in rice and peas.",
        "Season with soy sauce, salt, and pepper."
      ]
    },
    {
      id: "global-veggie-omelette",
      name: "Veggie Omelette",
      country: "Global",
      ingredients: ["egg", "spinach", "tomato", "onion", "cheese", "oil", "salt", "pepper"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "healthy", "student", "breakfast"],
      steps: [
        "Beat eggs with salt and pepper.",
        "Cook onion, tomato, and spinach in oil.",
        "Pour in eggs and add cheese.",
        "Fold when set."
      ]
    },
    {
      id: "global-garlic-noodles",
      name: "Garlic Butter Noodles",
      country: "Global",
      ingredients: ["noodles", "garlic", "butter", "soy sauce", "pepper", "green chili"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "student"],
      steps: [
        "Boil noodles.",
        "Melt butter and cook garlic.",
        "Toss noodles with soy sauce, pepper, and green chili."
      ]
    },
    {
      id: "global-bean-salad",
      name: "Bean Salad",
      country: "Global",
      ingredients: ["beans", "cucumber", "tomato", "onion", "lemon", "oil", "salt", "pepper"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "cheap", "healthy", "student"],
      steps: [
        "Rinse beans.",
        "Chop cucumber, tomato, and onion.",
        "Toss with lemon, oil, salt, and pepper."
      ]
    },
    {
      id: "global-chickpea-spinach",
      name: "Chickpea Spinach Skillet",
      country: "Global",
      ingredients: ["chickpeas", "spinach", "tomato", "garlic", "onion", "oil", "salt", "pepper"],
      time: 20,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "student"],
      steps: [
        "Cook onion and garlic in oil.",
        "Add tomato and chickpeas.",
        "Simmer until saucy.",
        "Stir in spinach and season."
      ]
    },
    {
      id: "global-chicken-potato-pan",
      name: "Chicken Potato Pan",
      country: "Global",
      ingredients: ["chicken", "potatoes", "carrot", "onion", "garlic", "oil", "salt", "pepper", "paprika"],
      time: 35,
      difficulty: "Easy",
      tags: ["dinner"],
      steps: [
        "Cut chicken and potatoes into small pieces.",
        "Season with garlic, salt, pepper, and paprika.",
        "Cook in oil with onion and carrot.",
        "Cover until chicken and potatoes are cooked."
      ]
    },
    {
      id: "global-tofu-rice-bowl",
      name: "Tofu Rice Bowl",
      country: "Global",
      ingredients: ["tofu", "rice", "broccoli", "carrot", "soy sauce", "garlic", "oil", "pepper"],
      time: 25,
      difficulty: "Easy",
      tags: ["healthy", "leftover"],
      steps: [
        "Crisp tofu in oil.",
        "Add broccoli and carrot.",
        "Season with garlic, soy sauce, and pepper.",
        "Serve over rice."
      ]
    },
    {
      id: "global-salmon-potatoes",
      name: "Salmon Potato Plate",
      country: "Global",
      ingredients: ["salmon", "potatoes", "spinach", "lemon", "butter", "garlic", "salt", "pepper"],
      time: 28,
      difficulty: "Medium",
      tags: ["healthy", "dinner"],
      steps: [
        "Boil or pan-cook potatoes until tender.",
        "Cook salmon with butter, garlic, salt, and pepper.",
        "Wilt spinach in the pan.",
        "Serve with lemon."
      ]
    },
    {
      id: "japan-egg-fried-noodles",
      name: "Japanese Egg Fried Noodles",
      country: "Japan",
      ingredients: ["noodles", "egg", "cabbage", "carrot", "soy sauce", "oil", "garlic", "pepper"],
      time: 15,
      difficulty: "Easy",
      tags: ["lazy", "quick", "cheap", "student"],
      steps: [
        "Cook noodles until just tender.",
        "Scramble egg in a hot pan with oil.",
        "Add cabbage, carrot, and garlic.",
        "Toss in noodles with soy sauce and pepper."
      ]
    },
    {
      id: "japan-salmon-rice-bowl",
      name: "Japanese Salmon Rice Bowl",
      country: "Japan",
      ingredients: ["salmon", "rice", "cucumber", "soy sauce", "lemon", "garlic", "salt"],
      time: 22,
      difficulty: "Medium",
      tags: ["healthy", "premium", "leftover"],
      steps: [
        "Season salmon with garlic, salt, lemon, and soy sauce.",
        "Cook salmon until flaky.",
        "Slice cucumber.",
        "Serve salmon and cucumber over warm rice."
      ]
    },
    {
      id: "korea-cabbage-rice-bowl",
      name: "Korean Cabbage Rice Bowl",
      country: "Korea",
      ingredients: ["rice", "egg", "cabbage", "green chili", "soy sauce", "garlic", "oil"],
      time: 14,
      difficulty: "Easy",
      tags: ["lazy", "quick", "cheap", "leftover"],
      steps: [
        "Heat oil and cook garlic with cabbage.",
        "Add green chili and soy sauce.",
        "Fry an egg.",
        "Serve cabbage and egg over rice."
      ]
    },
    {
      id: "korea-beef-lettuce-bowl",
      name: "Korean Beef Lettuce Bowl",
      country: "Korea",
      ingredients: ["beef", "rice", "lettuce", "cucumber", "soy sauce", "garlic", "ginger", "oil"],
      time: 25,
      difficulty: "Medium",
      tags: ["healthy", "premium", "dinner"],
      steps: [
        "Cook beef with garlic, ginger, and oil.",
        "Season with soy sauce.",
        "Slice lettuce and cucumber.",
        "Serve beef over rice with fresh vegetables."
      ]
    },
    {
      id: "thailand-peanut-noodles",
      name: "Thai Peanut Noodles",
      country: "Thailand",
      ingredients: ["noodles", "peanut butter", "soy sauce", "garlic", "lemon", "carrot", "cucumber"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "quick", "cheap", "student"],
      steps: [
        "Cook noodles and drain.",
        "Mix peanut butter, soy sauce, garlic, and lemon.",
        "Toss noodles with the sauce.",
        "Top with carrot and cucumber."
      ]
    },
    {
      id: "thailand-coconut-chicken-rice",
      name: "Thai Coconut Chicken Rice",
      country: "Thailand",
      ingredients: ["chicken", "rice", "coconut", "ginger", "garlic", "green chili", "salt", "lemon"],
      time: 30,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner"],
      steps: [
        "Cook chicken with garlic, ginger, and green chili.",
        "Add coconut and a splash of water.",
        "Simmer until chicken is cooked.",
        "Serve with rice and lemon."
      ]
    },
    {
      id: "china-tomato-egg-noodles",
      name: "Chinese Tomato Egg Noodles",
      country: "China",
      ingredients: ["noodles", "egg", "tomato", "garlic", "soy sauce", "oil", "salt"],
      time: 16,
      difficulty: "Easy",
      tags: ["quick", "cheap", "student"],
      steps: [
        "Cook noodles and set aside.",
        "Scramble egg in oil.",
        "Cook tomato and garlic until saucy.",
        "Toss with noodles, soy sauce, and salt."
      ]
    },
    {
      id: "china-tofu-broccoli-stir-fry",
      name: "Chinese Tofu Broccoli Stir Fry",
      country: "China",
      ingredients: ["tofu", "broccoli", "carrot", "soy sauce", "garlic", "ginger", "oil"],
      time: 20,
      difficulty: "Easy",
      tags: ["healthy", "cheap", "professional"],
      steps: [
        "Crisp tofu in oil.",
        "Add broccoli, carrot, garlic, and ginger.",
        "Splash in soy sauce.",
        "Cook until vegetables are bright and tender."
      ]
    },
    {
      id: "greece-chickpea-cucumber-salad",
      name: "Greek Chickpea Cucumber Salad",
      country: "Greece",
      ingredients: ["chickpeas", "cucumber", "tomato", "onion", "yogurt", "lemon", "oil", "salt"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "quick", "healthy", "cheap"],
      steps: [
        "Chop cucumber, tomato, and onion.",
        "Mix yogurt, lemon, oil, and salt.",
        "Toss with chickpeas and vegetables.",
        "Serve chilled or at room temperature."
      ]
    },
    {
      id: "greece-chicken-potato-plate",
      name: "Greek Chicken Potato Plate",
      country: "Greece",
      ingredients: ["chicken", "potatoes", "yogurt", "lemon", "garlic", "oil", "salt", "pepper"],
      time: 32,
      difficulty: "Medium",
      tags: ["healthy", "premium", "dinner", "oven"],
      steps: [
        "Season chicken and potatoes with garlic, lemon, oil, salt, and pepper.",
        "Spread chicken and potatoes on a baking tray.",
        "Bake in a hot oven at 210 C until the chicken is cooked and the potatoes are tender.",
        "Stir yogurt with lemon and salt.",
        "Serve with yogurt sauce."
      ]
    },
    {
      id: "spain-potato-omelette",
      name: "Spanish Potato Omelette",
      country: "Spain",
      ingredients: ["egg", "potatoes", "onion", "oil", "salt", "pepper"],
      time: 24,
      difficulty: "Medium",
      tags: ["cheap", "student", "basic"],
      steps: [
        "Slice potatoes and onion thinly.",
        "Cook in oil until soft.",
        "Add beaten eggs with salt and pepper.",
        "Cook slowly until set, then flip or cover to finish."
      ]
    },
    {
      id: "spain-tuna-rice-salad",
      name: "Spanish Tuna Rice Salad",
      country: "Spain",
      ingredients: ["tuna", "rice", "tomato", "cucumber", "corn", "lemon", "oil", "salt"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "quick", "healthy", "leftover"],
      steps: [
        "Use cooked rice or cool freshly cooked rice.",
        "Mix tuna, tomato, cucumber, and corn.",
        "Add lemon, oil, and salt.",
        "Serve as a cold rice salad."
      ]
    },
    {
      id: "france-mushroom-omelette",
      name: "French Mushroom Omelette",
      country: "France",
      ingredients: ["egg", "mushrooms", "butter", "cheese", "salt", "pepper", "spinach"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "quick", "premium", "professional"],
      steps: [
        "Cook mushrooms in butter.",
        "Add spinach until wilted.",
        "Pour in beaten eggs.",
        "Fold with cheese, salt, and pepper."
      ]
    },
    {
      id: "france-creamy-chicken-potatoes",
      name: "French Creamy Chicken Potatoes",
      country: "France",
      ingredients: ["chicken", "potatoes", "cream", "mushrooms", "garlic", "butter", "salt", "pepper"],
      time: 35,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner"],
      steps: [
        "Brown chicken in butter.",
        "Add potatoes, mushrooms, and garlic.",
        "Pour in cream with salt and pepper.",
        "Simmer until chicken and potatoes are tender."
      ]
    },
    {
      id: "turkey-lentil-rice-bowl",
      name: "Turkish Lentil Rice Bowl",
      country: "Turkey",
      ingredients: ["lentils", "rice", "tomato", "onion", "garlic", "cumin", "lemon", "oil"],
      time: 28,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "student", "leftover"],
      steps: [
        "Cook onion and garlic in oil.",
        "Add tomato, lentils, cumin, and a little water.",
        "Simmer until thick.",
        "Serve over rice with lemon."
      ]
    },
    {
      id: "turkey-yogurt-egg-toast",
      name: "Turkish Yogurt Egg Toast",
      country: "Turkey",
      ingredients: ["egg", "yogurt", "bread", "garlic", "butter", "pepper", "salt"],
      time: 13,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "basic"],
      steps: [
        "Toast bread.",
        "Fry or poach the egg.",
        "Mix yogurt with garlic and salt.",
        "Serve egg on toast with yogurt and peppered butter."
      ]
    },
    {
      id: "morocco-chickpea-carrot-stew",
      name: "Moroccan Chickpea Carrot Stew",
      country: "Morocco",
      ingredients: ["chickpeas", "carrot", "tomato", "onion", "garlic", "cumin", "paprika", "oil", "salt"],
      time: 25,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "professional"],
      steps: [
        "Cook onion and garlic in oil.",
        "Add carrot, tomato, cumin, paprika, and salt.",
        "Stir in chickpeas with a splash of water.",
        "Simmer until the carrots are tender."
      ]
    },
    {
      id: "morocco-chicken-rice",
      name: "Moroccan Chicken Rice",
      country: "Morocco",
      ingredients: ["chicken", "rice", "carrot", "chickpeas", "cumin", "paprika", "onion", "oil", "salt"],
      time: 34,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner"],
      steps: [
        "Cook onion in oil.",
        "Add chicken with cumin, paprika, and salt.",
        "Stir in carrot and chickpeas.",
        "Serve over rice once the chicken is cooked."
      ]
    },
    {
      id: "brazil-bean-rice-bowl",
      name: "Brazilian Bean Rice Bowl",
      country: "Brazil",
      ingredients: ["beans", "rice", "onion", "garlic", "tomato", "oil", "salt", "pepper"],
      time: 20,
      difficulty: "Easy",
      tags: ["cheap", "student", "leftover", "basic"],
      steps: [
        "Cook onion and garlic in oil.",
        "Add tomato and beans.",
        "Season with salt and pepper.",
        "Serve over rice."
      ]
    },
    {
      id: "brazil-beef-potato-skillet",
      name: "Brazilian Beef Potato Skillet",
      country: "Brazil",
      ingredients: ["beef", "potatoes", "bell pepper", "onion", "garlic", "oil", "salt", "pepper"],
      time: 30,
      difficulty: "Medium",
      tags: ["dinner", "premium", "basic"],
      steps: [
        "Dice potatoes small and cook in oil.",
        "Add beef, onion, garlic, and bell pepper.",
        "Season with salt and pepper.",
        "Cook until beef is browned and potatoes are soft."
      ]
    },
    {
      id: "indonesia-peanut-tofu-rice",
      name: "Indonesian Peanut Tofu Rice",
      country: "Indonesia",
      ingredients: ["tofu", "rice", "peanut butter", "soy sauce", "cucumber", "carrot", "garlic", "lemon"],
      time: 18,
      difficulty: "Easy",
      tags: ["quick", "cheap", "healthy", "leftover"],
      steps: [
        "Crisp tofu in a pan.",
        "Mix peanut butter, soy sauce, garlic, and lemon.",
        "Slice cucumber and carrot.",
        "Serve tofu over rice with peanut sauce and vegetables."
      ]
    },
    {
      id: "vietnam-chicken-noodle-bowl",
      name: "Vietnamese Chicken Noodle Bowl",
      country: "Vietnam",
      ingredients: ["chicken", "noodles", "cucumber", "carrot", "mint", "lemon", "garlic", "soy sauce"],
      time: 24,
      difficulty: "Easy",
      tags: ["healthy", "quick", "premium"],
      steps: [
        "Cook noodles and rinse briefly.",
        "Cook chicken with garlic and soy sauce.",
        "Slice cucumber and carrot.",
        "Serve noodles with chicken, mint, and lemon."
      ]
    },
    {
      id: "vietnam-tuna-cucumber-rice",
      name: "Vietnamese Tuna Cucumber Rice",
      country: "Vietnam",
      ingredients: ["tuna", "rice", "cucumber", "carrot", "lemon", "soy sauce", "pepper", "mint"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "leftover"],
      steps: [
        "Fluff cooked rice in a bowl.",
        "Add tuna, cucumber, and carrot.",
        "Season with lemon, soy sauce, and pepper.",
        "Finish with mint."
      ]
    },
    {
      id: "italy-margherita-pan-pizza",
      name: "Margherita Pan Pizza",
      country: "Italy",
      ingredients: ["wheat flour", "tomato", "mozzarella", "basil", "oregano", "oil", "salt", "garlic"],
      time: 28,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "crispy"],
      steps: [
        "Mix wheat flour, salt, a little oil, and enough water to make a soft dough.",
        "Rest the dough for 10 minutes while you cook tomato with garlic, oregano, and salt until thick.",
        "Press the dough into an oiled pan and cook on low heat for 4 minutes.",
        "Spread tomato sauce over the base, add mozzarella, cover, and cook until the cheese melts and the base is crisp.",
        "Finish with basil and a small drizzle of oil."
      ]
    },
    {
      id: "pak-chicken-tikka-pizza",
      name: "Chicken Tikka Pizza",
      country: "Pakistan",
      ingredients: ["chicken", "wheat flour", "yogurt", "mozzarella", "tomato", "onion", "bell pepper", "tandoori masala", "garlic", "oil", "salt"],
      time: 35,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "spicy", "oven"],
      steps: [
        "Marinate chicken with yogurt, tandoori masala, garlic, oil, and salt.",
        "Cook the chicken on medium heat until browned and fully cooked, then slice it small.",
        "Make a quick pizza base with wheat flour, salt, oil, and water, then press it onto an oiled baking tray.",
        "Spread tomato sauce on the base and add chicken, onion, bell pepper, and mozzarella.",
        "Bake in a hot oven at 220 C until the crust is crisp and the cheese is melted."
      ]
    },
    {
      id: "pak-keema-cheese-pizza",
      name: "Keema Cheese Pizza",
      country: "Pakistan",
      ingredients: ["ground beef", "wheat flour", "cheese", "tomato", "onion", "garlic", "ginger", "green chili", "cumin", "oil", "salt"],
      time: 34,
      difficulty: "Medium",
      tags: ["premium", "dinner", "spicy", "crispy", "oven"],
      steps: [
        "Cook onion, garlic, and ginger in oil until fragrant.",
        "Add ground beef, cumin, green chili, and salt, then cook until the beef is browned and dry.",
        "Prepare a thin pizza base with wheat flour, oil, salt, and water.",
        "Spread tomato over the base, add keema, and cover with cheese.",
        "Bake in a hot oven at 220 C until the base is crisp and the cheese is melted."
      ]
    },
    {
      id: "india-paneer-tikka-pizza",
      name: "Paneer Tikka Pizza",
      country: "India",
      ingredients: ["paneer", "wheat flour", "yogurt", "mozzarella", "tomato", "bell pepper", "onion", "tandoori masala", "oil", "salt"],
      time: 32,
      difficulty: "Medium",
      tags: ["premium", "vegetarian", "spicy", "professional", "oven"],
      steps: [
        "Coat paneer, bell pepper, and onion with yogurt, tandoori masala, oil, and salt.",
        "Cook the paneer mixture for 4 minutes so the edges get lightly charred.",
        "Press a simple wheat flour dough onto an oiled baking tray.",
        "Spread tomato sauce, add the paneer topping, and sprinkle mozzarella.",
        "Bake in a hot oven at 220 C until the crust is cooked and the cheese melts."
      ]
    },
    {
      id: "italy-mushroom-cheese-pizza",
      name: "Mushroom Cheese Pizza",
      country: "Italy",
      ingredients: ["mushrooms", "wheat flour", "mozzarella", "tomato", "garlic", "oregano", "butter", "oil", "salt", "pepper"],
      time: 30,
      difficulty: "Medium",
      tags: ["premium", "dinner", "crispy", "oven"],
      steps: [
        "Cook mushrooms in butter with garlic, salt, and pepper until their moisture dries.",
        "Make a soft dough with wheat flour, oil, salt, and water.",
        "Press the dough onto an oiled baking tray.",
        "Add tomato sauce, mushrooms, oregano, and mozzarella.",
        "Bake in a hot oven at 220 C until the base is crisp and the cheese is bubbling."
      ]
    },
    {
      id: "italy-beef-bolognese-pasta",
      name: "Beef Bolognese Pasta",
      country: "Italy",
      ingredients: ["ground beef", "pasta", "tomato", "onion", "garlic", "carrot", "oregano", "oil", "salt", "pepper"],
      time: 35,
      difficulty: "Medium",
      tags: ["premium", "dinner", "professional"],
      steps: [
        "Boil pasta in salted water until just tender, then save a little pasta water.",
        "Cook onion, garlic, and carrot in oil until soft.",
        "Add ground beef, salt, and pepper, then brown it well.",
        "Add tomato and oregano, then simmer until the sauce thickens.",
        "Toss pasta with the sauce and loosen with pasta water if needed."
      ]
    },
    {
      id: "pak-masala-chicken-pasta",
      name: "Masala Chicken Pasta",
      country: "Pakistan",
      ingredients: ["chicken", "pasta", "tomato", "onion", "garlic", "ginger", "green chili", "garam masala", "cream", "oil", "salt"],
      time: 28,
      difficulty: "Easy",
      tags: ["quick", "premium", "spicy", "creamy"],
      steps: [
        "Boil pasta until tender and save a splash of pasta water.",
        "Cook onion, garlic, ginger, and green chili in oil.",
        "Add chicken and salt, then cook until the chicken changes color.",
        "Add tomato and garam masala, then simmer until the tomato breaks down.",
        "Stir in cream and pasta, adding pasta water until the sauce coats everything."
      ]
    },
    {
      id: "pak-creamy-tikka-pasta",
      name: "Creamy Tikka Pasta",
      country: "Pakistan",
      ingredients: ["chicken", "pasta", "cream", "yogurt", "tandoori masala", "garlic", "cheese", "butter", "salt", "pepper"],
      time: 26,
      difficulty: "Easy",
      tags: ["quick", "premium", "creamy", "spicy"],
      steps: [
        "Marinate chicken with yogurt, tandoori masala, garlic, salt, and pepper.",
        "Boil pasta until tender while the chicken rests.",
        "Cook chicken in butter until browned and fully cooked.",
        "Add cream and cheese, then stir until smooth.",
        "Mix in pasta and cook for 1 minute so the sauce clings to it."
      ]
    },
    {
      id: "india-butter-chicken-pasta",
      name: "Butter Chicken Pasta",
      country: "India",
      ingredients: ["chicken", "pasta", "tomato", "cream", "butter", "garlic", "ginger", "garam masala", "red chili powder", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["premium", "creamy", "dinner", "spicy"],
      steps: [
        "Boil pasta in salted water and keep a little pasta water aside.",
        "Cook garlic, ginger, and chicken in butter until the chicken is browned.",
        "Add tomato, garam masala, red chili powder, and salt.",
        "Simmer until the sauce turns thick and glossy.",
        "Stir in cream and pasta, then cook until the sauce coats the pasta."
      ]
    },
    {
      id: "italy-arrabbiata-pasta",
      name: "Spicy Arrabbiata Pasta",
      country: "Italy",
      ingredients: ["pasta", "tomato", "garlic", "chili flakes", "basil", "oil", "salt", "pepper"],
      time: 18,
      difficulty: "Easy",
      tags: ["quick", "cheap", "spicy", "student"],
      steps: [
        "Boil pasta until just tender.",
        "Cook garlic and chili flakes gently in oil for 30 seconds.",
        "Add tomato, salt, and pepper, then simmer until saucy.",
        "Toss in pasta with a splash of pasta water.",
        "Finish with basil and a little oil."
      ]
    },
    {
      id: "italy-mushroom-alfredo-pasta",
      name: "Mushroom Alfredo Pasta",
      country: "Italy",
      ingredients: ["pasta", "mushrooms", "cream", "butter", "garlic", "parmesan", "salt", "pepper"],
      time: 22,
      difficulty: "Easy",
      tags: ["quick", "premium", "creamy", "professional"],
      steps: [
        "Boil pasta until tender and save a little pasta water.",
        "Cook mushrooms in butter until browned.",
        "Add garlic, cream, salt, and pepper.",
        "Stir in parmesan until the sauce becomes smooth.",
        "Toss pasta in the sauce and loosen with pasta water if needed."
      ]
    },
    {
      id: "pak-keema-macaroni",
      name: "Keema Macaroni",
      country: "Pakistan",
      ingredients: ["ground beef", "pasta", "tomato", "onion", "garlic", "ginger", "green chili", "cumin", "garam masala", "oil", "salt"],
      time: 27,
      difficulty: "Easy",
      tags: ["quick", "student", "spicy", "dinner"],
      steps: [
        "Boil pasta until tender and drain it.",
        "Cook onion, garlic, and ginger in oil until soft.",
        "Add ground beef, cumin, garam masala, green chili, and salt.",
        "Cook until the beef is browned and the moisture dries.",
        "Add tomato and pasta, then toss until the masala coats every piece."
      ]
    },
    {
      id: "us-beef-smash-burger",
      name: "Beef Smash Burger",
      country: "United States",
      ingredients: ["ground beef", "bread", "cheese", "lettuce", "tomato", "onion", "butter", "salt", "pepper"],
      time: 18,
      difficulty: "Easy",
      tags: ["quick", "premium", "dinner", "crispy"],
      steps: [
        "Shape ground beef into loose balls and season with salt and pepper.",
        "Heat a pan until hot, then press each beef ball flat.",
        "Cook until the edges are browned, then flip and add cheese.",
        "Toast bread with butter.",
        "Build the burger with lettuce, tomato, onion, and the cheesy beef patty."
      ]
    },
    {
      id: "pak-chapli-kebab-burger",
      name: "Chapli Kebab Burger",
      country: "Pakistan",
      ingredients: ["ground beef", "bread", "egg", "onion", "tomato", "green chili", "coriander", "cumin", "yogurt", "oil", "salt"],
      time: 28,
      difficulty: "Medium",
      tags: ["premium", "spicy", "dinner", "crispy"],
      steps: [
        "Mix ground beef with egg, onion, tomato, green chili, coriander, cumin, and salt.",
        "Shape the mixture into wide patties.",
        "Cook patties in oil until browned on both sides and cooked through.",
        "Mix yogurt with a little salt for a quick sauce.",
        "Toast bread and assemble with the kebab patty, tomato, onion, and yogurt sauce."
      ]
    },
    {
      id: "pak-zinger-style-burger",
      name: "Zinger Style Chicken Burger",
      country: "Pakistan",
      ingredients: ["chicken", "bread", "yogurt", "gram flour", "red chili powder", "garlic", "lettuce", "cheese", "oil", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["premium", "spicy", "crispy", "dinner"],
      steps: [
        "Cut chicken into thin pieces and coat with yogurt, garlic, red chili powder, and salt.",
        "Press the chicken into gram flour until well coated.",
        "Shallow fry in hot oil until crisp and fully cooked.",
        "Toast bread and add lettuce and cheese.",
        "Place the crispy chicken inside and serve while hot."
      ]
    },
    {
      id: "india-aloo-tikki-burger",
      name: "Aloo Tikki Burger",
      country: "India",
      ingredients: ["potatoes", "bread", "onion", "tomato", "lettuce", "cumin", "chaat masala", "oil", "salt", "yogurt"],
      time: 24,
      difficulty: "Easy",
      tags: ["cheap", "student", "crispy", "vegetarian"],
      steps: [
        "Mash boiled potatoes with cumin, chaat masala, and salt.",
        "Shape into patties and cook in oil until crisp on both sides.",
        "Mix yogurt with a pinch of salt for sauce.",
        "Toast bread lightly.",
        "Build the burger with lettuce, tomato, onion, tikki, and yogurt sauce."
      ]
    },
    {
      id: "us-chicken-cheese-burger",
      name: "Chicken Cheese Burger",
      country: "United States",
      ingredients: ["chicken", "bread", "cheese", "lettuce", "tomato", "onion", "butter", "garlic", "salt", "pepper"],
      time: 22,
      difficulty: "Easy",
      tags: ["quick", "premium", "dinner"],
      steps: [
        "Season chicken with garlic, salt, and pepper.",
        "Cook chicken in butter until browned and fully cooked.",
        "Add cheese on top and cover the pan until it melts.",
        "Toast bread lightly.",
        "Assemble with lettuce, tomato, onion, and the cheesy chicken."
      ]
    },
    {
      id: "global-bean-veggie-burger",
      name: "Bean Veggie Burger",
      country: "Global",
      ingredients: ["beans", "bread", "carrot", "onion", "garlic", "cumin", "lettuce", "tomato", "oil", "salt"],
      time: 24,
      difficulty: "Easy",
      tags: ["cheap", "healthy", "student", "vegetarian"],
      steps: [
        "Mash beans with grated carrot, onion, garlic, cumin, and salt.",
        "Shape into patties and chill for 5 minutes if they feel soft.",
        "Cook in oil until browned on both sides.",
        "Toast bread lightly.",
        "Build the burger with lettuce, tomato, and the bean patty."
      ]
    },
    {
      id: "me-chicken-shawarma-wrap",
      name: "Chicken Shawarma Wrap",
      country: "Middle East",
      ingredients: ["chicken", "tortilla", "yogurt", "cucumber", "lettuce", "garlic", "lemon", "cumin", "paprika", "oil", "salt"],
      time: 26,
      difficulty: "Easy",
      tags: ["quick", "premium", "spicy", "dinner"],
      steps: [
        "Marinate chicken with yogurt, garlic, lemon, cumin, paprika, oil, and salt.",
        "Cook chicken on medium heat until browned and fully cooked.",
        "Slice cucumber and lettuce.",
        "Warm tortilla in a dry pan.",
        "Fill tortilla with chicken, cucumber, lettuce, and extra yogurt sauce."
      ]
    },
    {
      id: "me-beef-shawarma-rice-bowl",
      name: "Beef Shawarma Rice Bowl",
      country: "Middle East",
      ingredients: ["beef", "rice", "yogurt", "cucumber", "onion", "garlic", "lemon", "cumin", "paprika", "oil", "salt"],
      time: 32,
      difficulty: "Medium",
      tags: ["premium", "dinner", "spicy"],
      steps: [
        "Slice beef thinly and season with garlic, lemon, cumin, paprika, oil, and salt.",
        "Cook beef in a hot pan until browned and tender.",
        "Mix yogurt with lemon and a little salt.",
        "Serve beef over rice with cucumber and onion.",
        "Drizzle yogurt sauce over the bowl."
      ]
    },
    {
      id: "pak-garlic-mayo-shawarma-roll",
      name: "Garlic Mayo Shawarma Roll",
      country: "Pakistan",
      ingredients: ["chicken", "tortilla", "yogurt", "cabbage", "cucumber", "garlic", "lemon", "paprika", "oil", "salt", "pepper"],
      time: 25,
      difficulty: "Easy",
      tags: ["quick", "student", "spicy", "dinner"],
      steps: [
        "Season chicken with garlic, lemon, paprika, oil, salt, and pepper.",
        "Cook chicken until browned and fully cooked, then slice it thin.",
        "Mix yogurt with garlic, lemon, and salt for a creamy sauce.",
        "Fill tortilla with chicken, cabbage, cucumber, and sauce.",
        "Roll tightly and toast on both sides until lightly crisp."
      ]
    },
    {
      id: "india-paneer-shawarma-wrap",
      name: "Paneer Shawarma Wrap",
      country: "India",
      ingredients: ["paneer", "tortilla", "yogurt", "cabbage", "cucumber", "garlic", "lemon", "cumin", "paprika", "oil", "salt"],
      time: 20,
      difficulty: "Easy",
      tags: ["quick", "vegetarian", "premium", "spicy"],
      steps: [
        "Coat paneer with yogurt, garlic, lemon, cumin, paprika, oil, and salt.",
        "Cook paneer in a pan until golden on the edges.",
        "Slice cabbage and cucumber thinly.",
        "Warm tortilla and spread a little yogurt sauce.",
        "Fill with paneer and vegetables, then roll tightly."
      ]
    },
    {
      id: "pak-chicken-malai-boti",
      name: "Chicken Malai Boti",
      country: "Pakistan",
      ingredients: ["chicken", "cream", "yogurt", "garlic", "ginger", "green chili", "garam masala", "butter", "salt", "lemon"],
      time: 32,
      difficulty: "Medium",
      tags: ["premium", "creamy", "dinner", "professional"],
      steps: [
        "Marinate chicken with cream, yogurt, garlic, ginger, green chili, garam masala, salt, and lemon.",
        "Rest for at least 15 minutes if possible.",
        "Cook chicken in butter on medium heat until lightly browned.",
        "Cover and cook until the chicken is tender.",
        "Uncover and cook for 2 minutes so the coating becomes thick and glossy."
      ]
    },
    {
      id: "pak-beef-shami-kebab",
      name: "Beef Shami Kebab",
      country: "Pakistan",
      ingredients: ["beef", "lentils", "egg", "onion", "garlic", "ginger", "green chili", "cumin", "garam masala", "oil", "salt"],
      time: 38,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "crispy"],
      steps: [
        "Cook beef and lentils with garlic, ginger, cumin, garam masala, salt, and a little water until very tender.",
        "Dry the mixture in the pan so it is not watery.",
        "Mash or blend until it holds together.",
        "Mix in egg, onion, and green chili, then shape into patties.",
        "Shallow fry in oil until both sides are crisp and browned."
      ]
    },
    {
      id: "pak-mutton-chops-masala",
      name: "Mutton Chops Masala",
      country: "Pakistan",
      ingredients: ["mutton", "yogurt", "onion", "tomato", "garlic", "ginger", "green chili", "garam masala", "oil", "salt", "coriander"],
      time: 45,
      difficulty: "Medium",
      tags: ["premium", "professional", "dinner", "spicy"],
      steps: [
        "Marinate mutton with yogurt, garlic, ginger, garam masala, and salt.",
        "Cook onion in oil until golden.",
        "Add mutton and brown it well on both sides.",
        "Add tomato and a splash of water, then cover and simmer until tender.",
        "Finish with green chili and coriander."
      ]
    },
    {
      id: "turkey-adana-kebab-bowl",
      name: "Adana Kebab Bowl",
      country: "Turkey",
      ingredients: ["ground beef", "rice", "onion", "garlic", "paprika", "cumin", "yogurt", "cucumber", "oil", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["premium", "spicy", "dinner", "professional"],
      steps: [
        "Mix ground beef with onion, garlic, paprika, cumin, and salt.",
        "Shape into small long kebabs or patties.",
        "Cook in oil until browned and fully cooked.",
        "Mix yogurt with cucumber and a pinch of salt.",
        "Serve kebabs over rice with cucumber yogurt."
      ]
    },
    {
      id: "global-pepper-beef-steak",
      name: "Pepper Beef Steak Skillet",
      country: "Global",
      ingredients: ["beef", "bell pepper", "onion", "garlic", "soy sauce", "butter", "pepper", "oil", "salt"],
      time: 24,
      difficulty: "Medium",
      tags: ["quick", "premium", "dinner", "professional"],
      steps: [
        "Slice beef thinly and season with salt and pepper.",
        "Sear beef in hot oil until browned, then remove it from the pan.",
        "Cook onion, bell pepper, and garlic in the same pan.",
        "Return beef and add soy sauce and butter.",
        "Toss for 1 minute until glossy and serve hot."
      ]
    },
    {
      id: "me-lamb-kofta-skillet",
      name: "Lamb Kofta Skillet",
      country: "Middle East",
      ingredients: ["mutton", "onion", "garlic", "cumin", "paprika", "yogurt", "cucumber", "mint", "oil", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["premium", "dinner", "spicy", "professional"],
      steps: [
        "Mix minced or finely chopped mutton with onion, garlic, cumin, paprika, and salt.",
        "Shape into small oval koftas.",
        "Cook in oil until browned and cooked through.",
        "Mix yogurt with cucumber, mint, and a pinch of salt.",
        "Serve koftas with the cool yogurt sauce."
      ]
    },
    {
      id: "pak-karachi-bun-kabab",
      name: "Karachi Bun Kabab",
      country: "Pakistan",
      ingredients: ["ground beef", "bread", "egg", "onion", "tomato", "cucumber", "yogurt", "green chili", "cumin", "oil", "salt"],
      time: 28,
      difficulty: "Medium",
      tags: ["street-food", "junk", "spicy", "crispy", "dinner"],
      steps: [
        "Mix ground beef with cumin, green chili, salt, and a little onion.",
        "Shape into flat patties and cook in oil until browned and fully cooked.",
        "Fry egg in the same pan until set.",
        "Toast bread lightly, then spread yogurt sauce on both sides.",
        "Layer patty, egg, onion, tomato, and cucumber, then press and serve hot."
      ]
    },
    {
      id: "pak-anda-shami-burger",
      name: "Anda Shami Burger",
      country: "Pakistan",
      ingredients: ["beef", "lentils", "egg", "bread", "onion", "tomato", "cucumber", "yogurt", "garam masala", "oil", "salt"],
      time: 35,
      difficulty: "Medium",
      tags: ["street-food", "junk", "crispy", "premium"],
      steps: [
        "Cook beef and lentils with garam masala and salt until soft.",
        "Mash the mixture and shape it into shami patties.",
        "Dip patties in beaten egg and shallow fry until crisp.",
        "Toast bread and fry one extra egg for the burger.",
        "Assemble bread with shami, egg, onion, tomato, cucumber, and yogurt sauce."
      ]
    },
    {
      id: "pak-chicken-cheese-paratha-roll",
      name: "Chicken Cheese Paratha Roll",
      country: "Pakistan",
      ingredients: ["chicken", "wheat flour", "cheese", "yogurt", "onion", "cabbage", "garlic", "ginger", "green chili", "oil", "salt"],
      time: 32,
      difficulty: "Medium",
      tags: ["street-food", "junk", "premium", "spicy", "dinner"],
      steps: [
        "Make a soft dough with wheat flour, salt, oil, and water.",
        "Cook chicken with garlic, ginger, green chili, oil, and salt until tender.",
        "Roll and pan-fry a paratha until golden on both sides.",
        "Fill it with chicken, cheese, onion, cabbage, and yogurt sauce.",
        "Roll tightly and toast again until the cheese starts melting."
      ]
    },
    {
      id: "pak-malai-boti-paratha-roll",
      name: "Malai Boti Paratha Roll",
      country: "Pakistan",
      ingredients: ["chicken", "wheat flour", "cream", "yogurt", "garlic", "ginger", "green chili", "onion", "butter", "oil", "salt"],
      time: 34,
      difficulty: "Medium",
      tags: ["street-food", "junk", "creamy", "premium", "dinner"],
      steps: [
        "Marinate chicken with cream, yogurt, garlic, ginger, green chili, and salt.",
        "Cook chicken in butter until tender and slightly browned.",
        "Make a paratha from wheat flour, oil, salt, and water.",
        "Spread yogurt sauce on the paratha and add chicken with onion.",
        "Roll tightly and warm in the pan for 1 minute."
      ]
    },
    {
      id: "pak-loaded-masala-fries",
      name: "Loaded Masala Fries",
      country: "Pakistan",
      ingredients: ["potatoes", "cheese", "yogurt", "green chili", "chaat masala", "paprika", "oil", "salt", "coriander"],
      time: 24,
      difficulty: "Easy",
      tags: ["street-food", "junk", "crispy", "spicy", "student"],
      steps: [
        "Cut potatoes into fries and rinse them briefly.",
        "Fry or pan-cook the potatoes in oil until crisp.",
        "Season with salt, paprika, and chaat masala.",
        "Top with cheese and cover briefly so it melts.",
        "Drizzle yogurt sauce and finish with green chili and coriander."
      ]
    },
    {
      id: "pak-beef-kebab-loaded-fries",
      name: "Beef Kebab Loaded Fries",
      country: "Pakistan",
      ingredients: ["ground beef", "potatoes", "cheese", "yogurt", "onion", "green chili", "cumin", "paprika", "oil", "salt"],
      time: 32,
      difficulty: "Medium",
      tags: ["street-food", "junk", "premium", "crispy", "spicy"],
      steps: [
        "Cut potatoes into fries and cook them in oil until crisp.",
        "Mix ground beef with cumin, paprika, green chili, and salt.",
        "Shape small kebab pieces and cook until browned.",
        "Place kebabs over fries and add cheese.",
        "Finish with onion and yogurt sauce."
      ]
    },
    {
      id: "pak-aloo-pakora-chaat",
      name: "Aloo Pakora Chaat",
      country: "Pakistan",
      ingredients: ["potatoes", "gram flour", "yogurt", "tamarind", "onion", "tomato", "green chili", "chaat masala", "oil", "salt"],
      time: 25,
      difficulty: "Easy",
      tags: ["street-food", "junk", "cheap", "crispy", "spicy"],
      steps: [
        "Slice potatoes thinly and coat them with gram flour, salt, and water.",
        "Fry the coated potatoes in oil until crisp.",
        "Place pakoras in a bowl and spoon yogurt over them.",
        "Add tamarind, onion, tomato, green chili, and chaat masala.",
        "Serve immediately while the pakoras are still crisp."
      ]
    },
    {
      id: "pak-papri-chaat",
      name: "Papri Chaat",
      country: "Pakistan",
      ingredients: ["wheat flour", "potatoes", "chickpeas", "yogurt", "tamarind", "onion", "tomato", "chaat masala", "oil", "salt"],
      time: 28,
      difficulty: "Medium",
      tags: ["street-food", "junk", "cheap", "crispy", "tangy"],
      steps: [
        "Make a firm dough with wheat flour, salt, oil, and a little water.",
        "Roll small pieces thin and fry them until crisp to make papri.",
        "Place potatoes and chickpeas in a serving bowl.",
        "Add yogurt, tamarind, onion, tomato, and chaat masala.",
        "Crush papri on top right before serving."
      ]
    },
    {
      id: "pak-dahi-bhalla-chaat",
      name: "Dahi Bhalla Chaat",
      country: "Pakistan",
      ingredients: ["lentils", "yogurt", "tamarind", "chaat masala", "cumin", "green chili", "coriander", "oil", "salt"],
      time: 35,
      difficulty: "Medium",
      tags: ["street-food", "junk", "tangy", "creamy", "spicy"],
      steps: [
        "Soak lentils briefly if possible, then blend with salt and cumin into a thick paste.",
        "Fry small spoonfuls in oil until golden.",
        "Soak the fried bhallas in warm water for 5 minutes, then squeeze gently.",
        "Cover with yogurt, tamarind, chaat masala, green chili, and coriander.",
        "Chill for a few minutes before serving."
      ]
    },
    {
      id: "pak-chicken-mayo-roll",
      name: "Chicken Mayo Roll",
      country: "Pakistan",
      ingredients: ["chicken", "tortilla", "yogurt", "cabbage", "cucumber", "garlic", "pepper", "oil", "salt", "lemon"],
      time: 20,
      difficulty: "Easy",
      tags: ["street-food", "junk", "quick", "student", "creamy"],
      steps: [
        "Season chicken with garlic, pepper, salt, lemon, and oil.",
        "Cook chicken until browned and fully cooked.",
        "Mix yogurt with garlic and salt for a creamy sauce.",
        "Warm tortilla and add chicken, cabbage, cucumber, and sauce.",
        "Roll tightly and toast until lightly crisp."
      ]
    },
    {
      id: "pak-pizza-paratha",
      name: "Pizza Paratha",
      country: "Pakistan",
      ingredients: ["wheat flour", "cheese", "tomato", "bell pepper", "onion", "chicken", "oregano", "butter", "oil", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["street-food", "junk", "premium", "crispy", "student"],
      steps: [
        "Make a soft dough with wheat flour, salt, oil, and water.",
        "Cook chicken with salt and pepper until done.",
        "Roll two thin parathas and spread tomato on one piece.",
        "Add cheese, chicken, bell pepper, onion, and oregano.",
        "Seal with the second paratha and cook with butter until crisp on both sides."
      ]
    },
    {
      id: "pak-chicken-bread-pockets",
      name: "Chicken Bread Pockets",
      country: "Pakistan",
      ingredients: ["chicken", "bread", "cheese", "cabbage", "yogurt", "garlic", "pepper", "oil", "salt"],
      time: 22,
      difficulty: "Easy",
      tags: ["street-food", "junk", "quick", "crispy", "student"],
      steps: [
        "Cook chicken with garlic, salt, and pepper.",
        "Mix chicken with cheese, cabbage, and a spoon of yogurt.",
        "Flatten bread slices and place filling in the center.",
        "Seal the edges firmly with a little water.",
        "Toast or shallow fry until golden and crisp."
      ]
    },
    {
      id: "india-vada-pav",
      name: "Vada Pav",
      country: "India",
      ingredients: ["potatoes", "bread", "gram flour", "garlic", "green chili", "turmeric", "mustard seeds", "oil", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["street-food", "junk", "cheap", "crispy", "spicy"],
      steps: [
        "Mash boiled potatoes with garlic, green chili, turmeric, mustard seeds, and salt.",
        "Shape the potato mixture into balls.",
        "Make a batter with gram flour, salt, and water.",
        "Dip each potato ball in batter and fry until crisp.",
        "Serve inside bread with extra green chili or chutney."
      ]
    },
    {
      id: "india-cheese-vada-pav",
      name: "Cheese Vada Pav",
      country: "India",
      ingredients: ["potatoes", "bread", "cheese", "gram flour", "garlic", "green chili", "turmeric", "oil", "salt"],
      time: 32,
      difficulty: "Medium",
      tags: ["street-food", "junk", "crispy", "spicy", "premium"],
      steps: [
        "Prepare spicy mashed potato with garlic, green chili, turmeric, and salt.",
        "Press cheese into the center of each potato ball.",
        "Dip in gram flour batter and fry until crisp.",
        "Toast bread lightly.",
        "Place the cheesy vada inside bread and serve hot."
      ]
    },
    {
      id: "india-pani-puri-bowl",
      name: "Pani Puri Bowl",
      country: "India",
      ingredients: ["semolina", "potatoes", "chickpeas", "tamarind", "mint", "coriander", "green chili", "chaat masala", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["street-food", "junk", "tangy", "spicy", "crispy"],
      steps: [
        "Make a firm semolina dough with salt and water, then rest it for 10 minutes.",
        "Roll small puris and fry until puffed and crisp.",
        "Mix potatoes and chickpeas with chaat masala.",
        "Blend mint, coriander, green chili, tamarind, salt, and water for pani.",
        "Fill puris with the potato mixture and spoon pani over them."
      ]
    },
    {
      id: "india-bhel-puri",
      name: "Bhel Puri",
      country: "India",
      ingredients: ["rice flakes", "potatoes", "onion", "tomato", "tamarind", "mint", "coriander", "chaat masala", "lemon", "salt"],
      time: 12,
      difficulty: "Easy",
      tags: ["street-food", "junk", "lazy", "quick", "tangy"],
      steps: [
        "Toast rice flakes lightly if they are not crisp.",
        "Mix potatoes, onion, tomato, coriander, and mint.",
        "Add tamarind, lemon, chaat masala, and salt.",
        "Fold in rice flakes right before serving.",
        "Serve immediately so it stays crunchy."
      ]
    },
    {
      id: "india-sev-puri-style-chaat",
      name: "Sev Puri Style Chaat",
      country: "India",
      ingredients: ["wheat flour", "potatoes", "onion", "tomato", "tamarind", "yogurt", "chaat masala", "coriander", "oil", "salt"],
      time: 24,
      difficulty: "Medium",
      tags: ["street-food", "junk", "crispy", "tangy", "cheap"],
      steps: [
        "Roll wheat flour dough into small thin discs and fry until crisp.",
        "Top each crisp disc with mashed potatoes.",
        "Add onion, tomato, tamarind, yogurt, and chaat masala.",
        "Finish with coriander.",
        "Serve right away before the base softens."
      ]
    },
    {
      id: "india-aloo-tikki-chaat",
      name: "Aloo Tikki Chaat",
      country: "India",
      ingredients: ["potatoes", "chickpeas", "yogurt", "tamarind", "onion", "tomato", "chaat masala", "cumin", "oil", "salt"],
      time: 26,
      difficulty: "Easy",
      tags: ["street-food", "junk", "crispy", "tangy", "cheap"],
      steps: [
        "Mash potatoes with cumin and salt.",
        "Shape into patties and cook in oil until crisp on both sides.",
        "Place chickpeas and tikkis in a bowl.",
        "Top with yogurt, tamarind, onion, tomato, and chaat masala.",
        "Serve warm with extra sauce if desired."
      ]
    },
    {
      id: "india-paneer-kathi-roll",
      name: "Paneer Kathi Roll",
      country: "India",
      ingredients: ["paneer", "tortilla", "yogurt", "onion", "bell pepper", "garlic", "ginger", "green chili", "garam masala", "oil", "salt"],
      time: 24,
      difficulty: "Easy",
      tags: ["street-food", "junk", "premium", "spicy", "quick"],
      steps: [
        "Cook paneer with garlic, ginger, green chili, garam masala, oil, and salt.",
        "Add onion and bell pepper and cook for 2 minutes.",
        "Warm tortilla in a pan.",
        "Spread yogurt sauce on the tortilla.",
        "Add paneer filling, roll tightly, and toast briefly."
      ]
    },
    {
      id: "india-chicken-kathi-roll",
      name: "Chicken Kathi Roll",
      country: "India",
      ingredients: ["chicken", "tortilla", "yogurt", "onion", "bell pepper", "garlic", "ginger", "red chili powder", "oil", "salt"],
      time: 26,
      difficulty: "Easy",
      tags: ["street-food", "junk", "premium", "spicy", "quick"],
      steps: [
        "Cook chicken with garlic, ginger, red chili powder, oil, and salt.",
        "Add onion and bell pepper and stir until slightly soft.",
        "Warm tortilla and spread yogurt sauce over it.",
        "Add the chicken filling.",
        "Roll tightly and toast until the outside is lightly crisp."
      ]
    },
    {
      id: "india-chilli-paneer",
      name: "Chilli Paneer",
      country: "India",
      ingredients: ["paneer", "bell pepper", "onion", "garlic", "green chili", "soy sauce", "vinegar", "oil", "salt", "pepper"],
      time: 22,
      difficulty: "Easy",
      tags: ["street-food", "junk", "spicy", "premium", "quick"],
      steps: [
        "Cut paneer into cubes and pan-fry until golden.",
        "Cook onion, bell pepper, garlic, and green chili in oil.",
        "Add soy sauce, vinegar, salt, and pepper.",
        "Return paneer to the pan.",
        "Toss on high heat for 1 minute until glossy."
      ]
    },
    {
      id: "india-chicken-65",
      name: "Chicken 65",
      country: "India",
      ingredients: ["chicken", "yogurt", "gram flour", "garlic", "ginger", "red chili powder", "curry leaves", "oil", "salt", "lemon"],
      time: 28,
      difficulty: "Medium",
      tags: ["street-food", "junk", "crispy", "spicy", "premium"],
      steps: [
        "Marinate chicken with yogurt, garlic, ginger, red chili powder, salt, and lemon.",
        "Coat lightly with gram flour.",
        "Fry or shallow fry until crisp and cooked through.",
        "Fry curry leaves in a little oil for a few seconds.",
        "Toss chicken with the curry leaves and serve hot."
      ]
    },
    {
      id: "india-cheese-masala-noodles",
      name: "Cheese Masala Noodles",
      country: "India",
      ingredients: ["noodles", "cheese", "onion", "tomato", "bell pepper", "green chili", "garam masala", "butter", "salt"],
      time: 14,
      difficulty: "Easy",
      tags: ["street-food", "junk", "lazy", "quick", "student"],
      steps: [
        "Boil noodles until just tender and drain them.",
        "Cook onion, tomato, bell pepper, and green chili in butter.",
        "Add garam masala and salt.",
        "Toss in noodles and mix well.",
        "Finish with cheese and cover for 30 seconds so it melts."
      ]
    },
    {
      id: "india-bread-pakora",
      name: "Bread Pakora",
      country: "India",
      ingredients: ["bread", "potatoes", "gram flour", "green chili", "turmeric", "cumin", "oil", "salt", "coriander"],
      time: 24,
      difficulty: "Easy",
      tags: ["street-food", "junk", "cheap", "crispy", "student"],
      steps: [
        "Mash potatoes with green chili, cumin, coriander, turmeric, and salt.",
        "Place the potato filling between bread slices.",
        "Make a thick batter with gram flour, salt, and water.",
        "Dip stuffed bread in the batter.",
        "Fry until golden and crisp on both sides."
      ]
    },
    {
      id: "india-paneer-pakora",
      name: "Paneer Pakora",
      country: "India",
      ingredients: ["paneer", "gram flour", "red chili powder", "cumin", "chaat masala", "oil", "salt", "lemon"],
      time: 18,
      difficulty: "Easy",
      tags: ["street-food", "junk", "crispy", "premium", "quick"],
      steps: [
        "Cut paneer into thick fingers.",
        "Make a batter with gram flour, red chili powder, cumin, salt, and water.",
        "Dip paneer pieces into the batter.",
        "Fry until crisp and golden.",
        "Finish with chaat masala and lemon."
      ]
    },
    {
      id: "india-dahi-puri",
      name: "Dahi Puri",
      country: "India",
      ingredients: ["semolina", "potatoes", "chickpeas", "yogurt", "tamarind", "onion", "tomato", "chaat masala", "coriander", "salt"],
      time: 26,
      difficulty: "Medium",
      tags: ["street-food", "junk", "creamy", "tangy", "crispy"],
      steps: [
        "Make or use crisp semolina puris.",
        "Fill each puri with potatoes and chickpeas.",
        "Add yogurt, tamarind, onion, tomato, and chaat masala.",
        "Top with coriander.",
        "Serve immediately so the puris stay crisp."
      ]
    },
    {
      id: "india-chilli-cheese-toast",
      name: "Chilli Cheese Toast",
      country: "India",
      ingredients: ["bread", "cheese", "green chili", "bell pepper", "onion", "butter", "pepper", "salt"],
      time: 12,
      difficulty: "Easy",
      tags: ["street-food", "junk", "lazy", "quick", "student"],
      steps: [
        "Mix cheese with green chili, bell pepper, onion, pepper, and salt.",
        "Spread butter on bread.",
        "Add the cheese mixture on top.",
        "Toast in a covered pan until the bread is crisp and the cheese melts.",
        "Cut into triangles and serve hot."
      ]
    },
    {
      id: "us-bbq-chicken-sandwich",
      name: "BBQ Chicken Sandwich",
      country: "United States",
      ingredients: ["chicken", "bread", "cabbage", "onion", "tomato", "paprika", "garlic", "butter", "salt", "pepper"],
      time: 24,
      difficulty: "Easy",
      tags: ["quick", "dinner", "premium", "comfort"],
      steps: [
        "Season chicken with paprika, garlic, salt, and pepper.",
        "Cook chicken in butter until browned and fully cooked.",
        "Shred or slice the chicken while it is warm.",
        "Toast bread lightly in the same pan.",
        "Fill bread with chicken, cabbage, onion, and tomato."
      ]
    },
    {
      id: "us-buffalo-chicken-wrap",
      name: "Buffalo Chicken Wrap",
      country: "United States",
      ingredients: ["chicken", "tortilla", "lettuce", "cheese", "yogurt", "garlic", "paprika", "butter", "salt", "pepper"],
      time: 22,
      difficulty: "Easy",
      tags: ["quick", "premium", "spicy", "dinner"],
      steps: [
        "Cook chicken with paprika, salt, and pepper until fully cooked.",
        "Melt butter with garlic and toss the chicken in it.",
        "Mix yogurt with a pinch of salt for a quick creamy sauce.",
        "Warm tortilla and add lettuce, chicken, cheese, and sauce.",
        "Roll tightly and toast for 1 minute if you want it crisp."
      ]
    },
    {
      id: "us-mac-and-cheese-skillet",
      name: "Mac and Cheese Skillet",
      country: "United States",
      ingredients: ["pasta", "cheese", "milk", "butter", "garlic", "salt", "pepper"],
      time: 18,
      difficulty: "Easy",
      tags: ["quick", "cheap", "student", "creamy", "comfort"],
      steps: [
        "Boil pasta until tender and save a little pasta water.",
        "Melt butter in a pan and cook garlic for 20 seconds.",
        "Add milk, cheese, salt, and pepper.",
        "Stir until the sauce becomes smooth.",
        "Add pasta and a splash of pasta water until creamy."
      ]
    },
    {
      id: "us-chili-cheese-fries",
      name: "Chili Cheese Fries",
      country: "United States",
      ingredients: ["potatoes", "ground beef", "cheese", "tomato", "onion", "garlic", "cumin", "paprika", "oil", "salt"],
      time: 34,
      difficulty: "Medium",
      tags: ["junk", "premium", "spicy", "crispy", "dinner"],
      steps: [
        "Cut potatoes into fries and cook in oil until crisp.",
        "Cook onion and garlic in a pan until soft.",
        "Add ground beef, cumin, paprika, and salt, then brown it well.",
        "Add tomato and simmer until thick.",
        "Spoon chili over fries and top with cheese."
      ]
    },
    {
      id: "us-breakfast-egg-potato-hash",
      name: "Breakfast Egg Potato Hash",
      country: "United States",
      ingredients: ["egg", "potatoes", "onion", "bell pepper", "cheese", "butter", "salt", "pepper"],
      time: 20,
      difficulty: "Easy",
      tags: ["breakfast", "quick", "student", "comfort"],
      steps: [
        "Dice potatoes small so they cook quickly.",
        "Cook potatoes in butter with salt and pepper until browned.",
        "Add onion and bell pepper and cook until soft.",
        "Crack eggs into the pan and cook until set.",
        "Finish with cheese on top."
      ]
    },
    {
      id: "us-philly-cheesesteak-skillet",
      name: "Philly Cheesesteak Skillet",
      country: "United States",
      ingredients: ["beef", "bread", "cheese", "bell pepper", "onion", "garlic", "butter", "salt", "pepper"],
      time: 24,
      difficulty: "Medium",
      tags: ["premium", "dinner", "quick", "comfort"],
      steps: [
        "Slice beef thinly and season with salt and pepper.",
        "Cook onion, bell pepper, and garlic in butter until soft.",
        "Add beef and cook quickly until browned.",
        "Top with cheese and cover until melted.",
        "Serve in toasted bread or as a skillet bowl."
      ]
    },
    {
      id: "us-chicken-caesar-wrap",
      name: "Chicken Caesar Wrap",
      country: "United States",
      ingredients: ["chicken", "tortilla", "lettuce", "parmesan", "yogurt", "garlic", "lemon", "salt", "pepper"],
      time: 18,
      difficulty: "Easy",
      tags: ["quick", "healthy", "premium", "student"],
      steps: [
        "Season chicken with salt and pepper.",
        "Cook chicken until browned and fully cooked.",
        "Mix yogurt, garlic, lemon, parmesan, salt, and pepper.",
        "Warm tortilla and add lettuce, chicken, and sauce.",
        "Roll tightly and cut in half."
      ]
    },
    {
      id: "us-sloppy-joe-toast",
      name: "Sloppy Joe Toast",
      country: "United States",
      ingredients: ["ground beef", "bread", "tomato", "onion", "garlic", "paprika", "cheese", "oil", "salt", "pepper"],
      time: 22,
      difficulty: "Easy",
      tags: ["quick", "student", "comfort", "dinner"],
      steps: [
        "Cook onion and garlic in oil until soft.",
        "Add ground beef, salt, pepper, and paprika.",
        "Brown the beef until no pink remains.",
        "Add tomato and simmer until thick.",
        "Spoon over toast and finish with cheese."
      ]
    },
    {
      id: "us-taco-rice-skillet",
      name: "Taco Rice Skillet",
      country: "United States",
      ingredients: ["ground beef", "rice", "beans", "corn", "tomato", "cheese", "cumin", "paprika", "oil", "salt"],
      time: 25,
      difficulty: "Easy",
      tags: ["quick", "leftover", "dinner", "spicy"],
      steps: [
        "Cook ground beef in oil until browned.",
        "Add cumin, paprika, tomato, beans, corn, and salt.",
        "Stir in cooked rice.",
        "Cover and heat until everything is hot.",
        "Top with cheese and let it melt."
      ]
    },
    {
      id: "us-ranch-chicken-potato-bowl",
      name: "Ranch Chicken Potato Bowl",
      country: "United States",
      ingredients: ["chicken", "potatoes", "yogurt", "garlic", "cucumber", "cheese", "butter", "salt", "pepper"],
      time: 30,
      difficulty: "Easy",
      tags: ["dinner", "premium", "comfort"],
      steps: [
        "Dice potatoes and cook in butter with salt and pepper until tender.",
        "Cook chicken with garlic, salt, and pepper.",
        "Mix yogurt with cucumber, garlic, and a pinch of salt.",
        "Place potatoes and chicken in a bowl.",
        "Top with cheese and the yogurt sauce."
      ]
    },
    {
      id: "us-turkey-club-wrap",
      name: "Turkey Club Wrap",
      country: "United States",
      ingredients: ["turkey", "tortilla", "lettuce", "tomato", "cheese", "yogurt", "garlic", "salt", "pepper"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "healthy"],
      steps: [
        "Mix yogurt with garlic, salt, and pepper.",
        "Warm tortilla for a few seconds.",
        "Layer turkey, lettuce, tomato, and cheese.",
        "Add the yogurt sauce.",
        "Roll tightly and cut in half."
      ]
    },
    {
      id: "us-loaded-potato-skillet",
      name: "Loaded Potato Skillet",
      country: "United States",
      ingredients: ["potatoes", "cheese", "yogurt", "butter", "onion", "green chili", "salt", "pepper"],
      time: 22,
      difficulty: "Easy",
      tags: ["cheap", "student", "comfort", "creamy"],
      steps: [
        "Dice potatoes and cook in butter until soft and golden.",
        "Season with salt and pepper.",
        "Add cheese and cover until melted.",
        "Mix yogurt with green chili and a pinch of salt.",
        "Top potatoes with onion and yogurt sauce."
      ]
    },
    {
      id: "us-garlic-butter-shrimp-rice",
      name: "Garlic Butter Shrimp Rice",
      country: "United States",
      ingredients: ["shrimp", "rice", "butter", "garlic", "lemon", "parsley", "salt", "pepper"],
      time: 18,
      difficulty: "Easy",
      tags: ["quick", "premium", "dinner"],
      steps: [
        "Pat shrimp dry and season with salt and pepper.",
        "Melt butter and cook garlic for 20 seconds.",
        "Add shrimp and cook until pink.",
        "Add lemon and parsley.",
        "Serve over warm rice."
      ]
    },
    {
      id: "us-buffalo-tuna-melt",
      name: "Buffalo Tuna Melt",
      country: "United States",
      ingredients: ["tuna", "bread", "cheese", "yogurt", "paprika", "garlic", "butter", "salt", "pepper"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "spicy"],
      steps: [
        "Mix tuna with yogurt, paprika, garlic, salt, and pepper.",
        "Butter bread on the outside.",
        "Add tuna mixture and cheese between bread slices.",
        "Toast in a pan until golden.",
        "Flip and cook until the cheese melts."
      ]
    },
    {
      id: "us-creamy-tomato-chicken-pasta",
      name: "Creamy Tomato Chicken Pasta",
      country: "United States",
      ingredients: ["chicken", "pasta", "tomato", "cream", "garlic", "cheese", "butter", "salt", "pepper"],
      time: 26,
      difficulty: "Easy",
      tags: ["quick", "premium", "creamy", "dinner"],
      steps: [
        "Boil pasta until tender and save a splash of pasta water.",
        "Cook chicken with garlic, salt, and pepper in butter.",
        "Add tomato and simmer until thick.",
        "Stir in cream and cheese.",
        "Add pasta and loosen with pasta water until creamy."
      ]
    },
    {
      id: "us-peanut-butter-apple-toast",
      name: "Peanut Butter Apple Toast",
      country: "United States",
      ingredients: ["bread", "peanut butter", "apple", "honey", "cinnamon"],
      time: 7,
      difficulty: "Easy",
      tags: ["lazy", "quick", "breakfast", "student", "sweet"],
      steps: [
        "Toast bread until crisp.",
        "Spread peanut butter over the toast.",
        "Slice apple thinly.",
        "Layer apple over the peanut butter.",
        "Finish with honey and cinnamon."
      ]
    },
    {
      id: "korea-kimchi-egg-rice",
      name: "Kimchi Egg Rice",
      country: "Korea",
      ingredients: ["rice", "egg", "kimchi", "spring onion", "soy sauce", "garlic", "sesame oil", "sesame seeds"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "leftover", "spicy"],
      steps: [
        "Heat sesame oil in a pan and cook garlic for 20 seconds.",
        "Add chopped kimchi and stir until it smells rich and spicy.",
        "Add warm rice and soy sauce, then press and toss until the rice is coated.",
        "Fry the egg in a separate corner of the pan or in a second pan.",
        "Serve the rice with the egg, spring onion, and sesame seeds on top."
      ]
    },
    {
      id: "korea-gochujang-chicken-bowl",
      name: "Gochujang Chicken Bowl",
      country: "Korea",
      ingredients: ["chicken", "rice", "gochujang", "soy sauce", "garlic", "ginger", "honey", "cucumber", "sesame oil"],
      time: 22,
      difficulty: "Medium",
      tags: ["quick", "premium", "spicy", "dinner"],
      steps: [
        "Slice chicken into small pieces so it cooks evenly.",
        "Mix gochujang, soy sauce, garlic, ginger, honey, and sesame oil into a thick sauce.",
        "Cook chicken in a hot pan until the outside turns golden.",
        "Pour in the sauce and simmer until the chicken is glossy and fully cooked.",
        "Serve over rice with sliced cucumber for freshness."
      ]
    },
    {
      id: "korea-bulgogi-beef-rice",
      name: "Bulgogi Beef Rice",
      country: "Korea",
      ingredients: ["beef", "rice", "soy sauce", "garlic", "ginger", "brown sugar", "onion", "carrot", "sesame oil"],
      time: 28,
      difficulty: "Medium",
      tags: ["premium", "savory", "dinner"],
      steps: [
        "Slice beef thinly and mix it with soy sauce, garlic, ginger, brown sugar, and sesame oil.",
        "Rest the beef for 10 minutes while slicing onion and carrot.",
        "Cook onion and carrot in a hot pan until slightly soft.",
        "Add beef and stir quickly until the sauce thickens and the beef is cooked.",
        "Serve over warm rice and spoon the pan sauce over the top."
      ]
    },
    {
      id: "korea-kimchi-noodles",
      name: "Kimchi Garlic Noodles",
      country: "Korea",
      ingredients: ["noodles", "kimchi", "garlic", "soy sauce", "gochujang", "egg", "spring onion", "oil"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "spicy"],
      steps: [
        "Boil noodles until just tender and save a splash of noodle water.",
        "Cook garlic and kimchi in oil until the kimchi becomes glossy.",
        "Stir in gochujang and soy sauce with a spoon of noodle water.",
        "Toss noodles through the sauce until coated.",
        "Top with a fried egg and spring onion."
      ]
    },
    {
      id: "korea-corn-cheese-skillet",
      name: "Korean Corn Cheese Skillet",
      country: "Korea",
      ingredients: ["corn", "cheese", "butter", "cream", "garlic", "pepper", "salt", "spring onion"],
      time: 14,
      difficulty: "Easy",
      tags: ["lazy", "quick", "creamy", "comfort"],
      steps: [
        "Melt butter in a small pan and cook garlic for 20 seconds.",
        "Add corn, salt, and pepper, then cook until the corn is hot.",
        "Stir in cream to make the corn saucy.",
        "Cover with cheese and place a lid on the pan.",
        "Cook until the cheese melts, then finish with spring onion."
      ]
    },
    {
      id: "korea-bibimbap-style-bowl",
      name: "Bibimbap Style Bowl",
      country: "Korea",
      ingredients: ["rice", "egg", "beef", "spinach", "carrot", "cucumber", "gochujang", "garlic", "sesame oil", "soy sauce"],
      time: 38,
      difficulty: "Hard",
      tags: ["professional", "premium", "healthy", "spicy"],
      steps: [
        "Cook rice and keep it warm while preparing the toppings.",
        "Cook spinach with garlic and sesame oil until just wilted.",
        "Stir-fry carrot and cucumber separately so each topping keeps its color.",
        "Cook beef with soy sauce and garlic until browned and juicy.",
        "Place rice in a bowl, arrange every topping in sections, add a fried egg, and spoon gochujang in the center."
      ]
    },
    {
      id: "korea-spicy-tofu-stew-rice",
      name: "Spicy Korean Tofu Stew Rice",
      country: "Korea",
      ingredients: ["tofu", "rice", "kimchi", "gochujang", "garlic", "ginger", "egg", "spring onion", "soy sauce"],
      time: 30,
      difficulty: "Hard",
      tags: ["professional", "spicy", "comfort", "healthy"],
      steps: [
        "Cook garlic, ginger, and kimchi until the kimchi softens.",
        "Add gochujang, soy sauce, and enough water to make a spicy broth.",
        "Add tofu gently so it does not break too much.",
        "Simmer until the broth tastes deep and slightly thick.",
        "Crack in an egg, cover until just set, and serve with rice and spring onion."
      ]
    },
    {
      id: "korea-crispy-chicken-rice-bites",
      name: "Korean Crispy Chicken Rice Bites",
      country: "Korea",
      ingredients: ["chicken", "rice", "wheat flour", "egg", "gochujang", "honey", "soy sauce", "garlic", "oil"],
      time: 32,
      difficulty: "Hard",
      tags: ["professional", "crispy", "spicy", "premium"],
      steps: [
        "Cut chicken into bite-size pieces and season with garlic and soy sauce.",
        "Dip chicken in egg, then coat lightly with wheat flour.",
        "Pan-fry the chicken in oil until crisp and fully cooked.",
        "Simmer gochujang, honey, and soy sauce until shiny.",
        "Toss the chicken in the sauce and serve with rice."
      ]
    },
    {
      id: "china-garlic-egg-fried-rice",
      name: "Chinese Garlic Egg Fried Rice",
      country: "China",
      ingredients: ["rice", "egg", "garlic", "spring onion", "soy sauce", "oil", "pepper", "salt"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "quick", "cheap", "leftover"],
      steps: [
        "Use cold cooked rice if possible so the grains stay separate.",
        "Scramble egg in hot oil and move it to one side of the pan.",
        "Add garlic and rice, then stir until the rice is hot.",
        "Season with soy sauce, pepper, and a small pinch of salt.",
        "Finish with spring onion and serve immediately."
      ]
    },
    {
      id: "china-chili-garlic-noodles",
      name: "Chinese Chili Garlic Noodles",
      country: "China",
      ingredients: ["noodles", "garlic", "green chili", "soy sauce", "vinegar", "sesame oil", "spring onion", "oil"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "spicy"],
      steps: [
        "Boil noodles until tender and drain well.",
        "Warm oil with garlic and green chili until fragrant.",
        "Add soy sauce, vinegar, and sesame oil to make a fast sauce.",
        "Toss noodles in the sauce until every strand is coated.",
        "Top with spring onion before serving."
      ]
    },
    {
      id: "china-kung-pao-chicken",
      name: "Kung Pao Chicken",
      country: "China",
      ingredients: ["chicken", "peanuts", "bell pepper", "onion", "garlic", "ginger", "soy sauce", "vinegar", "honey", "oil"],
      time: 28,
      difficulty: "Medium",
      tags: ["premium", "spicy", "savory", "dinner"],
      steps: [
        "Cut chicken into small cubes and season with soy sauce.",
        "Stir-fry chicken in hot oil until browned.",
        "Add onion, bell pepper, garlic, and ginger, then cook until crisp-tender.",
        "Mix soy sauce, vinegar, and honey, then pour it into the pan.",
        "Add peanuts and toss until the sauce coats everything."
      ]
    },
    {
      id: "china-beef-broccoli-rice",
      name: "Beef Broccoli Rice",
      country: "China",
      ingredients: ["beef", "broccoli", "rice", "garlic", "ginger", "soy sauce", "oyster sauce", "oil", "pepper"],
      time: 25,
      difficulty: "Medium",
      tags: ["quick", "premium", "dinner"],
      steps: [
        "Slice beef thinly so it cooks fast.",
        "Cook broccoli in a splash of water until bright green, then remove it.",
        "Stir-fry beef with garlic and ginger in oil.",
        "Add soy sauce, oyster sauce, pepper, and broccoli back to the pan.",
        "Serve the glossy beef and broccoli over rice."
      ]
    },
    {
      id: "china-spring-onion-egg-pancake",
      name: "Spring Onion Egg Pancake",
      country: "China",
      ingredients: ["egg", "wheat flour", "spring onion", "salt", "pepper", "oil", "soy sauce"],
      time: 14,
      difficulty: "Easy",
      tags: ["lazy", "quick", "cheap", "student"],
      steps: [
        "Whisk egg, wheat flour, salt, pepper, and a little water into a thin batter.",
        "Stir in chopped spring onion.",
        "Pour batter into a lightly oiled pan.",
        "Cook until the bottom is golden, then flip carefully.",
        "Slice and serve with a little soy sauce."
      ]
    },
    {
      id: "china-mapo-tofu-rice",
      name: "Mapo Tofu Rice",
      country: "China",
      ingredients: ["tofu", "rice", "ground beef", "garlic", "ginger", "soy sauce", "chili flakes", "spring onion", "oil"],
      time: 34,
      difficulty: "Hard",
      tags: ["professional", "spicy", "comfort", "dinner"],
      steps: [
        "Cook ground beef in oil until browned and crumbly.",
        "Add garlic, ginger, and chili flakes, then stir until fragrant.",
        "Add soy sauce and a splash of water to make a spicy sauce.",
        "Slide tofu cubes into the pan and simmer gently so they stay soft.",
        "Serve over rice with spring onion on top."
      ]
    },
    {
      id: "china-dumpling-skillet",
      name: "Chinese Dumpling Skillet",
      country: "China",
      ingredients: ["wheat flour", "ground beef", "cabbage", "spring onion", "garlic", "ginger", "soy sauce", "oil", "vinegar"],
      time: 50,
      difficulty: "Hard",
      tags: ["professional", "crispy", "premium"],
      steps: [
        "Mix wheat flour with water and knead until a smooth dough forms.",
        "Rest the dough while mixing ground beef, cabbage, spring onion, garlic, ginger, and soy sauce.",
        "Roll small dough circles and fill each one with a spoon of filling.",
        "Pan-fry dumplings until the bottoms are golden, then add a splash of water and cover.",
        "Cook until the filling is done and serve with vinegar and soy sauce."
      ]
    },
    {
      id: "china-sweet-sour-chicken-rice",
      name: "Sweet Sour Chicken Rice",
      country: "China",
      ingredients: ["chicken", "rice", "bell pepper", "onion", "pineapple", "vinegar", "sugar", "soy sauce", "garlic", "oil"],
      time: 32,
      difficulty: "Hard",
      tags: ["professional", "sweet", "tangy", "dinner"],
      steps: [
        "Cut chicken into small pieces and brown it in oil.",
        "Add onion, bell pepper, and garlic, then cook until the vegetables soften slightly.",
        "Mix vinegar, sugar, soy sauce, and a splash of water into a sweet-sour sauce.",
        "Add pineapple and simmer until the sauce becomes glossy.",
        "Serve the chicken and sauce over warm rice."
      ]
    },
    {
      id: "japan-tuna-mayo-onigiri-bowl",
      name: "Tuna Mayo Onigiri Bowl",
      country: "Japan",
      ingredients: ["rice", "tuna", "yogurt", "soy sauce", "cucumber", "nori", "sesame seeds", "salt"],
      time: 8,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "savory"],
      steps: [
        "Place warm rice in a bowl and season it lightly with salt.",
        "Mix tuna with yogurt and a small splash of soy sauce.",
        "Spoon tuna over the rice.",
        "Add sliced cucumber for crunch.",
        "Finish with torn nori and sesame seeds."
      ]
    },
    {
      id: "japan-teriyaki-chicken-rice",
      name: "Teriyaki Chicken Rice",
      country: "Japan",
      ingredients: ["chicken", "rice", "soy sauce", "honey", "ginger", "garlic", "broccoli", "oil", "sesame seeds"],
      time: 22,
      difficulty: "Medium",
      tags: ["quick", "premium", "savory", "dinner"],
      steps: [
        "Cut chicken into small pieces and brown it in oil.",
        "Mix soy sauce, honey, ginger, and garlic.",
        "Pour the sauce over the chicken and simmer until thick.",
        "Steam or pan-cook broccoli until tender.",
        "Serve chicken and broccoli over rice with sesame seeds."
      ]
    },
    {
      id: "japan-miso-egg-noodles",
      name: "Miso Egg Noodles",
      country: "Japan",
      ingredients: ["noodles", "egg", "miso", "soy sauce", "garlic", "ginger", "spring onion", "mushrooms"],
      time: 14,
      difficulty: "Easy",
      tags: ["lazy", "quick", "comfort", "savory"],
      steps: [
        "Boil noodles until just tender and keep some cooking water.",
        "Cook garlic, ginger, and mushrooms until soft.",
        "Stir miso and soy sauce into a little hot noodle water.",
        "Add noodles and toss until lightly saucy.",
        "Top with a soft egg and spring onion."
      ]
    },
    {
      id: "japan-chicken-katsu-rice",
      name: "Chicken Katsu Rice",
      country: "Japan",
      ingredients: ["chicken", "rice", "wheat flour", "egg", "bread", "cabbage", "oil", "salt", "pepper"],
      time: 35,
      difficulty: "Hard",
      tags: ["professional", "crispy", "premium", "dinner"],
      steps: [
        "Flatten chicken slightly and season both sides with salt and pepper.",
        "Coat the chicken in wheat flour, dip it in egg, then press on fine bread crumbs.",
        "Fry in shallow oil until crisp and fully cooked.",
        "Rest the chicken for 3 minutes before slicing.",
        "Serve with rice and finely sliced cabbage."
      ]
    },
    {
      id: "japan-omelette-rice",
      name: "Japanese Omelette Rice",
      country: "Japan",
      ingredients: ["rice", "egg", "chicken", "onion", "carrot", "tomato", "butter", "salt", "pepper"],
      time: 24,
      difficulty: "Medium",
      tags: ["comfort", "student", "savory"],
      steps: [
        "Cook onion, carrot, and chicken in butter until the chicken is done.",
        "Add rice, tomato, salt, and pepper, then stir until the rice turns lightly saucy.",
        "Move the rice to a plate and shape it into a mound.",
        "Cook beaten eggs gently into a soft omelette.",
        "Lay the omelette over the rice and serve warm."
      ]
    },
    {
      id: "japan-ramen-egg-bowl",
      name: "Ramen Egg Bowl",
      country: "Japan",
      ingredients: ["noodles", "egg", "soy sauce", "garlic", "ginger", "mushrooms", "spring onion", "sesame oil"],
      time: 15,
      difficulty: "Easy",
      tags: ["lazy", "quick", "comfort", "student"],
      steps: [
        "Simmer garlic, ginger, mushrooms, and soy sauce in water for a quick broth.",
        "Add noodles and cook until tender.",
        "Crack in the egg and cover until the white sets.",
        "Stir in sesame oil for flavor.",
        "Serve with spring onion on top."
      ]
    },
    {
      id: "japan-sushi-rice-bowl",
      name: "Sushi Rice Bowl",
      country: "Japan",
      ingredients: ["rice", "cucumber", "carrot", "avocado", "tuna", "soy sauce", "rice vinegar", "sesame seeds", "nori"],
      time: 18,
      difficulty: "Medium",
      tags: ["healthy", "premium", "fresh"],
      steps: [
        "Season warm rice with rice vinegar and let it cool slightly.",
        "Slice cucumber, carrot, and avocado thinly.",
        "Flake tuna and season it with a little soy sauce.",
        "Arrange everything over the rice in neat sections.",
        "Top with sesame seeds and torn nori."
      ]
    },
    {
      id: "japan-curry-katsu-plate",
      name: "Japanese Curry Katsu Plate",
      country: "Japan",
      ingredients: ["chicken", "rice", "potatoes", "carrot", "onion", "curry powder", "wheat flour", "egg", "bread", "oil"],
      time: 50,
      difficulty: "Hard",
      tags: ["professional", "crispy", "comfort", "dinner"],
      steps: [
        "Cook onion, carrot, and potatoes until the onion softens.",
        "Add curry powder and water, then simmer until the vegetables are tender.",
        "Coat chicken with wheat flour, egg, and bread crumbs.",
        "Fry the chicken until crisp and cooked through.",
        "Serve sliced katsu with rice and spoon curry sauce beside it."
      ]
    },
    {
      id: "japan-okonomiyaki-pancake",
      name: "Okonomiyaki Cabbage Pancake",
      country: "Japan",
      ingredients: ["cabbage", "egg", "wheat flour", "spring onion", "soy sauce", "yogurt", "chicken", "oil", "salt"],
      time: 30,
      difficulty: "Hard",
      tags: ["professional", "savory", "comfort"],
      steps: [
        "Mix egg, wheat flour, salt, and a little water into a thick batter.",
        "Fold in shredded cabbage, spring onion, and small cooked chicken pieces.",
        "Spread the batter into a thick pancake in an oiled pan.",
        "Cook slowly until the bottom is firm, then flip carefully.",
        "Serve with soy sauce and a spoon of yogurt on top."
      ]
    },
    {
      id: "dubai-chicken-shawarma-plate",
      name: "Dubai Chicken Shawarma Plate",
      country: "Dubai",
      ingredients: ["chicken", "bread", "rice", "yogurt", "garlic", "lemon", "paprika", "cucumber", "lettuce", "oil"],
      time: 26,
      difficulty: "Medium",
      tags: ["premium", "savory", "dinner"],
      steps: [
        "Slice chicken thinly and season it with yogurt, garlic, lemon, paprika, salt, and oil.",
        "Cook chicken in a hot pan until browned at the edges.",
        "Warm bread and rice while the chicken rests.",
        "Mix yogurt with garlic and lemon for a quick sauce.",
        "Serve chicken with rice, bread, cucumber, lettuce, and sauce."
      ]
    },
    {
      id: "dubai-loaded-shawarma-fries",
      name: "Dubai Loaded Shawarma Fries",
      country: "Dubai",
      ingredients: ["potatoes", "chicken", "cheese", "yogurt", "garlic", "paprika", "lemon", "green chili", "oil"],
      time: 24,
      difficulty: "Medium",
      tags: ["quick", "premium", "comfort", "spicy"],
      steps: [
        "Cut potatoes into fries and pan-fry or bake them until golden.",
        "Cook thin chicken strips with garlic, paprika, lemon, and oil.",
        "Place hot fries on a plate and cover with cheese.",
        "Add the shawarma chicken on top.",
        "Drizzle with garlic yogurt sauce and green chili."
      ]
    },
    {
      id: "dubai-date-milk-smoothie",
      name: "Dubai Date Milk Smoothie",
      country: "Dubai",
      ingredients: ["dates", "milk", "banana", "cinnamon", "almonds", "honey"],
      time: 5,
      difficulty: "Easy",
      tags: ["lazy", "quick", "sweet", "breakfast"],
      steps: [
        "Remove pits from the dates if needed.",
        "Add dates, milk, banana, cinnamon, almonds, and honey to a blender.",
        "Blend until smooth and creamy.",
        "Taste and add more milk if it is too thick.",
        "Serve cold."
      ]
    },
    {
      id: "dubai-spicy-chicken-mandi-bowl",
      name: "Dubai Spicy Chicken Mandi Bowl",
      country: "Dubai",
      ingredients: ["chicken", "rice", "onion", "tomato", "garlic", "ginger", "cardamom", "cinnamon", "bay leaf", "saffron", "oil"],
      time: 45,
      difficulty: "Hard",
      tags: ["professional", "spicy", "premium", "dinner"],
      steps: [
        "Brown chicken in oil with salt until the skin or edges take color.",
        "Cook onion, garlic, ginger, tomato, cardamom, cinnamon, and bay leaf until fragrant.",
        "Add rice and enough water to cook it, then place chicken on top.",
        "Cover and simmer gently until the rice and chicken are cooked.",
        "Finish with saffron water and rest for 5 minutes before serving."
      ]
    },
    {
      id: "dubai-luqaimat-bites",
      name: "Dubai Luqaimat Bites",
      country: "Dubai",
      ingredients: ["wheat flour", "milk", "sugar", "cardamom", "saffron", "oil", "honey", "sesame seeds"],
      time: 35,
      difficulty: "Hard",
      tags: ["professional", "sweet", "crispy"],
      steps: [
        "Mix wheat flour, milk, sugar, cardamom, and saffron into a thick batter.",
        "Rest the batter until it becomes slightly airy.",
        "Heat oil and drop in small spoonfuls of batter.",
        "Fry until the bites are golden and crisp.",
        "Drizzle with honey and sprinkle sesame seeds before serving."
      ]
    },
    {
      id: "dubai-saffron-rice-pudding",
      name: "Dubai Saffron Rice Pudding",
      country: "Dubai",
      ingredients: ["rice", "milk", "sugar", "saffron", "cardamom", "pistachios", "rose water"],
      time: 18,
      difficulty: "Medium",
      tags: ["sweet", "creamy", "comfort"],
      steps: [
        "Simmer rice and milk together until the rice softens.",
        "Stir often so the milk does not stick to the bottom.",
        "Add sugar, saffron, cardamom, and rose water.",
        "Cook until creamy and thick.",
        "Serve warm or chilled with pistachios."
      ]
    },
    {
      id: "dubai-hummus-falafel-wrap",
      name: "Dubai Hummus Falafel Wrap",
      country: "Dubai",
      ingredients: ["chickpeas", "bread", "lettuce", "cucumber", "tomato", "yogurt", "garlic", "lemon", "cumin", "oil"],
      time: 20,
      difficulty: "Medium",
      tags: ["healthy", "savory", "student"],
      steps: [
        "Mash chickpeas with garlic, cumin, lemon, salt, and a little oil.",
        "Shape some of the mixture into small patties and pan-cook until golden.",
        "Spread yogurt garlic sauce over warm bread.",
        "Add lettuce, cucumber, tomato, and the chickpea patties.",
        "Roll tightly and toast lightly if you want a crisp outside."
      ]
    },
    {
      id: "saudi-chicken-kabsa",
      name: "Saudi Chicken Kabsa",
      country: "Saudi Arabia",
      ingredients: ["chicken", "rice", "onion", "tomato", "garlic", "ginger", "cardamom", "cinnamon", "bay leaf", "raisins", "oil"],
      time: 55,
      difficulty: "Hard",
      tags: ["professional", "premium", "savory", "dinner"],
      steps: [
        "Brown chicken in oil, then remove it from the pot.",
        "Cook onion, garlic, ginger, tomato, cardamom, cinnamon, and bay leaf until soft.",
        "Return chicken to the pot with water and simmer until nearly cooked.",
        "Add rice and raisins, then cover and cook on low heat.",
        "Rest the pot for 10 minutes before fluffing the rice and serving."
      ]
    },
    {
      id: "saudi-beef-kabsa",
      name: "Saudi Beef Kabsa",
      country: "Saudi Arabia",
      ingredients: ["beef", "rice", "onion", "tomato", "garlic", "ginger", "cardamom", "cinnamon", "bay leaf", "almonds", "oil"],
      time: 60,
      difficulty: "Hard",
      tags: ["professional", "premium", "dinner"],
      steps: [
        "Sear beef in oil until browned on all sides.",
        "Add onion, garlic, ginger, tomato, cardamom, cinnamon, and bay leaf.",
        "Add water and simmer until the beef becomes tender.",
        "Add rice and cook covered until the grains are fluffy.",
        "Serve with almonds scattered on top."
      ]
    },
    {
      id: "saudi-mutabbaq-egg",
      name: "Saudi Egg Mutabbaq",
      country: "Saudi Arabia",
      ingredients: ["wheat flour", "egg", "ground beef", "onion", "green chili", "spring onion", "oil", "salt", "pepper"],
      time: 30,
      difficulty: "Medium",
      tags: ["professional", "savory", "crispy"],
      steps: [
        "Make a soft dough with wheat flour, water, oil, and salt.",
        "Cook ground beef with onion, green chili, salt, and pepper.",
        "Mix the cooked filling with egg and spring onion.",
        "Roll the dough thin, add filling, and fold it into a square parcel.",
        "Pan-fry until both sides are crisp and the egg filling is set."
      ]
    },
    {
      id: "saudi-shakshuka-wrap",
      name: "Saudi Shakshuka Wrap",
      country: "Saudi Arabia",
      ingredients: ["egg", "bread", "tomato", "onion", "green chili", "garlic", "cumin", "oil", "salt"],
      time: 12,
      difficulty: "Easy",
      tags: ["lazy", "quick", "cheap", "spicy"],
      steps: [
        "Cook onion, garlic, and green chili in oil until soft.",
        "Add tomato, cumin, and salt, then cook until saucy.",
        "Add egg and stir gently until just set.",
        "Warm bread in a dry pan.",
        "Spoon shakshuka into the bread and roll it tightly."
      ]
    },
    {
      id: "saudi-tamees-cheese-toast",
      name: "Saudi Tamees Cheese Toast",
      country: "Saudi Arabia",
      ingredients: ["bread", "cheese", "butter", "honey", "sesame seeds", "black cumin"],
      time: 10,
      difficulty: "Easy",
      tags: ["lazy", "quick", "student", "sweet"],
      steps: [
        "Butter bread lightly on both sides.",
        "Add cheese inside or on top of the bread.",
        "Toast in a pan until the cheese melts.",
        "Drizzle with honey while hot.",
        "Sprinkle sesame seeds and black cumin before serving."
      ]
    },
    {
      id: "saudi-date-yogurt-bowl",
      name: "Saudi Date Yogurt Bowl",
      country: "Saudi Arabia",
      ingredients: ["yogurt", "dates", "banana", "honey", "almonds", "cinnamon"],
      time: 6,
      difficulty: "Easy",
      tags: ["lazy", "quick", "healthy", "sweet"],
      steps: [
        "Spoon yogurt into a bowl.",
        "Slice dates and banana into bite-size pieces.",
        "Add the fruit over the yogurt.",
        "Drizzle with honey.",
        "Finish with almonds and cinnamon."
      ]
    },
    {
      id: "saudi-mandi-chicken-rice",
      name: "Saudi Mandi Chicken Rice",
      country: "Saudi Arabia",
      ingredients: ["chicken", "rice", "onion", "garlic", "ginger", "cardamom", "cinnamon", "bay leaf", "saffron", "oil"],
      time: 65,
      difficulty: "Hard",
      tags: ["professional", "premium", "oven", "dinner"],
      steps: [
        "Season chicken with salt, garlic, ginger, cardamom, cinnamon, and oil.",
        "Bake or roast the chicken until deeply golden and cooked through.",
        "Cook onion, bay leaf, and rice in a pot with saffron water.",
        "Cover the rice and steam until fluffy.",
        "Serve roasted chicken over the fragrant rice."
      ]
    },
    {
      id: "saudi-saleeg-chicken-rice",
      name: "Saudi Saleeg Chicken Rice",
      country: "Saudi Arabia",
      ingredients: ["chicken", "rice", "milk", "butter", "cardamom", "bay leaf", "garlic", "salt", "pepper"],
      time: 45,
      difficulty: "Hard",
      tags: ["professional", "creamy", "comfort", "dinner"],
      steps: [
        "Simmer chicken with cardamom, bay leaf, garlic, salt, and pepper until cooked.",
        "Remove the chicken and keep the broth.",
        "Cook rice in the broth until very soft.",
        "Stir in milk and butter until the rice becomes creamy.",
        "Serve the chicken over the creamy rice."
      ]
    },
    {
      id: "pak-sindhi-chicken-biryani",
      name: "Sindhi Chicken Biryani",
      country: "Pakistan",
      ingredients: ["chicken", "rice", "potatoes", "yogurt", "tomato", "onion", "garlic", "ginger", "biryani masala", "mint", "oil"],
      time: 60,
      difficulty: "Hard",
      tags: ["traditional", "professional", "spicy", "premium"],
      steps: [
        "Fry onion in oil until golden and remove half for topping.",
        "Cook chicken with garlic, ginger, tomato, yogurt, potatoes, and biryani masala until the masala thickens.",
        "Boil rice until it is almost cooked.",
        "Layer rice, chicken masala, mint, and fried onion in a pot.",
        "Cover and steam on low heat until the rice is fluffy and the chicken is fully cooked."
      ]
    },
    {
      id: "india-hyderabadi-chicken-biryani",
      name: "Hyderabadi Chicken Biryani",
      country: "India",
      ingredients: ["chicken", "rice", "yogurt", "onion", "mint", "coriander", "garam masala", "saffron", "ginger", "garlic", "oil"],
      time: 65,
      difficulty: "Hard",
      tags: ["traditional", "professional", "premium", "spicy"],
      steps: [
        "Marinate chicken with yogurt, ginger, garlic, garam masala, salt, and oil.",
        "Fry onion until golden and keep it ready for layering.",
        "Boil rice until it is half cooked.",
        "Layer marinated chicken, rice, fried onion, mint, coriander, and saffron water in a heavy pot.",
        "Cook covered on low heat until the chicken is tender and the rice is fully steamed."
      ]
    },
    {
      id: "us-apple-pie-pancakes",
      name: "Apple Pie Pancakes",
      country: "United States",
      ingredients: ["wheat flour", "milk", "egg", "apple", "butter", "cinnamon", "sugar", "honey"],
      time: 20,
      difficulty: "Easy",
      tags: ["traditional", "breakfast", "sweet", "comfort"],
      steps: [
        "Whisk wheat flour, milk, egg, sugar, and cinnamon into a thick batter.",
        "Dice apple and cook it in butter until slightly soft.",
        "Fold half of the apple into the batter.",
        "Cook small pancakes in a buttered pan until both sides are golden.",
        "Top with the remaining apple and honey."
      ]
    },
    {
      id: "me-falafel-plate",
      name: "Falafel Plate",
      country: "Middle East",
      ingredients: ["chickpeas", "garlic", "onion", "coriander", "cumin", "wheat flour", "lettuce", "cucumber", "yogurt", "lemon", "oil"],
      time: 35,
      difficulty: "Medium",
      tags: ["traditional", "healthy", "crispy", "savory"],
      steps: [
        "Mash chickpeas with garlic, onion, coriander, cumin, salt, and wheat flour.",
        "Shape the mixture into small patties.",
        "Pan-fry the patties in oil until crisp on both sides.",
        "Mix yogurt with lemon and salt for a quick sauce.",
        "Serve falafel with lettuce, cucumber, and the yogurt sauce."
      ]
    },
    {
      id: "me-chicken-musakhan-bowl",
      name: "Chicken Musakhan Bowl",
      country: "Middle East",
      ingredients: ["chicken", "bread", "onion", "lemon", "sumac", "almonds", "oil", "salt", "pepper"],
      time: 38,
      difficulty: "Medium",
      tags: ["traditional", "premium", "savory", "dinner"],
      steps: [
        "Cook onion slowly in oil until soft and sweet.",
        "Season chicken with lemon, salt, pepper, and sumac.",
        "Cook chicken with the onions until tender.",
        "Toast bread until warm and slightly crisp.",
        "Serve chicken and onions over bread with almonds on top."
      ]
    },
    {
      id: "dubai-emirati-chicken-machboos",
      name: "Emirati Chicken Machboos",
      country: "Dubai",
      ingredients: ["chicken", "rice", "onion", "tomato", "garlic", "ginger", "cardamom", "cinnamon", "bay leaf", "lemon", "oil"],
      time: 55,
      difficulty: "Hard",
      tags: ["traditional", "professional", "premium", "dinner"],
      steps: [
        "Brown chicken in oil and set it aside.",
        "Cook onion, garlic, ginger, tomato, cardamom, cinnamon, and bay leaf until fragrant.",
        "Return chicken to the pot and simmer with water until nearly tender.",
        "Add rice and cook covered until the grains absorb the broth.",
        "Finish with lemon and rest before serving."
      ]
    },
    {
      id: "saudi-jareesh-chicken",
      name: "Saudi Jareesh Chicken",
      country: "Saudi Arabia",
      ingredients: ["chicken", "wheat flour", "rice", "milk", "onion", "butter", "cardamom", "cumin", "salt", "pepper"],
      time: 50,
      difficulty: "Hard",
      tags: ["traditional", "professional", "creamy", "comfort"],
      steps: [
        "Cook onion in butter until soft.",
        "Add chicken, cardamom, cumin, salt, and pepper, then cover with water.",
        "Simmer until the chicken is cooked and the broth tastes rich.",
        "Stir in rice, wheat flour, and milk to make a creamy porridge texture.",
        "Shred the chicken and fold it back into the jareesh before serving."
      ]
    },
    {
      id: "mex-chicken-enchilada-skillet",
      name: "Chicken Enchilada Skillet",
      country: "Mexico",
      ingredients: ["chicken", "tortilla", "tomato", "onion", "garlic", "cheese", "cumin", "paprika", "oil", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["traditional", "comfort", "spicy", "dinner"],
      steps: [
        "Cook onion and garlic in oil until soft.",
        "Add tomato, cumin, paprika, salt, and shredded chicken.",
        "Tear tortilla into pieces and fold them through the sauce.",
        "Sprinkle cheese on top and cover the pan.",
        "Cook until the cheese melts and the edges are saucy."
      ]
    },
    {
      id: "mex-chilaquiles-egg-plate",
      name: "Chilaquiles Egg Plate",
      country: "Mexico",
      ingredients: ["tortilla", "egg", "tomato", "onion", "garlic", "green chili", "cheese", "yogurt", "oil", "salt"],
      time: 18,
      difficulty: "Easy",
      tags: ["traditional", "quick", "spicy", "breakfast"],
      steps: [
        "Toast tortilla pieces in a pan until crisp.",
        "Cook tomato, onion, garlic, green chili, and salt into a quick sauce.",
        "Toss the tortilla pieces in the sauce just until coated.",
        "Fry an egg in a separate pan.",
        "Serve with cheese, yogurt, and the fried egg on top."
      ]
    },
    {
      id: "mex-street-corn-elote-bowl",
      name: "Street Corn Elote Bowl",
      country: "Mexico",
      ingredients: ["corn", "cheese", "yogurt", "lemon", "paprika", "garlic", "coriander", "salt"],
      time: 12,
      difficulty: "Easy",
      tags: ["traditional", "quick", "cheap", "tangy"],
      steps: [
        "Cook corn in a hot pan until lightly charred.",
        "Mix yogurt, lemon, garlic, paprika, and salt.",
        "Toss the hot corn with the creamy sauce.",
        "Add cheese and coriander.",
        "Serve warm with extra lemon if you like it tangier."
      ]
    },
    {
      id: "italy-lasagna-skillet",
      name: "Lasagna Skillet",
      country: "Italy",
      ingredients: ["pasta", "ground beef", "tomato", "onion", "garlic", "cheese", "milk", "oregano", "oil", "salt"],
      time: 35,
      difficulty: "Medium",
      tags: ["traditional", "comfort", "premium", "dinner"],
      steps: [
        "Cook onion and garlic in oil until soft.",
        "Add ground beef, salt, and oregano, then brown it well.",
        "Add tomato and broken pasta pieces with enough water to cook them.",
        "Simmer until the pasta is tender and the sauce is thick.",
        "Stir in milk and cheese until creamy."
      ]
    },
    {
      id: "italy-mushroom-risotto",
      name: "Mushroom Risotto",
      country: "Italy",
      ingredients: ["rice", "mushrooms", "onion", "garlic", "butter", "cheese", "milk", "parsley", "salt", "pepper"],
      time: 32,
      difficulty: "Medium",
      tags: ["traditional", "creamy", "comfort", "professional"],
      steps: [
        "Cook onion, garlic, and mushrooms in butter until the mushrooms soften.",
        "Add rice and stir for 1 minute.",
        "Add warm water a little at a time, stirring often.",
        "Keep cooking until the rice is creamy and tender.",
        "Finish with cheese, milk, parsley, salt, and pepper."
      ]
    },
    {
      id: "japan-chicken-yakisoba",
      name: "Chicken Yakisoba",
      country: "Japan",
      ingredients: ["chicken", "noodles", "cabbage", "carrot", "onion", "soy sauce", "honey", "ginger", "garlic", "oil"],
      time: 20,
      difficulty: "Easy",
      tags: ["traditional", "quick", "savory", "dinner"],
      steps: [
        "Cook noodles until just tender and drain them well.",
        "Stir-fry chicken in oil until cooked through.",
        "Add cabbage, carrot, onion, garlic, and ginger.",
        "Mix soy sauce and honey, then pour it into the pan.",
        "Toss in noodles until glossy and hot."
      ]
    },
    {
      id: "korea-japchae-noodle-bowl",
      name: "Korean Japchae Noodle Bowl",
      country: "Korea",
      ingredients: ["noodles", "beef", "spinach", "carrot", "onion", "mushrooms", "soy sauce", "sesame oil", "garlic", "sesame seeds"],
      time: 35,
      difficulty: "Medium",
      tags: ["traditional", "professional", "savory", "premium"],
      steps: [
        "Cook noodles until tender and rinse them lightly.",
        "Stir-fry beef with garlic and soy sauce.",
        "Cook spinach, carrot, onion, and mushrooms until tender but bright.",
        "Toss noodles with sesame oil and soy sauce.",
        "Combine everything and finish with sesame seeds."
      ]
    },
    {
      id: "china-hot-sour-soup",
      name: "Hot and Sour Soup",
      country: "China",
      ingredients: ["tofu", "egg", "mushrooms", "carrot", "soy sauce", "vinegar", "ginger", "garlic", "pepper", "spring onion"],
      time: 20,
      difficulty: "Medium",
      tags: ["traditional", "spicy", "tangy", "comfort"],
      steps: [
        "Simmer mushrooms, carrot, garlic, and ginger in water until tender.",
        "Add tofu, soy sauce, vinegar, and pepper.",
        "Pour beaten egg in a thin stream while stirring gently.",
        "Simmer until the soup thickens slightly.",
        "Top with spring onion before serving."
      ]
    },
    {
      id: "thailand-pad-thai-noodles",
      name: "Pad Thai Noodles",
      country: "Thailand",
      ingredients: ["noodles", "egg", "shrimp", "peanuts", "garlic", "soy sauce", "tamarind", "sugar", "lemon", "oil"],
      time: 25,
      difficulty: "Medium",
      tags: ["traditional", "premium", "tangy", "dinner"],
      steps: [
        "Soak or boil noodles until just tender.",
        "Scramble egg in a hot pan and move it aside.",
        "Cook shrimp with garlic until pink.",
        "Add noodles, soy sauce, tamarind, sugar, and lemon.",
        "Toss well and finish with peanuts."
      ]
    },
    {
      id: "thailand-basil-chicken-rice",
      name: "Thai Basil Chicken Rice",
      country: "Thailand",
      ingredients: ["chicken", "rice", "basil", "garlic", "green chili", "soy sauce", "egg", "oil", "salt"],
      time: 15,
      difficulty: "Easy",
      tags: ["traditional", "quick", "spicy", "dinner"],
      steps: [
        "Mince chicken into small pieces or slice it thinly.",
        "Cook garlic and green chili in hot oil.",
        "Add chicken and stir-fry until fully cooked.",
        "Season with soy sauce and fold in basil.",
        "Serve over rice with a fried egg."
      ]
    },
    {
      id: "thailand-tom-yum-chicken-soup",
      name: "Tom Yum Chicken Soup",
      country: "Thailand",
      ingredients: ["chicken", "mushrooms", "tomato", "ginger", "garlic", "green chili", "lemon", "coriander", "salt"],
      time: 22,
      difficulty: "Medium",
      tags: ["traditional", "spicy", "tangy", "comfort"],
      steps: [
        "Simmer ginger, garlic, green chili, and tomato in water.",
        "Add chicken and cook until tender.",
        "Add mushrooms and simmer until soft.",
        "Season with lemon and salt.",
        "Finish with coriander."
      ]
    },
    {
      id: "thailand-mango-sticky-rice",
      name: "Mango Sticky Rice",
      country: "Thailand",
      ingredients: ["rice", "mango", "coconut", "sugar", "salt", "sesame seeds"],
      time: 28,
      difficulty: "Medium",
      tags: ["traditional", "sweet", "comfort"],
      steps: [
        "Cook rice until soft and sticky.",
        "Warm coconut with sugar and a pinch of salt.",
        "Fold most of the coconut mixture into the hot rice.",
        "Slice mango neatly.",
        "Serve sticky rice with mango and sesame seeds."
      ]
    },
    {
      id: "greece-chicken-souvlaki-plate",
      name: "Chicken Souvlaki Plate",
      country: "Greece",
      ingredients: ["chicken", "bread", "yogurt", "cucumber", "lemon", "garlic", "oregano", "tomato", "oil", "salt"],
      time: 28,
      difficulty: "Medium",
      tags: ["traditional", "premium", "fresh", "dinner"],
      steps: [
        "Marinate chicken with lemon, garlic, oregano, oil, and salt.",
        "Cook chicken in a hot pan until browned and fully cooked.",
        "Mix yogurt with cucumber, garlic, and lemon.",
        "Warm bread and slice tomato.",
        "Serve chicken with bread, tomato, and yogurt sauce."
      ]
    },
    {
      id: "greece-moussaka-skillet",
      name: "Greek Moussaka Skillet",
      country: "Greece",
      ingredients: ["eggplant", "ground beef", "potatoes", "tomato", "onion", "garlic", "milk", "cheese", "cinnamon", "oil"],
      time: 45,
      difficulty: "Hard",
      tags: ["traditional", "professional", "comfort", "premium"],
      steps: [
        "Cook potato slices until tender and set them aside.",
        "Brown ground beef with onion, garlic, tomato, cinnamon, and salt.",
        "Pan-cook eggplant slices until soft.",
        "Layer potatoes, eggplant, beef sauce, milk, and cheese in a skillet.",
        "Cover and cook on low heat until creamy and hot."
      ]
    },
    {
      id: "greece-spinach-feta-pie",
      name: "Spinach Feta Pie",
      country: "Greece",
      ingredients: ["spinach", "feta", "egg", "wheat flour", "butter", "onion", "garlic", "parsley", "salt", "pepper"],
      time: 42,
      difficulty: "Hard",
      tags: ["traditional", "professional", "oven", "savory"],
      steps: [
        "Cook onion, garlic, and spinach until the spinach wilts and dries slightly.",
        "Mix spinach with feta, egg, parsley, salt, and pepper.",
        "Make a simple dough with wheat flour, butter, salt, and water.",
        "Roll the dough, fill it with spinach mixture, and fold it closed.",
        "Bake until the crust is golden and crisp."
      ]
    },
    {
      id: "greece-lemon-chicken-soup",
      name: "Greek Lemon Chicken Soup",
      country: "Greece",
      ingredients: ["chicken", "rice", "egg", "lemon", "carrot", "onion", "garlic", "parsley", "salt", "pepper"],
      time: 30,
      difficulty: "Medium",
      tags: ["traditional", "comfort", "fresh", "dinner"],
      steps: [
        "Simmer chicken with onion, garlic, carrot, salt, and pepper.",
        "Remove chicken and shred it.",
        "Add rice to the broth and cook until tender.",
        "Whisk egg with lemon and slowly stir in warm broth.",
        "Return everything to the pot and finish with parsley."
      ]
    },
    {
      id: "spain-chicken-paella",
      name: "Spanish Chicken Paella",
      country: "Spain",
      ingredients: ["chicken", "rice", "tomato", "onion", "garlic", "bell pepper", "peas", "saffron", "paprika", "oil"],
      time: 45,
      difficulty: "Hard",
      tags: ["traditional", "professional", "premium", "dinner"],
      steps: [
        "Brown chicken in oil and remove it from the pan.",
        "Cook onion, garlic, bell pepper, tomato, paprika, and saffron until fragrant.",
        "Add rice and stir until coated in the masala.",
        "Return chicken with water and peas.",
        "Cook uncovered until the rice is tender and the bottom is lightly crisp."
      ]
    },
    {
      id: "spain-patatas-bravas",
      name: "Patatas Bravas",
      country: "Spain",
      ingredients: ["potatoes", "tomato", "garlic", "paprika", "yogurt", "lemon", "oil", "salt", "pepper"],
      time: 25,
      difficulty: "Easy",
      tags: ["traditional", "crispy", "spicy", "cheap"],
      steps: [
        "Dice potatoes and cook them in oil until golden and crisp.",
        "Cook tomato, garlic, paprika, salt, and pepper into a thick sauce.",
        "Mix yogurt with lemon and a pinch of salt.",
        "Spoon the tomato sauce over potatoes.",
        "Drizzle with yogurt sauce before serving."
      ]
    },
    {
      id: "spain-gazpacho",
      name: "Spanish Gazpacho",
      country: "Spain",
      ingredients: ["tomato", "cucumber", "bell pepper", "garlic", "bread", "vinegar", "oil", "salt", "pepper"],
      time: 10,
      difficulty: "Easy",
      tags: ["traditional", "quick", "fresh", "healthy"],
      steps: [
        "Chop tomato, cucumber, bell pepper, garlic, and bread.",
        "Blend everything with vinegar, oil, salt, and pepper.",
        "Add a little cold water if the soup is too thick.",
        "Chill briefly if you have time.",
        "Serve cold with extra cucumber on top."
      ]
    },
    {
      id: "spain-churros-chocolate-dip",
      name: "Churros Chocolate Dip",
      country: "Spain",
      ingredients: ["wheat flour", "butter", "sugar", "cinnamon", "chocolate", "milk", "oil", "salt"],
      time: 35,
      difficulty: "Hard",
      tags: ["traditional", "sweet", "crispy", "professional"],
      steps: [
        "Heat water, butter, sugar, and salt until the butter melts.",
        "Stir in wheat flour until a thick dough forms.",
        "Pipe or spoon small strips of dough into hot oil.",
        "Fry until golden and toss with cinnamon sugar.",
        "Melt chocolate with milk for dipping."
      ]
    },
    {
      id: "france-ratatouille",
      name: "French Ratatouille",
      country: "France",
      ingredients: ["eggplant", "zucchini", "tomato", "bell pepper", "onion", "garlic", "basil", "thyme", "oil", "salt"],
      time: 35,
      difficulty: "Medium",
      tags: ["traditional", "healthy", "comfort", "savory"],
      steps: [
        "Dice eggplant, zucchini, bell pepper, onion, and tomato.",
        "Cook onion and garlic in oil until soft.",
        "Add eggplant and cook until it starts to soften.",
        "Add the remaining vegetables, basil, thyme, and salt.",
        "Simmer until everything is tender and saucy."
      ]
    },
    {
      id: "france-french-onion-soup",
      name: "French Onion Soup",
      country: "France",
      ingredients: ["onion", "bread", "cheese", "butter", "garlic", "thyme", "salt", "pepper"],
      time: 38,
      difficulty: "Medium",
      tags: ["traditional", "comfort", "savory"],
      steps: [
        "Cook sliced onions slowly in butter until deeply golden.",
        "Add garlic, thyme, salt, pepper, and water.",
        "Simmer until the broth tastes sweet and rich.",
        "Toast bread and place it over the soup.",
        "Add cheese and cover until melted."
      ]
    },
    {
      id: "france-mushroom-quiche",
      name: "Mushroom Quiche",
      country: "France",
      ingredients: ["egg", "mushrooms", "milk", "cheese", "wheat flour", "butter", "onion", "thyme", "salt", "pepper"],
      time: 45,
      difficulty: "Hard",
      tags: ["traditional", "professional", "oven", "creamy"],
      steps: [
        "Make a simple crust with wheat flour, butter, salt, and water.",
        "Cook mushrooms and onion until their moisture dries.",
        "Whisk egg, milk, cheese, thyme, salt, and pepper.",
        "Fill the crust with mushrooms and egg mixture.",
        "Bake until the center is set and the crust is golden."
      ]
    },
    {
      id: "france-coq-au-vin-style",
      name: "Coq au Vin Style Chicken",
      country: "France",
      ingredients: ["chicken", "mushrooms", "onion", "carrot", "garlic", "butter", "thyme", "tomato", "salt", "pepper"],
      time: 50,
      difficulty: "Hard",
      tags: ["traditional", "professional", "premium", "dinner"],
      steps: [
        "Brown chicken in butter and remove it from the pot.",
        "Cook onion, carrot, mushrooms, and garlic until lightly browned.",
        "Add tomato, thyme, salt, pepper, and water.",
        "Return chicken and simmer gently until tender.",
        "Reduce the sauce until glossy before serving."
      ]
    },
    {
      id: "turkey-menemen",
      name: "Turkish Menemen",
      country: "Turkey",
      ingredients: ["egg", "tomato", "onion", "green chili", "butter", "paprika", "salt", "pepper", "bread"],
      time: 15,
      difficulty: "Easy",
      tags: ["traditional", "quick", "spicy", "breakfast"],
      steps: [
        "Cook onion and green chili in butter until soft.",
        "Add tomato, paprika, salt, and pepper.",
        "Simmer until the tomato becomes saucy.",
        "Add eggs and stir gently until just set.",
        "Serve with warm bread."
      ]
    },
    {
      id: "turkey-lahmacun-flatbread",
      name: "Lahmacun Flatbread",
      country: "Turkey",
      ingredients: ["ground beef", "bread", "tomato", "onion", "garlic", "parsley", "paprika", "lemon", "oil", "salt"],
      time: 28,
      difficulty: "Medium",
      tags: ["traditional", "spicy", "savory", "dinner"],
      steps: [
        "Mix ground beef with tomato, onion, garlic, parsley, paprika, oil, and salt.",
        "Spread the mixture thinly over bread or flatbread.",
        "Cook in a hot covered pan until the topping is cooked.",
        "Squeeze lemon over the top.",
        "Roll or slice before serving."
      ]
    },
    {
      id: "turkey-doner-rice-bowl",
      name: "Turkish Doner Rice Bowl",
      country: "Turkey",
      ingredients: ["beef", "rice", "yogurt", "garlic", "lemon", "paprika", "cucumber", "tomato", "oil", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["traditional", "premium", "savory", "dinner"],
      steps: [
        "Slice beef thinly and season with garlic, lemon, paprika, oil, and salt.",
        "Cook beef in a hot pan until browned at the edges.",
        "Mix yogurt with garlic and lemon.",
        "Serve beef over rice with cucumber and tomato.",
        "Spoon yogurt sauce over the bowl."
      ]
    },
    {
      id: "morocco-chicken-tagine",
      name: "Moroccan Chicken Tagine",
      country: "Morocco",
      ingredients: ["chicken", "onion", "carrot", "potatoes", "garlic", "ginger", "cumin", "cinnamon", "lemon", "oil"],
      time: 45,
      difficulty: "Hard",
      tags: ["traditional", "professional", "comfort", "dinner"],
      steps: [
        "Brown chicken in oil and remove it from the pot.",
        "Cook onion, garlic, ginger, cumin, and cinnamon until fragrant.",
        "Add carrot, potatoes, chicken, lemon, salt, and water.",
        "Cover and simmer until the chicken is tender.",
        "Reduce the sauce until it coats the vegetables."
      ]
    },
    {
      id: "morocco-harira-soup",
      name: "Moroccan Harira Soup",
      country: "Morocco",
      ingredients: ["lentils", "chickpeas", "tomato", "onion", "garlic", "ginger", "cumin", "cinnamon", "coriander", "lemon"],
      time: 38,
      difficulty: "Medium",
      tags: ["traditional", "healthy", "comfort", "savory"],
      steps: [
        "Cook onion, garlic, ginger, cumin, and cinnamon until fragrant.",
        "Add tomato, lentils, chickpeas, salt, and water.",
        "Simmer until the lentils are soft.",
        "Mash a small portion to thicken the soup.",
        "Finish with coriander and lemon."
      ]
    },
    {
      id: "morocco-kefta-tomato-eggs",
      name: "Kefta Tomato Eggs",
      country: "Morocco",
      ingredients: ["ground beef", "egg", "tomato", "onion", "garlic", "cumin", "paprika", "coriander", "oil", "salt"],
      time: 30,
      difficulty: "Medium",
      tags: ["traditional", "spicy", "comfort", "dinner"],
      steps: [
        "Mix ground beef with cumin, paprika, coriander, and salt.",
        "Shape into small meatballs.",
        "Cook onion, garlic, and tomato into a thick sauce.",
        "Add meatballs and simmer until cooked through.",
        "Crack in eggs and cover until just set."
      ]
    },
    {
      id: "morocco-vegetable-couscous",
      name: "Vegetable Couscous",
      country: "Morocco",
      ingredients: ["couscous", "carrot", "zucchini", "chickpeas", "onion", "garlic", "cumin", "cinnamon", "raisins", "oil"],
      time: 28,
      difficulty: "Medium",
      tags: ["traditional", "healthy", "sweet", "savory"],
      steps: [
        "Cook onion and garlic in oil until soft.",
        "Add carrot, zucchini, chickpeas, cumin, cinnamon, raisins, and salt.",
        "Simmer with a splash of water until the vegetables are tender.",
        "Prepare couscous with hot water and fluff it.",
        "Spoon vegetables over the couscous."
      ]
    },
    {
      id: "brazil-feijoada-rice-bowl",
      name: "Feijoada Rice Bowl",
      country: "Brazil",
      ingredients: ["beans", "beef", "rice", "onion", "garlic", "bay leaf", "orange", "oil", "salt", "pepper"],
      time: 45,
      difficulty: "Hard",
      tags: ["traditional", "professional", "comfort", "dinner"],
      steps: [
        "Cook onion and garlic in oil until golden.",
        "Add beef and brown it well.",
        "Add beans, bay leaf, salt, pepper, and water.",
        "Simmer until the beans are soft and the sauce is thick.",
        "Serve over rice with orange slices."
      ]
    },
    {
      id: "brazil-cheese-bread-bites",
      name: "Brazilian Cheese Bread Bites",
      country: "Brazil",
      ingredients: ["cheese", "egg", "milk", "oil", "wheat flour", "salt"],
      time: 25,
      difficulty: "Medium",
      tags: ["traditional", "crispy", "comfort", "oven"],
      steps: [
        "Warm milk and oil with a pinch of salt.",
        "Stir in wheat flour until a soft dough forms.",
        "Beat in egg and cheese until sticky.",
        "Scoop small portions onto a baking tray.",
        "Bake until puffed and lightly golden."
      ]
    },
    {
      id: "brazil-brigadeiro-bites",
      name: "Brigadeiro Cocoa Bites",
      country: "Brazil",
      ingredients: ["condensed milk", "cocoa powder", "butter", "chocolate", "sugar"],
      time: 22,
      difficulty: "Medium",
      tags: ["traditional", "sweet", "comfort"],
      steps: [
        "Cook condensed milk, cocoa powder, and butter over low heat.",
        "Stir constantly until the mixture pulls away from the pan.",
        "Cool until safe to handle.",
        "Roll into small balls.",
        "Coat with chocolate or sugar."
      ]
    },
    {
      id: "brazil-chicken-moqueca",
      name: "Brazilian Chicken Moqueca",
      country: "Brazil",
      ingredients: ["chicken", "coconut", "tomato", "onion", "bell pepper", "garlic", "lemon", "coriander", "oil", "salt"],
      time: 35,
      difficulty: "Medium",
      tags: ["traditional", "creamy", "fresh", "dinner"],
      steps: [
        "Season chicken with lemon, garlic, and salt.",
        "Cook onion and bell pepper in oil until soft.",
        "Add tomato and simmer until saucy.",
        "Add chicken and coconut, then cover and cook until tender.",
        "Finish with coriander."
      ]
    },
    {
      id: "indonesia-nasi-goreng",
      name: "Nasi Goreng",
      country: "Indonesia",
      ingredients: ["rice", "egg", "chicken", "garlic", "onion", "green chili", "soy sauce", "carrot", "oil", "salt"],
      time: 18,
      difficulty: "Easy",
      tags: ["traditional", "quick", "spicy", "leftover"],
      steps: [
        "Use cold cooked rice if possible.",
        "Cook garlic, onion, and green chili in oil.",
        "Add chicken and cook until done.",
        "Add rice, carrot, soy sauce, and salt.",
        "Serve with a fried egg on top."
      ]
    },
    {
      id: "indonesia-chicken-satay-rice",
      name: "Chicken Satay Rice",
      country: "Indonesia",
      ingredients: ["chicken", "rice", "peanut butter", "soy sauce", "garlic", "ginger", "lemon", "cucumber", "oil", "salt"],
      time: 28,
      difficulty: "Medium",
      tags: ["traditional", "premium", "savory", "dinner"],
      steps: [
        "Slice chicken and season it with garlic, ginger, soy sauce, lemon, and oil.",
        "Cook chicken in a hot pan until browned.",
        "Mix peanut butter with soy sauce, lemon, and warm water.",
        "Serve chicken over rice.",
        "Add peanut sauce and cucumber on the side."
      ]
    },
    {
      id: "indonesia-beef-rendang-bowl",
      name: "Beef Rendang Bowl",
      country: "Indonesia",
      ingredients: ["beef", "rice", "coconut", "garlic", "ginger", "green chili", "cumin", "cinnamon", "lemon", "oil"],
      time: 65,
      difficulty: "Hard",
      tags: ["traditional", "professional", "spicy", "premium"],
      steps: [
        "Brown beef in oil until the edges take color.",
        "Blend or finely chop garlic, ginger, green chili, cumin, cinnamon, and lemon.",
        "Cook the spice mixture until fragrant.",
        "Add beef, coconut, salt, and water, then simmer slowly.",
        "Cook until the beef is tender and the sauce becomes thick."
      ]
    },
    {
      id: "indonesia-gado-gado-salad",
      name: "Gado Gado Salad",
      country: "Indonesia",
      ingredients: ["potatoes", "egg", "cabbage", "cucumber", "carrot", "tofu", "peanut butter", "soy sauce", "lemon", "garlic"],
      time: 25,
      difficulty: "Medium",
      tags: ["traditional", "healthy", "savory"],
      steps: [
        "Boil potatoes, egg, carrot, and cabbage until tender.",
        "Crisp tofu in a lightly oiled pan.",
        "Mix peanut butter, soy sauce, lemon, garlic, and warm water into a sauce.",
        "Arrange vegetables, tofu, and egg in a bowl.",
        "Spoon peanut sauce over the top."
      ]
    },
    {
      id: "indonesia-soto-ayam",
      name: "Soto Ayam Soup",
      country: "Indonesia",
      ingredients: ["chicken", "noodles", "egg", "garlic", "ginger", "turmeric", "cabbage", "lemon", "coriander", "salt"],
      time: 35,
      difficulty: "Medium",
      tags: ["traditional", "comfort", "spicy", "dinner"],
      steps: [
        "Simmer chicken with garlic, ginger, turmeric, salt, and water.",
        "Remove chicken and shred it.",
        "Cook noodles separately until tender.",
        "Add cabbage to the broth for 2 minutes.",
        "Serve broth with noodles, chicken, egg, lemon, and coriander."
      ]
    },
    {
      id: "vietnam-chicken-pho-bowl",
      name: "Chicken Pho Bowl",
      country: "Vietnam",
      ingredients: ["chicken", "noodles", "onion", "ginger", "cinnamon", "star anise", "lemon", "coriander", "green chili", "salt"],
      time: 45,
      difficulty: "Hard",
      tags: ["traditional", "professional", "comfort", "fresh"],
      steps: [
        "Toast onion, ginger, cinnamon, and star anise in a dry pot until fragrant.",
        "Add chicken, salt, and water, then simmer until the chicken is cooked.",
        "Remove chicken and shred it.",
        "Cook noodles separately.",
        "Serve noodles with broth, chicken, lemon, coriander, and green chili."
      ]
    },
    {
      id: "vietnam-banh-mi-chicken-toast",
      name: "Banh Mi Chicken Toast",
      country: "Vietnam",
      ingredients: ["chicken", "bread", "carrot", "cucumber", "onion", "vinegar", "sugar", "garlic", "lemon", "coriander"],
      time: 22,
      difficulty: "Easy",
      tags: ["traditional", "quick", "fresh", "dinner"],
      steps: [
        "Cook chicken with garlic, lemon, and salt until fully cooked.",
        "Toss carrot and onion with vinegar and sugar for a quick pickle.",
        "Toast bread until crisp.",
        "Layer chicken, pickled carrot, onion, cucumber, and coriander.",
        "Press the toast closed and serve warm."
      ]
    },
    {
      id: "vietnam-fresh-roll-bowl",
      name: "Fresh Spring Roll Bowl",
      country: "Vietnam",
      ingredients: ["shrimp", "noodles", "lettuce", "cucumber", "carrot", "mint", "peanut butter", "soy sauce", "lemon", "garlic"],
      time: 18,
      difficulty: "Easy",
      tags: ["traditional", "quick", "fresh", "healthy"],
      steps: [
        "Cook noodles and rinse them under cool water.",
        "Cook shrimp until pink.",
        "Slice lettuce, cucumber, carrot, and mint.",
        "Mix peanut butter, soy sauce, lemon, garlic, and warm water.",
        "Arrange everything in a bowl and drizzle with sauce."
      ]
    },
    {
      id: "vietnam-lemongrass-chicken-rice",
      name: "Lemongrass Chicken Rice",
      country: "Vietnam",
      ingredients: ["chicken", "rice", "garlic", "ginger", "lemon", "soy sauce", "honey", "cucumber", "oil", "salt"],
      time: 24,
      difficulty: "Medium",
      tags: ["traditional", "quick", "savory", "dinner"],
      steps: [
        "Marinate chicken with garlic, ginger, lemon, soy sauce, honey, oil, and salt.",
        "Cook chicken in a hot pan until browned and cooked through.",
        "Let the chicken rest for 2 minutes.",
        "Slice cucumber thinly.",
        "Serve chicken over rice with cucumber."
      ]
    },
    {
      id: "global-classic-pancakes",
      name: "Classic Pancakes",
      country: "Global",
      ingredients: ["wheat flour", "milk", "egg", "butter", "sugar", "honey", "salt"],
      time: 15,
      difficulty: "Easy",
      tags: ["traditional", "quick", "breakfast", "sweet"],
      steps: [
        "Whisk wheat flour, milk, egg, sugar, and salt into a smooth batter.",
        "Melt butter in a pan.",
        "Pour small rounds of batter into the pan.",
        "Flip when bubbles appear on top.",
        "Serve with honey."
      ]
    },
    {
      id: "global-tomato-lentil-soup",
      name: "Tomato Lentil Soup",
      country: "Global",
      ingredients: ["lentils", "tomato", "onion", "garlic", "carrot", "cumin", "lemon", "oil", "salt", "pepper"],
      time: 28,
      difficulty: "Easy",
      tags: ["traditional", "healthy", "comfort", "cheap"],
      steps: [
        "Cook onion, garlic, carrot, and cumin in oil.",
        "Add tomato, lentils, salt, pepper, and water.",
        "Simmer until the lentils are soft.",
        "Mash lightly for a thicker texture.",
        "Finish with lemon."
      ]
    }
  ]
};

window.BITE_FATE_DATA = BITE_FATE_DATA;
