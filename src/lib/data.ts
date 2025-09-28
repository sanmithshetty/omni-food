export type ImagePlaceholder = {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
  };
  
  export const PlaceHolderImages: ImagePlaceholder[] = [
    {
      "id": "omnifood-logo",
      "description": "Omnifood logo",
      "imageUrl": "https://picsum.photos/seed/omnifood-logo/180/22",
      "imageHint": "company logo"
    },
    {
      "id": "hero",
      "description": "Woman enjoying food, meals in storage container, and food bowls on a table",
      "imageUrl": "https://picsum.photos/seed/hero-image/1000/1000",
      "imageHint": "woman eating"
    },
    {
      "id": "customer-1",
      "description": "Photo of customer Dave Bryson",
      "imageUrl": "https://picsum.photos/seed/customer-1/64/64",
      "imageHint": "customer photo"
    },
    {
      "id": "customer-2",
      "description": "Photo of customer Ben Hadley",
      "imageUrl": "https://picsum.photos/seed/customer-2/64/64",
      "imageHint": "customer photo"
    },
    {
      "id": "customer-3",
      "description": "Photo of customer Steve Miller",
      "imageUrl": "https://picsum.photos/seed/customer-3/64/64",
      "imageHint": "customer photo"
    },
    {
      "id": "customer-4",
      "description": "Photo of customer Hannah Smith",
      "imageUrl": "https://picsum.photos/seed/customer-4/64/64",
      "imageHint": "customer photo"
    },
    {
      "id": "customer-5",
      "description": "Customer photo",
      "imageUrl": "https://picsum.photos/seed/customer-5/48/48",
      "imageHint": "person portrait"
    },
    {
      "id": "customer-6",
      "description": "Customer photo",
      "imageUrl": "https://picsum.photos/seed/customer-6/48/48",
      "imageHint": "person portrait"
    },
    {
      "id": "app-screen-1",
      "description": "Omnifood app interface for choosing meals",
      "imageUrl": "https://picsum.photos/seed/app-screen-1/340/680",
      "imageHint": "app interface"
    },
    {
      "id": "app-screen-2",
      "description": "Omnifood app interface showing meal plan",
      "imageUrl": "https://picsum.photos/seed/app-screen-2/340/680",
      "imageHint": "app interface"
    },
    {
      "id": "meal-1",
      "description": "Japanese Gyozas",
      "imageUrl": "https://picsum.photos/seed/meal-1/600/400",
      "imageHint": "Japanese gyozas"
    },
    {
      "id": "meal-2",
      "description": "Avocado Salad",
      "imageUrl": "https://picsum.photos/seed/meal-2/600/400",
      "imageHint": "avocado salad"
    },
    { "id": "gallery-1", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-1/300/300", "imageHint": "food photography" },
    { "id": "gallery-2", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-2/300/300", "imageHint": "food photography" },
    { "id": "gallery-3", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-3/300/300", "imageHint": "food photography" },
    { "id": "gallery-4", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-4/300/300", "imageHint": "food photography" },
    { "id": "gallery-5", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-5/300/300", "imageHint": "food photography" },
    { "id": "gallery-6", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-6/300/300", "imageHint": "food photography" },
    { "id": "gallery-7", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-7/300/300", "imageHint": "food photography" },
    { "id": "gallery-8", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-8/300/300", "imageHint": "food photography" },
    { "id": "gallery-9", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-9/300/300", "imageHint": "food photography" },
    { "id": "gallery-10", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-10/300/300", "imageHint": "food photography" },
    { "id": "gallery-11", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-11/300/300", "imageHint": "food photography" },
    { "id": "gallery-12", "description": "Photo of beautifully arranged food", "imageUrl": "https://picsum.photos/seed/gallery-12/300/300", "imageHint": "food photography" }
  ];
  
  export const meals = [
    {
      name: 'Japanese Gyozas',
      tags: ['Vegetarian'],
      calories: 650,
      nutriscore: 74,
      rating: 4.9,
      reviews: 537,
      imageId: 'meal-1'
    },
    {
      name: 'Avocado Salad',
      tags: ['Vegan', 'Paleo'],
      calories: 400,
      nutriscore: 92,
      rating: 4.8,
      reviews: 441,
      imageId: 'meal-2'
    }
  ];
  
  export const diets = [
    'Vegetarian',
    'Vegan',
    'Pescatarian',
    'Gluten-free',
    'Lactose-free',
    'Keto',
    'Paleo',
    'Low FODMAP',
    'Kid-friendly',
  ];
  
  export const testimonials = [
    {
      name: 'Dave Bryson',
      quote: 'Inexpensive, healthy and great-tasting meals, without even having to order manually! It feels truly magical.',
      imageId: 'customer-1'
    },
    {
      name: 'Ben Hadley',
      quote: 'The AI algorithm is crazy good, it chooses the right meals for me every time. It\'s amazing not to worry about food anymore!',
      imageId: 'customer-2'
    },
    {
      name: 'Steve Miller',
      quote: 'Omnifood is a life saver! I just started a company, so there\'s no time for cooking. I couldn\'t live without my daily meals now!',
      imageId: 'customer-3'
    },
    {
      name: 'Hannah Smith',
      quote: 'I got Omnifood for the whole family, and it frees up so much time! Plus, everything is organic and vegan and without plastic.',
      imageId: 'customer-4'
    }
  ];
