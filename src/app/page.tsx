import { Recipe } from "@/types";

export default function HomePage() {
  const recipes: Recipe[] = [
    {
      id: 1,
      title: "AI-Generated Gourmet Pasta",
      description:
        "Machine learning algorithm creates perfect pasta recipes based on your taste preferences and dietary restrictions.",
      techTopic: "Artificial Intelligence",
      imageColor: "bg-gradient-to-br from-blue-50 to-indigo-100",
      link: "/about#ai",
      icon: "🤖",
    },
    {
      id: 2,
      title: "IoT Smart Kitchen Steak",
      description:
        "Connected sensors monitor steak temperature in real-time using Bluetooth thermometers.",
      techTopic: "Internet of Things",
      imageColor: "bg-gradient-to-br from-green-50 to-emerald-100",
      link: "/about#iot",
      icon: "🔗",
    },
    {
      id: 3,
      title: "Blockchain Traceable Salad",
      description:
        "Ingredients tracked from farm to table using blockchain verification.",
      techTopic: "Blockchain",
      imageColor: "bg-gradient-to-br from-purple-50 to-violet-100",
      link: "/about#blockchain",
      icon: "⛓️",
    },
    {
      id: 4,
      title: "VR Cooking Class – Sushi",
      description:
        "Immersive VR sushi-making experience with haptic feedback.",
      techTopic: "Virtual Reality",
      imageColor: "bg-gradient-to-br from-red-50 to-pink-100",
      link: "/contact#vr",
      icon: "👓",
    },
    {
      id: 5,
      title: "Big Data Analytics Pizza",
      description:
        "Predictive analytics determine the perfect cheese-to-sauce ratio.",
      techTopic: "Data Science",
      imageColor: "bg-gradient-to-br from-yellow-50 to-amber-100",
      link: "/about#data",
      icon: "📊",
    },
    {
      id: 6,
      title: "3D Printed Chocolate",
      description:
        "Custom chocolate designs created using food-safe 3D printing.",
      techTopic: "3D Printing",
      imageColor: "bg-gradient-to-br from-orange-50 to-rose-100",
      link: "/contact#3dprint",
      icon: "🖨️",
    },
  ];

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-1xl font-bold">Welcome to</h1>
    
       <h2 className="text-3xl font-bold bg-linear-to-br from-green-500 via-amber-500 to-blue-500 bg-clip-text text-transparent">Riffat's Neural Kitchen</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className={`rounded-xl p-4 shadow ${recipe.imageColor}`}
          >
            <div className="text-2xl">{recipe.icon}</div>
            <h3 className="font-semibold text-lg">{recipe.title}</h3>
            <p className="text-sm opacity-80">{recipe.description}</p>
            <p className="text-xs mt-2 font-medium">
              {recipe.techTopic}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
