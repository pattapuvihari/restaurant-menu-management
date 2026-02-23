import axios from 'axios';

const menuItems = [
    {
        name: "Butter Chicken (Murgh Makhani)",
        description: "Tender chicken pieces cooked in a rich, creamy tomato and butter sauce with aromatic spices.",
        price: 450,
        category: "Main Course",
        imageUrl: "https://images.unsplash.com/photo-1603894584202-938269b3e15b?auto=format&fit=crop&w=500",
        available: true
    },
    {
        name: "Paneer Tikka",
        description: "Marinated cottage cheese cubes grilled with bell peppers and onions in a traditional clay oven.",
        price: 320,
        category: "Appetizers",
        imageUrl: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=500",
        available: true
    },
    {
        name: "Garlic Naan",
        description: "Traditional leavened bread topped with fresh garlic and cilantro, baked in a tandoor.",
        price: 80,
        category: "Breads",
        imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500",
        available: true
    },
    {
        name: "Biryani (Chicken)",
        description: "Fragrant basmati rice cooked with succulent chicken and exotic spices, served with raita.",
        price: 380,
        category: "Main Course",
        imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=500",
        available: true
    },
    {
        name: "Gulab Jamun",
        description: "Deep-fried milk dumplings soaked in cardamom-flavored sugar syrup.",
        price: 150,
        category: "Desserts",
        imageUrl: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=500",
        available: true
    },
    {
        name: "Mango Lassi",
        description: "Refreshing yogurt-based drink blended with ripe Alphonso mangoes.",
        price: 120,
        category: "Beverages",
        imageUrl: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500",
        available: true
    },
    {
        name: "Dal Makhani",
        description: "Black lentils and kidney beans slow-cooked overnight with ginger, garlic, and cream.",
        price: 280,
        category: "Main Course",
        imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500",
        available: true
    },
    {
        name: "Samosa (2 pcs)",
        description: "Crispy pastry filled with spiced potatoes and peas, served with mint chutney.",
        price: 100,
        category: "Appetizers",
        imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500",
        available: true
    }
];

const users = [
    {
        name: "Admin User",
        email: "admin@bhojan.com",
        password: "adminpassword",
        role: "admin"
    },
    {
        name: "Staff User",
        email: "staff@bhojan.com",
        password: "staffpassword",
        role: "user"
    }
];

async function seed() {
    console.log('Seeding data...');

    // Seed Users
    for (const user of users) {
        try {
            await axios.post('http://localhost:3000/users', user);
            console.log(`User created: ${user.email}`);
        } catch (error) {
            console.error(`User failed: ${user.email}`);
        }
    }

    // Seed Menu
    for (const item of menuItems) {
        try {
            await axios.post('http://localhost:3000/menu', item);
            console.log(`Menu added: ${item.name}`);
        } catch (error) {
            console.error(`Menu failed: ${item.name}`);
        }
    }
    console.log('Seeding complete!');
}

seed();
