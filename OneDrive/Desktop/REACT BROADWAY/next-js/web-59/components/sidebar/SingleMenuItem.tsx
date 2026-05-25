import Link from "next/link";

export const SingleMenuItem = () => {
  return (
    <>
      <li
        className="w-full bg-white rounded-md p-3 my-3 flex gap-3 items-center"
        key={row.label}
      >
        {row.icon}
        <Link href={row.url}>{row.label}</Link>
      </li>
    </>
  );
};
