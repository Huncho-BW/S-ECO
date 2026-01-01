import React from "react";

import Brand from "../components/Brand";
import Message from "../components/Message";
import Video from "../components/Video";
import MarketPlace from "../components/MarketPlace";
const About = React.lazy(() => import("../components/About"));
const Help = React.lazy(() => import("../components/Help"));
const Status = React.lazy(() => import("../components/Status"));

import Account from "../components/Account";
import Sigin from "../components/Sigin";
const Feedback = React.lazy(() => import("../components/Feedback"));

const Setting = React.lazy(() => import("../components/Setting"));

import Logout from "../components/Logout";
import Sell from "../components/Sell";

const Profile = React.lazy(() => import("../ListedItem/Profile"));
import Appliances from "../ListedItem/Appliances";
import BabyProducts from "../ListedItem/BabyProducts";
import Computing from "../ListedItem/Computing";
import SaveProduct from "../ListedItem/SaveProduct";
import Electronics from "../ListedItem/Electronics";
const Friend = React.lazy(() => import("../ListedItem/Friend"));
import Fashion from "../ListedItem/Fashion";
import Upload from "../components/Upload";
import Gaming from "../ListedItem/Gaming";
import HealthAndBeauty from "../ListedItem/HealthAndBeauty";
import HomeAndOffice from "../ListedItem/HomeAndOffice";
import PhonesAndTablets from "../ListedItem/PhonesAndTablets";
import Supermarket from "../ListedItem/Supermarket";
import CreateSell from "../ListedItem/CreateSell";
import NewbornCloth from "../Categories/BabyProCate/NewBornCloth";

