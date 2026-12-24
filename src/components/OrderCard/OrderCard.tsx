import { OrdersCardProps } from "@app-types/dataTypes";
import { CloseCircle } from "@components/svg/CloseCircle";
import { SafeImage } from "@components/ui/SafeImage";
import Image from "next/image";

export const OrderCard = ({
  id,
  title,
  images,
  price,
  HandleDelete,
}: Readonly<OrdersCardProps>) => {
  return (
    <div className="flex justify-around items-center p-2.5 gap-1">
      <figure className="flex justify-around items-center gap-5 w-96">
        {images && (
          <SafeImage
            src={images}
            alt={title ?? "Producto"}
            width={64}
            height={64}
            className="w-16 h-16 rounded-lg object-cover"
            preload
          />
        )}
        <p className="text-sm font-light">{title}</p>
      </figure>
      <div className="flex items-center gap-2">
        <p className="text-lg font-medium">{price}</p>
        {HandleDelete && id !== undefined && (
          <button
            type="button"
            onClick={() => HandleDelete(id)}
            className="cursor-pointer"
            aria-label={`Eliminar ${title}`}
          >
            <CloseCircle className="text-xl" fillColor="white" />
          </button>
        )}
      </div>
    </div>
  );
};
