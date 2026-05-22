import type { ImgHTMLAttributes, TableHTMLAttributes } from "react";

function MdxImage({ src, alt, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  if (!src) return null;
  return (
    <figure className="my-8">
      <img
        src={src}
        alt={alt || ""}
        className="rounded-xl shadow-md w-full object-cover"
        loading="lazy"
        {...props}
      />
      {alt && (
        <figcaption className="text-center text-sm text-gray-400 mt-2 italic">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

function MdxTable({ children, ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="table-wrapper">
      <table {...props}>{children}</table>
    </div>
  );
}

export const mdxComponents = {
  img: MdxImage,
  table: MdxTable,
};
