import productGps from "@/assets/product-gps.jpeg";
import productVltd from "@/assets/product-vltd.jpg";
import productDashcam from "@/assets/product-dashcam.jpg";
import productCctv from "@/assets/product-cctv.jpg";
import productBiometric from "@/assets/product-biometric.jpg";
import productCertification from "@/assets/product-certification.jpg";
import productWirelessGps from "@/assets/product-wireless-gps.jpg";
import productBiometric1 from "@/assets/product-biometric1.jpeg";
import productBiometric2 from "@/assets/product-biometric2.jpeg";
import productBiometric3 from "@/assets/product-biometric3.jpeg";
import productCctv1 from "@/assets/product-cctv1.jpeg";
import productCctv2 from "@/assets/product-cctv2.jpeg";
import productCctv3 from "@/assets/product-cctv3.png";
import productGps2 from "@/assets/product-gps2.jpeg";
import productGps3 from "@/assets/product-gps3.jpeg";
import productGps4 from "@/assets/product-gps4.jpeg";
import productGps5 from "@/assets/product-gps5.jpeg";
import productGps6 from "@/assets/product-gps6.jpeg";
import productDashcam1 from "@/assets/product-dashcam1.jpeg";
import productDashcam2 from "@/assets/product-dashcam2.jpeg";
import productDashcam3 from "@/assets/product-dashcam3.jpeg";


export interface Product {
  name: string;
  price: string;
  image: string;
  category: string;
  features: string[];
}