import Registration from "../components/Registration";
import Login from "../components/Login";
const routesConfig = {
  main: [
    // Main Pages
    { path: "", element: <Brand /> },
    { path: "message", element: <Message /> },
    { path: "video", element: <Video /> },
    { path: "marketPlace", element: <MarketPlace /> },
    { path: "account", element: <Account /> },
    { path: "signin", element: <Sigin /> },
    { path: "registration", element: <Registration /> },
    { path: "feedback", element: <Feedback /> },
    { path: "upload", element: <Upload /> },
    { path: "setting", element: <Setting /> },
    { path: "logout", element: <Logout /> },
    { path: "login", element: <Login /> },
    { path: "help", element: <Help /> },
    { path: "about", element: <About /> },
    { path: "sell", element: <Sell /> },
    { path: "profile", element: <Profile /> },
    { path: "friend", element: <Friend /> },
    { path: "status", element: <Status /> },
    { path: "saveProduct", element: <SaveProduct /> },

    { path: "createsell", element: <CreateSell /> },
  ],

  Categories: [
    // Category Pages
    { path: "appliances", element: <Appliances /> },
    { path: "babyProducts", element: <BabyProducts /> },
    { path: "computing", element: <Computing /> },
    { path: "electronics", element: <Electronics /> },
    { path: "fashion", element: <Fashion /> },
    { path: "gaming", element: <Gaming /> },
    { path: "healthAndBeauty", element: <HealthAndBeauty /> },
    { path: "homeAndOffice", element: <HomeAndOffice /> },
    { path: "phonesAndTablets", element: <PhonesAndTablets /> },
    { path: "supermarket", element: <Supermarket /> },
  ],

  subCategories: {
    Appliance: [
      // ⚙️ Appliances Subcategories
      { path: "appliances/refrigerators", element: <Appliances /> },
      { path: "appliances/washing-machines", element: <Appliances /> },
      { path: "appliances/air-conditioners", element: <Appliances /> },
      { path: "appliances/generators", element: <Appliances /> },
      { path: "appliances/cookers", element: <Appliances /> },
      { path: "appliances/dishwashers", element: <Appliances /> },
      { path: "appliances/microwaves", element: <Appliances /> },
      { path: "appliances/fans", element: <Appliances /> },
      { path: "appliances/irons", element: <Appliances /> },

      { path: "appliances/robot-vacuums", element: <Appliances /> },
      { path: "appliances/stabilizers", element: <Appliances /> },
      { path: "appliances/water-heaters", element: <Appliances /> },
      { path: "appliances/steam-cleaners", element: <Appliances /> },
      { path: "appliances/dryers", element: <Appliances /> },
      { path: "appliances/ironing-boards", element: <Appliances /> },
      { path: "appliances/cleaning-kits", element: <Appliances /> },
      { path: "appliances/sewing-machines", element: <Appliances /> },
      { path: "appliances/humidifiers", element: <Appliances /> },
      { path: "appliances/mosquito-killers", element: <Appliances /> },
      { path: "appliances/security-alarms", element: <Appliances /> },
    ],

    BabyProducts: [
      //Baby Products SubCategories

      { path: "babyProducts/newborn-clothing", element: <BabyProducts /> },
      { path: "babyProducts/bodysuits", element: <BabyProducts /> },
      { path: "babyProducts/sleepwear", element: <BabyProducts /> },
      { path: "babyProducts/socks", element: <BabyProducts /> },
      { path: "babyProducts/shoes", element: <BabyProducts /> },
      { path: "babyProducts/bibs", element: <BabyProducts /> },

      { path: "babyProducts/lotion", element: <BabyProducts /> },
      { path: "babyProducts/soap", element: <BabyProducts /> },
      { path: "babyProducts/diapers", element: <BabyProducts /> },
      { path: "babyProducts/diaper-cream", element: <BabyProducts /> },
      { path: "babyProducts/baby-powder", element: <BabyProducts /> },
      { path: "babyProducts/oral-care", element: <BabyProducts /> },
      { path: "babyProducts/first-aid", element: <BabyProducts /> },

      { path: "babyProducts/feeding-bottles", element: <BabyProducts /> },
      { path: "babyProducts/breast-pumps", element: <BabyProducts /> },
      { path: "babyProducts/nursing-pillows", element: <BabyProducts /> },
      { path: "babyProducts/bottle-warmers", element: <BabyProducts /> },
      { path: "babyProducts/pacifiers", element: <BabyProducts /> },
      { path: "babyProducts/high-chairs", element: <BabyProducts /> },

      { path: "babyProducts/strollers", element: <BabyProducts /> },
      { path: "babyProducts/car-seats", element: <BabyProducts /> },
      { path: "babyProducts/carriers", element: <BabyProducts /> },
      { path: "babyProducts/diaper-bags", element: <BabyProducts /> },
      { path: "babyProducts/playpens", element: <BabyProducts /> },

      { path: "babyProducts/cots", element: <BabyProducts /> },
      { path: "babyProducts/mattresses", element: <BabyProducts /> },
      { path: "babyProducts/mosquito-nets", element: <BabyProducts /> },
      { path: "babyProducts/changing-tables", element: <BabyProducts /> },
      { path: "babyProducts/baby-monitors", element: <BabyProducts /> },
      { path: "babyProducts/night-lights", element: <BabyProducts /> },

      { path: "babyProducts/soft-toys", element: <BabyProducts /> },
      { path: "babyProducts/educational-toys", element: <BabyProducts /> },
      { path: "babyProducts/play-mats", element: <BabyProducts /> },
      { path: "babyProducts/blocks", element: <BabyProducts /> },
      { path: "babyProducts/musical-toys", element: <BabyProducts /> },

      { path: "babyProducts/bath-tubs", element: <BabyProducts /> },
      { path: "babyProducts/towels", element: <BabyProducts /> },
      { path: "babyProducts/bath-thermometers", element: <BabyProducts /> },
      { path: "babyProducts/safety-gates", element: <BabyProducts /> },
      { path: "babyProducts/corner-protectors", element: <BabyProducts /> },

      { path: "babyProducts/baby-formula", element: <BabyProducts /> },
      { path: "babyProducts/baby-cereal", element: <BabyProducts /> },
      { path: "babyProducts/food-storage", element: <BabyProducts /> },
      { path: "babyProducts/bottle-brushes", element: <BabyProducts /> },

      { path: "babyProducts/pampers", element: <BabyProducts /> },
      { path: "babyProducts/aveeno-baby", element: <BabyProducts /> },
      { path: "babyProducts/johnsons", element: <BabyProducts /> },
      { path: "babyProducts/milton", element: <BabyProducts /> },
      { path: "babyProducts/huggies", element: <BabyProducts /> },
      { path: "babyProducts/tommee-tippee", element: <BabyProducts /> },
    ],

    computing: [
      // 💻 Computing Subcategories
      { path: "/computing/laptops", element: <Computing /> },
      { path: "/computing/gaming-laptops", element: <Computing /> },
      { path: "/computing/business-laptops", element: <Computing /> },
      { path: "/computing/macbooks", element: <Computing /> },
      { path: "/computing/chromebooks", element: <Computing /> },
      { path: "/computing/refurbished-laptops", element: <Computing /> },

      { path: "/computing/desktops", element: <Computing /> },
      { path: "/computing/monitors", element: <Computing /> },
      { path: "/computing/all-in-one", element: <Computing /> },
      { path: "/computing/workstations", element: <Computing /> },
      { path: "/computing/mini-pcs", element: <Computing /> },

      { path: "/computing/mouse", element: <Computing /> },
      { path: "/computing/keyboards", element: <Computing /> },
      { path: "/computing/flash-drives", element: <Computing /> },
      { path: "/computing/hard-drives", element: <Computing /> },
      { path: "/computing/usb-hubs", element: <Computing /> },
      { path: "/computing/laptop-bags", element: <Computing /> },

      { path: "/computing/ram", element: <Computing /> },
      { path: "/computing/ssd", element: <Computing /> },
      { path: "/computing/graphics-cards", element: <Computing /> },
      { path: "/computing/motherboards", element: <Computing /> },
      { path: "/computing/processors", element: <Computing /> },
      { path: "/computing/power-supplies", element: <Computing /> },

      { path: "/computing/printers", element: <Computing /> },
      { path: "/computing/scanners", element: <Computing /> },
      { path: "/computing/toners", element: <Computing /> },
      { path: "/computing/photo-paper", element: <Computing /> },
      { path: "/computing/label-printers", element: <Computing /> },

      { path: "/computing/routers", element: <Computing /> },
      { path: "/computing/modems", element: <Computing /> },
      { path: "/computing/network-switches", element: <Computing /> },
      { path: "/computing/wifi-extenders", element: <Computing /> },
      { path: "/computing/ethernet-cables", element: <Computing /> },

      { path: "/computing/os", element: <Computing /> },
      { path: "/computing/office", element: <Computing /> },
      { path: "/computing/antivirus", element: <Computing /> },
      { path: "/computing/design-software", element: <Computing /> },
      { path: "/computing/developer-tools", element: <Computing /> },

      { path: "/computing/webcams", element: <Computing /> },
      { path: "/computing/headsets", element: <Computing /> },
      { path: "/computing/microphones", element: <Computing /> },
      { path: "/computing/speakers", element: <Computing /> },
      { path: "/computing/monitors", element: <Computing /> },

      { path: "/computing/hp", element: <Computing /> },
      { path: "/computing/dell", element: <Computing /> },
      { path: "/computing/lenovo", element: <Computing /> },
      { path: "/computing/apple", element: <Computing /> },
      { path: "/computing/asus", element: <Computing /> },
      { path: "/computing/acer", element: <Computing /> },
      { path: "/computing/msi", element: <Computing /> },
    ],

    electronic: [
      // ⚡ Electronics Subcategories

      { path: "/electronics/lg", element: <Electronics /> },
      { path: "/electronics/samsung", element: <Electronics /> },
      { path: "/electronics/hisense", element: <Electronics /> },
      { path: "/electronics/philips", element: <Electronics /> },
      { path: "/electronics/scanfrost", element: <Electronics /> },
      { path: "/electronics/panasonic", element: <Electronics /> },
      { path: "/electronics/haier", element: <Electronics /> },

      { path: "/electronics/smart-tvs", element: <Electronics /> },
      { path: "/electronics/led-tvs", element: <Electronics /> },
      { path: "/electronics/oled-tvs", element: <Electronics /> },
      { path: "/electronics/curved-tvs", element: <Electronics /> },
      { path: "/electronics/tv-accessories", element: <Electronics /> },

      { path: "/electronics/home-theater", element: <Electronics /> },
      { path: "/electronics/soundbars", element: <Electronics /> },
      { path: "/electronics/bluetooth-speakers", element: <Electronics /> },
      { path: "/electronics/headphones", element: <Electronics /> },
      { path: "/electronics/microphones", element: <Electronics /> },
      { path: "/electronics/car-audio", element: <Electronics /> },

      { path: "/electronics/digital-cameras", element: <Electronics /> },
      { path: "/electronics/dslr-cameras", element: <Electronics /> },
      { path: "/electronics/cctv-cameras", element: <Electronics /> },
      { path: "/electronics/camera-lenses", element: <Electronics /> },
      { path: "/electronics/drones", element: <Electronics /> },
      { path: "/electronics/camera-accessories", element: <Electronics /> },

      { path: "/electronics/playstation", element: <Electronics /> },
      { path: "/electronics/xbox", element: <Electronics /> },
      { path: "/electronics/nintendo", element: <Electronics /> },
      { path: "/electronics/vr", element: <Electronics /> },
      { path: "/electronics/controllers", element: <Electronics /> },
      { path: "/electronics/gaming-accessories", element: <Electronics /> },

      { path: "/electronics/laptops", element: <Electronics /> },
      { path: "/electronics/desktops", element: <Electronics /> },
      { path: "/electronics/monitors", element: <Electronics /> },
      { path: "/electronics/keyboards", element: <Electronics /> },
      { path: "/electronics/printers", element: <Electronics /> },
      { path: "/electronics/flash-drives", element: <Electronics /> },

      { path: "/electronics/smart-speakers", element: <Electronics /> },
      { path: "/electronics/smart-watches", element: <Electronics /> },
      { path: "/electronics/home-automation", element: <Electronics /> },
      { path: "/electronics/security-systems", element: <Electronics /> },

      { path: "/electronics/stabilizers", element: <Electronics /> },
      { path: "/electronics/surge-protectors", element: <Electronics /> },
      { path: "/electronics/ups", element: <Electronics /> },
      { path: "/electronics/extension-cords", element: <Electronics /> },
      { path: "/electronics/batteries", element: <Electronics /> },

      { path: "/electronics/modems", element: <Electronics /> },
      { path: "/electronics/network-switches", element: <Electronics /> },
      { path: "/electronics/wifi-extenders", element: <Electronics /> },
      { path: "/electronics/ethernet-cables", element: <Electronics /> },

      { path: "/electronics/projectors", element: <Electronics /> },
      { path: "/electronics/media-players", element: <Electronics /> },
      { path: "/electronics/dvd-players", element: <Electronics /> },
      { path: "/electronics/antennas", element: <Electronics /> },

      { path: "/electronics/samsung", element: <Electronics /> },
      { path: "/electronics/sony", element: <Electronics /> },
      { path: "/electronics/lg", element: <Electronics /> },
      { path: "/electronics/hisense", element: <Electronics /> },
      { path: "/electronics/panasonic", element: <Electronics /> },
      { path: "/electronics/bose", element: <Electronics /> },
      { path: "/electronics/jbl", element: <Electronics /> },
    ],
    fashion: [
      // 👗 Fashion Subcategories

      { path: "fashion/mens-shirts", element: <Fashion /> },
      { path: "fashion/mens-trousers", element: <Fashion /> },
      { path: "fashion/mens-suits", element: <Fashion /> },
      { path: "fashion/mens-shoes", element: <Fashion /> },
      { path: "fashion/mens-tshirts", element: <Fashion /> },
      { path: "fashion/mens-underwear", element: <Fashion /> },
      { path: "fashion/mens-jackets", element: <Fashion /> },
      { path: "fashion/mens-accessories", element: <Fashion /> },

      { path: "fashion/womens-dresses", element: <Fashion /> },
      { path: "fashion/womens-tops", element: <Fashion /> },
      { path: "fashion/womens-jeans", element: <Fashion /> },
      { path: "fashion/womens-shoes", element: <Fashion /> },
      { path: "fashion/womens-bags", element: <Fashion /> },
      { path: "fashion/womens-lingerie", element: <Fashion /> },
      { path: "fashion/womens-accessories", element: <Fashion /> },
      { path: "fashion/womens-outerwear", element: <Fashion /> },

      { path: "fashion/boys-clothing", element: <Fashion /> },
      { path: "fashion/girls-clothing", element: <Fashion /> },
      { path: "fashion/baby-wear", element: <Fashion /> },
      { path: "fashion/kids-shoes", element: <Fashion /> },
      { path: "fashion/school-bags", element: <Fashion /> },
      { path: "fashion/kids-accessories", element: <Fashion /> },

      { path: "fashion/sneakers", element: <Fashion /> },
      { path: "fashion/heels", element: <Fashion /> },
      { path: "fashion/loafers", element: <Fashion /> },
      { path: "fashion/slippers", element: <Fashion /> },
      { path: "fashion/boots", element: <Fashion /> },

      { path: "fashion/handbags", element: <Fashion /> },
      { path: "fashion/backpacks", element: <Fashion /> },
      { path: "fashion/wallets", element: <Fashion /> },
      { path: "fashion/watches", element: <Fashion /> },
      { path: "fashion/sunglasses", element: <Fashion /> },
      { path: "fashion/jewelry", element: <Fashion /> },
      { path: "fashion/hats", element: <Fashion /> },

      { path: "fashion/ankara", element: <Fashion /> },
      { path: "fashion/kaftan", element: <Fashion /> },
      { path: "fashion/aso-ebi", element: <Fashion /> },
      { path: "fashion/hijabs", element: <Fashion /> },
      { path: "fashion/head-ties", element: <Fashion /> },

      { path: "fashion/sportswear", element: <Fashion /> },
      { path: "fashion/tracksuits", element: <Fashion /> },
      { path: "fashion/gym-wear", element: <Fashion /> },
      { path: "fashion/sneakers-sports", element: <Fashion /> },
      { path: "fashion/sports-accessories", element: <Fashion /> },

      { path: "fashion/belts", element: <Fashion /> },
      { path: "fashion/ties", element: <Fashion /> },
      { path: "fashion/bracelets", element: <Fashion /> },
      { path: "fashion/rings", element: <Fashion /> },
      { path: "fashion/earrings", element: <Fashion /> },
      { path: "fashion/necklaces", element: <Fashion /> },

      { path: "fashion/nike", element: <Fashion /> },
      { path: "fashion/adidas", element: <Fashion /> },
      { path: "fashion/zara", element: <Fashion /> },
      { path: "fashion/gucci", element: <Fashion /> },
      { path: "fashion/hm", element: <Fashion /> },
      { path: "fashion/prada", element: <Fashion /> },
      { path: "fashion/louis-vuitton", element: <Fashion /> },
    ],
    game: [
      // 🎮 Gaming Subcategories
      // 🎮 Consoles
      { path: "gaming/playstation", element: <Gaming /> },
      { path: "gaming/xbox", element: <Gaming /> },
      { path: "gaming/nintendo", element: <Gaming /> },
      { path: "gaming/handhelds", element: <Gaming /> },
      { path: "gaming/retro", element: <Gaming /> },

      // 🕹️ Games
      { path: "/gaming/playstation-games", element: <Gaming /> },
      { path: "/gaming/xbox-games", element: <Gaming /> },
      { path: "/gaming/nintendo-games", element: <Gaming /> },
      { path: "/gaming/pc-games", element: <Gaming /> },
      { path: "/gaming/mobile-games", element: <Gaming /> },
      { path: "/gaming/download-codes", element: <Gaming /> },

      // 🎧 Gaming Accessories
      { path: "/gaming/controllers", element: <Gaming /> },
      { path: "/gaming/headsets", element: <Gaming /> },
      { path: "/gaming/charging-docks", element: <Gaming /> },
      { path: "/gaming/memory-cards", element: <Gaming /> },
      { path: "/gaming/gaming-chairs", element: <Gaming /> },
      { path: "/gaming/cooling-fans", element: <Gaming /> },

      // 💻 PC Gaming
      { path: "/gaming/gaming-laptops", element: <Gaming /> },
      { path: "/gaming/desktops", element: <Gaming /> },
      { path: "/gaming/monitors", element: <Gaming /> },
      { path: "/gaming/keyboards", element: <Gaming /> },
      { path: "/gaming/graphics-cards", element: <Gaming /> },
      { path: "/gaming/routers", element: <Gaming /> },

      // 🥽 Virtual Reality
      { path: "/gaming/vr-headsets", element: <Gaming /> },
      { path: "/gaming/vr-controllers", element: <Gaming /> },
      { path: "/gaming/motion-sensors", element: <Gaming /> },
      { path: "/gaming/vr-accessories", element: <Gaming /> },
      { path: "/gaming/compatible-games", element: <Gaming /> },

      // 🧢 Game Merchandise
      { path: "/gaming/action-figures", element: <Gaming /> },
      { path: "/gaming/posters", element: <Gaming /> },
      { path: "/gaming/apparel", element: <Gaming /> },
      { path: "/gaming/mugs", element: <Gaming /> },
      { path: "/gaming/keychains", element: <Gaming /> },

      // 🌐 Online Gaming & Subscriptions

      { path: "/gaming/playstation-plus", element: <Gaming /> },
      { path: "/gaming/xbox-game-pass", element: <Gaming /> },
      { path: "/gaming/nintendo-online", element: <Gaming /> },
      { path: "/gaming/ea-play", element: <Gaming /> },

      { path: "gaming/nintendo-online", element: <Gaming /> },
      { path: "/gaming/ea-play", element: <Gaming /> },
      { path: "/gaming/steam-wallet", element: <Gaming /> },
      { path: "/gaming/gift-cards", element: <Gaming /> },
      { path: "/gaming/desks", element: <Gaming /> },
      { path: "/gaming/chairs", element: <Gaming /> },
      { path: "/gaming/monitor-stands", element: <Gaming /> },
      { path: "/gaming/rgb-decor", element: <Gaming /> },
      { path: "/gaming/microphones", element: <Gaming /> },
      { path: "/gaming/webcams", element: <Gaming /> },
      { path: "/gaming/capture-cards", element: <Gaming /> },
      { path: "/gaming/ring-lights", element: <Gaming /> },
      { path: "/gaming/software", element: <Gaming /> },
      { path: "/gaming/sony", element: <Gaming /> },
      { path: "/gaming/microsoft", element: <Gaming /> },
      { path: "/gaming/nintendo-brand", element: <Gaming /> },
      { path: "/gaming/logitech", element: <Gaming /> },
      { path: "/gaming/razer", element: <Gaming /> },
      { path: "/gaming/redragon", element: <Gaming /> },
      { path: "/gaming/asus-rog", element: <Gaming /> },
      { path: "/gaming/alienware", element: <Gaming /> },
    ],
    healthAndBeauty: [
      // 💄 Health & Beauty Subcategories
      { path: "/health-beauty/face-creams", element: <HealthAndBeauty /> },
      { path: "/health-beauty/cleansers", element: <HealthAndBeauty /> },
      { path: "/health-beauty/serums", element: <HealthAndBeauty /> },
      { path: "/health-beauty/body-lotions", element: <HealthAndBeauty /> },
      { path: "/health-beauty/sunscreens", element: <HealthAndBeauty /> },
      { path: "/health-beauty/exfoliators", element: <HealthAndBeauty /> },

      { path: "/health-beauty/shampoos", element: <HealthAndBeauty /> },
      { path: "/health-beauty/conditioners", element: <HealthAndBeauty /> },
      { path: "/health-beauty/hair-treatments", element: <HealthAndBeauty /> },
      { path: "/health-beauty/hair-color", element: <HealthAndBeauty /> },
      { path: "/health-beauty/wigs", element: <HealthAndBeauty /> },
      { path: "/health-beauty/styling-tools", element: <HealthAndBeauty /> },

      { path: "/health-beauty/foundation", element: <HealthAndBeauty /> },
      { path: "/health-beauty/lipsticks", element: <HealthAndBeauty /> },
      { path: "/health-beauty/eyeshadow", element: <HealthAndBeauty /> },
      { path: "/health-beauty/makeup-brushes", element: <HealthAndBeauty /> },
      { path: "/health-beauty/removers", element: <HealthAndBeauty /> },

      { path: "/health-beauty/perfumes", element: <HealthAndBeauty /> },
      { path: "/health-beauty/body-sprays", element: <HealthAndBeauty /> },
      { path: "/health-beauty/deodorants", element: <HealthAndBeauty /> },
      { path: "/health-beauty/cologne", element: <HealthAndBeauty /> },
      { path: "/health-beauty/fragrance-sets", element: <HealthAndBeauty /> },

      { path: "/health-beauty/soaps", element: <HealthAndBeauty /> },
      { path: "/health-beauty/body-scrubs", element: <HealthAndBeauty /> },
      { path: "/health-beauty/bath-salts", element: <HealthAndBeauty /> },
      { path: "/health-beauty/handwash", element: <HealthAndBeauty /> },
      { path: "/health-beauty/body-oils", element: <HealthAndBeauty /> },

      { path: "/health-beauty/toothpaste", element: <HealthAndBeauty /> },
      { path: "/health-beauty/toothbrushes", element: <HealthAndBeauty /> },
      { path: "/health-beauty/mouthwash", element: <HealthAndBeauty /> },
      { path: "/health-beauty/whitening", element: <HealthAndBeauty /> },

      { path: "/health-beauty/shaving", element: <HealthAndBeauty /> },
      { path: "/health-beauty/beard-oil", element: <HealthAndBeauty /> },
      { path: "/health-beauty/aftershave", element: <HealthAndBeauty /> },
      { path: "/health-beauty/mens-lotion", element: <HealthAndBeauty /> },
      { path: "/health-beauty/mens-perfume", element: <HealthAndBeauty /> },

      { path: "/health-beauty/vitamins", element: <HealthAndBeauty /> },
      { path: "/health-beauty/herbal", element: <HealthAndBeauty /> },
      { path: "/health-beauty/weight-loss", element: <HealthAndBeauty /> },
      { path: "/health-beauty/sexual-wellness", element: <HealthAndBeauty /> },
      { path: "/health-beauty/first-aid", element: <HealthAndBeauty /> },

      { path: "/health-beauty/sanitary-pads", element: <HealthAndBeauty /> },
      { path: "/health-beauty/feminine-wash", element: <HealthAndBeauty /> },
      { path: "/health-beauty/panty-liners", element: <HealthAndBeauty /> },
      { path: "/health-beauty/wipes", element: <HealthAndBeauty /> },

      { path: "/health-beauty/nivea", element: <HealthAndBeauty /> },
      { path: "/health-beauty/dove", element: <HealthAndBeauty /> },
      { path: "/health-beauty/olay", element: <HealthAndBeauty /> },
      { path: "/health-beauty/loreal", element: <HealthAndBeauty /> },
      { path: "/health-beauty/garnier", element: <HealthAndBeauty /> },
      { path: "/health-beauty/colgate", element: <HealthAndBeauty /> },
      { path: "/health-beauty/oralb", element: <HealthAndBeauty /> },
    ],

    homeAndOffice: [
      // 🏠 Home & Office Subcategories

      // Main category route
      { path: "/home-office", element: <HomeAndOffice /> },

      // Furniture
      { path: "/home-office/sofas", element: <HomeAndOffice /> },
      { path: "/home-office/beds", element: <HomeAndOffice /> },
      { path: "/home-office/wardrobes", element: <HomeAndOffice /> },
      { path: "/home-office/tables", element: <HomeAndOffice /> },
      { path: "/home-office/chairs", element: <HomeAndOffice /> },
      { path: "/home-office/tv-stands", element: <HomeAndOffice /> },
      { path: "/home-office/office-furniture", element: <HomeAndOffice /> },

      // Home Décor
      { path: "/home-office/wall-art", element: <HomeAndOffice /> },
      { path: "/home-office/mirrors", element: <HomeAndOffice /> },
      { path: "/home-office/clocks", element: <HomeAndOffice /> },
      { path: "/home-office/vases", element: <HomeAndOffice /> },
      { path: "/home-office/plants", element: <HomeAndOffice /> },
      { path: "/home-office/rugs", element: <HomeAndOffice /> },
      { path: "/home-office/candles", element: <HomeAndOffice /> },

      // Kitchen & Dining
      { path: "/home-office/cookware", element: <HomeAndOffice /> },
      { path: "/home-office/plates", element: <HomeAndOffice /> },
      { path: "/home-office/mugs", element: <HomeAndOffice /> },
      { path: "/home-office/cutlery", element: <HomeAndOffice /> },
      { path: "/home-office/storage", element: <HomeAndOffice /> },
      { path: "/home-office/tablecloths", element: <HomeAndOffice /> },
      { path: "/home-office/serving-utensils", element: <HomeAndOffice /> },

      // Office Supplies
      { path: "/home-office/printers", element: <HomeAndOffice /> },
      { path: "/home-office/stationery", element: <HomeAndOffice /> },
      { path: "/home-office/files", element: <HomeAndOffice /> },
      { path: "/home-office/office-chairs", element: <HomeAndOffice /> },
      { path: "/home-office/shredders", element: <HomeAndOffice /> },
      { path: "/home-office/laminators", element: <HomeAndOffice /> },

      // Lighting
      { path: "/home-office/ceiling-lights", element: <HomeAndOffice /> },
      { path: "/home-office/table-lamps", element: <HomeAndOffice /> },
      { path: "/home-office/floor-lamps", element: <HomeAndOffice /> },
      { path: "/home-office/wall-lights", element: <HomeAndOffice /> },
      { path: "/home-office/led-bulbs", element: <HomeAndOffice /> },
      { path: "/home-office/outdoor-lighting", element: <HomeAndOffice /> },

      // Bedding & Bath
      { path: "/home-office/bedsheets", element: <HomeAndOffice /> },
      { path: "/home-office/pillows", element: <HomeAndOffice /> },
      { path: "/home-office/towels", element: <HomeAndOffice /> },
      { path: "/home-office/blankets", element: <HomeAndOffice /> },
      { path: "/home-office/mattress-protectors", element: <HomeAndOffice /> },
      { path: "/home-office/bathroom-sets", element: <HomeAndOffice /> },

      // Home Improvement
      { path: "/home-office/tools", element: <HomeAndOffice /> },
      { path: "/home-office/electrical", element: <HomeAndOffice /> },
      { path: "/home-office/paint", element: <HomeAndOffice /> },
      { path: "/home-office/plumbing", element: <HomeAndOffice /> },
      { path: "/home-office/garden-tools", element: <HomeAndOffice /> },
      { path: "/home-office/safety-equipment", element: <HomeAndOffice /> },

      // Cleaning & Laundry
      { path: "/home-office/brooms", element: <HomeAndOffice /> },
      { path: "/home-office/mops", element: <HomeAndOffice /> },
      { path: "/home-office/detergents", element: <HomeAndOffice /> },
      { path: "/home-office/ironing-boards", element: <HomeAndOffice /> },
      { path: "/home-office/laundry-baskets", element: <HomeAndOffice /> },
      { path: "/home-office/air-fresheners", element: <HomeAndOffice /> },

      // Security & Safety
      { path: "/home-office/smoke-detectors", element: <HomeAndOffice /> },
      { path: "/home-office/fire-extinguishers", element: <HomeAndOffice /> },
      { path: "/home-office/surge-protectors", element: <HomeAndOffice /> },
      { path: "/home-office/door-locks", element: <HomeAndOffice /> },
      { path: "/home-office/safes", element: <HomeAndOffice /> },
      { path: "/home-office/motion-sensors", element: <HomeAndOffice /> },

      // Home Essentials
      { path: "/home-office/storage-boxes", element: <HomeAndOffice /> },
      { path: "/home-office/hangers", element: <HomeAndOffice /> },
      { path: "/home-office/waste-bins", element: <HomeAndOffice /> },
      { path: "/home-office/doormats", element: <HomeAndOffice /> },
      { path: "/home-office/ironing-accessories", element: <HomeAndOffice /> },

      // Brands
      { path: "/home-office/ikea", element: <HomeAndOffice /> },
      { path: "/home-office/hisense", element: <HomeAndOffice /> },
      { path: "/home-office/samsung", element: <HomeAndOffice /> },
      { path: "/home-office/lg", element: <HomeAndOffice /> },
      { path: "/home-office/scanfrost", element: <HomeAndOffice /> },
      { path: "/home-office/philips", element: <HomeAndOffice /> },
      { path: "/home-office/orl", element: <HomeAndOffice /> },
    ],
    phoneAndTablet: [
      // 📱 Phones & Tablets Subcategories
      { path: "phones-tablets/android-phones", element: <PhonesAndTablets /> },
      { path: "phones-tablets/iphones", element: <PhonesAndTablets /> },
      { path: "phones-tablets/windows-phones", element: <PhonesAndTablets /> },
      { path: "phones-tablets/basic-phones", element: <PhonesAndTablets /> },

      { path: "phones-tablets/android-tablets", element: <PhonesAndTablets /> },
      { path: "phones-tablets/ipads", element: <PhonesAndTablets /> },
      { path: "phones-tablets/windows-tablets", element: <PhonesAndTablets /> },
      { path: "phones-tablets/kids-tablets", element: <PhonesAndTablets /> },

      { path: "phones-tablets/cases", element: <PhonesAndTablets /> },
      {
        path: "phones-tablets/screen-protectors",
        element: <PhonesAndTablets />,
      },
      { path: "phones-tablets/chargers", element: <PhonesAndTablets /> },
      { path: "phones-tablets/power-banks", element: <PhonesAndTablets /> },
      { path: "phones-tablets/holders", element: <PhonesAndTablets /> },
      { path: "phones-tablets/memory-cards", element: <PhonesAndTablets /> },
      { path: "phones-tablets/batteries", element: <PhonesAndTablets /> },

      { path: "phones-tablets/tablet-cases", element: <PhonesAndTablets /> },
      { path: "phones-tablets/stylus-pens", element: <PhonesAndTablets /> },
      { path: "phones-tablets/keyboards", element: <PhonesAndTablets /> },
      { path: "phones-tablets/tablet-stands", element: <PhonesAndTablets /> },

      { path: "phones-tablets/smart-watches", element: <PhonesAndTablets /> },
      {
        path: "phones-tablets/fitness-trackers",
        element: <PhonesAndTablets />,
      },
      { path: "phones-tablets/smart-bands", element: <PhonesAndTablets /> },
      {
        path: "phones-tablets/wearable-accessories",
        element: <PhonesAndTablets />,
      },

      {
        path: "phones-tablets/bluetooth-headphones",
        element: <PhonesAndTablets />,
      },
      { path: "phones-tablets/earbuds", element: <PhonesAndTablets /> },
      {
        path: "phones-tablets/wired-headphones",
        element: <PhonesAndTablets />,
      },
      {
        path: "phones-tablets/bluetooth-speakers",
        element: <PhonesAndTablets />,
      },
      { path: "phones-tablets/car-speakers", element: <PhonesAndTablets /> },

      { path: "phones-tablets/modems", element: <PhonesAndTablets /> },
      { path: "phones-tablets/wi-fi-boosters", element: <PhonesAndTablets /> },
      { path: "phones-tablets/mobile-hotspots", element: <PhonesAndTablets /> },

      { path: "phones-tablets/screens", element: <PhonesAndTablets /> },
      { path: "phones-tablets/motherboards", element: <PhonesAndTablets /> },
      { path: "phones-tablets/speakers", element: <PhonesAndTablets /> },
      { path: "phones-tablets/camera-lenses", element: <PhonesAndTablets /> },

      { path: "phones-tablets/power-adapters", element: <PhonesAndTablets /> },
      { path: "phones-tablets/charging-docks", element: <PhonesAndTablets /> },
      {
        path: "phones-tablets/wireless-chargers",
        element: <PhonesAndTablets />,
      },
      { path: "phones-tablets/car-chargers", element: <PhonesAndTablets /> },

      { path: "phones-tablets/samsung", element: <PhonesAndTablets /> },
      { path: "phones-tablets/apple", element: <PhonesAndTablets /> },
      { path: "phones-tablets/infinix", element: <PhonesAndTablets /> },
      { path: "phones-tablets/tecno", element: <PhonesAndTablets /> },
      { path: "phones-tablets/xiaomi", element: <PhonesAndTablets /> },
      { path: "phones-tablets/oppo", element: <PhonesAndTablets /> },
      { path: "phones-tablets/huawei", element: <PhonesAndTablets /> },
      { path: "phones-tablets/itel", element: <PhonesAndTablets /> },
    ],

    supermarket: [
      // 🛒 Supermarket Subcategories
      { path: "supermarket/beverages", element: <Supermarket /> },
      { path: "supermarket/food", element: <Supermarket /> },
      { path: "supermarket/cleaning", element: <Supermarket /> },
      { path: "supermarket/personal-care", element: <Supermarket /> },
    ],
  },
};

export default routesConfig;
