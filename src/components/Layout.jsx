import React, { Children } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import SlideBar from "./Slidebar";
import Brand from "./Brand";
import Upload from "./Upload";
import Fashion from "../ListedItem/Fashion";
import Appliances from "../ListedItem/Appliances";
import { ImageStatus } from "./HeadingImage";
import BabyProducts from "../ListedItem/BabyProducts";
import Computing from "../ListedItem/Computing";
import Electronics from "../ListedItem/Electronics";
import Gameing from "../ListedItem/Gaming";
import HealthAndBeauty from "../ListedItem/HealthAndBeauty";
import HomeAndOffice from "../ListedItem/HomeAndOffice";
import PhonesAndTablets from "../ListedItem/PhonesAndTablets";
import Profile from "../ListedItem/Profile";
import Supermarket from "../ListedItem/Supermarket";
import CreateSell from "../ListedItem/CreateSell";
import WaterHeater from "../Categories/AppliancesCategories/Apl.WaterHeater";
import NewbornCloth from "../Categories/BabyProCate/NewBornCloth";
import Friend from "../ListedItem/Friend";
import MarketPlace from "./MarketPlace";
import Message from "./Message";
import Video from "./Video";
import Sigin from "./Sigin";
import Registration from "./Registration";
import Status from "./Status";
import Login from "./Login";
import BrandSecTwo from "./BrandSecTwo";
import Settings from "./Setting";
import Help from "./Help";
import About from "./About";
import Feedback from "./Feedback";
import SaveProduct from "../ListedItem/SaveProduct";
import Logout from "./Logout";

