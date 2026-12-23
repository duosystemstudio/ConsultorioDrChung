import { ArrowRight } from 'lucide-react';
import { ARTICLES, ArticleItem } from '../data/clinicData';
import { SectionDivider } from './BrandMark';

interface BlogSectionProps {
  onSelectArticle: (article: ArticleItem) => void;
}

const articleImages: Record<string, { src: string; alt: string }> = {
  'confidencial-y-privado': {
    src: '/src/assets/images/blog_confidencial_clean_1798041623753.jpg',
    alt: 'Médico conversando de forma privada y confidencial con una paciente en consultorio moderno',
  },
  'recibiendo-buenas-noticias': {
    src: '/src/assets/images/blog_buenas_noticias_drchung_1798041760442.jpg',
    alt: 'Dr. Chung sonriendo junto a una futura mamá en sala de ecografía moderna',
  },
  'consultas-periodicas': {
    src: '/src/assets/images/blog_consultas_periodicas_1798041601668.jpg',
    alt: 'Paciente sonriendo durante su control médico periódico en consultorio',
  },
};

export function BlogSection({ onSelectArticle }: BlogSectionProps) {
  return (
    <section id="blog" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[30px] sm:text-[34px] font-bold text-[#1F3344] tracking-tight">
            Últimas publicaciones
          </h2>
          <SectionDivider align="center" />
          <p className="mt-5 text-[15px] leading-[1.7] text-[#5A6876]">
            Guías claras y recomendaciones escritas por nuestro equipo médico para acompañarte antes
            y después de tu consulta.
          </p>
        </div>

        {/* 3 crisp cards matching screenshot 0005 */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
          {ARTICLES.map((article) => {
            const media = articleImages[article.id];
            return (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="group bg-white border border-slate-200 hover:border-[#F82454]/60 transition-colors flex flex-col cursor-pointer"
              >
                {/* Photographic cover matching screenshot 0005 */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF1F4] border-b border-slate-100">
                  {media && (
                    <img
                      src={media.src}
                      alt={media.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                {/* Card content matching screenshot 0005 */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-[19px] font-bold text-[#1F3344] group-hover:text-[#F82454] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="mt-2 text-[12.5px] text-[#5A6876]">
                    <span>{article.author}</span>
                    <span aria-hidden="true"> / </span>
                    <span>{article.category}</span>
                    <span aria-hidden="true"> / </span>
                    <span className="tabular-nums">{article.date}</span>
                  </p>

                  <p className="mt-4 text-[14.5px] leading-[1.68] text-[#5A6876] flex-1">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectArticle(article);
                      }}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#1F3344] group-hover:text-[#F82454] transition-colors cursor-pointer"
                    >
                      <span>Leer más</span>
                      <ArrowRight className="h-4 w-4 text-[#F82454] transition-transform duration-150 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
