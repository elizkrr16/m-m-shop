import axios from "axios";

// Локальные данные для товаров
const localProducts = [
  {
    id: 1,
    title: "Модная футболка",
    price: 29.99,
    category: "Одежда",
    description: "Стильная хлопковая футболка для повседневной носки",
    image: "/images/products/t-shirt.jpg",
    rating: { rate: 4.5, count: 120 }
  },
  {
    id: 2,
    title: "Джинсы классические",
    price: 79.99,
    category: "Одежда",
    description: "Качественные джинсы из денима",
    image: "/images/products/jeans.jpg",
    rating: { rate: 4.2, count: 89 }
  },
  {
    id: 3,
    title: "Кожаная куртка",
    price: 199.99,
    category: "Одежда",
    description: "Стильная кожаная куртка для прохладной погоды",
    image: "/images/products/jacket.jpg",
    rating: { rate: 4.8, count: 45 }
  },
  {
    id: 4,
    title: "Спортивные кроссовки",
    price: 89.99,
    category: "Обувь",
    description: "Удобные кроссовки для занятий спортом",
    image: "/images/products/sneakers.jpg",
    rating: { rate: 4.3, count: 210 }
  },
  {
    id: 5,
    title: "Элегантные туфли",
    price: 129.99,
    category: "Обувь",
    description: "Туфли для официальных мероприятий",
    image: "/images/products/shoes.jpg",
    rating: { rate: 4.7, count: 67 }
  },
  {
    id: 6,
    title: "Часы наручные",
    price: 249.99,
    category: "Аксессуары",
    description: "Классические наручные часы",
    image: "/images/products/watch.jpg",
    rating: { rate: 4.9, count: 34 }
  },
  {
    id: 7,
    title: "Сумка кожаная",
    price: 159.99,
    category: "Аксессуары",
    description: "Стильная кожаная сумка",
    image: "/images/products/bag.jpg",
    rating: { rate: 4.4, count: 78 }
  },
  {
    id: 8,
    title: "Солнечные очки",
    price: 49.99,
    category: "Аксессуары",
    description: "Защитные очки от солнца",
    image: "/images/products/glasses.jpg",
    rating: { rate: 4.6, count: 156 }
  },
  {
    id: 9,
    title: "Шарф шерстяной",
    price: 39.99,
    category: "Аксессуары",
    description: "Теплый шерстяной шарф",
    image: "/images/products/scarf.jpg",
    rating: { rate: 4.1, count: 92 }
  },
  {
    id: 10,
    title: "Ремень кожаный",
    price: 34.99,
    category: "Аксессуары",
    description: "Классический кожаный ремень",
    image: "/images/products/belt.jpg",
    rating: { rate: 4.3, count: 65 }
  }
];

// Локальные мок-данные для новостей
const localPosts = [
  {
    id: 1,
    userId: 1,
    title: "Новая коллекция весна-лето 2024",
    body: "Мы рады представить нашу новую коллекцию одежды для весенне-летнего сезона. В коллекции представлены свежие тренды и цветовые решения.",
    date: "2024-03-15",
    author: "Модный дом",
    image: "/images/news/fashion-show.jpg"
  },
  {
    id: 2,
    userId: 2,
    title: "Скидки до 50% на зимнюю коллекцию",
    body: "Успейте приобрести зимнюю одежду со скидкой до 50%. Акция действует до конца месяца.",
    date: "2024-03-10",
    author: "Отдел продаж",
    image: "/images/news/sale.jpg"
  },
  {
    id: 3,
    userId: 3,
    title: "Советы по уходу за одеждой",
    body: "Как правильно ухаживать за разными типами тканей, чтобы ваша одежда служила дольше.",
    date: "2024-03-05",
    author: "Стилист Анна",
    image: "/images/news/care.jpg"
  },
  {
    id: 4,
    userId: 4,
    title: "Тенденции в мужской моде",
    body: "Какие тренды будут актуальны для мужчин в этом сезоне - от классики до уличного стиля.",
    date: "2024-03-01",
    author: "Модный обозреватель",
    image: "/images/news/mens-fashion.jpg"
  },
  {
    id: 5,
    userId: 5,
    title: "Экологичная мода",
    body: "Как наш бренд переходит на устойчивые материалы и уменьшает экологический след.",
    date: "2024-02-25",
    author: "Эко-отдел",
    image: "/images/news/eco-fashion.jpg"
  },
  {
    id: 6,
    userId: 6,
    title: "Открытие нового магазина",
    body: "Рады сообщить об открытии нашего нового бутика в центре города. Ждем вас на открытии!",
    date: "2024-02-20",
    author: "PR отдел",
    image: "/images/news/new-store.jpg"
  }
];

// Локальные категории
const localCategories = ["Одежда", "Обувь", "Аксессуары", "Электроника", "Красота"];

// Симуляция задержки сети
const simulateNetworkDelay = () => new Promise(resolve => 
  setTimeout(resolve, Math.random() * 300 + 200)
);

// ТОВАРЫ - локальные данные
export const getProducts = async (limit = 8) => {
  await simulateNetworkDelay();
  try {
    const products = localProducts.slice(0, limit).map(product => {
      const imageId = product.id;
      return {
        ...product,
        image: product.image.startsWith('/') 
          ? product.image 
          : `https://picsum.photos/seed/fashion${imageId}/400/500`
      };
    });
    return products;
  } catch (error) {
    console.warn("Using local products data");
    return localProducts.slice(0, limit);
  }
};

