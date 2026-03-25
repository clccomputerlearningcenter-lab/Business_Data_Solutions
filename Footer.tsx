import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import ProductCard from './ProductCard';
import { FileSpreadsheet } from 'lucide-react';

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image_url: string | null;
}

export default function TemplatesSection() {
  const [templates, setTemplates] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTemplates() {
      try {
        const { data: category } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', 'excel-templates')
          .maybeSingle();

        if (category) {
          const { data } = await supabase
            .from('products')
            .select('id, title, description, price, image_url')
            .eq('category_id', category.id)
            .eq('is_published', true)
            .order('is_featured', { ascending: false })
            .order('created_at', { ascending: false });

          if (data) {
            setTemplates(data);
          }
        }
      } catch (error) {
        console.error('Error fetching templates:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchTemplates();
  }, []);

  return (
    <section id="templates" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <FileSpreadsheet className="w-12 h-12 text-emerald-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Excel Templates</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Professional, ready-to-use Excel templates for business analysis, financial modeling, and data management
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            <p className="mt-4 text-gray-600">Loading templates...</p>
          </div>
        ) : templates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template) => (
              <ProductCard
                key={template.id}
                title={template.title}
                description={template.description}
                price={template.price}
                imageUrl={template.image_url}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">No templates available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}
