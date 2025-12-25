"use client";

import Image from "next/image";
import Link from "next/link";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import CartButton from "../buttons/CartButton";

const ProductCard = ({ product }) => {
  // 🦴 Skeleton Loader
//   if (loading) {
//     return (
//    
//     );
//   }

  const {
    title,
    image,
    price,
    discount,
    ratings,
    reviews,
    sold,
    _id
  } = product;

  const discountedPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
      {/* Image */}
      <figure className="p-4">
        <Image
          src={image}
          alt={title}
          width={300}
          height={200}
          className="rounded-xl object-cover h-40 w-full"
        />
      </figure>

      {/* Body */}
      <div className="card-body p-4">
        <h2 className="card-title text-sm md:text-base line-clamp-2">
          {title}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-2 text-sm">
          <FaStar className="text-yellow-400" />
          <span>{ratings}</span>
          <span className="text-gray-400">
            ({reviews} reviews)
          </span>
        </div>

        {/* Sold */}
        <p className="text-xs text-gray-500">
          Sold: {sold}
        </p>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            ৳{discountedPrice}
          </span>
          {discount && (
            <span className="text-sm line-through text-gray-400">
              ৳{price}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <div className="card-actions mt-3">
          {/* <button className="btn btn-primary btn-sm w-full flex items-center gap-2">
            <FaShoppingCart />
            Add to Cart
          </button> */}
          <CartButton product={product}></CartButton>
         <Link
          href={`/products/${_id}`}
          className="btn btn-primary btn-outline mt-4 w-full"
        >
          View Details
        </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
