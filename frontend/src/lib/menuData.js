// Curated menu highlights — full menu has 200+ items, these are signature picks.
// Images sourced from Pexels/Unsplash — chosen to match each dish closely.
export const menuCategories = [
    {
        id: "starters",
        name: "Starters & Kebabs",
        tagline: "From the tandoor & the wok",
        hero: "https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg",
        items: [
            { name: "Crispy Corn Salt N Pepper", desc: "Fresh corn dusted in seasoned flour, deep fried with in-house masala.", price: 329, veg: true, signature: true, img: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/bhr6eqoy_crispycorn.jpeg" },
            { name: "Tandoori Chicken Dimsums", desc: "8 pcs · roasted in tandoor flavour, served with Asian dip.", price: 299, veg: false, signature: true, img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80" },
            { name: "Murgh Malai Tikka", desc: "Mouth-melting juicy chicken morsels, charred to order, topped with malai.", price: 429, veg: false, img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400&q=80" },
            { name: "Soya Cheesy Malai Chaap", desc: "Soya chaap in a delicious cream-and-spice marination, cooked to perfection.", price: 365, veg: true, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80" },
            { name: "Drums of Heaven", desc: "Chicken drumsticks tossed in a red spicy dragon sauce.", price: 379, veg: false, img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&q=80" },
            { name: "Dahi Ke Sholey", desc: "Lightly spiced hung curd with chopped onion, chillies & deep fried.", price: 349, veg: true, img: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/xq4xfawz_dahi.jpeg" }
        ]
    },
    {
        id: "mains",
        name: "Main Course",
        tagline: "Slow-cooked, deeply flavoured",
        hero: "https://images.unsplash.com/photo-1631292784640-2b24be784d5d?w=800&q=80",
        items: [
            { name: "Butter Chicken", desc: "Clay-oven cooked tandoori chicken immersed in rich tomato gravy.", price: 429, veg: false, signature: true, img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80" },
            { name: "Dal Makhani", desc: "Overnight cooked black lentil finished with cream and butter.", price: 329, veg: true, signature: true, img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&q=80" },
            { name: "Paneer Lababdar", desc: "Cottage cheese dunked in creamy tomato gravy — mildly tangy, faintly sweet.", price: 399, veg: true, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
            { name: "Mutton Rajasthani Laal Maas", desc: "A rustic laal mutton with special Rajasthani blend spices and red chillies.", price: 599, veg: false, img: "https://images.unsplash.com/photo-1545247181-516773cae754?w=400&q=80" },
            { name: "Kadai Paneer", desc: "Cottage cheese braised with bell pepper in capsicum, tomato & onion masala.", price: 379, veg: true, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80" },
            { name: "Murgh Rara", desc: "Chicken coated in fresh herbs and spices, cooked in thick keema gravy.", price: 429, veg: false, img: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/uvpy8el9_rara.jpeg" }
        ]
    },
    {
        id: "biryani",
        name: "Rice · Biryani",
        tagline: "Aromatic basmati, slow dum",
        hero: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
        items: [
            { name: "Hyderabadi Gosht Biryani", desc: "Succulent mutton, laid on aromatic rice. Served with raita, salan & onion.", price: 499, veg: false, signature: true, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80" },
            { name: "Chicken Hyderabadi Biryani", desc: "Delicately spiced 600g portion, served with raita, salan & onion.", price: 399, veg: false, img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80" },
            { name: "Subji Biryani", desc: "Fresh vegetables, golden hued basmati & coveted spice mix.", price: 349, veg: true, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
            { name: "Peas Pulao", desc: "Fresh peas, long grain basmati & the house spice mix.", price: 299, veg: true, img: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/fhtftimp_one.jpeg" }
        ]
    },
    {
        id: "pizza",
        name: "Pizza · Pasta",
        tagline: "Wood-fired & hand-tossed",
        hero: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
        items: [
            { name: "Smoked BBQ Roasted Chicken Pizza", desc: "10\" thin crust · BBQ chicken, meatballs, onion, capsicum, mozzarella.", price: 499, veg: false, signature: true, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" },
            { name: "Paneer Tikka Thin Crust", desc: "10\" · Tender paneer tikka, corn, olives, onion, desi tandoori cheese.", price: 399, veg: true, img: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/0pw5k3vv_pizza.jpeg" },
            { name: "Classic Bolognese", desc: "Spaghetti, lamb, red wine bolognese & parmigiano reggiano.", price: 469, veg: false, img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&q=80" },
            { name: "Veg Alfredo Pasta", desc: "Penne with assorted vegetables and a luxurious cream sauce.", price: 349, veg: true, img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&q=80" }
        ]
    },
    {
        id: "brewery",
        name: "Brewery · Beverages",
        tagline: "Fresh in-house craft",
        hero: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800&q=80",
        items: [
            { name: "American Craft Beer", desc: "Brewed in-house. Crisp, smooth, refreshingly clean finish.", price: null, veg: true, signature: true, label: "Ask server", img: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&q=80" },
            { name: "Virgin Mojito", desc: "Tangy lime, mint leaves and aerated beverages over crushed ice.", price: 249, veg: true, img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80" },
            { name: "Cold Coffee", desc: "Slow-steeped, frothed and served chilled.", price: 249, veg: true, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
            { name: "Mango & Passion Smoothie", desc: "Tropical mango with passionfruit and a touch of mint.", price: 299, veg: true, img: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80" }
        ]
    },
    {
        id: "desserts",
        name: "Desserts",
        tagline: "A sweet finale",
        hero: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80",
        items: [
            { name: "Sizzling Brownie", desc: "Warm chocolate brownie on a sizzler with vanilla ice cream.", price: 249, veg: true, signature: true, img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80" },
            { name: "Desi Ghee Gajar Halwa", desc: "ToT special · slow-cooked carrots in pure desi ghee.", price: 299, veg: true, img: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/z9fsi95o_gajar.jpeg" }
        ]
    }
];

export const testimonials = [
    {
        name: "Nishchal Yadav",
        role: "Local Guide · 45 reviews",
        rating: 5,
        text: "If you're in Neemrana and looking for a nice café, this one is worth a visit. It's located on the 8th floor of Regent Square Mall and has a good vibe with fresh brewery options."
    },
    {
        name: "Anju Raju",
        role: "Local Guide · 399 reviews",
        rating: 5,
        text: "TOT, Top of the Town Pub in Neemrana offers a delightful experience, especially for those who appreciate freshly brewed beverages. The in-house brewery is a highlight, serving a fantastic selection of craft beers."
    },
    {
        name: "Ashwani Kumar",
        role: "Local Guide · 160 reviews",
        rating: 5,
        text: "I had a wonderful time at TOT with my friends. The rooftop option was perfect for enjoying the view and the breeze. Chicken 65 and mushroom tikka were well-prepared and delicious."
    }
];

export const services = [
    { icon: "Beer", title: "In-House Brewery", desc: "Freshly brewed American craft beer poured straight from our cellar — never travels, never settles.", color: "bg-pastel-sage/30" },
    { icon: "Sunset", title: "Rooftop Skybar", desc: "8th floor views, golden-hour cocktails and a breeze you can't fake. Sundowners reimagined.", color: "bg-pastel-peach/40" },
    { icon: "Utensils", title: "Multi-cuisine Kitchen", desc: "Indian tandoor to Italian wood-fire, Pan-Asian wok to Mexican bowls — one menu, every craving.", color: "bg-pastel-sand/40" },
    { icon: "Music", title: "Live Music Nights", desc: "Curated acoustic sets and live bands light up the rooftop every weekend.", color: "bg-pastel-terracotta/30" },
    { icon: "Users", title: "Corporate & Events", desc: "Private bookings for team offsites, milestone birthdays, anniversaries and brand launches.", color: "bg-pastel-sage/40" },
    { icon: "Trees", title: "Outdoor Seating", desc: "Open-air decks under the stars — perfect for unhurried evenings and unhurried conversations.", color: "bg-pastel-peach/30" }
];

// Real photographs of Top of The Town - Neemrana
export const REAL_IMAGES = {
    rooftopPool: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/r7glhf9y_TOT1.jpeg",
    foodSpread: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/t26a729m_TOT3.jpeg",
    bar: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/uo61clvs_TOT4.jpeg",
    poolsidePlate: "https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/q3wptjcf_TOT5.jpeg"
};

export const galleryImages = [
    { src: REAL_IMAGES.rooftopPool, alt: "Rooftop pool & outdoor seating", span: "md:col-span-7 md:row-span-2" },
    { src: REAL_IMAGES.bar, alt: "In-house brewery & bar", span: "md:col-span-5" },
    { src: REAL_IMAGES.foodSpread, alt: "Signature spread & cocktails", span: "md:col-span-5" },
    { src: REAL_IMAGES.poolsidePlate, alt: "Poolside plating", span: "md:col-span-7" }
];

export const BUSINESS = {
    name: "Top of The Town",
    tagline: "Brewery · Restaurant · Skybar",
    location: "CP-4 Regent Square Mall, Japanese Zone NIA, Neemrana, Rajasthan 301705",
    phone: "+91 9116003099",
    phoneLink: "tel:+919116003099",
    phone2: "+91 92161 41659",
    phone2Link: "tel:+919216141659",
    email: "info.totneemrana@gmail.com",
    emailLink: "mailto:info.totneemrana@gmail.com",
    hours: "11:00 AM – 11:00 PM · Daily",
    rating: "4.6",
    reviews: "439",
    instagram: "https://www.instagram.com/topofthetownneemrana/",
    zomato: "https://www.zomato.com/neemrana/top-of-the-town-neemrana/order",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1804254.4177843365!2d74.35976928876957!3d27.965294915211132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396d55d98dac4c19%3A0x1fa36d93a681465e!2sTop%20of%20The%20Town%20-%20Neemrana%20%7C%20Brewery%20%7C%20Restaurant%20%7C%20Skybar!5e0!3m2!1sen!2sin!4v1782559885345!5m2!1sen!2sin"
};

