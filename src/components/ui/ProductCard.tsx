import Image from "next/image";

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
  price?: string;
}

export default function ProductCard({
  name,
  description,
  image,
  price,
}: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-brown-dark">{name}</h3>
          {price && (
            <span className="text-pink-dark font-bold text-base">{price}</span>
          )}
        </div>
        <p className="text-warm-gray text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
