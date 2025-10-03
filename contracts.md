# ZenTalk Homepage - Frontend/Backend Integration Contracts

## Current Frontend Implementation Status
✅ **Frontend Complete with Mock Data**
- Hero section with ZenTalk branding and "Find Your Audio Zen" tagline
- Navigation: Home, Products, About, Contact  
- Features section with 4 key features (Premium Audio Quality, Wireless Freedom, Noise Cancellation, Comfort Design)
- Technical specifications with accordion UI (Audio, Connectivity, Battery, Design)
- Customer testimonials section (3 testimonials with ratings)
- About ZenTalk section (company mission, vision, values, team)
- Contact section (email, phone, address)
- Footer with social links and company info

## Mock Data Currently Used (src/mock.js)
All data is currently static and stored in `/app/frontend/src/mock.js`:

### Hero Data
- Company name: "ZENTALK"
- Tagline: "Find Your Audio Zen"
- Description and CTA buttons
- Product images from Unsplash

### Features (4 items)
- Each feature has: id, title, description, icon name, image URL

### Testimonials (3 items)  
- Each testimonial has: id, name, role, content, rating (1-5), avatar URL

### Specifications (4 categories)
- Audio specs, Connectivity, Battery, Design & Build
- Organized for accordion display

### Company Info
- Mission, vision, values, team members
- Founded year, contact details

## Backend Implementation Plan

### Database Models Needed

#### 1. Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  model: String, 
  price: Number,
  description: String,
  specifications: {
    audio: Object,
    connectivity: Object, 
    battery: Object,
    design: Object
  },
  images: [String], // Array of image URLs
  features: [String],
  inStock: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### 2. Testimonials Collection
```javascript
{
  _id: ObjectId,
  customerName: String,
  customerRole: String,
  content: String,
  rating: Number, // 1-5
  avatarUrl: String,
  productId: ObjectId, // Reference to product
  isApproved: Boolean,
  createdAt: Date
}
```

#### 3. Company Info Collection
```javascript
{
  _id: ObjectId,
  name: String,
  mission: String,
  vision: String,
  values: [String],
  team: [{
    name: String,
    role: String,
    bio: String,
    imageUrl: String
  }],
  contactInfo: Object,
  updatedAt: Date
}
```

### API Endpoints Required

#### Product Endpoints
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/:id/specifications` - Get product specs

#### Testimonials Endpoints
- `GET /api/testimonials` - Get approved testimonials
- `POST /api/testimonials` - Submit new testimonial

#### Company Info Endpoints
- `GET /api/company` - Get company information
- `GET /api/contact` - Get contact information

#### Features Endpoints
- `GET /api/features` - Get product features list

## Frontend Integration Changes Required

### Remove Mock Data Dependencies
1. Replace mock imports in `ZenTalkHomepage.jsx`
2. Add API calls using axios to fetch data
3. Add loading states for each section
4. Add error handling for failed API calls

### State Management Updates
```javascript
// Add these state hooks to ZenTalkHomepage component
const [products, setProducts] = useState([]);
const [testimonials, setTestimonials] = useState([]);
const [companyInfo, setCompanyInfo] = useState(null);
const [features, setFeatures] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

### API Integration Functions
```javascript
// Add these API call functions
const fetchProducts = async () => { /* API call */ };
const fetchTestimonials = async () => { /* API call */ };  
const fetchCompanyInfo = async () => { /* API call */ };
const fetchFeatures = async () => { /* API call */ };
```

## Implementation Priority
1. **Backend Models & Seed Data** - Create MongoDB collections with initial data
2. **API Endpoints** - Implement GET endpoints for data retrieval  
3. **Frontend Integration** - Replace mock data with API calls
4. **Error Handling** - Add loading states and error boundaries
5. **Testing** - Verify all sections load correctly from backend

## Data Migration Strategy
- Use current mock data as seed data for MongoDB collections
- Maintain exact same data structure for seamless frontend transition
- Add proper ObjectIds and timestamps to database entries

## Notes
- Frontend is fully functional with mock data
- All UI components are working (accordions, animations, responsive design)
- Ready for backend integration without any frontend breaking changes
- Image URLs are using external Unsplash URLs (can be migrated to local storage later)