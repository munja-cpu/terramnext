import Products from "../components/Products";

export const revalidate = 60;

export default function ProductsPage() {
  return (
    <main className="bg-black text-[#b38b59] min-h-screen pt-24">
      <Products />
    </main>
  );
}