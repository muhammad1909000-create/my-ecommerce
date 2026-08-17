import { Link } from "react-router-dom";

const CategoryItem = ({ category }) => {
	return (
		<div className='relative overflow-hidden h-40 w-full rounded-lg group bg-gray-800 border border-gray-700 flex items-center justify-center'>
			<Link to={"/category" + category.href} className='w-full h-full'>
				<div className='w-full h-full cursor-pointer flex flex-col items-center justify-center hover:bg-gray-700 transition-colors duration-300'>
					<h3 className='text-emerald-400 text-2xl font-bold mb-2'>{category.name}</h3>
					<p className='text-gray-300 text-sm'>Explore {category.name}</p>
				</div>
			</Link>
		</div>
	);
};

export default CategoryItem;