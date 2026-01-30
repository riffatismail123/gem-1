import Link from "next/link";
import { Recipe } from "@/types";

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  return (
    <div className={`${recipe.imageColor} rounded-2xl overflow-hidden card-hover border border-gray-200`}>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-2xl">{recipe.icon}</span>
              <span className="text-xs font-semibold bg-gray-800 text-white px-2 py-1 rounded">
                {recipe.techTopic} {/* Now this is a string, not an object */}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800">{recipe.title}</h3>
          </div>
        </div>
        
        <p className="text-gray-600 mb-6 line-clamp-3">
          {recipe.description}
        </p>
        
        <div className="flex justify-between items-center">
          <Link
            href={recipe.link}
            className="btn-primary text-sm px-4 py-2"
          >
            Explore Technology →
          </Link>
          <span className="text-xs text-gray-500 bg-white/50 px-2 py-1 rounded">
            Tech Recipe
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;