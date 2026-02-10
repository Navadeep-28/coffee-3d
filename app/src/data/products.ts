export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    rating: number;
    image: string;
    category: 'espresso' | 'latte' | 'cold-brew' | 'specialty';
    badge?: string;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Ethiopian Yirgacheffe',
        description: 'Bright, floral notes with hints of bergamot and jasmine. A light roast that showcases the bean\'s natural complexity.',
        price: 18.99,
        rating: 4.9,
        image: '/frames/frame_20.gif',
        category: 'specialty',
        badge: 'Best Seller',
    },
    {
        id: '2',
        name: 'Colombian Supremo',
        description: 'Smooth, balanced flavor with caramel sweetness and a nutty finish. Perfect for your morning ritual.',
        price: 15.99,
        rating: 4.7,
        image: '/frames/frame_35.gif',
        category: 'espresso',
    },
    {
        id: '3',
        name: 'Velvet Latte Blend',
        description: 'Creamy, velvety texture with notes of chocolate and vanilla. Designed for milk-based drinks.',
        price: 16.99,
        rating: 4.8,
        image: '/frames/frame_45.gif',
        category: 'latte',
        badge: 'New',
    },
    {
        id: '4',
        name: 'Cold Brew Reserve',
        description: 'Low acidity, bold and smooth. Steeped for 18 hours for the perfect cold brew experience.',
        price: 19.99,
        rating: 4.9,
        image: '/frames/frame_55.gif',
        category: 'cold-brew',
    },
    {
        id: '5',
        name: 'Sumatra Mandheling',
        description: 'Full-bodied with earthy, herbal notes and a syrupy finish. Dark roast intensity.',
        price: 17.99,
        rating: 4.6,
        image: '/frames/frame_60.gif',
        category: 'espresso',
    },
    {
        id: '6',
        name: 'Mocha Java Fusion',
        description: 'The world\'s oldest blend. Wine-like acidity meets chocolatey richness.',
        price: 20.99,
        rating: 4.8,
        image: '/frames/frame_70.gif',
        category: 'specialty',
        badge: 'Limited Edition',
    },
];

export const features = [
    {
        title: 'Ethically Sourced',
        description: 'Direct trade relationships with farmers who share our commitment to quality.',
        icon: '🌱',
    },
    {
        title: 'Fresh Roasted',
        description: 'Small batch roasting ensures peak freshness delivered to your door.',
        icon: '🔥',
    },
    {
        title: 'Expert Crafted',
        description: 'Master roasters with decades of experience perfecting every blend.',
        icon: '☕',
    },
    {
        title: 'Fast Delivery',
        description: 'Shipped within 24 hours of roasting for maximum freshness.',
        icon: '📦',
    },
];
