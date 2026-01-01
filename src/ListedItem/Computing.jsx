import React from "react";
import { Link } from "react-router-dom";

function Computing() {
  const categories = [
    {
      title: "Laptops",
      links: [
        { name: "All Laptops", path: "laptops" },
        { name: "Gaming Laptops", path: "gaming-laptops" },
        { name: "Business Laptops", path: "business-laptops" },
        { name: "MacBooks", path: "macbooks" },
        { name: "Chromebooks", path: "chromebooks" },
        { name: "Refurbished Laptops", path: "refurbished-laptops" },
      ],
    },
    {
      title: "Desktops & Monitors",
      links: [
        { name: "Desktop Computers", path: "desktops" },
        { name: "Monitors", path: "monitors" },
        { name: "All-in-One PCs", path: "all-in-one" },
        { name: "Workstations", path: "workstations" },
        { name: "Mini PCs", path: "mini-pcs" },
      ],
    },
    {
      title: "Computer Accessories",
      links: [
        { name: "Mouse", path: "mouse" },
        { name: "Keyboards", path: "keyboards" },
        { name: "Flash Drives", path: "flash-drives" },
        { name: "External Hard Drives", path: "hard-drives" },
        { name: "USB Hubs & Cables", path: "usb-hubs" },
        { name: "Laptop Bags & Sleeves", path: "laptop-bags" },
      ],
    },
    {
      title: "Components & Storage",
      links: [
        { name: "Memory (RAM)", path: "ram" },
        { name: "SSD & Hard Drives", path: "ssd" },
        { name: "Graphics Cards (GPU)", path: "graphics-cards" },
        { name: "Motherboards", path: "motherboards" },
        { name: "Processors (CPU)", path: "processors" },
        { name: "Power Supplies", path: "power-supplies" },
      ],
    },
    {
      title: "Printers & Scanners",
      links: [
        { name: "Printers", path: "printers" },
        { name: "Scanners", path: "scanners" },
        { name: "Toners & Ink Cartridges", path: "toners" },
        { name: "Photo Paper", path: "photo-paper" },
        { name: "Label Printers", path: "label-printers" },
      ],
    },
    {
      title: "Networking",
      links: [
        { name: "Routers", path: "routers" },
        { name: "Modems", path: "modems" },
        { name: "Network Switches", path: "network-switches" },
        { name: "Wi-Fi Extenders", path: "wifi-extenders" },
        { name: "Ethernet Cables", path: "ethernet-cables" },
      ],
    },
    {
      title: "Software",
      links: [
        { name: "Operating Systems", path: "os" },
        { name: "Office & Productivity", path: "office" },
        { name: "Antivirus & Security", path: "antivirus" },
        { name: "Design & Editing Software", path: "design-software" },
        { name: "Developer Tools", path: "developer-tools" },
      ],
    },
    {
      title: "Peripherals",
      links: [
        { name: "Webcams", path: "webcams" },
        { name: "Headsets", path: "headsets" },
        { name: "Microphones", path: "microphones" },
        { name: "Speakers", path: "speakers" },
        { name: "Monitors", path: "monitors" },
      ],
    },
    {
      title: "Brands",
      links: [
        { name: "HP", path: "hp" },
        { name: "Dell", path: "dell" },
        { name: "Lenovo", path: "lenovo" },
        { name: "Apple", path: "apple" },
        { name: "ASUS", path: "asus" },
        { name: "Acer", path: "acer" },
        { name: "MSI", path: "msi" },
      ],
    },
  ];

  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold mb-4">Show Categories</h3>

      <ul className="flex flex-row flex-wrap gap-4">
        {categories.map((category, index) => (
          <li key={index} className="relative group">
            {category.title}
            <ul className="hidden absolute group-hover:block bg-gray-200 p-2 rounded shadow-md z-10">
              {category.links.map((link, idx) => (
                <li key={idx}>
                  <Link to={`/computing/${link.path}`}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Computing;
