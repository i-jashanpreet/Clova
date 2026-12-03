import { GarmentItem } from '../store';

const brands = ['Zara', 'H&M', "Levi's", 'Nike', 'Fabindia', 'W', 'Biba', 'Uniqlo', 'Puma', 'Allen Solly', 'Max', 'Unbranded'];
const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai', 'Hyderabad'];
const names = ['Aisha', 'Rahul', 'Priya', 'Vikram', 'Neha', 'Rohan', 'Sneha', 'Karan', 'Meera', 'Aditya', 'Aarav'];

const generateItems = (): GarmentItem[] => {
  const items: GarmentItem[] = [];
  const categories = ['Women', 'Men', 'Kids', 'Shoes', 'Accessories'];
  const subcategories: Record<string, string[]> = {
    'Women': ['Dresses', 'T-shirts', 'Jeans', 'Sweaters', 'Ethnic wear'],
    'Men': ['T-shirts', 'Jeans', 'Jackets', 'Shirts'],
    'Kids': ['T-shirts', 'Dresses', 'Pants'],
    'Shoes': ['Sneakers', 'Boots', 'Flats'],
    'Accessories': ['Bags', 'Scarves', 'Belts']
  };

  for (let i = 1; i <= 48; i++) {
    const category = categories[i % categories.length];
    const subcats = subcategories[category];
    const subcategory = subcats[i % subcats.length];

    const isFree = i % 8 === 0;
    const isUpcycle = i % 12 === 0;

    let pathway: GarmentItem['pathway'] = 'Resell';
    let status: GarmentItem['status'] = 'Listed';
    let price = isFree ? 0 : Math.floor(Math.random() * 2000) + 200;

    if (isFree) pathway = 'Donate';
    if (isUpcycle) pathway = 'Upcycle';

    let condition: GarmentItem['condition'] = 'Good';
    if (i % 3 === 0) condition = 'Like new';
    if (isUpcycle) condition = 'Fair';

    const colors = [
      { name: 'Forest Green', hex: '#16382B' },
      { name: 'Terracotta', hex: '#E2704A' },
      { name: 'Sky Blue', hex: '#6CB6E8' },
      { name: 'Marigold', hex: '#F2B632' },
      { name: 'Lime', hex: '#9CCB3B' },
      { name: 'Coral Pink', hex: '#F08A8A' },
      { name: 'Ink Black', hex: '#1B1B18' },
      { name: 'Cream', hex: '#F7F2E8' }
    ];
    const color = colors[i % colors.length];

    items.push({
      id: `item-${i}`,
      title: `${condition === 'Like new' ? 'New ' : ''}${brands[i % brands.length]} ${subcategory}`,
      category,
      subcategory,
      brand: brands[i % brands.length],
      size: category === 'Shoes' ? `UK ${6 + (i % 5)}` : category === 'Kids' ? `${2 + (i % 10)}Y` : ['XS', 'S', 'M', 'L', 'XL'][i % 5],
      condition,
      colorName: color.name,
      colorHex: color.hex,
      price,
      originalPrice: price > 0 ? price + Math.floor(Math.random() * 1000) + 500 : undefined,
      material: ['Cotton', 'Denim', 'Polyester', 'Wool', 'Silk', 'Linen'][i % 6],
      description: `This is a pre-loved ${subcategory.toLowerCase()} looking for a new home. ${isUpcycle ? 'Perfect for an upcycle project due to some wear.' : 'In great condition and ready to wear.'}`,
      sellerId: `seller-${i % names.length}`,
      sellerName: names[i % names.length],
      sellerAvatarColor: colors[(i + 2) % colors.length].hex,
      sellerRating: 4 + Math.random(),
      location: locations[i % locations.length],
      postedAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
      likes: Math.floor(Math.random() * 50),
      tags: [category.toLowerCase(), subcategory.toLowerCase(), color.name.toLowerCase()],
      pathway,
      co2SavedKg: Math.floor(Math.random() * 10) + 2,
      waterSavedL: Math.floor(Math.random() * 1000) + 500,
      status
    });
  }
  return items;
};

