import { ArrowRight } from "lucide-react"
import Image, { StaticImageData } from "next/image"
import Link from "next/link"

interface DeliveryCardProps {
  title?: string
  highlight?: string
  description: string
  bgColor: string
  image: StaticImageData
  variant?: "default" | "home"
}

export default function DeliveryCard({
  title,
  highlight,
  description,
  bgColor,
  image,
}: DeliveryCardProps) {
  return (
    <div className="w-full max-w-6xl mx-auto py-10 px-5">
      <div className="rounded-3xl overflow-hidden shadow-lg">

        {/*  SM  */}
        <div className="flex flex-col md:flex-row">

          {/* IMAGE */}
          <div className="w-full md:flex-1 relative h-64 sm:h-80 md:h-auto order-1 md:order-2">
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
            />
          </div>

          {/* CONTENT */}
          <div className={`w-full md:flex-1 ${bgColor} flex flex-col justify-center p-8 lg:p-12 order-2 md:order-1`}>
            
            {title && (
              <h2 className="text-white font-bold text-2xl lg:text-4xl leading-tight mb-2">
                {title}
              </h2>
            )}

            {highlight && (
              <p className="text-cyan-400 font-bold text-3xl lg:text-4xl mb-6">
                {highlight}
              </p>
            )}

            <p className="text-white/90 text-base mb-6">
              {description}
            </p>

            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 underline text-cyan-400 font-semibold"
            >
              Browse treatments A-Z
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}
