import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ShoppingCart } from "lucide-react";
import axios from "../lib/axios";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
import LoadingSpinner from "../components/LoadingSpinner";

const ProductPage = () => {
	const { id } = useParams();
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const { user } = useUserStore();
	const { addToCart } = useCartStore();

	useEffect(() => {
		const fetchProduct = async () => {
			try {
				const res = await axios.get(`/products/${id}`);
				setProduct(res.data);
			} catch (error) {
				toast.error("Product not found");
			} finally {
				setLoading(false);
			}
		};
		fetchProduct();
	}, [id]);

	const handleAddToCart = () => {
		if (!user) {
			toast.error("Please login to add products to cart", { id: "login" });
			return;
		}
		addToCart(product);
	};

	if (loading) return <LoadingSpinner />;
	if (!product) return <div className='text-center text-white mt-20'>Product not found</div>;

	return (
		<div className='max-w-4xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-10'>
			<div className='md:w-1/2'>
				<img src={product.image} alt={product.name} className='rounded-xl w-full object-cover' />
			</div>
			<div className='md:w-1/2 flex flex-col gap-4'>
				<h1 className='text-3xl font-bold text-white'>{product.name}</h1>
				<p className='text-gray-300'>{product.description}</p>
				<span className='text-4xl font-bold text-emerald-400'>${product.price}</span>
				<button
					className='flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-3 text-white hover:bg-emerald-700 mt-4'
					onClick={handleAddToCart}
				>
					<ShoppingCart size={22} className='mr-2' />
					Add to cart
				</button>
			</div>
		</div>
	);
};

export default ProductPage;