export const initialMarketplaceItems = generateItems();

// We will also keep the mock data for testimonials, NGOs, FAQs, Ideas
export const testimonials = [
  {
    id: 1,
    text: "I had a pile of clothes sitting in my room for months. Clova made it so easy to figure out what to do with them. Half went to a local charity, and I upcycled the rest!",
    author: "Sarah T.",
    role: "Swapped 15 items",
    pathway: "Donate & Upcycle",
    impact: "15 items saved",
    location: "Mumbai",
    color: "bg-lime text-forest",
    rotate: -2,
  },
  {
    id: 2,
    text: "The marketplace is a goldmine. I found a vintage denim jacket that fits perfectly, and knowing it was saved from a landfill makes wearing it feel even better.",
    author: "Marcus J.",
    role: "Avid thrifter",
    pathway: "Resell",
    impact: "6 kg CO₂ avoided",
    location: "Bengaluru",
    color: "bg-white text-forest",
    rotate: 2,
  },
  {
    id: 3,
    text: "As a designer who upcycles, this platform gives me a steady stream of quality fabrics. It's completely changed how I source materials for new collections.",
    author: "Elena R.",
    role: "Upcycle Creator",
    pathway: "Upcycle",
    impact: "12 kg fabric reused",
    location: "Delhi",
    color: "bg-terracotta text-cream",
    rotate: -1.5,
  },
  {
    id: 4,
    text: "Finally, a platform that doesn't just say 'recycle' but actually shows you how and where. The 5 pathways concept makes circular fashion effortless.",
    author: "David L.",
    role: "Sustainability Advocate",
    pathway: "Recycle",
    impact: "2,400L water saved",
    location: "Pune",
    color: "bg-pathways-reuse text-forest",
    rotate: 2.5,
  },
  {
    id: 5,
    text: "Passed on my son's outgrown winter jackets in a neighborhood swap and found two pairs of sturdy jeans in return. Zero shipping, zero waste.",
    author: "Priya M.",
    role: "Community Member",
    pathway: "Reuse",
    impact: "9 items swapped",
    location: "Chennai",
    color: "bg-forest text-cream",
    rotate: -2,
  },
];

export const faqs = [
  { question: "Is it free to use?", answer: "Yes! Listing items and using the pathways feature is completely free. If you choose to sell an item, we take a small 5% fee to maintain the platform." },
  { question: "What kind of clothes can I upload?", answer: "Absolutely anything. From pristine designer dresses to torn t-shirts. That's the beauty of the 5 pathways—there's a next life for every condition." },
  { question: "How do the pathways work?", answer: "When you upload an item and describe its condition, our system evaluates the best possible outcomes to maximize its lifespan and minimize waste, giving you 5 tailored options." },
  { question: "How is donating handled?", answer: "We partner with verified local charities. When you choose 'Donate', we provide you with a pre-paid shipping label or a drop-off location nearby." },
  { question: "Is my data safe?", answer: "We only collect the data necessary to make the platform work. We never sell your personal information to third parties." },
  { question: "How do I start?", answer: "Just click the 'Add your clothes' button at the top of the page, snap a picture of your item, and follow the simple steps!" }
];

export const ngos = [
  { id: 1, name: "Goonj", city: "Delhi", accepts: "Clothes, Shoes, Blankets", pickup: true, desc: "Undertakes disaster relief and community development." },
  { id: 2, name: "Sadsquatch", city: "Mumbai", accepts: "Denim, Cotton Tees", pickup: true, desc: "Focuses on upcycling denim into bags." },
  { id: 3, name: "Sneh Foundation", city: "Pune", accepts: "Kids clothes, Toys", pickup: false, desc: "Supporting underprivileged children." },
  { id: 4, name: "Share At Door Step", city: "Bangalore", accepts: "All clothing in good condition", pickup: true, desc: "Convenient doorstep donation pickup." },
  { id: 5, name: "Clothes Box Foundation", city: "Gurgaon", accepts: "Winter wear, daily wear", pickup: true, desc: "Providing clean clothes to those in need." },
  { id: 6, name: "Udai", city: "Chennai", accepts: "Women's wear, Ethnic wear", pickup: false, desc: "Empowering women through vocational training." },
  { id: 7, name: "HelpAge India", city: "Hyderabad", accepts: "Adult clothing, Blankets", pickup: true, desc: "Supporting the elderly." },
  { id: 8, name: "Oxfam India", city: "Delhi", accepts: "All categories", pickup: true, desc: "Working to end discrimination and poverty." }
];

