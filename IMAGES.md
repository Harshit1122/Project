# 🖼️ Image Sources for PinkBite

All images are sourced from **Unsplash** - a free, high-quality image service.

## 📸 Menu Item Images

### Starters (5 items)
1. **Spring Rolls** - Asian spring rolls image
2. **Chicken Wings** - Buffalo wings with sauce
3. **Paneer Tikka** - Grilled Indian cottage cheese
4. **Crispy Calamari** - Fried squid rings
5. **Loaded Nachos** - Tortilla chips with toppings

### Main Course (7 items)
6. **Margherita Pizza** - Classic Italian pizza
7. **Chicken Biryani** - Indian rice dish
8. **Veg Hakka Noodles** - Asian stir-fry noodles
9. **Grilled Salmon** - Fresh salmon with herbs
10. **Paneer Butter Masala** - Indian curry
11. **Beef Burger** - Juicy burger with toppings
12. **Vegetable Stir Fry** - Mixed vegetables

### Desserts (5 items)
13. **Chocolate Lava Cake** - Molten chocolate cake
14. **Tiramisu** - Italian coffee dessert
15. **Mango Cheesecake** - Creamy cheesecake
16. **Gulab Jamun** - Indian sweet dumplings
17. **Ice Cream Sundae** - Ice cream with toppings

### Beverages (6 items)
18. **Fresh Lime Soda** - Lime drink with mint
19. **Mango Smoothie** - Tropical fruit smoothie
20. **Iced Coffee** - Cold coffee drink
21. **Fresh Orange Juice** - Squeezed orange juice
22. **Masala Chai** - Indian spiced tea
23. **Chocolate Milkshake** - Chocolate shake with cream

## 🔄 Image Service

- **Source**: Unsplash (https://unsplash.com)
- **Quality**: Professional food photography
- **Resolution**: Optimized for web (400x300)
- **License**: Free to use
- **Format**: Auto-optimized by Unsplash CDN

## 📝 Image URL Structure

All images use Unsplash's API with the following parameters:
- `w=400` - Width of 400px
- `h=300` - Height of 300px
- `fit=crop` - Crop to fit dimensions

Example:
```
https://images.unsplash.com/photo-[ID]?w=400&h=300&fit=crop
```

## 🎨 Benefits

✅ High-quality food photography  
✅ Fast loading (CDN optimized)  
✅ Consistent aspect ratio (4:3)  
✅ Professional appearance  
✅ No copyright issues  
✅ Automatic format optimization (WebP, etc.)  

## 🔄 Replacing Images

To replace any image:
1. Go to https://unsplash.com
2. Search for the food item
3. Copy the photo URL
4. Replace the photo ID in `js/data.js`

Example:
```javascript
image: 'https://images.unsplash.com/photo-YOUR-PHOTO-ID?w=400&h=300&fit=crop'
```

---

**Note**: All images are loaded from Unsplash CDN, so an internet connection is required to view them.
