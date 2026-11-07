
import Link from "next/link";

const productCategories = [
    { label: "Valves", href: "/products/valves" },
    { label: "Fasteners", href: "/products/fasteners" },
    { label: "Pipe Fittings", href: "/products/pipe-fittings" },
    { label: "Gasket & Sealing", href: "/products/gasket-sealing" },
    { label: "Pumps", href: "/products/pumps" },
    { label: "Tools & Tackles", href: "/products/tools-tackles" },
    {
        label: "Industrial Paint Equipment",
        href: "/products/industrial-paint-equipment",
    },
    {
        label: "MRO & General Supplies",
        href: "/products/mro-general-supplies",
    },
];

export default function SiteFooter() {
    return (
        <footer className="site-footer" id="contact">

            {/* Brand */}
            <div className="footer-column footer-brand-column">
                <Link href="/" className="brand footer-brand">
                    <span className="brand-symbol">
                        J<span>E</span>
                    </span>

                    <span className="brand-copy">
                        JACKSUN
                        <br />
                        ENGIMECH
                    </span>
                </Link>

                <p className="footer-tagline">
                    ONE-STOP SOLUTION
                    <br />
                    UNDER ONE ROOF.
                </p>

                <p className="footer-description">
                    Engineering products, industrial supplies and solutions
                    you can rely on.
                </p>

                <a
                    href="/documents/JEC-Company-Profile.pdf"
                    download="Jacksun-Engimech-Company-Profile.pdf"
                    className="footer-profile-link"
                >
                    <span>Download Company Profile</span>
                    <span className="footer-action-icon download-icon">↓</span>
                </a>

                {/* <a
                    href="/documents/JEC-Company-Profile.pdf"
                    download="Jacksun-Engimech-Company-Profile.pdf"
                    className="footer-profile-link"
                >
                    Download Company Profile
                    <span>↓</span>
                </a> */}

            </div>

            {/* Explore */}
            <div className="footer-column">
                <h3 className="footer-heading">EXPLORE</h3>

                <nav className="footer-links" aria-label="Explore">
                    <Link href="/">Home</Link>
                    <Link href="/about">About Us</Link>
                    <Link href="/products">Products</Link>
                    <Link href="/contact">Contact</Link>
                </nav>
            </div>

            {/* Product Categories */}
            <div className="footer-column">
                <h3 className="footer-heading">PRODUCT CATEGORIES</h3>

                <nav
                    className="footer-links"
                    aria-label="Product categories"
                >
                    {productCategories.map((category) => (
                        <Link href={category.href} key={category.href}>
                            {category.label}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Get in Touch */}
            <div className="footer-column">
                <h3 className="footer-heading">GET IN TOUCH</h3>

                <div className="footer-contact-group">
                    <span className="footer-contact-name">DIVYESH PATEL</span>
                    <a href="tel:+917383349795" className="footer-action-link">
                        <span>+91 73833 49795</span>
                        <span className="footer-action-icon phone-icon">↗</span>
                    </a>
                </div>

                {/* <div className="footer-contact-group">
                    <span className="footer-contact-name">
                        DIVYESH PATEL
                    </span>
                    <a href="tel:+917383349795">
                        +91 73833 49795
                    </a>
                </div> */}

                <div className="footer-contact-group">
                    <span className="footer-contact-name">MIHIR BAVRAVA</span>
                    <a href="tel:+919316447370" className="footer-action-link">
                        <span>+91 93164 47370</span>
                        <span className="footer-action-icon phone-icon">↗</span>
                    </a>
                </div>


                {/* <div className="footer-contact-group">
                    <span className="footer-contact-name">
                        MIHIR BAVRAVA
                    </span>
                    <a href="tel:+919316447370">
                        +91 93164 47370
                    </a>
                </div> */}

                <div className="footer-contact-group">
                    <span className="footer-contact-name">EMAIL</span>
                    <a
                        href="mailto:jacksunengimech@gmail.com"
                        className="footer-action-link"
                    >
                        <span>jacksunengimech@gmail.com</span>
                        <span className="footer-action-icon email-icon">↗</span>
                    </a>
                </div>

                {/* <div className="footer-contact-group">
                    <span className="footer-contact-name">
                        EMAIL
                    </span>
                    <a href="mailto:jacksunengimech@gmail.com">
                        jacksunengimech@gmail.com
                    </a>
                </div> */}

                <a
                    className="footer-social-link footer-action-link"
                    href="https://www.instagram.com/jacksunengimech/"
                    target="_blank"
                    rel="noreferrer"
                >
                    <span>Instagram</span>
                    <span className="footer-action-icon instagram-icon">↗</span>
                </a>

                {/* <a
                    className="footer-social-link"
                    href="https://www.instagram.com/jacksunengimech/"
                    target="_blank"
                    rel="noreferrer"
                >
                    Instagram ↗
                </a> */}
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} JACKSUN ENGIMECH</span>

                <span>GSTIN: 24AVZPV4693A1ZX</span>

                <span>ENGINEERING · SURVEYING · SOLUTIONS</span>
            </div>

        </footer>
    );
}




// import Link from "next/link";

// export default function SiteFooter() {
//     return (
//         <footer className="site-footer" id="contact">
//             <Link href="/" className="brand footer-brand">
//                 <span className="brand-symbol">
//                     J<span>E</span>
//                 </span>

//                 <span className="brand-copy">
//                     JACKSUN
//                     <br />
//                     ENGIMECH
//                 </span>
//             </Link>

//             <div className="footer-tagline">
//                 ONE-STOP SOLUTION
//                 <br />
//                 UNDER ONE ROOF.
//             </div>

//             <div className="footer-contact">
//                 <span>START A CONVERSATION</span>

//                 <div className="footer-contact-person">
//                     <small>DIVYESH PATEL</small>
//                     <a href="tel:+917383349795">
//                         +91 73833 49795
//                     </a>
//                 </div>

//                 <div className="footer-contact-person">
//                     <small>MIHIR BAVRAVA</small>
//                     <a href="tel:+919316447370">
//                         +91 93164 47370
//                     </a>
//                 </div>

//                 <a href="mailto:jacksunengimech@gmail.com">
//                     jacksunengimech@gmail.com
//                 </a>

//                 <a
//                     href="https://www.instagram.com/jacksunengimech/"
//                     target="_blank"
//                     rel="noreferrer"
//                 >
//                     Instagram ↗
//                 </a>
//             </div>

//             <div className="footer-bottom">
//                 <span>© JACKSUN ENGIMECH</span>
//                 <span>GSTIN: 24AVZPV4693A1ZX</span>
//                 <span>ENGINEERING · SURVEYING · SOLUTIONS</span>
//                 <Link href="/contact">Contact ↗</Link>
//             </div>
//         </footer>
//     );
// }



