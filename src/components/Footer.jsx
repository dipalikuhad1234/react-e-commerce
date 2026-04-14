import { FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa6";
import { ui } from "../styles/commonClasses";
const footerMenus = [
  {
    title: "COMPANY",
    menu: ["About", "Features", "Works", "Career"],
  },
  {
    title: "HELP",
    menu: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    menu: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "RESOURCES",
    menu: [
      "Free eBooks",
      "Development Tutorial",
      "How-to Blog",
      "Youtube Playlist",
    ],
  },
];
const paymentIcons = [
  { src: "/public/assets/images/visa.svg", alt: "visa" },
  { src: "/public/assets/images/master.svg", alt: "mastercard" },
  { src: "/public/assets/images/paypal.svg", alt: "paypal" },
  { src: "/public/assets/images/applepay.svg", alt: "apple pay" },
  { src: "/public/assets/images/googlepay.svg", alt: "google pay" },
];

const Footer = () => {
  return (
    <>
      <div className={ui.container}>
        <div className="bg-black text-white rounded-3xl p-5 sm:p-12 flex flex-col lg:flex-row justify-between items-center gap-6 -mb-27 relative z-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-extrabold leading-8 lg:leading-none">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center bg-white text-black px-4 py-2.5 rounded-full">
              <span className="text-gray-500">✉️</span>
              <input
                type="text"
                placeholder="Enter your email address"
                className="ml-3 w-full bg-transparent outline-none"
              />
            </div>

            <button className="bg-white text-black py-2.5 rounded-full font-semibold">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>
      <footer className="w-full bg-[#F2F0F1] pb-10 pt-33 sm:pt-35">
        <div
          className={`${ui.container} grid grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-10`}
        >
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <h3 className="text-2xl font-extrabold">SHOP.CO</h3>
            <p className="text-gray-600 mt-3 sm:mt-4 max-w-xs">
              We have clothes that suit your style and which you’re proud to
              wear. From women to men.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-4 sm:mt-6">
              <div className={ui.socialIcons}>
                <FaTwitter />
              </div>
              <div className={ui.socialIcons}>
                <FaFacebookF />
              </div>
              <div className={ui.socialIcons}>
                <FaInstagram />
              </div>
              <div className={ui.socialIcons}>
                <FaPinterestP />
              </div>
            </div>
          </div>

          {/* Footer Menus */}
          {footerMenus.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold mb-4">{section.title}</h4>
              <ul className="space-y-2 text-gray-600">
                {section.menu.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar*/}
        <div className="max-w-[1240px] mx-auto px-2 md:px-4 mt-9 flex flex-col lg:flex-row justify-between items-center border-t border-gray-300 pt-5 gap-4">
          <p className="text-gray-600 text-sm">
            Shop.co © 2000–2023, All Rights Reserved
          </p>
          <div className="flex gap-2">
            {paymentIcons.map((icon) => (
              <div
                className=" bg-white rounded-md flex items-center justify-center p-2"
                key={icon.alt}
              >
                <img src={icon.src} alt={icon.alt} />
              </div>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
