import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin } from "lucide-react";

const AparatCard = ({ aparat, index }) => {
  const { name, position, photo, description, contact } = aparat;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{
        y: -6,
        transition: { duration: 0.2 },
      }}
      className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-green-200"
    >
      <div className="p-6">
        {/* Foto & Nama */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 border-2 border-gray-200 group-hover:border-green-400 transition-colors duration-300">
            {photo ? (
              <img
                src={photo}
                alt={name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-green-100 text-green-600 text-xl font-bold">
                {name.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
              {name}
            </h3>
            <p className="text-sm text-green-600 font-medium">{position}</p>
          </div>
        </div>

        {/* Deskripsi */}
        {description && (
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            {description}
          </p>
        )}

        {/* Kontak */}
        {contact && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-1.5">
            {contact.email && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail className="w-3.5 h-3.5 text-gray-400" />
                <span>{contact.email}</span>
              </div>
            )}
            {contact.phone && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Phone className="w-3.5 h-3.5 text-gray-400" />
                <span>{contact.phone}</span>
              </div>
            )}
            {contact.address && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                <span>{contact.address}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AparatCard;