export const getProductById = async (id) => {
  await simulateNetworkDelay();
  try {
    const product = localProducts.find(p => p.id === parseInt(id));
    if (!product) {
      throw new Error("Product not found");
    }
    return {
      ...product,
      image: product.image.startsWith('/') 
        ? product.image 
        : `https://picsum.photos/seed/product${id}/600/700`
    };
  } catch (error) {
    console.warn("Using local product data for ID:", id);
    const defaultProduct = localProducts[0];
    return {
      ...defaultProduct,
      id: parseInt(id),
      title: `Товар #${id}`,
      image: `https://picsum.photos/seed/item${id}/600/700`
    };
  }
};

export const getProductsByCategory = async (category) => {
  await simulateNetworkDelay();
  try {
    const filtered = localProducts.filter(p => 
      p.category.toLowerCase().includes(category.toLowerCase())
    );
    return filtered.map(product => ({
      ...product,
      image: product.image.startsWith('/') 
        ? product.image 
        : `https://picsum.photos/seed/${category}${product.id}/400/500`
    }));
  } catch (error) {
    console.warn("Filtering local products by category:", category);
    return localProducts.filter(p => 
      p.category.toLowerCase().includes(category.toLowerCase())
    );
  }
};

export const getCategories = async () => {
  await simulateNetworkDelay();
  try {
    // Извлекаем уникальные категории из товаров
    const categories = [...new Set(localProducts.map(p => p.category))];
    return categories.length > 0 ? categories : localCategories;
  } catch (error) {
    console.warn("Using local categories");
    return localCategories;
  }
};

// НОВОСТИ/ПОСТЫ - локальные данные
export const getPosts = async (limit = 6) => {
  await simulateNetworkDelay();
  try {
    return localPosts.slice(0, limit).map(post => ({
      ...post,
      image: post.image.startsWith('/') 
        ? post.image 
        : `https://picsum.photos/seed/news${post.id}/600/300`
    }));
  } catch (error) {
    console.warn("Using local posts data");
    return localPosts.slice(0, limit);
  }
};

export const getPostById = async (id) => {
  await simulateNetworkDelay();
  try {
    const post = localPosts.find(p => p.id === parseInt(id));
    if (!post) {
      throw new Error("Post not found");
    }
    return {
      ...post,
      image: post.image.startsWith('/') 
        ? post.image 
        : `https://picsum.photos/seed/post${id}/800/400`
    };
  } catch (error) {
    console.warn("Using local post data for ID:", id);
    const defaultPost = localPosts[0];
    return {
      ...defaultPost,
      id: parseInt(id),
      title: `Новость #${id}`,
      body: "Подробности скоро будут доступны...",
      image: `https://picsum.photos/seed/news${id}/800/400`
    };
  }
};

export const createPost = async (postData) => {
  await simulateNetworkDelay();
  try {
    const newId = localPosts.length > 0 
      ? Math.max(...localPosts.map(p => p.id)) + 1 
      : 1;
    
    const newPost = {
      id: newId,
      userId: 1,
      title: postData.title,
      body: postData.body || postData.content || "Содержание новости",
      date: new Date().toISOString().split('T')[0],
      author: "Вы",
      image: `https://picsum.photos/seed/new${newId}/600/300`
    };
    
  
    return newPost;
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};

export const updatePost = async (id, postData) => {
  await simulateNetworkDelay();
  try {
    const postIndex = localPosts.findIndex(p => p.id === parseInt(id));
    if (postIndex === -1) {
      throw new Error("Post not found");
    }
    
    const updatedPost = {
      ...localPosts[postIndex],
      title: postData.title || localPosts[postIndex].title,
      body: postData.body || postData.content || localPosts[postIndex].body,
      date: new Date().toISOString().split('T')[0],
      author: "Вы (обновлено)"
    };
    
    return updatedPost;
  } catch (error) {
    console.error("Error updating post:", error);
    throw error;
  }
};

export const deletePost = async (id) => {
  await simulateNetworkDelay();
  try {
    
    return { 
      success: true, 
      message: "Пост успешно удален",
      id: parseInt(id)
    };
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
};

// Дополнительные методы
export const getAllProducts = async () => {
  await simulateNetworkDelay();
  return localProducts.map(product => ({
    ...product,
    image: product.image.startsWith('/') 
      ? product.image 
      : `https://picsum.photos/seed/all${product.id}/400/500`
  }));
};

export const getLimitedProducts = async (limit = 5) => {
  await simulateNetworkDelay();
  return getProducts(limit);
};

// Поиск товаров
export const searchProducts = async (query) => {
  await simulateNetworkDelay();
  const searchTerm = query.toLowerCase();
  return localProducts.filter(product =>
    product.title.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  );
};

// Получение рекомендуемых товаров
export const getRecommendedProducts = async () => {
  await simulateNetworkDelay();
  // Возвращаем 4 случайных товара
  const shuffled = [...localProducts].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 4).map(product => ({
    ...product,
    image: product.image.startsWith('/') 
      ? product.image 
      : `https://picsum.photos/seed/rec${product.id}/300/400`
  }));
};