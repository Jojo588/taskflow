import { Twitter, Facebook, Mail } from "lucide-react";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer>
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="py-16 px-6 max-w-6xl mx-auto"
        >
        <div className="footer-content">
          {/* Brand */}
          <div>
            <div>
              <div>
              </div>
              <span>TaskFlow</span>
            </div>
            <p className="title-sub">
              Organize your tasks, boost your productivity, and stay focused
            </p>
            {/* social media links */}
        <div className="socials-section">
            <div>
            <p>follow us on: </p>
            </div>
            <div>
          <a href="www.twitter.com">
            <Twitter size={24} />
          </a>
          <a href="www.facebook.com">
            <Facebook size={24} />
          </a>
          <a href="mailto:support@taskflow.com" className="hover:text-indigo-400">
            <Mail size={24} />
          </a>
          </div>
        </div>
          </div>



          {/* Contact Info */}
          <div className="contact-details">
            <h4>Contact</h4>
            <div>
              <p>support@wanderwise.com</p>
              <p>233-800-WANDER-1</p>
              <p>Fijai, Ghana</p>
            </div>
          </div>
        </div>

          <div className="copyright">
            <p>
              © {new Date().getFullYear()} Wander Wise. All rights reserved.
            </p>
          </div>
        </motion.section>
    </footer>
  );
}
export default Footer;