export const dropOffs = [
  { id: 1, name: "H&M Garment Collecting", city: "Multiple", accepts: "All textiles", hours: "10 AM - 9 PM" },
  { id: 2, name: "Zara Clothes Collection", city: "Multiple", accepts: "All textiles", hours: "11 AM - 9 PM" },
  { id: 3, name: "Marks & Spencer Shwopping", city: "Mumbai", accepts: "All textiles", hours: "11 AM - 8 PM" },
  { id: 4, name: "Local Textile Recycling Center", city: "Bangalore", accepts: "Torn/stained clothes", hours: "9 AM - 5 PM" },
  { id: 5, name: "City Waste Management", city: "Pune", accepts: "All textiles", hours: "8 AM - 4 PM" },
  { id: 6, name: "Eco-Drop", city: "Chennai", accepts: "Shoes, Bags, Clothes", hours: "24/7 Bins" },
  { id: 7, name: "Green Bin", city: "Delhi", accepts: "All textiles", hours: "24/7 Bins" },
  { id: 8, name: "RecycleIndia Drop", city: "Hyderabad", accepts: "Fabric scraps", hours: "10 AM - 6 PM" }
];

export const upcycleIdeas = [
  { id: 1, title: "Old Jeans to Tote Bag", difficulty: "Medium", time: "2 hours", steps: ["Cut the legs off", "Sew the bottom shut", "Use legs to make straps", "Attach straps securely"] },
  { id: 2, title: "T-shirt into Produce Bag", difficulty: "Easy", time: "30 mins", steps: ["Cut off sleeves", "Cut off neckline", "Sew bottom hem", "Cut small slits for stretch"] },
  { id: 3, title: "Sweater to Pillow Cover", difficulty: "Easy", time: "45 mins", steps: ["Measure pillow", "Cut sweater to size", "Sew three sides", "Add buttons or zip to fourth side"] },
  { id: 4, title: "Fabric Scraps to Scrunchie", difficulty: "Easy", time: "20 mins", steps: ["Cut a long rectangle", "Sew into a tube", "Thread elastic through", "Sew ends together"] },
  { id: 5, title: "Denim Patchwork Jacket", difficulty: "Hard", time: "5+ hours", steps: ["Collect denim scraps", "Cut into squares", "Sew patchwork pieces", "Attach to base jacket"] },
  { id: 6, title: "T-shirt Yarn", difficulty: "Easy", time: "1 hour", steps: ["Cut shirt into horizontal strips", "Leave one side uncut", "Cut diagonally to make continuous string", "Pull to curl edges"] },
  { id: 7, title: "Scarf to Halter Top", difficulty: "Medium", time: "1.5 hours", steps: ["Fold scarf in half", "Measure neck opening", "Sew side seams", "Add ties at neck and back"] },
  { id: 8, title: "Embroidered Stain Coverup", difficulty: "Medium", time: "2 hours", steps: ["Place hoop over stain", "Sketch design", "Embroider over sketch", "Secure threads"] },
  { id: 9, title: "Button-down to Skirt", difficulty: "Hard", time: "3 hours", steps: ["Cut off top part under armpits", "Fold top edge down", "Sew casing for elastic", "Thread elastic"] },
  { id: 10, title: "Socks to Coffee Sleeve", difficulty: "Easy", time: "10 mins", steps: ["Cut tube part of sock", "Hem raw edges", "Slip over cup", "Enjoy!"] }
];