function Layout({ children }) {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/" || pathname === "/marketplace";
  const isBlankPage = [
    "/signin",
    "/registration",
    "/login",
    "/status",
    "/feedback",
    "/logout",
  ].includes(pathname);

  const noSlidebar = [
    "/profile",
    "/help",
    "/about",
    "/friend",
    "/message",
    "/video",
  ].includes(pathname);
  const isListPage = [
    "/upload",
    "/saveProduct",
    "/marketPlace",
    "/settings",

    "/appliances",
    "/babyProducts",
    "/computing",
    "/electronics",
    "/fashion",
    "/gaming",
    "/healthandbeauty",
    "/homeandoffice",
    "/phonesandtablets",
    "/supermarket",
    "/createsell",

    /* Categories */
    "/appliances/refrigerators",
    "/appliances/washing-machines",
    "/appliances/air-conditioners",
    "/appliances/generators",
    "/appliances/cookers",
    "/appliances/dishwashers",
    "/appliances/water-dispensers",
    "/appliances/microwaves",

    "/appliances/blenders",
    "/appliances/kettles",
    "/appliances/toasters",
    "/appliances/coffee-makers",
    "/appliances/rice-cookers",
    "/appliances/food-processors",
    "/appliances/juicers",
    "/appliances/electric-cooktops",

    "/appliances/fans",
    "/appliances/vacuum-cleaners",
    "/appliances/irons",
    "/appliances/air-purifiers",
    "/appliances/dehumidifiers",
    "/appliances/heaters",

    "/appliances/smart-tvs",
    "/appliances/smart-speakers",
    "/appliances/smart-lighting",
    "/appliances/robot-vacuums",

    "/appliances/ups",
    "/appliances/solar-panels",
    "/appliances/stabilizers",
    "/appliances/surge-protectors",

    "/appliances/steam-cleaners",
    "/appliances/dryers",
    "/appliances/ironing-boards",
    "/appliances/cleaning-kits",

    "/appliances/water-heaters",
    "/appliances/sewing-machines",
    "/appliances/humidifiers",
    "/appliances/mosquito-killers",
    "/appliances/security-alarms",

    "/appliances/lg",
    "/appliances/samsung",
    "/appliances/hisense",
    "/appliances/philips",
    "/appliances/scanfrost",
    "/appliances/panasonic",
    "/appliances/haier",
    "/appliances/steam-cleaners",
    "/appliances/humidifiers",
    "/appliances/mosquito-killers",
    "/appliances/security-alarms",

    //BabyProduct

    "/babyProducts/newborn-clothing",
    "/babyProducts/bodysuits",
    "/babyProducts/sleepwear",
    "/babyProducts/socks",
    "/babyProducts/shoes",
    "/babyProducts/bibs",

    "/babyProducts/lotion",
    "/babyProducts/soap",
    "/babyProducts/diapers",
    "/babyProducts/diaper-cream",
    "/babyProducts/baby-powder",
    "/babyProducts/oral-care",
    "/babyProducts/first-aid",

    "/babyProducts/feeding-bottles",
    "/babyProducts/breast-pumps",
    "/babyProducts/nursing-pillows",
    "/babyProducts/bottle-warmers",
    "/babyProducts/pacifiers",
    "/babyProducts/high-chairs",

    "/babyProducts/strollers",
    "/babyProducts/car-seats",
    "/babyProducts/carriers",
    "/babyProducts/diaper-bags",
    "/babyProducts/playpens",

    "/babyProducts/cots",
    "/babyProducts/mattresses",
    "/babyProducts/mosquito-nets",
    "/babyProducts/changing-tables",
    "/babyProducts/baby-monitors",
    "/babyProducts/night-lights",

    "/babyProducts/soft-toys",
    "/babyProducts/educational-toys",
    "/babyProducts/play-mats",
    "/babyProducts/blocks",
    "/babyProducts/musical-toys",

    "/babyProducts/bath-tubs",
    "/babyProducts/towels",
    "/babyProducts/bath-thermometers",
    "/babyProducts/safety-gates",
    "babyProducts/corner-protectors",

    "/babyProducts/baby-formula",
    "/babyProducts/baby-cereal",
    "/babyProducts/food-storage",
    "/babyProducts/bottle-brushes",

    "/babyProducts/pampers",
    "/babyProducts/aveeno-baby",
    "/babyProducts/johnsons",
    "/babyProducts/milton",
    "/babyProducts/huggies",
    "/babyProducts/tommee-tippee",

    // computers
    "/computing/laptops",
    "/computing/gaming-laptops",
    "/computing/business-laptops",
    "/computing/macbooks",
    "/computing/chromebooks",
    "/computing/refurbished-laptops",

    "/computing/desktops",
    "/computing/monitors",
    "/computing/all-in-one",
    "/computing/workstations",
    "/computing/mini-pcs",

    "/computing/mouse",
    "/computing/keyboards",
    "/computing/flash-drives",
    "/computing/hard-drives",
    "/computing/usb-hubs",
    "/computing/laptop-bags",

    "/computing/ram",
    "/computing/ssd",
    "/computing/graphics-cards",
    "/computing/motherboards",
    "/computing/processors",
    "/computing/power-supplies",

    "/computing/printers",
    "/computing/scanners",
    "/computing/toners",
    "/computing/photo-paper",
    "/computing/label-printers",

    "/computing/routers",
    "/computing/modems",
    "/computing/network-switches",
    "/computing/wifi-extenders",
    "/computing/ethernet-cables",

    "/computing/os",
    "/computing/office",
    "/computing/antivirus",
    "/computing/design-software",
    "/computing/developer-tools",

    "/computing/webcams",
    "/computing/headsets",
    "/computing/microphones",
    "/computing/speakers",
    "/computing/monitors",

    "/computing/hp",
    "/computing/dell",
    "/computing/lenovo",
    "/computing/apple",
    "/computing/asus",
    "/computing/acer",
    "/computing/msi",

    //electronic

    "/electronics/smart-tvs",
    "/electronics/led-tvs",
    "/electronics/oled-tvs",
    "/electronics/curved-tvs",
    "/electronics/tv-accessories",

    "/electronics/home-theater",
    "/electronics/soundbars",
    "/electronics/bluetooth-speakers",
    "/electronics/headphones",
    "/electronics/microphones",
    "/electronics/car-audio",

    "/electronics/digital-cameras",
    "/electronics/dslr-cameras",
    "/electronics/cctv-cameras",
    "/electronics/camera-lenses",
    "/electronics/drones",
    "/electronics/camera-accessories",

    "/electronics/playstation",
    "/electronics/xbox",
    "/electronics/nintendo",
    "/electronics/vr",
    "/electronics/controllers",
    "/electronics/gaming-accessories",

    "/electronics/laptops",
    "/electronics/desktops",
    "/electronics/monitors",
    "/electronics/keyboards",
    "/electronics/printers",
    "/electronics/flash-drives",

    "/electronics/smart-speakers",
    "/electronics/smart-watches",
    "/electronics/home-automation",
    "/electronics/security-systems",

    "/electronics/stabilizers",
    "/electronics/surge-protectors",
    "/electronics/ups",
    "/electronics/extension-cords",
    "/electronics/batteries",

    "/electronics/modems",
    "/electronics/network-switches",
    "/electronics/wifi-extenders",
    "/electronics/ethernet-cables",

    "/electronics/projectors",
    "/electronics/media-players",
    "/electronics/dvd-players",
    "/electronics/antennas",

    "/electronics/samsung",
    "/electronics/sony",
    "/electronics/lg",
    "/electronics/hisense",
    "/electronics/panasonic",
    "/electronics/bose",
    "/electronics/jbl",

    //fashion

    "/fashion/mens-shirts",
    "/fashion/mens-trousers",
    "/fashion/mens-suits",
    "/fashion/mens-shoes",
    "/fashion/mens-tshirts",
    "/fashion/mens-underwear",
    "/fashion/mens-jackets",
    "/fashion/mens-accessories",

    "/fashion/womens-dresses",
    "/fashion/womens-tops",
    "/fashion/womens-jeans",
    "/fashion/womens-shoes",
    "/fashion/womens-bags",
    "/fashion/womens-lingerie",
    "/fashion/womens-accessories",
    "/fashion/womens-outerwear",

    "/fashion/boys-clothing",
    "/fashion/girls-clothing",
    "/fashion/baby-wear",
    "/fashion/kids-shoes",
    "/fashion/school-bags",
    "/fashion/kids-accessories",

    "/fashion/sneakers",
    "/fashion/heels",
    "/fashion/loafers",
    "/fashion/slippers",
    "/fashion/boots",

    "/fashion/handbags",
    "/fashion/backpacks",
    "/fashion/wallets",
    "/fashion/watches",
    "/fashion/sunglasses",
    "/fashion/jewelry",
    "/fashion/hats",

    "/fashion/ankara",
    "/fashion/kaftan",
    "/fashion/aso-ebi",
    "/fashion/hijabs",
    "/fashion/head-ties",

    "/fashion/sportswear",
    "/fashion/tracksuits",
    "/fashion/gym-wear",
    "/fashion/sneakers-sports",
    "/fashion/sports-accessories",

    "/fashion/belts",
    "/fashion/ties",
    "/fashion/bracelets",
    "/fashion/rings",
    "/fashion/earrings",
    "/fashion/necklaces",

    "/fashion/nike",
    "/fashion/adidas",
    "/fashion/zara",
    "/fashion/gucci",
    "/fashion/hm",
    "/fashion/prada",
    "/fashion/louis-vuitton",

    //games

    "/gaming/playstation",
    "/gaming/xbox",
    "/gaming/nintendo",
    "/gaming/handhelds",
    "/gaming/retro",
    "/gaming/playstation-games",
    "/gaming/xbox-games",
    "/gaming/nintendo-games",
    "/gaming/pc-games",
    "/gaming/mobile-games",
    "/gaming/download-codes",
    "/gaming/controllers",
    "/gaming/headsets",
    "/gaming/charging-docks",
    "/gaming/memory-cards",
    "/gaming/gaming-chairs",
    "/gaming/cooling-fans",
    "/gaming/gaming-laptops",
    "/gaming/desktops",
    "/gaming/monitors",
    "/gaming/keyboards",
    "/gaming/graphics-cards",
    "/gaming/routers",
    "/gaming/vr-headsets",
    "/gaming/vr-controllers",
    "/gaming/motion-sensors",
    "/gaming/vr-accessories",
    "/gaming/compatible-games",
    "/gaming/action-figures",
    "/gaming/posters",
    "/gaming/apparel",
    "/gaming/mugs",
    "/gaming/keychains",
    "/gaming/playstation-plus",
    "/gaming/xbox-game-pass",
    "/gaming/nintendo-online",
    "/gaming/ea-play",
    "/gaming/steam-wallet",
    "/gaming/gift-cards",
    "/gaming/desks",
    "/gaming/chairs",
    "/gaming/monitor-stands",
    "/gaming/rgb-decor",
    "/gaming/microphones",
    "/gaming/webcams",
    "/gaming/capture-cards",
    "/gaming/ring-lights",
    "/gaming/software",
    "/gaming/sony",
    "/gaming/microsoft",
    "/gaming/nintendo-brand",
    "/gaming/logitech",
    "/gaming/razer",
    "/gaming/redragon",
    "/gaming/asus-rog",
    "/gaming/alienware",

    // health and Beauty

    "/health-beauty/face-creams",
    "/health-beauty/cleansers",
    "/health-beauty/serums",
    "/health-beauty/body-lotions",
    "/health-beauty/sunscreens",
    "/health-beauty/exfoliators",

    "/health-beauty/shampoos",
    "/health-beauty/conditioners",
    "/health-beauty/hair-treatments",
    "/health-beauty/hair-color",
    "/health-beauty/wigs",
    "/health-beauty/styling-tools",

    "/health-beauty/foundation",
    "/health-beauty/lipsticks",
    "/health-beauty/eyeshadow",
    "/health-beauty/makeup-brushes",
    "/health-beauty/removers",

    "/health-beauty/perfumes",
    "/health-beauty/body-sprays",
    "/health-beauty/deodorants",
    "/health-beauty/cologne",
    "/health-beauty/fragrance-sets",

    "/health-beauty/soaps",
    "/health-beauty/body-scrubs",
    "/health-beauty/bath-salts",
    "/health-beauty/handwash",
    "/health-beauty/body-oils",

    "/health-beauty/toothpaste",
    "/health-beauty/toothbrushes",
    "/health-beauty/mouthwash",
    "/health-beauty/whitening",

    "/health-beauty/shaving",
    "/health-beauty/beard-oil",
    "/health-beauty/aftershave",
    "/health-beauty/mens-lotion",
    "/health-beauty/mens-perfume",

    "/health-beauty/vitamins",
    "/health-beauty/herbal",
    "/health-beauty/weight-loss",
    "/health-beauty/sexual-wellness",
    "/health-beauty/first-aid",

    "/health-beauty/sanitary-pads",
    "/health-beauty/feminine-wash",
    "/health-beauty/panty-liners",
    "/health-beauty/wipes",

    "/health-beauty/nivea",
    "/health-beauty/dove",
    "/health-beauty/olay",
    "/health-beauty/loreal",
    "/health-beauty/garnier",
    "/health-beauty/colgate",
    "/health-beauty/oralb",

    //Home and Office

    "/home-office",
    "/home-office/sofas",
    "/home-office/beds",
    "/home-office/wardrobes",
    "/home-office/tables",
    "/home-office/chairs",
    "/home-office/tv-stands",
    "/home-office/office-furniture",

    "/home-office/wall-art",
    "/home-office/mirrors",
    "/home-office/clocks",
    "/home-office/vases",
    "/home-office/plants",
    "/home-office/rugs",
    "/home-office/candles",

    "/home-office/cookware",
    "/home-office/plates",
    "/home-office/mugs",
    "/home-office/cutlery",
    "/home-office/storage",
    "/home-office/tablecloths",
    "/home-office/serving-utensils",

    "/home-office/printers",
    "/home-office/stationery",
    "/home-office/files",
    "/home-office/office-chairs",
    "/home-office/shredders",
    "/home-office/laminators",

    "/home-office/ceiling-lights",
    "/home-office/table-lamps",
    "/home-office/floor-lamps",
    "/home-office/wall-lights",
    "/home-office/led-bulbs",
    "/home-office/outdoor-lighting",

    "/home-office/bedsheets",
    "/home-office/pillows",
    "/home-office/towels",
    "/home-office/blankets",
    "/home-office/mattress-protectors",
    "/home-office/bathroom-sets",

    "/home-office/tools",
    "/home-office/electrical",
    "/home-office/paint",
    "/home-office/plumbing",
    "/home-office/garden-tools",
    "/home-office/safety-equipment",

    "/home-office/brooms",
    "/home-office/mops",
    "/home-office/detergents",
    "/home-office/ironing-boards",
    "/home-office/laundry-baskets",
    "/home-office/air-fresheners",

    "/home-office/smoke-detectors",
    "/home-office/fire-extinguishers",
    "/home-office/surge-protectors",
    "/home-office/door-locks",
    "/home-office/safes",
    "/home-office/motion-sensors",

    "/home-office/storage-boxes",
    "/home-office/hangers",
    "/home-office/waste-bins",
    "/home-office/doormats",
    "/home-office/ironing-accessories",

    "/home-office/ikea",
    "/home-office/hisense",
    "/home-office/samsung",
    "/home-office/lg",
    "/home-office/scanfrost",
    "/home-office/philips",
    "/home-office/orl",
    //phone and tablets
    "/phones-tablets/android-phones",
    "/phones-tablets/iphones",
    "/phones-tablets/windows-phones",
    "/phones-tablets/basic-phones",
    "/phones-tablets/android-tablets",
    "/phones-tablets/ipads",
    "/phones-tablets/windows-tablets",
    "/phones-tablets/kids-tablets",
    "/phones-tablets/cases",
    "/phones-tablets/screen-protectors",
    "/phones-tablets/chargers",
    "/phones-tablets/power-banks",
    "/phones-tablets/holders",
    "/phones-tablets/memory-cards",
    "/phones-tablets/batteries",
    "/phones-tablets/tablet-cases",
    "/phones-tablets/stylus-pens",
    "/phones-tablets/keyboards",
    "/phones-tablets/tablet-stands",
    "/phones-tablets/smart-watches",
    "/phones-tablets/fitness-trackers",
    "/phones-tablets/smart-bands",
    "/phones-tablets/wearable-accessories",
    "/phones-tablets/bluetooth-headphones",
    "/phones-tablets/earbuds",
    "/phones-tablets/wired-headphones",
    "/phones-tablets/bluetooth-speakers",
    "/phones-tablets/car-speakers",
    "/phones-tablets/modems",
    "/phones-tablets/wi-fi-boosters",
    "/phones-tablets/mobile-hotspots",
    "/phones-tablets/screens",
    "/phones-tablets/motherboards",
    "/phones-tablets/speakers",
    "/phones-tablets/camera-lenses",
    "/phones-tablets/power-adapters",
    "/phones-tablets/charging-docks",
    "/phones-tablets/wireless-chargers",
    "/phones-tablets/car-chargers",
    "/phones-tablets/samsung",
    "/phones-tablets/apple",
    "/phones-tablets/infinix",
    "/phones-tablets/tecno",
    "/phones-tablets/xiaomi",
    "/phones-tablets/oppo",
    "/phones-tablets/huawei",
    "/phones-tablets/itel",

    // supermarket

    "/supermarket/beverages",
    "/supermarket/food",
    "/supermarket/cleanin",
    "/supermarket/personal-care",
  ].includes(pathname);

  return (
    <div className="min-h-screen w-full bg-white">
      {isBlankPage && pathname === "/signin" && <Sigin />}
      {isBlankPage && pathname === "/status" && <Status />}
      {isBlankPage && pathname === "/feedback" && <Feedback />}

      {isBlankPage && pathname === "/registration" && <Registration />}
      {isBlankPage && pathname === "/login" && <Login />}
      {isBlankPage && pathname === "/logout" && <Logout />}

      {(isHomePage || isListPage || noSlidebar) && <Navbar />}

      {pathname === "/profile" && <Profile />}
      {pathname === "/message" && <Message />}
      {pathname === "/video" && <Video />}
      {pathname === "/help" && <Help />}
      {pathname === "/about" && <About />}

      {pathname === "/friend" && <Friend />}
      {(isHomePage || isListPage) && (
        <nav className=" grid grid-cols-[300px_1fr_auto] w-full gap-4  p-5 ">
          <SlideBar />
          <div className="flex flex-row no-wrap gap-4">
            {isHomePage && (
              <>
                <section className=" bg-gray p-4 mb-4">
                  <div>
                    <ImageStatus />
                    <Brand />
                  </div>
                </section>

                <section className="bg-gray   ">
                  <BrandSecTwo />
                </section>
              </>
            )}
            {isListPage && (
              <nav className="  w-full gap-2  p-2 ">
                <div>
                  {pathname === "/upload" && (
                    <nav className=" block w-full gap-2  p-2">
                      <Upload />
                    </nav>
                  )}

                  {pathname === "/settings" && (
                    <nav className=" block w-full gap-4  p-5">
                      <Settings />
                    </nav>
                  )}
                </div>

                <div>
                  {pathname === "/appliances" && (
                    <nav className="block  w-full gap-4  p-5">
                      <Appliances />
                    </nav>
                  )}
                  {pathname === "/babyProducts" && (
                    <nav className=" block w-full gap-4  p-5">
                      <BabyProducts />
                    </nav>
                  )}
                  {pathname === "/fashion" && (
                    <nav className=" block w-full gap-4  p-5">
                      <Fashion />
                    </nav>
                  )}
                  {pathname === "/computing" && (
                    <nav className=" block w-full gap-4  p-5">
                      <Computing />
                    </nav>
                  )}
                  {pathname === "/electronics" && (
                    <nav className=" block w-full gap-4  p-5">
                      <Electronics />
                    </nav>
                  )}
                  {pathname === "/gaming" && (
                    <nav className=" block w-full gap-4  p-5">
                      <Gameing />
                    </nav>
                  )}{" "}
                  {pathname === "/healthandbeauty" && (
                    <nav className=" block w-full gap-4  p-5">
                      <HealthAndBeauty />
                    </nav>
                  )}
                  {pathname === "/homeandoffice" && (
                    <nav className=" block w-full gap-4  p-5">
                      <HomeAndOffice />
                    </nav>
                  )}{" "}
                  {pathname === "/phonesandtablets" && (
                    <nav className=" block w-full gap-4  p-5">
                      <PhonesAndTablets />
                    </nav>
                  )}{" "}
                  {pathname === "/supermarket" && (
                    <nav className=" block w-full gap-4  p-5">
                      <Supermarket />
                    </nav>
                  )}{" "}
                  {pathname === "/createsell" && (
                    <nav className=" block w-full gap-4  p-5">
                      <CreateSell />
                    </nav>
                  )}
                  {pathname === "/saveProduct" && (
                    <nav className=" block w-full gap-4  p-5">
                      <SaveProduct />
                    </nav>
                  )}
                  {pathname === "/marketPlace" && (
                    <nav className=" block w-full gap-4  p-5">
                      <MarketPlace />
                    </nav>
                  )}
                  {pathname === "/appliances/water-heaters" && <WaterHeater />}
                  {pathname === "/babyProducts/newborn-clothing" && (
                    <NewbornCloth />
                  )}
                  {pathname === "/babyProducts/tommee-tippee" && (
                    <NewbornCloth />
                  )}
                </div>
              </nav>
            )}
          </div>
        </nav>
      )}

      <></>
      <main>{children}</main>
    </div>
  );
}

export default Layout;
