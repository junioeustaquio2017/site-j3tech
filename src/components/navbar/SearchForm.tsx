import React, { useState } from "react";
import { Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
interface SearchFormProps {
  isMobile?: boolean;
}
const SearchForm = ({
  isMobile = false
}: SearchFormProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const {
    toast
  } = useToast();
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toast({
        title: "Búsqueda Iniciada",
        description: `Buscando: "${searchQuery}"`,
        duration: 3000
      });
      setSearchQuery("");
    }
  };
  return <form onSubmit={handleSearch} className={`relative ${isMobile ? 'px-3 py-2' : ''}`}>
      
      <Search size={16} className={`
          absolute 
          ${isMobile ? 'left-6' : 'left-3'} 
          top-1/2 transform -translate-y-1/2 text-zinc-400
        `} />
    </form>;
};
export default SearchForm;