export const products: Product[] = [
  {
    name: "Wired GPS Tracker",
    price: "₹3,499",
    image: productGps,
    category: "GPS Trackers",
    features: [
      "Real-time vehicle tracking",
      "Wired installation for reliability",
      "ACC Status Monitoring",
      "Geo-fencing alerts",
      "Speed monitoring",
      "Route history playback",
    ],
  },
  {
    name: "Wireless GPS Tracker",
    price: "₹4,999",
    image: productGps2,
    category: "GPS Trackers",
    features: [
      "Wireless portable tracking",
      "Engine cut off remotely",
      "Real-Time Tracking",
      "ACC status monitoring",
      "Geo-fence boundary alerts",
      "Over-speed alerts",
      "360° degree street view ",
      "History playback & reports",
    ],
  },
  {
    name: "Wired GPS (Voice + Track)",
    price: "₹6,999",
    image: productGps3,
    category: "GPS Trackers",
    features: [
      "Voice monitoring capability",
      "Real-time GPS tracking",
      "Wired installation",
      "ACC status monitoring",
      "Geo-fencing alerts",
      "Over-speed alerts",
      "History playback",
      
    ],
  },
  {
    name: "Wireless GPS (Voice + Track)",
    price: "₹5,999",
    image: productGps4,
    category: "GPS Trackers",
    features: [
      "Voice + tracking wireless",
      "Magnetic mount portable",
      "Two-way audio",
      "Real-time location sharing",
      "Long-lasting battery",
      "Tamper & motion detection",
      "Mobile app control",
      "Discreet compact design",
    ],
  },
  {
    name: "Wireless GPS Magnet",
    price: "₹4,999",
    image: productGps5,
    category: "GPS Trackers",
    features: [
      "Strong magnetic mount",
      "OBD Connecting",
      "voice mountaining",
      "Real-time tracking",
      "Geo-fence alerts",
      "Over-speed alerts",
      "360° street view visual",
      "90 Days history playback",
    ],
  },
  {
    name: "VLTD AIS140 Taxi Board GPS",
    price: "₹11,999",
    image: productGps6,
    category: "GPS Trackers",
    features: [
      "AIS 140 certified device",
      "2 years RTO government certification validity",
      "2 years recharge with subscription",
      "Real-time vehicle tracking",
      "Emergency SOS panic button",
      "ACC status monitoring",
      "Over-speed alerts",
      "360° street view visual",
      "90 day's history playback",
    ],
  },
  {
    name: "A500s Pro Plus + Dash Camera",
    price: "₹11,999-14,999",
    image: productDashcam1,
    category: "Car Dash Cameras",
    features: [
      "1944P ultra HD recording",
      "Built-in GPS tracking",
      "ADAS driver assistance",
      "Night vision capability",
      "WiFi = Mobile app control",
      "Parking mode surveillance",
      "optional rear camera support",
      "Date & time stamp overlay",
    ],
  },
  {
    name: "Qubo Smart Dash Camera",
    price: "₹6,499-8,499",
    image: productDashcam2,
    category: "Car Dash Cameras",
    features: [
      "Full HD 1080P recording",
      "140 degrees wide angle lens",
      "G-sensor",
      "Loop recording",
      "Night vision sensors",
      "G-sensor auto save",
      "Mobile app support",
      "Compact sleek design",
    ],
  },
  {
    name: "Rearview Dash Camera",
    price: "₹19,999",
    image: productDashcam3,
    category: "Car Dash Cameras",
    features: [
      "3K ultra HD recording",
      "Dual HDR",
      "Front + Rear cameras",
      "Built-in-GPS",
      "Parking Monitoring",
      "Motion and locks accident footage",
      "9.35 touch mirror screen",
      "G-sensor-detects",
    ],
  },
  {
    name: "IP Dome Camera",
    price: "Contact Us",
    image: productCctv1,
    category: "CC Camera",
    features: [
      "High-resolution IP camera",
      "4MP HD video quality",
      "Night vision (30m-40m)",
      "Motion detection alerts",
      "Mobile app live view",
      "weather proof design",
      "Remote viewing via internet",
    ],
  },
  {
    name: " PTZ WiFi Smart Camera",
    price: "Contact Us",
    image: productCctv2,
    category: "CC Camera",
    features: [
      "WiFi enabled smart cam",
      "360° pan-tilt-zoom control",
      "Full HD/4MP video quality",
      "Two way audio (Mic&Speaker)",
      "Motion tracking",
      "Night vision",
      "Mobile app monitoring",
      "Easy plug & play setup",
    ],
  },
  {
    name: "ColourVu Camera",
    price: "Contact Us",
    image: productCctv3,
    category: "CC Camera",
    features: [
      "24/7 full-color imaging",
      "Full night color recording",
      "5MP ultra HD video",
      "Smart motion",
      "Wide angle view",
      "High bright LED night",
      "Weatherproof camera",
      "Wide-angle coverage",
    ],
  },
  {
    name: "Aadhar Base Biometric",
    price: "₹31,999",
    image: productBiometric1,
    category: "Biometrics",
    features: [
      "Fingerprint and face authentication",
      "Iris recognition",
      "Attendance & Access control",
      "Aadhar number verification",
      "Real-time authentication",
      "eKYC service and government approved",
      "High security and encryption",
      "Multi-device compatibility",
    ],
  },
  {
    name: "ESSL Face & Fingerprint Biometric",
    price: "Contact Us",
    image: productBiometric2,
    category: "Biometrics",
    features: [
      "Face + fingerprint verification",
      "Face recognition technology",
      "Fingerprint scanner",
      "Attendance management",
      "High storage capacity",
      "Fast identification speed",
      "USB & TCP/IP connectivity",
      "Access control support",
    ],
  },
  {
    name: "Cloud Based Biometric",
    price: "Contact Us",
    image: productBiometric3,
    category: "Biometrics",
    features: [
      "Cloud-based system",
      "WIFI connectivity",
      "Bluetooth support",
      "Mobile app sync",
      "Fingerprint Authentication + Face recognition",
      "Integrated payroll system",
      "Plug & play installation",
      "Access control support",
    ],
  },
  {
    name: "VLTD AIS140 Taxi RTO Certificate",
    price: "₹11,599",
    image: productCertification,
    category: "Certification",
    features: [
      "RTO approved certification",
      "AIS 140 VLTD compliant",
      "Taxi board vehicle cert",
      "Government recognized",
      "Includes GPS device",
      "Pan-India valid",
      "Quick processing time",
      "Complete documentation",
    ],
  },
  {
    name: "Mining AIS140 GPS Certification",
    price: "₹7,499",
    image: productCertification,
    category: "Certification",
    features: [
      "Mining vehicle certified",
      "AIS 140 GPS compliant",
      "Government approved cert",
      "Includes GPS installation",
      "DGMS mining standard",
      "Pan-India registration",
      "Fast turnaround time",
      "Full documentation support",
    ],
  },
];

export const categories = ["All", "GPS Trackers", "Car Dash Cameras", "CC Camera", "Biometrics", "Certification"];
