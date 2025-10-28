import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Globe, Clock } from "lucide-react";
const FooterContactInfo = () => {
  return <div className="lg:col-span-2">
      <Link to="/" className="flex items-center mb-6">
        <span className="text-2xl font-bold text-exertion-600 dark:text-exertion-400">J3Tech </span>
        <span className="text-xl font-medium text-white">Solutions</span>
      </Link>
      <p className="text-zinc-400 dark:text-zinc-400 mb-6 max-w-md">Transformamos negócios por meio de sistemas e processos digitais inteligentes. Inovação, eficiência e excelência para impulsionar o crescimento do seu negócio.</p>
      
    </div>;
};
export default FooterContactInfo;