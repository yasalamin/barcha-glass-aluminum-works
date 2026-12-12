import kiu from '../assets/Partners/KIU_logo.jpg';
import idc from '../assets/Partners/IDC_logo.png';
import scouts from '../assets/Partners/GB_Scouts.avif';
import govt from '../assets/Partners/GB_GOVT.png';
import akdn from '../assets/Partners/AKDN_logo.png';

const partners = [
  {name: 'Karakoram International University', logo: kiu},
  {name: 'IDC', logo: idc},
  {name: 'Gilgit-Baltistan Scouts', logo: scouts},
  {name: 'Government of Gilgit-Baltistan', logo: govt},
  {name: 'Aga Khan Development Network', logo: akdn},
];

export function PartnersSection() {
  return (
    <section aria-labelledby="partners-heading" className="w-full bg-white border-b border-[#E2E6EC]">
      <div className="w-full px-4 py-5 sm:py-7">
        <h2 id="partners-heading" className="text-center text-lg sm:text-xl font-bold text-[#111317] mb-4 sm:mb-5">
          Active Partners
        </h2>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-14">
          {partners.map((partner) => (
            <div key={partner.name} className="h-12 sm:h-16 w-36 sm:w-48 flex items-center justify-center overflow-hidden">
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className="max-h-full max-w-full w-auto h-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
